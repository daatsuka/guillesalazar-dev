import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key'

export const supabase = createClient(supabaseUrl, supabaseKey)

const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder-service-key'
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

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

export async function createResumeRequest(data: {
  email: string
  reason?: string
  captcha_verified: boolean
}) {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    console.warn('Supabase not configured - using mock data')
    return {
      id: 'mock-id-' + Date.now(),
      email: data.email,
      reason: data.reason,
      captcha_verified: data.captcha_verified,
      approved: false,
      created_at: new Date().toISOString()
    } as ResumeRequest
  }

  const { data: request, error } = await supabaseAdmin
    .from('resume_requests')
    .insert([data])
    .select()
    .single()

  if (error) throw error
  return request as ResumeRequest
}