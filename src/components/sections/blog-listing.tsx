'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { HoverCard } from '@/components/ui/hover-card'
import { BlogPost } from '@/lib/mdx'

interface BlogListingProps {
  posts: BlogPost[]
}

export function BlogListing({ posts }: BlogListingProps) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  const availableTags = Array.from(new Set(posts.flatMap(p => p.tags)))

  const filteredPosts = selectedTag
    ? posts.filter(post => post.tags.includes(selectedTag))
    : posts

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <section className="pt-32 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Technical <span className="text-gradient">Blog</span>
          </h1>
          <p className="text-xl text-text-muted max-w-3xl mx-auto">
            Deep dives into smart contract development, DeFi protocols, AI-powered development workflows,
            and lessons learned building production blockchain applications.
          </p>
        </motion.div>

        {/* Tag Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => setSelectedTag(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedTag === null
                  ? 'bg-accent text-white shadow-md'
                  : 'bg-surface border border-border text-text-muted hover:bg-border hover:text-text-primary'
              }`}
            >
              All Posts ({posts.length})
            </button>
            {availableTags.map((tag) => {
              const count = posts.filter(post => post.tags.includes(tag)).length
              return (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedTag === tag
                      ? 'bg-accent text-white shadow-md'
                      : 'bg-surface border border-border text-text-muted hover:bg-border hover:text-text-primary'
                  }`}
                >
                  {tag} ({count})
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <HoverCard>
                <Link href={`/blog/${post.slug}`}>
                  <Card className="h-full cursor-pointer">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex flex-wrap gap-1">
                          {post.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="accent" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                          {post.tags.length > 2 && (
                            <Badge variant="default" className="text-xs">
                              +{post.tags.length - 2}
                            </Badge>
                          )}
                        </div>
                      </div>
                      <h3 className="text-lg font-semibold mb-2 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-text-muted text-sm line-clamp-3 mb-4">
                        {post.description}
                      </p>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex justify-between items-center text-xs text-text-muted">
                        <div className="flex items-center gap-2">
                          <span>{post.author.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span>{formatDate(post.publishedAt)}</span>
                          <span>•</span>
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </HoverCard>
            </motion.div>
          ))}
        </div>

        {/* No results */}
        {filteredPosts.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center py-12"
          >
            <h3 className="text-xl font-semibold mb-2">No posts found</h3>
            <p className="text-text-muted">
              No posts match the selected tag. Try selecting a different tag or view all posts.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  )
}