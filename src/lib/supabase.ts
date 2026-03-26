import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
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
  const { data: request, error } = await supabaseAdmin
    .from('resume_requests')
    .insert([data])
    .select()
    .single()

  if (error) throw error
  return request as ResumeRequest
}