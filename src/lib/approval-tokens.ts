import { createHmac, randomBytes } from 'crypto'

const SECRET_KEY = process.env.ADMIN_SECRET || 'fallback-key'

export interface ApprovalToken {
  requestId: string
  expiresAt: number
  signature: string
}

export function generateApprovalToken(requestId: string, expiresInHours: number = 24): string {
  const expiresAt = Date.now() + (expiresInHours * 60 * 60 * 1000)
  const nonce = randomBytes(8).toString('hex')
  
  const payload = `${requestId}:${expiresAt}:${nonce}`
  const signature = createHmac('sha256', SECRET_KEY)
    .update(payload)
    .digest('hex')
  
  return Buffer.from(`${payload}:${signature}`).toString('base64url')
}

export function verifyApprovalToken(token: string): { valid: boolean; requestId?: string } {
  try {
    const decoded = Buffer.from(token, 'base64url').toString()
    const parts = decoded.split(':')
    
    if (parts.length !== 4) {
      return { valid: false }
    }
    
    const [requestId, expiresAtStr, nonce, signature] = parts
    const expiresAt = parseInt(expiresAtStr)
    
    // Check expiry
    if (Date.now() > expiresAt) {
      return { valid: false }
    }
    
    // Verify signature
    const payload = `${requestId}:${expiresAt}:${nonce}`
    const expectedSignature = createHmac('sha256', SECRET_KEY)
      .update(payload)
      .digest('hex')
    
    if (signature !== expectedSignature) {
      return { valid: false }
    }
    
    return { valid: true, requestId }
  } catch {
    return { valid: false }
  }
}
