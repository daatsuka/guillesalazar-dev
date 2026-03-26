// Outstatic CSS has compatibility issues with Tailwind @layer directives
// Using without CSS import for now - styles may be limited
import { Outstatic } from 'outstatic'
import { OstClient } from 'outstatic/client'

export default async function Page({
  params,
}: {
  params: { ost?: string[] }
}) {
  try {
    const ostData = await Outstatic()
    return <OstClient ostData={ostData} params={params} />
  } catch (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-text-primary">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Outstatic CMS Setup Required</h1>
          <p className="text-text-muted mb-4">
            Please configure OUTSTATIC_API_KEY in your environment variables.
          </p>
          <p className="text-sm text-text-muted">
            Visit <a href="https://outstatic.com" className="text-accent underline">outstatic.com</a> to get your API key.
          </p>
        </div>
      </div>
    )
  }
}