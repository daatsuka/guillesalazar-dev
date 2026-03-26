import { getDocuments, getDocumentSlugs } from 'outstatic/server'

export interface Post {
  title: string
  publishedAt: string
  description: string
  slug: string
  author: {
    name: string
  }
  content: string
  coverImage: string
  tags: string[]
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
    'tags'
  ]) as Post[]
}

export function getPostBySlug(slug: string): Post {
  return getDocuments('posts', [
    'title',
    'publishedAt',
    'description', 
    'slug',
    'author',
    'content',
    'coverImage',
    'tags'
  ]).find((post) => post.slug === slug) as Post
}

export function getAllPostSlugs() {
  return getDocumentSlugs('posts')
}