import { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/layout/footer'
import { BlogListing } from '@/components/sections/blog-listing'
import { generateSEOMetadata } from '@/lib/seo'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Blog - Smart Contract Development & AI Workflows by Guillermo Salazar',
  description: 'Technical blog covering smart contract development, DeFi protocols, AI development workflows, security audits, and blockchain engineering insights by Guillermo Salazar.',
  keywords: [
    'Smart Contract Blog',
    'DeFi Development',
    'Solidity Tutorials',
    'AI Development Workflows',
    'Blockchain Security',
    'EVM Engineering',
    'Web3 Development Blog',
    'Smart Contract Audits',
    'DeFi Protocol Design'
  ],
  url: 'https://guillesalazar.dev/blog',
  type: 'website'
})

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main id="main-content">
        <BlogListing />
      </main>
      <Footer />
    </div>
  )
}