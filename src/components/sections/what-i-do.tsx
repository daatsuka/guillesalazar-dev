'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

const services = [
  {
    title: 'Smart Contracts',
    description: 'Production-ready DeFi protocols, token systems, and governance mechanisms built with Solidity and tested rigorously.',
    icon: '🔗'
  },
  {
    title: 'AI Dev Workflow',
    description: 'Automated development pipelines, code generation, and intelligent testing frameworks that accelerate delivery.',
    icon: '🤖'
  },
  {
    title: 'Products',
    description: 'Full-stack applications from concept to deployment, combining Web3 infrastructure with modern UX.',
    icon: '🚀'
  }
]

export function WhatIDoSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What I Do</h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Building the future of decentralized applications with cutting-edge technology
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full">
                <CardHeader>
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-text-muted">{service.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}