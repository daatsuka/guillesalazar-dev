import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { PageTransition } from '@/components/ui/page-transition'
import { SkipLink } from '@/components/ui/skip-link'

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
})
const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://guillesalazar.dev'),
  title: 'Guillermo Salazar | Software Engineer',
  description:
    'Portfolio of Guillermo Salazar - Software Engineer specializing in web development and modern technologies.',
  keywords: [
    'Guillermo Salazar',
    'Software Engineer',
    'Web Developer',
    'Portfolio',
  ],
  authors: [{ name: 'Guillermo Salazar' }],
  creator: 'Guillermo Salazar',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background text-text-primary smooth-scroll`}
      >
        <SkipLink />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  )
}