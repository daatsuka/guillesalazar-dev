import fs from 'fs'
import path from 'path'

// Simple keyword-based RAG (can be enhanced with embeddings later)
export async function getRelevantContext(query: string): Promise<string[]> {
  const contextDir = path.join(process.cwd(), 'src/lib/chatbot/context')
  const relevantDocs: string[] = []
  
  try {
    // Load all context documents
    const bioContent = fs.readFileSync(path.join(contextDir, 'bio.md'), 'utf-8')
    const projectsContent = fs.readFileSync(path.join(contextDir, 'projects.md'), 'utf-8')
    const skillsContent = fs.readFileSync(path.join(contextDir, 'skills.md'), 'utf-8')
    const faqContent = fs.readFileSync(path.join(contextDir, 'faq.md'), 'utf-8')

    const queryLower = query.toLowerCase()

    // Bio - always include for general questions
    if (queryLower.includes('about') || queryLower.includes('bio') || 
        queryLower.includes('background') || queryLower.includes('experience') ||
        queryLower.includes('who') || queryLower.includes('guillermo')) {
      relevantDocs.push(bioContent)
    }

    // Projects - for project-related queries
    if (queryLower.includes('project') || queryLower.includes('work') ||
        queryLower.includes('built') || queryLower.includes('prediction') ||
        queryLower.includes('bot') || queryLower.includes('trading') ||
        queryLower.includes('defi') || queryLower.includes('portfolio')) {
      relevantDocs.push(projectsContent)
    }

    // Skills - for technical questions
    if (queryLower.includes('skill') || queryLower.includes('tech') ||
        queryLower.includes('language') || queryLower.includes('framework') ||
        queryLower.includes('solidity') || queryLower.includes('typescript') ||
        queryLower.includes('react') || queryLower.includes('python') ||
        queryLower.includes('blockchain') || queryLower.includes('smart contract')) {
      relevantDocs.push(skillsContent)
    }

    // FAQ - for business and hiring questions
    if (queryLower.includes('hire') || queryLower.includes('available') ||
        queryLower.includes('contact') || queryLower.includes('rate') ||
        queryLower.includes('cost') || queryLower.includes('price') ||
        queryLower.includes('how') || queryLower.includes('process') ||
        queryLower.includes('engagement') || queryLower.includes('can you')) {
      relevantDocs.push(faqContent)
    }

    // If no specific matches, include bio and FAQ for general context
    if (relevantDocs.length === 0) {
      relevantDocs.push(bioContent, faqContent)
    }

    return relevantDocs
  } catch (error) {
    console.error('Error loading context:', error)
    return []
  }
}

export function extractKeywords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 2)
    .filter(word => !['the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'her', 'was', 'one', 'our', 'had', 'but', 'her', 'has', 'she', 'did'].includes(word))
}