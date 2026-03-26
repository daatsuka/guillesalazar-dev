import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/layout/footer'
import { ResumeViewer } from '@/components/sections/resume-viewer'
import { supabaseAdmin } from '@/lib/supabase'
import { notFound } from 'next/navigation'
import { generateSEOMetadata } from '@/lib/seo'

export const metadata = {
  ...generateSEOMetadata({
    title: 'Resume Access | Guillermo Salazar',
    description: 'Secure resume access page'
  }),
  robots: 'noindex, nofollow'
}

async function getResumeRequest(token: string) {
  try {
    const { data, error } = await supabaseAdmin
      .from('resume_requests')
      .select('*')
      .eq('token', token)
      .eq('approved', true)
      .single()

    if (error || !data) return null

    // Check if token has expired
    const now = new Date()
    const expiresAt = new Date(data.expires_at)
    
    if (now > expiresAt) {
      return { ...data, expired: true }
    }

    return data
  } catch {
    return null
  }
}

async function markAsViewed(id: string) {
  try {
    await supabaseAdmin
      .from('resume_requests')
      .update({ viewed_at: new Date().toISOString() })
      .eq('id', id)
  } catch (error) {
    console.error('Failed to mark as viewed:', error)
  }
}

export default async function ResumeAccessPage({ 
  params 
}: { 
  params: { token: string } 
}) {
  const request = await getResumeRequest(params.token)

  if (!request) {
    notFound()
  }

  if (request.expired) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <main className="pt-32 pb-16 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6 text-red-600">
              Access Expired
            </h1>
            <p className="text-xl mb-8">
              This resume access link has expired. Links are valid for 48 hours.
            </p>
            <a 
              href="/resume" 
              className="inline-block bg-accent text-white px-6 py-3 rounded-lg hover:bg-accent-dark transition-colors"
            >
              Request New Access
            </a>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  // Mark as viewed on first access
  if (!request.viewed_at) {
    await markAsViewed(request.id)
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">
              Resume Access Granted
            </h1>
            <p className="text-text-muted">
              Requested by: {request.email} • 
              Expires: {new Date(request.expires_at).toLocaleString()}
            </p>
          </div>
          
          <ResumeViewer />
        </div>
      </main>
      <Footer />
    </div>
  )
}