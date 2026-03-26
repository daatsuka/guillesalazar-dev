export interface ContextDocument {
  id: string
  type: 'bio' | 'projects' | 'skills' | 'faq' | 'blog'
  title: string
  content: string
  metadata: {
    topics: string[]
    lastUpdated: string
  }
}

export const contextDocuments: ContextDocument[] = [
  {
    id: 'bio',
    type: 'bio',
    title: 'About Guillermo Salazar',
    content: '', // Will be loaded from bio.md
    metadata: {
      topics: ['background', 'experience', 'expertise', 'availability'],
      lastUpdated: '2026-03-26'
    }
  },
  {
    id: 'projects',
    type: 'projects',
    title: 'Featured Projects',
    content: '', // Will be loaded from projects.md
    metadata: {
      topics: ['prediction-markets', 'defi', 'trading', 'automation', 'portfolio'],
      lastUpdated: '2026-03-26'
    }
  },
  {
    id: 'skills',
    type: 'skills',
    title: 'Technical Skills',
    content: '', // Will be loaded from skills.md
    metadata: {
      topics: ['blockchain', 'smart-contracts', 'solidity', 'typescript', 'python', 'react', 'nextjs'],
      lastUpdated: '2026-03-26'
    }
  },
  {
    id: 'faq',
    type: 'faq',
    title: 'Frequently Asked Questions',
    content: '', // Will be loaded from faq.md
    metadata: {
      topics: ['hiring', 'availability', 'rates', 'process', 'contact'],
      lastUpdated: '2026-03-26'
    }
  }
]

export function getSystemPrompt(): string {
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