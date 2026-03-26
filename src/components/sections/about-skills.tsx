'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const skillGroups = [
  {
    title: 'Smart Contracts',
    icon: '🔗',
    skills: ['Solidity', 'Hardhat', 'Foundry', 'OpenZeppelin', 'DeFi Protocols', 'Gas Optimization', 'Security Audits']
  },
  {
    title: 'AI & Automation',
    icon: '🤖',
    skills: ['GPT-4 Integration', 'AI Code Generation', 'Workflow Automation', 'Testing Frameworks', 'CI/CD Pipelines', 'Prompt Engineering']
  },
  {
    title: 'Full Stack',
    icon: '⚡',
    skills: ['TypeScript', 'React', 'Next.js', 'Python', 'Node.js', 'PostgreSQL', 'AWS', 'Docker']
  }
]

export function AboutSkills() {
  return (
    <section className="py-16 px-4 bg-surface">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Skills</h2>
          <p className="text-text-muted text-lg">
            Technologies and frameworks I work with daily
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full">
                <CardHeader>
                  <div className="text-4xl mb-3">{group.icon}</div>
                  <h3 className="text-xl font-semibold">{group.title}</h3>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <Badge key={skill} variant="default">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}