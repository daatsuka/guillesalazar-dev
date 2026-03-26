import { Navigation } from '@/components/navigation'
import { HeroSection } from '@/components/sections/hero'
import { WhatIDoSection } from '@/components/sections/what-i-do'
import { FeaturedProjectsSection } from '@/components/sections/featured-projects'
import { LatestBlogSection } from '@/components/sections/latest-blog'
import { Footer } from '@/components/layout/footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <WhatIDoSection />
      <FeaturedProjectsSection />
      <LatestBlogSection />
      <Footer />
    </main>
  )
}