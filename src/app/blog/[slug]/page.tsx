import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { serialize } from 'next-mdx-remote/serialize'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/layout/footer'
import { BlogPostContent } from '@/components/sections/blog-post-content'
import { getAllPosts, getPostBySlug } from '@/lib/mdx'
import { generateSEOMetadata } from '@/lib/seo'

type Props = {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPostBySlug(params.slug)
  
  if (!post) {
    return {
      title: 'Blog Post Not Found',
    }
  }

  return generateSEOMetadata({
    title: `${post.title} | Guillermo Salazar Blog`,
    description: post.description,
    keywords: [...post.tags, 'Guillermo Salazar', 'smart contracts', 'blockchain', 'DeFi', 'AI development'],
    url: `https://guillesalazar.dev/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.publishedAt,
    authors: [post.author.name],
    image: post.coverImage,
  })
}

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getPostBySlug(params.slug)

  if (!post) {
    notFound()
  }

  // Serialize MDX content
  const mdxSource = await serialize(post.content)

  // Get related posts (same tags)
  const allPosts = await getAllPosts()
  const relatedPosts = allPosts
    .filter((p) => 
      p.slug !== post.slug && 
      p.tags.some((tag) => post.tags.includes(tag))
    )
    .slice(0, 3)

  return (
    <div className="min-h-screen">
      <Navigation />
      <main id="main-content">
        <BlogPostContent 
          post={post} 
          mdxSource={mdxSource}
          relatedPosts={relatedPosts}
        />
      </main>
      <Footer />
    </div>
  )
}