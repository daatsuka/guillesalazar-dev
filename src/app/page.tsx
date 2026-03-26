import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tag } from '@/components/ui/tag'

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Hero Section */}
        <section className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gradient">
            Guillermo Salazar
          </h1>
          <p className="text-xl text-text-muted">
            Software Engineer & Web Developer
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <Button variant="primary">Get In Touch</Button>
            <Button variant="secondary">View Projects</Button>
            <Button variant="ghost">Download CV</Button>
          </div>
        </section>

        {/* Design System Showcase */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">Design System Preview</h2>

          {/* Buttons */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-medium">Buttons</h3>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="primary" size="sm">
                  Small
                </Button>
                <Button variant="primary" size="lg">
                  Large
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-medium">Project Card</h3>
                <p className="text-text-muted">A sample project showcase</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-text-muted mb-4">
                  This is an example of how content would look inside a card
                  component with proper spacing and typography.
                </p>
                <div className="flex gap-2 mb-4">
                  <Tag>React</Tag>
                  <Tag>TypeScript</Tag>
                  <Tag>Tailwind</Tag>
                </div>
                <div className="flex justify-between items-center">
                  <Badge variant="accent">Featured</Badge>
                  <Button variant="ghost" size="sm">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="text-lg font-medium">Skills Overview</h3>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium mb-2">Frontend</p>
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="default">React</Badge>
                      <Badge variant="default">Next.js</Badge>
                      <Badge variant="default">TypeScript</Badge>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-2">Styling</p>
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="accent">Tailwind CSS</Badge>
                      <Badge variant="accent">CSS-in-JS</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Typography & Colors */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-medium">Typography & Colors</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Heading 1</h1>
                  <h2 className="text-2xl font-semibold mb-2">Heading 2</h2>
                  <h3 className="text-xl font-medium mb-2">Heading 3</h3>
                  <p className="text-text-primary">Primary text color</p>
                  <p className="text-text-muted">Muted text color</p>
                </div>
                <div className="flex gap-4 items-center">
                  <div className="w-8 h-8 rounded bg-background border border-border"></div>
                  <div className="w-8 h-8 rounded bg-surface border border-border"></div>
                  <div className="w-8 h-8 rounded bg-accent"></div>
                  <div className="w-8 h-8 rounded bg-border"></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  )
}
