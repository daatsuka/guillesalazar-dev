import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/layout/footer'

export default function NotFound() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-32 pb-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-6 text-red-600">
            Invalid Access Token
          </h1>
          <p className="text-xl mb-8">
            The resume access token is invalid or has been revoked.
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