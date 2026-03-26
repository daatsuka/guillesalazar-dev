'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="block">Guillermo</span>
            <span className="block text-gradient">Salazar</span>
          </h1>
          <p className="text-xl md:text-2xl text-text-muted mb-8 max-w-3xl mx-auto">
            Senior EVM engineer who ships smart contracts and automates entire
            dev workflows with AI agents
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg">
              Contact
            </Button>
            <Button variant="secondary" size="lg">
              View Projects
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}