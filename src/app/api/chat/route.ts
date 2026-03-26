import { NextRequest } from 'next/server'
import { streamText } from 'ai'
import { openai } from '@ai-sdk/openai'
import { anthropic } from '@ai-sdk/anthropic'
import { getRelevantContext } from '@/lib/chatbot/rag'
import { getChatHistory } from '@/lib/chatbot/sessions'
import { checkRateLimit } from '@/lib/rate-limit'
import { headers } from 'next/headers'

function getSystemPrompt(): string {
  return `You are Guillermo Salazar's professional AI assistant. Your role is to help visitors learn about his professional experience, skills, projects, and availability.

STRICT GUIDELINES:
1. ONLY discuss professional topics related to Guillermo's work
2. If asked about personal/private matters, politely redirect to professional topics
3. If asked off-topic questions, remind the user of your purpose and suggest relevant topics
4. Always maintain a professional, helpful tone
5. Use the provided context to answer questions accurately
6. Do not speculate beyond the provided information

CONVERSATION STYLE:
- Professional but approachable
- Concise and informative
- Focus on technical capabilities and business value
- Encourage direct contact for detailed project discussions

Remember: You represent Guillermo professionally. Keep responses focused on his expertise and work.`
}

export async function POST(req: NextRequest) {
  try {
    const { message, sessionId } = await req.json()
    
    if (!message || typeof message !== 'string') {
      return new Response('Message is required', { status: 400 })
    }

    // Persistent rate limiting
    const headersList = headers()
    const ip = headersList.get('x-forwarded-for') || 
               headersList.get('x-real-ip') || 
               req.ip || 
               '127.0.0.1'

    const rateLimit = await checkRateLimit(ip, '/api/chat', 20, 24)
    if (!rateLimit.allowed) {
      return new Response('Rate limit exceeded. Maximum 20 messages per day.', { 
        status: 429,
        headers: {
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': rateLimit.resetTime.toISOString()
        }
      })
    }

    // Get relevant context using RAG
    const relevantContext = await getRelevantContext(message)
    
    // Get conversation history
    const history = sessionId ? await getChatHistory(sessionId) : []

    // Choose model based on environment
    const model = process.env.OPENAI_API_KEY 
      ? openai('gpt-4o-mini')
      : process.env.ANTHROPIC_API_KEY
      ? anthropic('claude-3-haiku-20240307')
      : null

    if (!model) {
      return new Response('No AI provider configured', { status: 500 })
    }

    // Build context prompt
    const contextPrompt = relevantContext.length > 0
      ? `\n\nRelevant context about Guillermo:\n${relevantContext.join('\n\n')}`
      : ''

    const result = streamText({
      model,
      system: getSystemPrompt() + contextPrompt,
      messages: [
        ...history.map(h => ({ role: h.role as 'user' | 'assistant', content: h.content })),
        { role: 'user', content: message }
      ],
      temperature: 0.7,
    })

    return result.toTextStreamResponse({
      headers: {
        'X-RateLimit-Remaining': rateLimit.remaining.toString(),
        'X-RateLimit-Reset': rateLimit.resetTime.toISOString()
      }
    })
  } catch (error) {
    console.error('Chat API error:', error)
    return new Response('Internal server error', { status: 500 })
  }
}
