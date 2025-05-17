'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { PageIntro } from '@/components/PageIntro'
import Link from 'next/link'

export default function AssessmentErrorPage() {
  const [errorDetails, setErrorDetails] = useState('Unknown error')
  
  useEffect(() => {
    // Get error details from URL parameters if available
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search)
      const details = urlParams.get('details')
      if (details) {
        setErrorDetails(details)
      }
    }
  }, [])
  
  return (
    <>
      <PageIntro eyebrow="Something went wrong" title="Assessment Result Error">
        <p>
          We encountered an error while processing your assessment results. This might be due to a temporary
          system issue or a connection problem with our database.
        </p>
      </PageIntro>

      <Container className="mt-12 md:mt-16">
        <div className="mx-auto max-w-lg">
          <div className="rounded-lg bg-red-50 p-6 border border-red-100">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-red-100 p-2 rounded-full">
                <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-red-800">Error Details</h3>
            </div>
            <p className="text-red-700 mb-6">
              {errorDetails}
            </p>
            
            <div className="space-y-3">
              <p className="text-sm text-neutral-700">
                Here are some things you can try:
              </p>
              <ul className="list-disc pl-5 text-sm text-neutral-700 space-y-1">
                <li>Refresh the page to try again</li>
                <li>Check your internet connection</li>
                <li>Restart your assessment from the beginning</li>
                <li>Try accessing the site again in a few minutes</li>
              </ul>
            </div>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button onClick={() => window.location.href = '/assessment/results'} className="w-full sm:w-auto">
                Try Again
              </Button>
              <Link href="/assessment/start" className="w-full sm:w-auto">
                <Button invert className="w-full">Restart Assessment</Button>
              </Link>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-sm text-neutral-600">
              If this problem persists, please <Link href="/contact" className="text-blue-600 hover:text-blue-800">contact our support team</Link> for assistance.
            </p>
          </div>
        </div>
      </Container>
    </>
  )
} 