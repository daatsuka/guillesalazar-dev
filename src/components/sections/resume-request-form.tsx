'use client'

import { useState } from 'react'
import HCaptcha from '@hcaptcha/react-hcaptcha'
import { Button } from '@/components/ui/button'

export function ResumeRequestForm() {
  const [email, setEmail] = useState('')
  const [reason, setReason] = useState('')
  const [captchaToken, setCaptchaToken] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!captchaToken) {
      setError('Please complete the captcha verification')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/resume/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, reason, captchaToken })
      })

      if (response.ok) {
        setSubmitted(true)
      } else {
        const data = await response.json()
        setError(data.error || 'Request failed')
      }
    } catch {
      setError('Network error')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="text-center bg-green-50 dark:bg-green-900/20 border border-green-200 rounded-lg p-8">
        <div className="text-green-600 text-5xl mb-4">✓</div>
        <h2 className="text-2xl font-semibold mb-2">Request Received</h2>
        <p>You&apos;ll hear back within 24h with access details.</p>
      </div>
    )
  }

  return (
    <div className="bg-surface border border-border rounded-lg p-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Email Address *</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-accent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Reason for Request</label>
          <textarea
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full px-4 py-3 bg-background border border-border rounded-lg resize-none"
            placeholder="Brief description (job opportunity, collaboration, etc.)"
          />
        </div>

        <div className="flex justify-center">
          <HCaptcha
            sitekey={process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY || 'test-key'}
            onVerify={setCaptchaToken}
            onExpire={() => setCaptchaToken('')}
          />
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        <div className="flex justify-center">
          <Button type="submit" disabled={loading || !captchaToken}>
            {loading ? 'Submitting...' : 'Request Access'}
          </Button>
        </div>
      </form>
    </div>
  )
}