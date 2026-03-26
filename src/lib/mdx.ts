import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'

export interface BlogPost {
  slug: string
  title: string
  description: string
  publishedAt: string
  tags: string[]
  author: {
    name: string
    picture?: string
  }
  content: string
  readTime: string
  coverImage?: string
}

const postsDirectory = path.join(process.cwd(), 'outstatic/content/posts')

export async function getAllPosts(): Promise<BlogPost[]> {
  // Fallback to mock data if posts directory doesn't exist
  if (!fs.existsSync(postsDirectory)) {
    return getMockPosts()
  }

  try {
    const fileNames = fs.readdirSync(postsDirectory)
    const allPostsData = await Promise.all(
      fileNames
        .filter((name) => name.endsWith('.md') || name.endsWith('.mdx'))
        .map(async (fileName) => {
          const slug = fileName.replace(/\.(md|mdx)$/, '')
          return await getPostBySlug(slug)
        })
    )

    return allPostsData
      .filter((post): post is BlogPost => post !== null)
      .sort((a, b) => (new Date(a.publishedAt) > new Date(b.publishedAt) ? -1 : 1))
  } catch {
    return getMockPosts()
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  // First try to find real post
  if (fs.existsSync(postsDirectory)) {
    const fullPath = path.join(postsDirectory, `${slug}.md`)
    const mdxPath = path.join(postsDirectory, `${slug}.mdx`)
    
    let filePath: string | null = null
    if (fs.existsSync(fullPath)) {
      filePath = fullPath
    } else if (fs.existsSync(mdxPath)) {
      filePath = mdxPath
    }

    if (filePath) {
      try {
        const fileContents = fs.readFileSync(filePath, 'utf8')
        const { data, content } = matter(fileContents)

        return {
          slug,
          title: data.title || '',
          description: data.description || '',
          publishedAt: data.publishedAt || data.date || '',
          tags: data.tags || [],
          author: data.author || { name: 'Guillermo Salazar' },
          content,
          readTime: readingTime(content).text,
          coverImage: data.coverImage,
        }
      } catch {
        // Fall through to mock data
      }
    }
  }

  // Fallback to mock data
  const mockPosts = getMockPosts()
  return mockPosts.find(post => post.slug === slug) || null
}

export async function getPostSlugs(): Promise<string[]> {
  if (!fs.existsSync(postsDirectory)) {
    return getMockPosts().map(p => p.slug)
  }

  try {
    const fileNames = fs.readdirSync(postsDirectory)
    return fileNames
      .filter((name) => name.endsWith('.md') || name.endsWith('.mdx'))
      .map((fileName) => fileName.replace(/\.(md|mdx)$/, ''))
  } catch {
    return getMockPosts().map(p => p.slug)
  }
}

// Mock data for development/fallback
function getMockPosts(): BlogPost[] {
  return [
    {
      slug: 'ai-powered-development-workflow',
      title: 'How I Automated an Entire Dev Cycle with 2 AI Agents',
      description: 'Building a complete AI-driven development workflow that turns GitHub issues into deployed features without human intervention.',
      publishedAt: '2026-03-25',
      tags: ['AI', 'Dev Workflow', 'Automation'],
      author: { name: 'Guillermo Salazar' },
      readTime: '8 min read',
      content: `
# How I Automated an Entire Dev Cycle with 2 AI Agents

The problem with traditional development is the manual overhead. You write code, test it, deploy it, monitor it. Rinse and repeat. What if the entire cycle could run autonomously?

## The System Architecture

I built a system with two specialized AI agents:

### 1. The Manager Agent
- Analyzes GitHub issues and breaks them into actionable tasks
- Prioritizes work based on dependencies and impact
- Coordinates with the developer agent
- Handles code reviews and PR management

### 2. The Developer Agent  
- Implements features from issue specifications
- Writes tests and documentation
- Handles deployment and monitoring setup
- Fixes bugs and addresses review feedback

## The Workflow

\`\`\`typescript
interface AIWorkflow {
  input: GitHubIssue
  output: DeployedFeature
  steps: [
    'analyze_requirements',
    'design_solution', 
    'implement_code',
    'write_tests',
    'create_pr',
    'handle_review',
    'deploy_feature'
  ]
}
\`\`\`

## Real Results

This system built:
- **This entire portfolio website** (10 issues → 10 PRs → production)
- **Prediction market trading bot** (complex multi-exchange arbitrage)
- **GitHub Actions orchestrator** (CI/CD pipeline automation)

## What's Next

The next evolution involves:
- Self-improving code quality through feedback loops
- Autonomous infrastructure scaling
- Cross-repository dependency management
- Proactive bug detection and fixing

> The goal isn't to replace developers, but to eliminate the repetitive work that keeps us from solving interesting problems.

This is just the beginning of truly autonomous development workflows.
`
    }
  ]
}