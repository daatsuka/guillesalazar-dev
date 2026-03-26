'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

interface ApprovalConfirmationProps {
  token?: string
}

export function ApprovalConfirmation({ token }: ApprovalConfirmationProps) {
  const [isApproving, setIsApproving] = useState(false)
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null)

  if (!token) {
    return (
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4 text-red-600">Invalid Request</h1>
        <p className="text-text-muted">No approval token provided.</p>
      </div>
    )
  }

  const handleApprove = async () => {
    setIsApproving(true)
    
    try {
      const response = await fetch('/api/resume/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token })
      })

      const data = await response.json()
      
      setResult({
        success: response.ok,
        message: data.message || (response.ok ? 'Approval successful' : 'Approval failed')
      })
    } catch (error) {
      setResult({
        success: false,
        message: 'Network error occurred'
      })
    } finally {
      setIsApproving(false)
    }
  }

  if (result) {
    return (
      <div className="text-center">
        <div className={`text-5xl mb-4 ${result.success ? 'text-green-600' : 'text-red-600'}`}>
          {result.success ? '✓' : '✗'}
        </div>
        <h1 className={`text-3xl font-bold mb-4 ${result.success ? 'text-green-600' : 'text-red-600'}`}>
          {result.success ? 'Approved!' : 'Failed'}
        </h1>
        <p className="text-text-muted">{result.message}</p>
      </div>
    )
  }

  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-6">Approve Resume Request</h1>
      <p className="text-text-muted mb-8">
        Click the button below to approve this resume access request and send the access link to the requester.
      </p>
      
      <Button 
        onClick={handleApprove}
        disabled={isApproving}
        size="lg"
        className="px-8"
      >
        {isApproving ? 'Approving...' : 'Approve Request'}
      </Button>
    </div>
  )
}