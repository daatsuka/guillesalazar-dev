import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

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

// Simple reading time calculator
function calculateReadTime(content: string): string {
  const wordsPerMinute = 200
  const words = content.trim().split(/\s+/).length
  const minutes = Math.ceil(words / wordsPerMinute)
  return `${minutes} min read`
}

export async function getAllPosts(): Promise<BlogPost[]> {
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  try {
    const fileNames = fs.readdirSync(postsDirectory)
    const allPostsData = await Promise.all(
      fileNames
        .filter((name) => name.endsWith('.md'))
        .map(async (fileName) => {
          const slug = fileName.replace(/\.md$/, '')
          return await getPostBySlug(slug)
        })
    )

    return allPostsData
      .filter((post): post is BlogPost => post !== null)
      .sort((a, b) => (new Date(a.publishedAt) > new Date(b.publishedAt) ? -1 : 1))
  } catch {
    return []
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  // First try to find real post
  if (fs.existsSync(postsDirectory)) {
    const fullPath = path.join(postsDirectory, `${slug}.md`)
    
    if (fs.existsSync(fullPath)) {
      try {
        const fileContents = fs.readFileSync(fullPath, 'utf8')
        const { data, content } = matter(fileContents)

        return {
          slug,
          title: data.title || '',
          description: data.description || '',
          publishedAt: data.publishedAt || data.date || '',
          tags: data.tags || [],
          author: data.author || { name: 'Guillermo Salazar' },
          content,
          readTime: calculateReadTime(content),
          coverImage: data.coverImage,
        }
      } catch {
        // Fall through to return null
      }
    }
  }

  return null
}

export async function getPostSlugs(): Promise<string[]> {
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  try {
    const fileNames = fs.readdirSync(postsDirectory)
    return fileNames
      .filter((name) => name.endsWith('.md'))
      .map((fileName) => fileName.replace(/\.md$/, ''))
  } catch {
    return []
  }
}
