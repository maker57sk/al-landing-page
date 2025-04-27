'use client'

import { useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'

function CallbackContent() {
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    // Handle the OAuth callback
    async function handleAuthCallback() {
      // Get code and next URL from query parameters
      const code = searchParams.get('code')
      const next = searchParams.get('next') || '/'

      if (code) {
        try {
          // Exchange code for session
          await supabase.auth.exchangeCodeForSession(code)
          console.log('Authentication successful')
          
          // Redirect with a force reload to ensure fresh state
          // Use window.location for a hard navigation instead of router.push
          console.log('Redirecting to:', next)
          window.location.href = next
        } catch (error) {
          console.error('Error exchanging code for session:', error)
          router.push('/auth/error')
        }
      }
    }

    handleAuthCallback()
  }, [searchParams, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50">
      <div className="text-center p-8">
        <div className="mb-4">
          <div className="relative h-12 w-12 mx-auto animate-spin">
            <div className="absolute h-full w-full rounded-full border-4 border-gray-200"></div>
            <div className="absolute h-full w-full rounded-full border-4 border-neutral-950 border-t-transparent"></div>
          </div>
        </div>
        <h2 className="text-lg font-semibold text-neutral-950">Completing authentication...</h2>
        <p className="text-neutral-600">Please wait while we log you in.</p>
      </div>
    </div>
  )
}

// Loading fallback for the Suspense boundary
function CallbackLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50">
      <div className="text-center p-8">
        <div className="mb-4">
          <div className="relative h-12 w-12 mx-auto animate-spin">
            <div className="absolute h-full w-full rounded-full border-4 border-gray-200"></div>
            <div className="absolute h-full w-full rounded-full border-4 border-neutral-950 border-t-transparent"></div>
          </div>
        </div>
        <h2 className="text-lg font-semibold text-neutral-950">Loading...</h2>
        <p className="text-neutral-600">Please wait.</p>
      </div>
    </div>
  )
}

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={<CallbackLoading />}>
      <CallbackContent />
    </Suspense>
  )
} 