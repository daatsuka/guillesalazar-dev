import { NextRequest } from 'next/server'
import { streamText } from 'ai'
import { openai } from '@ai-sdk/openai'
import { anthropic } from '@ai-sdk/anthropic'
import { getRelevantContext } from '@/lib/chatbot/rag'
import { saveChatSession, getChatHistory } from '@/lib/chatbot/sessions'
import { headers } from 'next/headers'

const rateLimitStore = new Map<string, { count: number; resetTime: number }>()

function getSystemPrompt(): string {
  return `You are Guillermo Salazar's professional AI assistant. Your role is to help visitors learn about his professional experience, skills, projects, and availability.

STRICT GUIDELINES:
1. ONLY discuss professional topics related to Guillermo's work
2. If asked about personal/private matters, politely redirect to professional topics
3. If asked off-topic questions, remind the user of your purpose and suggest relevant topics
4. Always maintain a professional, helpful tone
5. Use the provided context to answer questions accurately
6. Do not speculate beyond the provided information

SUGGESTED REDIRECTS:
- "What projects has Guillermo worked on?"
- "What are his technical specialties?"  
- "Is he available for new projects?"
- "What's his experience with smart contracts?"
- "How can I contact him for business inquiries?"

CONVERSATION STYLE:
- Professional but approachable
- Concise and informative
- Focus on technical capabilities and business value
- Encourage direct contact for detailed project discussions

Remember: You represent Guillermo professionally. Keep responses focused on his expertise and work.`
}

function checkRateLimit(ip: string): boolean {
  const key = `${ip}-${new Date().toDateString()}`
  const now = Date.now()
  const record = rateLimitStore.get(key)

  if (!record || now > record.resetTime) {
    const resetTime = new Date()
    resetTime.setDate(resetTime.getDate() + 1)
    resetTime.setHours(0, 0, 0, 0)
    
    rateLimitStore.set(key, { count: 1, resetTime: resetTime.getTime() })
    return true
  }

  if (record.count >= 20) {
    return false
  }

  record.count++
  return true
}

export async function POST(req: NextRequest) {
  try {
    const { message, sessionId } = await req.json()
    
    if (!message || typeof message !== 'string') {
      return new Response('Message is required', { status: 400 })
    }

    // Rate limiting
    const headersList = headers()
    const ip = headersList.get('x-forwarded-for') || 
               headersList.get('x-real-ip') || 
               req.ip || 
               '127.0.0.1'

    if (!checkRateLimit(ip)) {
      return new Response('Rate limit exceeded. Maximum 20 messages per day.', { 
        status: 429 
      })
    }

    // Get relevant context using RAG
    const relevantContext = await getRelevantContext(message)
    
    // Get conversation history
    const history = sessionId ? await getChatHistory(sessionId) : []

    // Choose model based on environment
    const model = process.env.OPENAI_API_KEY 
      ? openai('gpt-4o')
      : process.env.ANTHROPIC_API_KEY
      ? anthropic('claude-3-5-sonnet-20241022')
      : null

    if (!model) {
      return new Response('No AI provider configured', { status: 500 })
    }

    // Build context prompt
    const contextPrompt = relevantContext.length > 0
      ? `\n\nRelevant context about Guillermo:\n${relevantContext.join('\n\n')}`
      : ''

    const result = await streamText({
      model,
      system: getSystemPrompt() + contextPrompt,
      messages: [
        ...history.map(h => ({ role: h.role as 'user' | 'assistant', content: h.content })),
        { role: 'user', content: message }
      ],
      // maxTokens: 500,
      temperature: 0.7,
    })

    // Save to session (fire and forget)
    if (sessionId) {
      saveChatSession(sessionId, message, result.text || '').catch(console.error)
    }

    return result.toDataStreamResponse()
  } catch (error) {
    console.error('Chat API error:', error)
    return new Response('Internal server error', { status: 500 })
  }
}
