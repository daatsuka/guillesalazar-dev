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
    title: `${project.name} | Guillermo Salazar Projects`,
    description: project.description,
    keywords: [...project.tech, 'blockchain', 'smart contracts', 'DeFi'],
    openGraph: {
      title: project.name,
      description: project.description,
      type: 'article',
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