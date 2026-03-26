'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function ResumeViewer() {
  const [viewMode, setViewMode] = useState<'iframe' | 'download'>('iframe')

  // In production, replace with actual resume PDF path
  const resumeUrl = '/resume.pdf'

  return (
    <div className="space-y-6">
      {/* View Options */}
      <div className="flex justify-center gap-4">
        <Button
          variant={viewMode === 'iframe' ? 'primary' : 'secondary'}
          onClick={() => setViewMode('iframe')}
        >
          📄 View Online
        </Button>
        <Button
          variant={viewMode === 'download' ? 'primary' : 'secondary'}
          onClick={() => setViewMode('download')}
        >
          💾 Download PDF
        </Button>
      </div>

      {/* Resume Content */}
      {viewMode === 'iframe' ? (
        <div className="bg-surface border border-border rounded-lg overflow-hidden">
          <iframe
            src={resumeUrl}
            className="w-full h-[800px]"
            title="Guillermo Salazar - Resume"
          />
          <div className="p-4 bg-background border-t border-border">
            <p className="text-sm text-text-muted text-center">
              Having trouble viewing? Try the download option above.
            </p>
          </div>
        </div>
      ) : (
        <div className="text-center bg-surface border border-border rounded-lg p-12">
          <div className="text-6xl mb-4">📄</div>
          <h3 className="text-2xl font-semibold mb-4">Download Resume</h3>
          <p className="text-text-muted mb-8">
            Click below to download the PDF version of Guillermo&apos;s resume.
          </p>
          <a
            href={resumeUrl}
            download="Guillermo_Salazar_Resume.pdf"
            className="inline-block bg-accent text-white px-8 py-4 rounded-lg hover:bg-accent-dark transition-colors font-medium"
          >
            📥 Download Resume PDF
          </a>
        </div>
      )}

      {/* Security Notice */}
      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
        <h4 className="font-medium text-yellow-800 dark:text-yellow-200 mb-2">
          🔒 Security Notice
        </h4>
        <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
          <li>• Your access to this resume has been logged</li>
          <li>• This link expires in 48 hours from approval</li>
          <li>• Please do not share this link with others</li>
        </ul>
      </div>
    </div>
  )
}