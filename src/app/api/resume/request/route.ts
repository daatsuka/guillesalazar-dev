import { NextRequest, NextResponse } from 'next/server'
import { createResumeRequest } from '@/lib/supabase'
import { headers } from 'next/headers'

const rateLimitStore = new Map()

async function verifyCaptcha(token: string) {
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
    const ip = headersList.get('x-forwarded-for') || request.ip || '127.0.0.1'
    
    // Rate limiting: 3 per day
    const key = `${ip}-${new Date().toDateString()}`
    const count = rateLimitStore.get(key) || 0
    if (count >= 3) {
      return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 })
    }

    const { email, reason, captchaToken } = await request.json()

    if (!email) {
      return NextResponse.json({ error: 'Email required' }, { status: 400 })
    }

    if (!await verifyCaptcha(captchaToken)) {
      return NextResponse.json({ error: 'Captcha verification failed' }, { status: 400 })
    }

    const resumeRequest = await createResumeRequest({
      email: email.toLowerCase().trim(),
      reason: reason?.trim() || null,
      captcha_verified: true
    })

    rateLimitStore.set(key, count + 1)

    // TODO: Send Telegram notification (Issue #18)

    return NextResponse.json({ success: true }, { status: 201 })
  } catch (error) {
    console.error('Resume request error:', error)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}