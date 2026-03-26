import { supabaseAdmin } from './supabase'

interface RateLimitEntry {
  ip_hash: string
  endpoint: string
  request_count: number
  reset_time: string
  created_at: string
  updated_at: string
}

// Hash IP for privacy while maintaining uniqueness
function hashIP(ip: string): string {
  const crypto = require('crypto')
  return crypto.createHash('sha256').update(ip + process.env.RATE_LIMIT_SALT || 'default-salt').digest('hex').substring(0, 16)
}

export async function checkRateLimit(
  ip: string, 
  endpoint: string, 
  maxRequests: number, 
  windowHours: number = 24
): Promise<{ allowed: boolean; remaining: number; resetTime: Date }> {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    // Fallback to permissive when Supabase not configured
    console.warn('Rate limiting unavailable - Supabase not configured')
    return { allowed: true, remaining: maxRequests, resetTime: new Date() }
  }

  try {
    const ipHash = hashIP(ip)
    const now = new Date()
    const resetTime = new Date(now)
    resetTime.setHours(0, 0, 0, 0) // Reset at midnight
    resetTime.setDate(resetTime.getDate() + 1) // Next midnight
    
    // Get or create rate limit entry
    const { data: existing, error: fetchError } = await supabaseAdmin
      .from('rate_limits')
      .select('*')
      .eq('ip_hash', ipHash)
      .eq('endpoint', endpoint)
      .gte('reset_time', now.toISOString())
      .single()

    let currentCount = 0
    
    if (existing && !fetchError) {
      currentCount = existing.request_count
      
      if (currentCount >= maxRequests) {
        return { 
          allowed: false, 
          remaining: 0, 
          resetTime: new Date(existing.reset_time) 
        }
      }
      
      // Increment counter
      await supabaseAdmin
        .from('rate_limits')
        .update({ 
          request_count: currentCount + 1,
          updated_at: now.toISOString()
        })
        .eq('ip_hash', ipHash)
        .eq('endpoint', endpoint)
      
      return { 
        allowed: true, 
        remaining: maxRequests - currentCount - 1,
        resetTime: new Date(existing.reset_time)
      }
    } else {
      // Create new entry
      await supabaseAdmin
        .from('rate_limits')
        .upsert({
          ip_hash: ipHash,
          endpoint,
          request_count: 1,
          reset_time: resetTime.toISOString(),
          created_at: now.toISOString(),
          updated_at: now.toISOString()
        })
      
      return { 
        allowed: true, 
        remaining: maxRequests - 1,
        resetTime
      }
    }
  } catch (error) {
    console.error('Rate limit check error:', error)
    // Fail open for now
    return { allowed: true, remaining: maxRequests, resetTime: new Date() }
  }
}

// Cleanup old rate limit entries (should be called periodically)
export async function cleanupRateLimits(): Promise<void> {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return
  
  try {
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000)
    
    await supabaseAdmin
      .from('rate_limits')
      .delete()
      .lt('reset_time', oneDayAgo.toISOString())
  } catch (error) {
    console.error('Rate limit cleanup error:', error)
  }
}
