'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { HoverCard } from '@/components/ui/hover-card'

const projects = [
  {
    title: 'DeFi Yield Protocol',
    description: 'Automated yield farming protocol with gas optimization and MEV protection. Deployed on Ethereum mainnet.',
    tech: ['Solidity', 'Hardhat', 'React'],
    status: 'Live'
  },
  {
    title: 'AI Code Agent',
    description: 'Autonomous development agent that writes, tests, and deploys smart contracts using GPT-4 and formal verification.',
    tech: ['Python', 'AI', 'Slither'],
    status: 'Beta'
  },
  {
    title: 'Cross-chain Bridge',
    description: 'Secure asset bridge between Ethereum and L2s with automated liquidity management and fraud proofs.',
    tech: ['Solidity', 'Go', 'TypeScript'],
    status: 'Development'
  }
]

export function FeaturedProjectsSection() {
  return (
    <section className="py-24 px-4 bg-surface">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-text-muted text-lg">
            Recent work in DeFi, AI tooling, and blockchain infrastructure
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <HoverCard>
                <Card className="h-full">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold">{project.title}</h3>
                    <Badge variant={project.status === 'Live' ? 'accent' : 'default'}>
                      {project.status}
                    </Badge>
                  </div>
                  <p className="text-text-muted text-sm">{project.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="default">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="ghost" size="sm" className="w-full">
                    View Details
                  </Button>
                </CardContent>
              </Card>
              </HoverCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}