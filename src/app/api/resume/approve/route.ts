import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { sendApprovalEmail } from '@/lib/email'
import { randomUUID } from 'crypto'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  const secret = searchParams.get('secret')

  if (!id || !secret) {
    return NextResponse.json({ error: 'Missing parameters' }, { status: 400 })
  }

  if (secret !== process.env.ADMIN_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    // Check if request exists and isn't already approved
    const { data: existing, error: fetchError } = await supabaseAdmin
      .from('resume_requests')
      .select('*')
      .eq('id', id)
      .single()

    if (fetchError || !existing) {
      return NextResponse.json({ error: 'Request not found' }, { status: 404 })
    }

    if (existing.approved) {
      return NextResponse.json({ 
        success: true, 
        message: 'Request already approved',
        token: existing.token
      })
    }

    // Generate token and set 48h expiry
    const token = randomUUID()
    const expiresAt = new Date(Date.now() + 48 * 60 * 60 * 1000) // 48 hours

    // Update database
    const { error: updateError } = await supabaseAdmin
      .from('resume_requests')
      .update({
        approved: true,
        token,
        expires_at: expiresAt.toISOString()
      })
      .eq('id', id)

    if (updateError) {
      throw updateError
    }

    // Send approval email
    const emailSent = await sendApprovalEmail(existing.email, token, expiresAt)
    
    return NextResponse.json({ 
      success: true, 
      message: 'Request approved and email sent',
      token,
      emailSent
    })
  } catch (error) {
    console.error('Approval error:', error)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
