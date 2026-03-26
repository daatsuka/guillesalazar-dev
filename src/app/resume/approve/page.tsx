import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/layout/footer'
import { ApprovalConfirmation } from '@/components/sections/approval-confirmation'
import { generateSEOMetadata } from '@/lib/seo'

export const metadata = {
  ...generateSEOMetadata({
    title: 'Approve Resume Request | Guillermo Salazar',
    description: 'Resume request approval confirmation'
  }),
  robots: 'noindex, nofollow'
}

export default function ApprovalPage({
  searchParams
}: {
  searchParams: { token?: string }
}) {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-32 pb-16 px-4">
        <div className="max-w-2xl mx-auto">
          <ApprovalConfirmation token={searchParams.token} />
        </div>
      </main>
      <Footer />
    </div>
  )
}