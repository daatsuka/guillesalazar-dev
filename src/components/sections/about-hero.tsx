'use client'

import { motion } from 'framer-motion'

export function AboutHero() {
  return (
    <section className="pt-32 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-8">
            About <span className="text-gradient">Me</span>
          </h1>
          <div className="prose prose-lg mx-auto text-text-muted">
            <p className="text-xl leading-relaxed">
              I&apos;m a senior EVM engineer passionate about building the future of decentralized finance. 
              With years of experience shipping production smart contracts, I&apos;ve developed a unique approach 
              that combines rigorous security practices with AI-powered development workflows.
            </p>
            <p className="text-xl leading-relaxed mt-6">
              My focus is on creating robust DeFi protocols while automating the entire development lifecycle—from 
              code generation to testing to deployment. I believe the next generation of blockchain applications 
              will be built by humans and AI working in harmony.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}