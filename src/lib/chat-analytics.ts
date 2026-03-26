export interface ChatAnalyticsEvent {
  type: 'question_asked' | 'suggestion_clicked' | 'conversation_started'
  question?: string
  context?: string
  timestamp: string
  sessionId: string
  anonymizedIP?: string
}

// Simple in-memory analytics store (in production, use a proper analytics service)
const analyticsStore: ChatAnalyticsEvent[] = []

export function logChatEvent(event: Omit<ChatAnalyticsEvent, 'timestamp'>) {
  const fullEvent: ChatAnalyticsEvent = {
    ...event,
    timestamp: new Date().toISOString()
  }
  
  // Add to store (in production, send to analytics service)
  analyticsStore.push(fullEvent)
  
  // Keep only last 1000 events to prevent memory issues
  if (analyticsStore.length > 1000) {
    analyticsStore.shift()
  }
  
  console.log('Chat analytics:', fullEvent)
}

export function getChatAnalytics() {
  const now = new Date()
  const last24h = new Date(now.getTime() - 24 * 60 * 60 * 1000)
  
  const recent = analyticsStore.filter(event => 
    new Date(event.timestamp) > last24h
  )
  
  const topQuestions = recent
    .filter(event => event.type === 'question_asked' && event.question)
    .reduce((acc, event) => {
      const question = event.question!.toLowerCase()
      acc[question] = (acc[question] || 0) + 1
      return acc
    }, {} as Record<string, number>)
  
  return {
    totalEvents: recent.length,
    conversations: recent.filter(e => e.type === 'conversation_started').length,
    questions: recent.filter(e => e.type === 'question_asked').length,
    topQuestions: Object.entries(topQuestions)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([question, count]) => ({ question, count }))
  }
}

// Anonymize IP address for privacy
export function anonymizeIP(ip: string): string {
  const parts = ip.split('.')
  if (parts.length === 4) {
    return `${parts[0]}.${parts[1]}.xxx.xxx`
  }
  return 'xxx.xxx.xxx.xxx'
}