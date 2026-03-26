'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote'
import { mdxComponents } from '@/components/mdx/mdx-components'

interface BlogPost {
  slug: string
  title: string
  description: string
  publishedAt: string
  tags: string[]
  author: { name: string; picture?: string }
  readTime: string
  coverImage?: string
}

interface BlogPostContentProps {
  post: BlogPost
  mdxSource: MDXRemoteSerializeResult
  relatedPosts?: BlogPost[]
}

export function BlogPostContent({ post, mdxSource, relatedPosts }: BlogPostContentProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long', 
      day: 'numeric'
    })
  }

  return (
    <article className="pt-32 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button variant="ghost" asChild>
            <Link href="/blog">← Back to Blog</Link>
          </Button>
        </motion.div>

        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="accent">{tag}</Badge>
            ))}
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>
          <p className="text-xl text-text-muted mb-6">{post.description}</p>
          
          <div className="flex items-center gap-4 text-sm text-text-muted">
            <span>By {post.author.name}</span>
            <span>•</span>
            <span>{formatDate(post.publishedAt)}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="prose prose-lg max-w-none mb-12"
        >
          <MDXRemote {...mdxSource} components={mdxComponents} />
        </motion.div>

        {relatedPosts && relatedPosts.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-16 pt-8 border-t border-border"
          >
            <h2 className="text-2xl font-semibold mb-6">Related Posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.slice(0, 3).map((relatedPost) => (
                <Link key={relatedPost.slug} href={`/blog/${relatedPost.slug}`}>
                  <div className="bg-surface rounded-lg p-6 hover:bg-border transition-colors">
                    <h3 className="font-semibold mb-2 line-clamp-2">{relatedPost.title}</h3>
                    <p className="text-text-muted text-sm line-clamp-2 mb-3">{relatedPost.description}</p>
                    <div className="text-xs text-text-muted">{relatedPost.readTime}</div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </article>
  )
}
