import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

// Admin client for server-side operations
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

// Types for resume requests
export interface ResumeRequest {
  id: string
  email: string
  reason?: string
  captcha_verified: boolean
  approved: boolean
  token?: string
  expires_at?: string
  viewed_at?: string
  created_at: string
}

// Database operations
export async function createResumeRequest(data: {
  email: string
  reason?: string
  captcha_verified: boolean
}) {
  const { data: request, error } = await supabaseAdmin
    .from('resume_requests')
    .insert([data])
    .select()
    .single()

  if (error) throw error
  return request as ResumeRequest
}

export async function approveResumeRequest(id: string, token: string) {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days

  const { data, error } = await supabaseAdmin
    .from('resume_requests')
    .update({ 
      approved: true, 
      token,
      expires_at: expiresAt.toISOString()
    })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as ResumeRequest
}

export async function getResumeRequestByToken(token: string) {
  const { data, error } = await supabaseAdmin
    .from('resume_requests')
    .select('*')
    .eq('token', token)
    .eq('approved', true)
    .gt('expires_at', new Date().toISOString())
    .single()

  if (error) return null
  return data as ResumeRequest
}

export async function markResumeAsViewed(id: string) {
  const { error } = await supabaseAdmin
    .from('resume_requests')
    .update({ viewed_at: new Date().toISOString() })
    .eq('id', id)

  if (error) throw error
}