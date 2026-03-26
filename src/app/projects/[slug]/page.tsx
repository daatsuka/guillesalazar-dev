import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/layout/footer'
import { ProjectDetail } from '@/components/sections/project-detail'
import { projects } from '@/lib/projects-data'

type Props = {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projects.find(p => p.slug === params.slug)
  
  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }

  return {
    title: `${project.name} - ${project.description}`,
    description: `${project.fullDescription} Built by Guillermo Salazar using ${project.tech.join(', ')}.`,
    keywords: [...project.tech, 'blockchain', 'smart contracts', 'DeFi', 'Guillermo Salazar', project.name.toLowerCase().replace(/\s+/g, ' ')],
    openGraph: {
      title: `${project.name} by Guillermo Salazar`,
      description: project.description,
      type: 'article',
      url: `https://guillesalazar.dev/projects/${project.slug}`,
      publishedTime: '2024-01-01', // Could be dynamic from project data
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.name} by Guillermo Salazar`,
      description: project.description,
    },
    alternates: {
      canonical: `https://guillesalazar.dev/projects/${project.slug}`,
    },
  }
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export default function ProjectDetailPage({ params }: Props) {
  const project = projects.find(p => p.slug === params.slug)

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <ProjectDetail project={project} />
      </main>
      <Footer />
    </div>
  )
}