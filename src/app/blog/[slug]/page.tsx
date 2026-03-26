import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/layout/footer'
import { BlogPost } from '@/components/sections/blog-post'
import { blogPosts } from '@/lib/blog-data'

type Props = {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogPosts.find(p => p.slug === params.slug)
  
  if (!post) {
    return {
      title: 'Blog Post Not Found',
    }
  }

  return {
    title: `${post.title} | Guillermo Salazar Blog`,
    description: post.description,
    keywords: [...post.tags, 'Guillermo Salazar', 'smart contracts', 'blockchain', 'DeFi'],
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      url: `https://guillesalazar.dev/blog/${post.slug}`,
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
    alternates: {
      canonical: `https://guillesalazar.dev/blog/${post.slug}`,
    },
  }
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find(p => p.slug === params.slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main id="main-content">
        <BlogPost post={post} />
      </main>
      <Footer />
    </div>
  )
}