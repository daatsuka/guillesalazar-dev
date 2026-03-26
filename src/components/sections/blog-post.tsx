'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { BlogPost as BlogPostType } from '@/lib/blog-data'

interface BlogPostProps {
  post: BlogPostType
}

export function BlogPost({ post }: BlogPostProps) {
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
        {/* Back to blog */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Button variant="ghost" asChild>
            <Link href="/blog">
              ← Back to Blog
            </Link>
          </Button>
        </motion.div>

        {/* Article Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="accent">
                {tag}
              </Badge>
            ))}
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {post.title}
          </h1>
          
          <p className="text-xl text-text-muted mb-6">
            {post.description}
          </p>
          
          <div className="flex items-center gap-4 text-sm text-text-muted">
            <span>By {post.author.name}</span>
            <span>•</span>
            <span>{formatDate(post.publishedAt)}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
        </motion.header>

        {/* Article Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="prose prose-lg max-w-none"
        >
          <div className="text-text-muted leading-relaxed space-y-6">
            <p>
              This is a placeholder for the full blog post content. In a real implementation,
              this would be loaded from the CMS (Outstatic) and rendered as MDX content with
              syntax highlighting, code blocks, and rich formatting.
            </p>
            
            <h2 className="text-2xl font-semibold text-text-primary mt-8 mb-4">
              Key Topics Covered
            </h2>
            
            <ul className="list-disc list-inside space-y-2">
              <li>Smart contract development best practices</li>
              <li>AI-powered development workflows</li>
              <li>DeFi protocol architecture</li>
              <li>Security auditing techniques</li>
              <li>Gas optimization strategies</li>
            </ul>
            
            <blockquote className="border-l-4 border-accent pl-6 py-4 bg-surface rounded-r-lg my-8">
              <p className="text-text-primary italic">
                &ldquo;The future of smart contract development lies in the seamless integration
                of AI tools with formal verification methods.&rdquo;
              </p>
            </blockquote>
            
            <h2 className="text-2xl font-semibold text-text-primary mt-8 mb-4">
              Implementation Details
            </h2>
            
            <p>
              The technical implementation involves multiple layers of validation and
              automation. Each component is designed to work independently while
              contributing to the overall system reliability.
            </p>
            
            <div className="bg-surface rounded-lg p-6 my-8">
              <h3 className="text-lg font-medium text-text-primary mb-3">
                Code Example
              </h3>
              <pre className="bg-background rounded p-4 overflow-x-auto text-sm">
                <code>
{`// Example smart contract function
function transfer(address to, uint256 amount) external {
    require(balanceOf[msg.sender] >= amount, "Insufficient balance");
    balanceOf[msg.sender] -= amount;
    balanceOf[to] += amount;
    emit Transfer(msg.sender, to, amount);
}`}
                </code>
              </pre>
            </div>
            
            <p>
              This is just the beginning of what&apos;s possible when we combine traditional
              software engineering practices with blockchain-specific requirements and
              AI-assisted development workflows.
            </p>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 pt-8 border-t border-border"
        >
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">
              Want to discuss this article?
            </h3>
            <p className="text-text-muted mb-6">
              I&apos;d love to hear your thoughts on smart contract development and AI workflows.
            </p>
            <Button variant="primary" asChild>
              <Link href="/contact">
                Get in Touch
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </article>
  )
}