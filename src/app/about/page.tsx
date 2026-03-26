import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/layout/footer'
import { AboutPageChat } from '@/components/sections/about-chat'
import { generateSEOMetadata } from '@/lib/seo'

export const metadata = generateSEOMetadata({
  title: 'About | Guillermo Salazar',
  description: 'Learn about Guillermo Salazar - Smart Contract Developer specializing in DeFi protocols and blockchain applications.',
  keywords: ['blockchain developer', 'smart contracts', 'DeFi', 'Solidity', 'Ethereum']
})

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main id="main-content" className="pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-gradient">Guillermo</span>
            </h1>
            <p className="text-xl text-text-muted max-w-3xl mx-auto">
              Smart contract developer and blockchain engineer with expertise in DeFi protocols, 
              prediction markets, and automated trading systems.
            </p>
          </div>

          {/* Interactive Chat Section */}
          <div className="mb-16">
            <AboutPageChat />
          </div>

          {/* Detailed About Content */}
          <div className="prose prose-lg max-w-none space-y-8">
            <div className="bg-surface border border-border rounded-lg p-8">
              <h2 className="text-2xl font-semibold mb-4">Professional Background</h2>
              <p className="text-text-muted mb-6">
                I specialize in building secure, efficient, and user-friendly blockchain applications. 
                My work spans from protocol design to frontend implementation, with a focus on 
                DeFi protocols, prediction markets, and automated trading systems.
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 mt-8">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Core Expertise</h3>
                  <ul className="space-y-2 text-text-muted">
                    <li>• Smart Contract Development (Solidity)</li>
                    <li>• DeFi Protocol Architecture</li>
                    <li>• Prediction Market Systems</li>
                    <li>• MEV-Resistant Trading Systems</li>
                    <li>• Full-Stack dApp Development</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-3">Technical Stack</h3>
                  <ul className="space-y-2 text-text-muted">
                    <li>• Ethereum, Layer 2 Solutions</li>
                    <li>• TypeScript, Python, Rust</li>
                    <li>• React, Next.js, Node.js</li>
                    <li>• PostgreSQL, Redis, Docker</li>
                    <li>• AWS, Vercel, Supabase</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-surface border border-border rounded-lg p-8">
              <h2 className="text-2xl font-semibold mb-4">Approach & Philosophy</h2>
              <p className="text-text-muted">
                I believe in building robust, well-tested systems that prioritize security and user experience. 
                My development process emphasizes thorough testing, comprehensive documentation, and 
                continuous monitoring. I stay current with the latest developments in blockchain technology 
                and DeFi protocols to deliver cutting-edge solutions.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
