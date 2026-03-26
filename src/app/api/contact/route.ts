import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import validator from 'validator'

// Only initialize Resend if API key is available
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null

// Simple rate limiting store (in production, use Redis or similar)
const rateLimit = new Map<string, { count: number; resetTime: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const limit = rateLimit.get(ip)

  if (!limit || now > limit.resetTime) {
    // Reset or create new limit: 3 requests per 15 minutes
    rateLimit.set(ip, { count: 1, resetTime: now + 15 * 60 * 1000 })
    return true
  }

  if (limit.count >= 3) {
    return false
  }

  limit.count++
  return true
}

export async function POST(request: NextRequest) {
  try {
    // Check if email service is configured
    if (!resend) {
      return NextResponse.json(
        { error: 'Email service not configured.' },
        { status: 500 }
      )
    }

    // Rate limiting
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      )
    }

    const body = await request.json()
    const { name, email, subject, message } = body

    // Validation
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required.' },
        { status: 400 }
      )
    }

    if (!validator.isEmail(email)) {
      return NextResponse.json(
        { error: 'Invalid email address.' },
        { status: 400 }
      )
    }

    if (name.length > 100 || subject.length > 200 || message.length > 2000) {
      return NextResponse.json(
        { error: 'Input too long.' },
        { status: 400 }
      )
    }

    // Basic spam detection
    const spamWords = ['crypto', 'bitcoin', 'investment', 'profit', 'guaranteed', 'mlm']
    const lowercaseMessage = message.toLowerCase()
    const spamCount = spamWords.filter(word => lowercaseMessage.includes(word)).length
    
    if (spamCount >= 2) {
      return NextResponse.json(
        { error: 'Message detected as potential spam.' },
        { status: 400 }
      )
    }

    // Send email via Resend
    const emailData = {
      from: 'contact@guillesalazar.dev',
      to: 'hello@guillesalazar.dev',
      subject: `Contact Form: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #6366f1;">New Contact Form Submission</h2>
          
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${validator.escape(name)}</p>
            <p><strong>Email:</strong> ${validator.escape(email)}</p>
            <p><strong>Subject:</strong> ${validator.escape(subject)}</p>
          </div>
          
          <div style="background: #ffffff; border: 1px solid #e9ecef; padding: 20px; border-radius: 8px;">
            <h3>Message:</h3>
            <p style="white-space: pre-wrap;">${validator.escape(message)}</p>
          </div>
          
          <p style="color: #6c757d; font-size: 14px; margin-top: 20px;">
            Sent from guillesalazar.dev contact form
          </p>
        </div>
      `,
      replyTo: email,
    }

    await resend.emails.send(emailData)

    return NextResponse.json({ success: true })

  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Internal server error. Please try again later.' },
      { status: 500 }
    )
  }
}