import { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { HeroSection } from '@/components/sections/hero'
import { WhatIDoSection } from '@/components/sections/what-i-do'
import { FeaturedProjectsSection } from '@/components/sections/featured-projects'
import { LatestBlogSection } from '@/components/sections/latest-blog'
import { Footer } from '@/components/layout/footer'
import { generateSEOMetadata } from '@/lib/seo'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Guillermo Salazar - Senior EVM Engineer & AI Development Workflow Architect',
  description: 'Senior EVM engineer who ships smart contracts and automates entire dev workflows with AI agents. Specializing in DeFi protocols, blockchain security, and autonomous development systems.',
  keywords: [
    'EVM Engineer',
    'Smart Contract Developer', 
    'DeFi Protocol Development',
    'AI Development Workflows',
    'Blockchain Security',
    'Solidity Expert',
    'Web3 Development',
    'Automated Testing',
    'Smart Contract Audits'
  ],
  url: 'https://guillesalazar.dev',
  type: 'website'
})

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main-content" className="min-h-screen">
        <HeroSection />
        <WhatIDoSection />
        <FeaturedProjectsSection />
        <LatestBlogSection />
      </main>
      <Footer />
    </>
  )
}