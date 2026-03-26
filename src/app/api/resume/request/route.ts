import { NextRequest, NextResponse } from 'next/server'
import { createResumeRequest } from '@/lib/supabase'
import { headers } from 'next/headers'

// Rate limiting store (in production, use Redis)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>()

function getRateLimitKey(ip: string): string {
  const today = new Date().toDateString()
  return `${ip}-${today}`
}

function checkRateLimit(ip: string): boolean {
  const key = getRateLimitKey(ip)
  const now = Date.now()
  const record = rateLimitStore.get(key)

  if (!record || now > record.resetTime) {
    // New day or no record
    const resetTime = new Date()
    resetTime.setDate(resetTime.getDate() + 1)
    resetTime.setHours(0, 0, 0, 0)
    
    rateLimitStore.set(key, { count: 1, resetTime: resetTime.getTime() })
    return true
  }

  if (record.count >= 3) {
    return false // Rate limited
  }

  record.count++
  return true
}

async function verifyCaptcha(token: string): Promise<boolean> {
  try {
    const response = await fetch('https://hcaptcha.com/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: process.env.HCAPTCHA_SECRET_KEY || '',
        response: token
      })
    })

    const data = await response.json()
    return data.success
  } catch {
    return false
  }
}

export async function POST(request: NextRequest) {
  try {
    const headersList = headers()
    const ip = headersList.get('x-forwarded-for') || 
               headersList.get('x-real-ip') || 
               request.ip || 
               '127.0.0.1'

    // Check rate limit
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Maximum 3 requests per day.' },
        { status: 429 }
      )
    }

    const { email, reason, captchaToken } = await request.json()

    if (!email || typeof email !== 'string') {
      return NextResponse.json(
        { error: 'Valid email is required' },
        { status: 400 }
      )
    }

    if (!captchaToken) {
      return NextResponse.json(
        { error: 'Captcha verification required' },
        { status: 400 }
      )
    }

    // Verify captcha
    const captchaValid = await verifyCaptcha(captchaToken)
    if (!captchaValid) {
      return NextResponse.json(
        { error: 'Captcha verification failed' },
        { status: 400 }
      )
    }

    // Create resume request in database
    const resumeRequest = await createResumeRequest({
      email: email.toLowerCase().trim(),
      reason: reason?.trim() || null,
      captcha_verified: true
    })

    // TODO: Send Telegram notification (Issue #18)
    console.log('New resume request:', resumeRequest.id)

    return NextResponse.json(
      { success: true, id: resumeRequest.id },
      { status: 201 }
    )

  } catch (error) {
    console.error('Resume request error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}