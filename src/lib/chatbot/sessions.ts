import { supabaseAdmin } from '@/lib/supabase'

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

export async function getChatHistory(sessionId: string): Promise<ChatMessage[]> {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return [] // Mock when Supabase not configured
  }

  try {
    const { data, error } = await supabaseAdmin
      .from('chat_sessions')
      .select('messages')
      .eq('session_id', sessionId)
      .single()

    if (error || !data) {
      return []
    }

    return data.messages || []
  } catch (error) {
    console.error('Error getting chat history:', error)
    return []
  }
}

export async function saveChatSession(
  sessionId: string, 
  userMessage: string, 
  assistantResponse: string
): Promise<void> {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return // Mock when Supabase not configured
  }

  try {
    const timestamp = new Date().toISOString()
    const newMessages: ChatMessage[] = [
      { role: 'user', content: userMessage, timestamp },
      { role: 'assistant', content: assistantResponse, timestamp }
    ]

    // Get existing session
    const { data: existing } = await supabaseAdmin
      .from('chat_sessions')
      .select('messages')
      .eq('session_id', sessionId)
      .single()

    const allMessages = existing 
      ? [...(existing.messages || []), ...newMessages]
      : newMessages

    // Keep only last 20 messages to avoid growing too large
    const trimmedMessages = allMessages.slice(-20)

    if (existing) {
      await supabaseAdmin
        .from('chat_sessions')
        .update({ 
          messages: trimmedMessages,
          updated_at: timestamp
        })
        .eq('session_id', sessionId)
    } else {
      await supabaseAdmin
        .from('chat_sessions')
        .insert({
          session_id: sessionId,
          messages: trimmedMessages,
          created_at: timestamp,
          updated_at: timestamp
        })
    }
  } catch (error) {
    console.error('Error saving chat session:', error)
  }
}