'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export function LatestBlogSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest Blog Post</h2>
          <p className="text-text-muted text-lg">
            Thoughts on blockchain development and AI automation
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start mb-4">
                <Badge variant="accent">New</Badge>
                <span className="text-sm text-text-muted">March 20, 2024</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">
                Building Autonomous Smart Contract Auditors with GPT-4
              </h3>
              <p className="text-text-muted">
                How I built an AI agent that automatically reviews Solidity code,
                identifies vulnerabilities, and suggests optimizations using formal
                verification techniques combined with large language models.
              </p>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center">
                <div className="flex gap-2">
                  <Badge variant="default">AI</Badge>
                  <Badge variant="default">Security</Badge>
                  <Badge variant="default">Solidity</Badge>
                </div>
                <Button variant="ghost">
                  Read More →
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}