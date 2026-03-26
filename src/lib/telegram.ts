import { generateApprovalToken } from './approval-tokens'

interface TelegramMessage {
  chat_id: string | number
  text: string
  parse_mode?: 'HTML' | 'Markdown'
  disable_web_page_preview?: boolean
}

export async function sendTelegramMessage(
  chatId: string | number,
  message: string,
  parseMode: 'HTML' | 'Markdown' = 'HTML'
): Promise<boolean> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN
  
  if (!botToken) {
    console.warn('TELEGRAM_BOT_TOKEN not configured')
    return false
  }

  try {
    const payload: TelegramMessage = {
      chat_id: chatId,
      text: message,
      parse_mode: parseMode,
      disable_web_page_preview: true
    }

    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })

    if (!response.ok) {
      const error = await response.text()
      console.error('Telegram API error:', error)
      return false
    }

    return true
  } catch (error) {
    console.error('Failed to send Telegram message:', error)
    return false
  }
}

export function formatResumeRequestNotification(request: {
  id: string
  email: string
  reason?: string
  created_at: string
}): string {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://guillesalazar.dev'
  const timestamp = new Date(request.created_at).toLocaleString()
  
  // Generate secure approval token instead of exposing ADMIN_SECRET
  const approvalToken = generateApprovalToken(request.id, 24) // 24 hour expiry
  const approveUrl = `${baseUrl}/api/resume/approve?token=${approvalToken}`
  
  return `📄 <b>New Resume Request</b>

<b>Email:</b> ${request.email}
<b>Reason:</b> ${request.reason || 'No reason provided'}
<b>Time:</b> ${timestamp}

<a href="${approveUrl}">🟢 Approve Request</a>

<i>Approval link expires in 24 hours</i>`
}
