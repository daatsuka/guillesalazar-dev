import { getDocuments, getDocumentSlugs, getDocumentBySlug } from 'outstatic/server'

export interface Post {
  title: string
  publishedAt: string
  description: string
  slug: string
  author: {
    name: string
    picture?: string
  }
  content: string
  coverImage?: string
  tags: string[]
  status: string
}

export function getAllPosts(): Post[] {
  return getDocuments('posts', [
    'title',
    'publishedAt', 
    'description',
    'slug',
    'author',
    'content',
    'coverImage',
    'tags',
    'status'
  ]).filter(post => post.status === 'published') as Post[]
}

export function getPostBySlug(slug: string): Post | undefined {
  const post = getDocumentBySlug('posts', slug, [
    'title',
    'publishedAt',
    'description', 
    'slug',
    'author',
    'content',
    'coverImage',
    'tags',
    'status'
  ]) as Post
  
  if (post?.status === 'published') {
    return post
  }
  return undefined
}

export function getAllPostSlugs() {
  return getDocumentSlugs('posts')
}