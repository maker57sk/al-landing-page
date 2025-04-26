'use client'

import Link from 'next/link'
import { Button } from '@/components/Button'

export default function AuthErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50">
      <div className="max-w-md w-full text-center p-8">
        <div className="mb-6">
          <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-red-100">
            <svg className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        </div>
        <h2 className="text-2xl font-semibold text-neutral-950 mb-2">Authentication Error</h2>
        <p className="text-neutral-600 mb-8">
          We encountered a problem while trying to authenticate your account. This could be due to an expired session, 
          network issues, or an authentication configuration problem.
        </p>
        <div className="flex flex-col space-y-4">
          <Link href="/auth/login">
            <Button className="w-full">Try Again</Button>
          </Link>
          <Link href="/">
            <Button className="w-full" invert>Return to Home</Button>
          </Link>
        </div>
      </div>
    </div>
  )
} 