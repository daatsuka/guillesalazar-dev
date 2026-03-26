import { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/layout/footer'
import { ContactForm } from '@/components/sections/contact-form'

export const metadata: Metadata = {
  title: 'Contact | Guillermo Salazar',
  description: 'Get in touch with Guillermo Salazar for smart contract development, DeFi consulting, or AI development workflow projects.',
  keywords: ['contact', 'smart contract developer', 'DeFi consultant', 'AI development', 'blockchain consulting'],
  openGraph: {
    title: 'Contact Guillermo Salazar',
    description: 'Get in touch for smart contract development, DeFi consulting, or AI development workflow projects.',
    type: 'website',
  },
}

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}