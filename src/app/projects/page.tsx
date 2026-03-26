import { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/layout/footer'
import { ProjectsListing } from '@/components/sections/projects-listing'

export const metadata: Metadata = {
  title: 'Projects | Guillermo Salazar',
  description: 'Explore projects by Guillermo Salazar including DeFi protocols, AI development tools, and smart contract automation systems.',
  keywords: ['DeFi projects', 'smart contracts', 'AI development', 'blockchain projects', 'Solidity', 'Python'],
  openGraph: {
    title: 'Projects by Guillermo Salazar',
    description: 'DeFi protocols, AI development tools, and smart contract automation systems built with cutting-edge technology.',
    type: 'website',
  },
}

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