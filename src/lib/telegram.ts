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
  const adminSecret = process.env.ADMIN_SECRET || 'admin-secret'
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://guillesalazar.dev'
  const timestamp = new Date(request.created_at).toLocaleString()
  
  const approveUrl = `${baseUrl}/api/resume/approve?id=${request.id}&secret=${adminSecret}`
  
  return `📄 <b>New Resume Request</b>

<b>Email:</b> ${request.email}
<b>Reason:</b> ${request.reason || 'No reason provided'}
<b>Time:</b> ${timestamp}

<a href="${approveUrl}">🟢 Approve Request</a>`
}