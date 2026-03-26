let Resend: any

try {
  const resendModule = require('resend')
  Resend = resendModule.Resend
} catch {
  // Resend not available
}

export async function sendApprovalEmail(
  email: string, 
  token: string, 
  expiresAt: Date
): Promise<boolean> {
  if (!process.env.RESEND_API_KEY || !Resend) {
    console.warn('RESEND_API_KEY not configured or Resend not available - using mock email')
    return true
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY)
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://guillesalazar.dev'
    const resumeUrl = `${baseUrl}/resume/${token}`
    const expiryTime = expiresAt.toLocaleString()

    const { error } = await resend.emails.send({
      from: 'Guillermo Salazar <noreply@guillesalazar.dev>',
      to: email,
      subject: '✅ Resume Access Approved',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>🎉 Resume Access Approved</h2>
          
          <p>Your request for resume access has been approved!</p>
          
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Access Link:</strong><br>
            <a href="${resumeUrl}" style="color: #0066cc; font-size: 16px;">${resumeUrl}</a></p>
            
            <p><strong>Expires:</strong> ${expiryTime}</p>
          </div>
          
          <p><strong>Important:</strong></p>
          <ul>
            <li>This link expires in 48 hours</li>
            <li>Your access will be logged for security</li>
            <li>Please don't share this link</li>
          </ul>
          
          <p>Thank you for your interest!</p>
          
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
          <p style="font-size: 12px; color: #666;">
            Guillermo Salazar | Smart Contract Developer<br>
            <a href="${baseUrl}">${baseUrl}</a>
          </p>
        </div>
      `
    })

    if (error) {
      console.error('Email send error:', error)
      return false
    }

    return true
  } catch (error) {
    console.error('Failed to send approval email:', error)
    return false
  }
}
