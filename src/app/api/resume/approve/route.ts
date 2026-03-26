import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { sendApprovalEmail } from '@/lib/email'
import { verifyApprovalToken } from '@/lib/approval-tokens'
import { randomUUID } from 'crypto'

// Remove unsafe GET method - approvals must use POST
export async function POST(request: NextRequest) {
  try {
    const { token } = await request.json()

    if (!token) {
      return NextResponse.json(
        { error: 'Approval token is required' },
        { status: 400 }
      )
    }

    // Verify the secure approval token
    const tokenValidation = verifyApprovalToken(token)
    if (!tokenValidation.valid || !tokenValidation.requestId) {
      return NextResponse.json(
        { error: 'Invalid or expired approval token' },
        { status: 401 }
      )
    }

    const requestId = tokenValidation.requestId

    // Check if request exists and isn't already approved
    const { data: existing, error: fetchError } = await supabaseAdmin
      .from('resume_requests')
      .select('*')
      .eq('id', requestId)
      .single()

    if (fetchError || !existing) {
      return NextResponse.json(
        { error: 'Resume request not found' },
        { status: 404 }
      )
    }

    if (existing.approved) {
      return NextResponse.json({ 
        success: true, 
        message: 'Request already approved',
        token: existing.token
      })
    }

    // Generate token and set 48h expiry
    const accessToken = randomUUID()
    const expiresAt = new Date(Date.now() + 48 * 60 * 60 * 1000) // 48 hours

    // Update database
    const { error: updateError } = await supabaseAdmin
      .from('resume_requests')
      .update({
        approved: true,
        token: accessToken,
        expires_at: expiresAt.toISOString()
      })
      .eq('id', requestId)

    if (updateError) {
      throw updateError
    }

    // Send approval email
    const emailSent = await sendApprovalEmail(existing.email, accessToken, expiresAt)
    
    return NextResponse.json({ 
      success: true, 
      message: 'Request approved and email sent',
      token: accessToken,
      emailSent
    })

  } catch (error) {
    console.error('Approval error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// For backward compatibility, redirect GET to approval page
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const token = searchParams.get('token')
  
  if (!token) {
    return NextResponse.redirect(new URL('/', request.url))
  }
  
  // Redirect to approval confirmation page
  return NextResponse.redirect(new URL(`/resume/approve?token=${token}`, request.url))
}
