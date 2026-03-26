import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/layout/footer' 
import { ResumeRequestForm } from '@/components/sections/resume-request-form'
import { generateSEOMetadata } from '@/lib/seo'

export const metadata = generateSEOMetadata({
  title: 'Request Resume Access | Guillermo Salazar',
  description: 'Request access to view Guillermo Salazar\'s resume and professional background.',
  keywords: ['resume', 'CV', 'Guillermo Salazar', 'smart contracts', 'blockchain developer']
})

export default function ResumePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main id="main-content" className="pt-32 pb-16 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Request <span className="text-gradient">Resume Access</span>
            </h1>
            <p className="text-xl text-text-muted">
              My resume contains sensitive information. Please provide your email and reason for requesting access.
            </p>
          </div>
          
          <ResumeRequestForm />
        </div>
      </main>
      <Footer />
    </div>
  )
}