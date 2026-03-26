import { Metadata } from 'next'

interface SEOConfig {
  title: string
  description: string
  keywords?: string[]
  image?: string
  url?: string
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  authors?: string[]
  section?: string
}

export function generateSEOMetadata(config: SEOConfig): Metadata {
  const {
    title,
    description,
    keywords = [],
    image = '/og-image.png',
    url = 'https://guillesalazar.dev',
    type = 'website',
    publishedTime,
    modifiedTime,
    authors = ['Guillermo Salazar'],
    section
  } = config

  const fullTitle = title.includes('Guillermo Salazar') ? title : `${title} | Guillermo Salazar`

  return {
    title: fullTitle,
    description,
    keywords: [...keywords, 'Guillermo Salazar', 'Smart Contracts', 'DeFi', 'AI Development', 'EVM Engineer'].join(', '),
    authors: authors.map(name => ({ name })),
    creator: 'Guillermo Salazar',
    publisher: 'Guillermo Salazar',
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: 'Guillermo Salazar - Smart Contract Engineer',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'en_US',
      type,
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
      ...(authors && { authors }),
      ...(section && { section }),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
      creator: '@guillesalazar',
      site: '@guillesalazar',
    },
    alternates: {
      canonical: url,
    },
    other: {
      'linkedin:owner': 'guillesalazar',
    },
  }
}