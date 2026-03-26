import { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/layout/footer'
import { ProjectsListing } from '@/components/sections/projects-listing'
import { generateSEOMetadata } from '@/lib/seo'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Projects - DeFi Protocols & AI Development Tools by Guillermo Salazar',
  description: 'Explore innovative projects by Guillermo Salazar: DeFi protocols, AI-powered trading bots, smart contract automation systems, and blockchain security tools. Production-ready applications with comprehensive testing.',
  keywords: [
    'DeFi Protocol Development',
    'AI Trading Bots',
    'Smart Contract Projects',
    'Blockchain Automation',
    'Prediction Market Bot',
    'GitHub Actions Orchestrator',
    'AI Development Workflow',
    'Web3 Portfolio',
    'Solidity Projects',
    'Python Blockchain Tools'
  ],
  url: 'https://guillesalazar.dev/projects',
  type: 'website'
})

export default function ProjectsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <ProjectsListing />
      </main>
      <Footer />
    </div>
  )
}