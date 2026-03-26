'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import HCaptcha from '@hcaptcha/react-hcaptcha'
import { Button } from '@/components/ui/button'

interface FormData {
  email: string
  reason: string
}

export function ResumeRequestForm() {
  const [formData, setFormData] = useState<FormData>({ email: '', reason: '' })
  const [captchaToken, setCaptchaToken] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!captchaToken) {
      setError('Please complete the captcha verification')
      return
    }

    if (!formData.email) {
      setError('Email is required')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/resume/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          reason: formData.reason,
          captchaToken
        })
      })

      if (response.ok) {
        setSubmitted(true)
      } else {
        const data = await response.json()
        setError(data.error || 'Request failed. Please try again.')
      }
    } catch (err) {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-8"
      >
        <div className="text-green-600 dark:text-green-400 text-5xl mb-4">✓</div>
        <h2 className="text-2xl font-semibold mb-2 text-green-800 dark:text-green-200">
          Request Received
        </h2>
        <p className="text-green-700 dark:text-green-300">
          Thank you for your request. You&apos;ll hear back within 24 hours with access details or follow-up questions.
        </p>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-surface border border-border rounded-lg p-8"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-accent text-text-primary placeholder-text-muted"
            placeholder="your.email@company.com"
          />
        </div>

        <div>
          <label htmlFor="reason" className="block text-sm font-medium text-text-primary mb-2">
            Reason for Request
          </label>
          <textarea
            id="reason"
            rows={3}
            value={formData.reason}
            onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
            className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-accent text-text-primary placeholder-text-muted resize-none"
            placeholder="Brief description of why you need access (job opportunity, collaboration, etc.)"
          />
        </div>

        <div className="flex justify-center">
          <HCaptcha
            sitekey={process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY || 'test-site-key'}
            onVerify={setCaptchaToken}
            onError={() => setError('Captcha verification failed')}
            onExpire={() => setCaptchaToken('')}
          />
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <p className="text-red-700 dark:text-red-300 text-sm">{error}</p>
          </div>
        )}

        <div className="flex justify-center">
          <Button
            type="submit"
            variant="primary"
            disabled={loading || !captchaToken}
            className="px-8 py-3 min-w-[140px]"
          >
            {loading ? 'Submitting...' : 'Request Access'}
          </Button>
        </div>
      </form>

      <div className="mt-6 text-center text-sm text-text-muted">
        <p>Your information will only be used to process your resume request.</p>
        <p>Maximum 3 requests per day per IP address.</p>
      </div>
    </motion.div>
  )
}