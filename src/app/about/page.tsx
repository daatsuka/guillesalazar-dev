import { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/layout/footer'
import { AboutHero } from '@/components/sections/about-hero'
import { AboutSkills } from '@/components/sections/about-skills'
import { AboutTimeline } from '@/components/sections/about-timeline'
import { AboutAIWorkflow } from '@/components/sections/about-ai-workflow'

export const metadata: Metadata = {
  title: 'About | Guillermo Salazar',
  description: 'Learn about Guillermo Salazar - Senior EVM Engineer and AI workflow architect with expertise in DeFi, smart contracts, and autonomous development systems.',
  openGraph: {
    title: 'About Guillermo Salazar',
    description: 'Senior EVM Engineer and AI workflow architect specializing in DeFi protocols and autonomous development systems.',
    type: 'website',
  },
}

// JSON-LD structured data
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Guillermo Salazar',
  jobTitle: 'Senior EVM Engineer',
  description: 'Senior EVM engineer who ships smart contracts and automates entire dev workflows with AI agents',
  knowsAbout: [
    'Solidity',
    'Smart Contracts', 
    'DeFi Protocols',
    'AI Development Workflows',
    'Blockchain Security',
    'TypeScript',
    'Python'
  ],
  sameAs: [
    'https://github.com/guillesalazar',
    'https://twitter.com/guillesalazar'
  ],
  worksFor: {
    '@type': 'Organization',
    name: 'Independent'
  }
}

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen">
        <Navigation />
        <main>
          <AboutHero />
          <AboutSkills />
          <AboutTimeline />
          <AboutAIWorkflow />
        </main>
        <Footer />
      </div>
    </>
  )
}