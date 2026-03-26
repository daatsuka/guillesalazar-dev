import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export const metadata = {
  title: 'CMS Admin - Content Management Setup | Guillermo Salazar',
  description: 'Content management system setup and configuration for blog management.',
  robots: 'noindex, nofollow',
}

export default function CMSAdminPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main id="main-content" className="pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              CMS <span className="text-gradient">Setup Required</span>
            </h1>
            <p className="text-xl text-text-muted max-w-2xl mx-auto">
              Content Management System configuration is needed to enable blog post creation and editing.
            </p>
          </div>

          <div className="bg-surface rounded-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">⚠️ Current Status</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-red-500">❌</span>
                <div>
                  <strong>Outstatic CMS Integration</strong>
                  <p className="text-text-muted">
                    Compatibility issues with Next.js 14. Build failures prevent deployment.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-yellow-500">⚠️</span>
                <div>
                  <strong>Blog Functionality</strong>
                  <p className="text-text-muted">
                    Blog listing and post pages work with mock data. Ready for CMS integration.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">🔧 Recommended Solutions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-2">Keystatic</h3>
                <p className="text-text-muted text-sm mb-4">
                  TypeScript-first CMS with Next.js 14 native support. Git-based workflow.
                </p>
                <div className="text-xs text-green-500">✅ Next.js 14 Compatible</div>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-2">TinaCMS</h3>
                <p className="text-text-muted text-sm mb-4">
                  Modern Git-based CMS with visual editing. Strong Next.js integration.
                </p>
                <div className="text-xs text-green-500">✅ Active Development</div>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-2">DecapCMS</h3>
                <p className="text-text-muted text-sm mb-4">
                  Mature open-source CMS. Proven track record with static sites.
                </p>
                <div className="text-xs text-green-500">✅ Battle Tested</div>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-2">Simple Markdown</h3>
                <p className="text-text-muted text-sm mb-4">
                  Direct file editing with frontmatter. No additional dependencies.
                </p>
                <div className="text-xs text-green-500">✅ Zero Dependencies</div>
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">📋 Implementation Notes</h2>
            <div className="space-y-3 text-text-muted">
              <p>• Blog listing page is fully functional and ready for CMS integration</p>
              <p>• Mock data structure provides the exact schema needed for any CMS</p>
              <p>• Static site generation works properly for all blog routes</p>
              <p>• Environment variables and configuration structure is prepared</p>
            </div>
          </div>

          <div className="text-center">
            <Button variant="primary" asChild>
              <Link href="/blog">
                View Blog (Mock Data)
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}