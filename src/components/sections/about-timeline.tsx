'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'

const timeline = [
  {
    period: '2024 - Present',
    role: 'Senior EVM Engineer & AI Workflow Architect',
    description: 'Building autonomous development systems that combine AI agents with formal verification for smart contract development.',
    achievements: ['Deployed 15+ DeFi protocols to mainnet', 'Created AI-powered auditing framework', '50% reduction in development cycles']
  },
  {
    period: '2022 - 2024',
    role: 'Blockchain Security Engineer',
    description: 'Specialized in DeFi protocol security, conducting audits and building security tools for smart contract development.',
    achievements: ['Audited $200M+ TVL protocols', 'Built automated vulnerability scanners', 'Zero security incidents in audited contracts']
  },
  {
    period: '2020 - 2022',
    role: 'Full Stack Engineer',
    description: 'Developed scalable web applications and APIs, focusing on performance optimization and developer tooling.',
    achievements: ['Built systems handling 1M+ daily requests', 'Implemented comprehensive CI/CD pipelines', 'Led team of 5 engineers']
  },
  {
    period: '2018 - 2020',
    role: 'Software Developer',
    description: 'Started journey in software development, specializing in backend systems and database optimization.',
    achievements: ['Optimized queries reducing latency by 70%', 'Migrated legacy systems to microservices', 'Mentored junior developers']
  }
]

export function AboutTimeline() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Career Timeline</h2>
          <p className="text-text-muted text-lg">
            My journey from traditional software development to blockchain and AI
          </p>
        </motion.div>

        <div className="space-y-8">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Timeline line */}
              {index < timeline.length - 1 && (
                <div className="absolute left-6 top-16 w-0.5 h-full bg-border"></div>
              )}
              
              {/* Timeline dot */}
              <div className="absolute left-4 top-6 w-4 h-4 bg-accent rounded-full border-4 border-background"></div>
              
              <Card className="ml-16">
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                    <h3 className="text-lg font-semibold">{item.role}</h3>
                    <span className="text-sm text-text-muted bg-surface px-3 py-1 rounded-full">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-text-muted mb-4">{item.description}</p>
                  <ul className="space-y-1">
                    {item.achievements.map((achievement, i) => (
                      <li key={i} className="text-sm text-text-muted flex items-start">
                        <span className="text-accent mr-2">•</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}