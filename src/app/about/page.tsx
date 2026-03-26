import { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/layout/footer'
import { AboutHero } from '@/components/sections/about-hero'
import { AboutSkills } from '@/components/sections/about-skills'
import { AboutTimeline } from '@/components/sections/about-timeline'
import { AboutAIWorkflow } from '@/components/sections/about-ai-workflow'
import { generateSEOMetadata } from '@/lib/seo'

export const metadata: Metadata = generateSEOMetadata({
  title: 'About Guillermo Salazar - Senior EVM Engineer & AI Architect',
  description: 'Learn about Guillermo Salazar - Senior EVM Engineer and AI workflow architect with expertise in DeFi protocols, smart contract security, and autonomous development systems. Career journey from traditional software to blockchain and AI.',
  keywords: [
    'About Guillermo Salazar',
    'EVM Engineer Background',
    'Smart Contract Developer Experience', 
    'DeFi Protocol Architect',
    'AI Development Workflow',
    'Blockchain Security Expert',
    'Career Timeline',
    'Technical Skills',
    'Autonomous Development'
  ],
  url: 'https://guillesalazar.dev/about',
  type: 'website'
})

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