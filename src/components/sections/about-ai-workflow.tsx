'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function AboutAIWorkflow() {
  return (
    <section className="py-16 px-4 bg-surface">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            AI-Powered <span className="text-gradient">Development Workflow</span>
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            How I leverage AI agents to automate the entire smart contract development lifecycle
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
              <h3 className="text-2xl font-semibold mb-4">The AI Development Stack</h3>
              <p className="text-text-muted">
                I&apos;ve built a comprehensive AI-powered development environment that handles everything from 
                initial code generation to deployment and monitoring. This isn&apos;t just about using Copilot—it&apos;s 
                a complete autonomous development ecosystem.
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-3 flex items-center">
                    <span className="text-2xl mr-2">🎯</span>
                    Autonomous Code Generation
                  </h4>
                  <p className="text-text-muted text-sm mb-2">
                    Custom GPT-4 agents that understand DeFi patterns, security best practices, and gas optimization techniques.
                    They generate complete smart contracts with comprehensive test suites.
                  </p>
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="default">GPT-4</Badge>
                    <Badge variant="default">Custom Prompts</Badge>
                    <Badge variant="default">Pattern Recognition</Badge>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3 flex items-center">
                    <span className="text-2xl mr-2">🔍</span>
                    Automated Security Analysis
                  </h4>
                  <p className="text-text-muted text-sm mb-2">
                    AI-powered static analysis that combines Slither, Mythril, and custom LLM-based vulnerability detection.
                    Catches both common issues and novel attack vectors.
                  </p>
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="default">Slither</Badge>
                    <Badge variant="default">Mythril</Badge>
                    <Badge variant="default">Custom ML Models</Badge>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3 flex items-center">
                    <span className="text-2xl mr-2">🚀</span>
                    Continuous Deployment Pipeline
                  </h4>
                  <p className="text-text-muted text-sm mb-2">
                    GitHub Actions workflows that automatically test, audit, and deploy contracts when all safety checks pass.
                    Includes mainnet deployment with gas optimization and transaction monitoring.
                  </p>
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="default">GitHub Actions</Badge>
                    <Badge variant="default">Hardhat</Badge>
                    <Badge variant="default">Tenderly</Badge>
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <h4 className="font-medium mb-2">Results</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-accent">75%</div>
                      <div className="text-sm text-text-muted">Faster Development</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-accent">0</div>
                      <div className="text-sm text-text-muted">Security Incidents</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-accent">15+</div>
                      <div className="text-sm text-text-muted">Protocols Deployed</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}