'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { useAuth } from '@/contexts/AuthContext'

export default function LoginPage() {
  const { signInWithGoogle, signInWithMicrosoft, isLoading } = useAuth()
  const [authLoading, setAuthLoading] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const next = searchParams.get('next') || '/'

  const handleGoogleLogin = async () => {
    setAuthLoading(true)
    await signInWithGoogle()
    // Note: The actual redirect happens in the callback page
  }

  const handleMicrosoftLogin = async () => {
    setAuthLoading(true)
    await signInWithMicrosoft()
    // Note: The actual redirect happens in the callback page
  }

  return (
    <Container className="mt-16 md:mt-24">
      <FadeIn>
        <div className="mx-auto max-w-md">
          <div className="text-center">
            <h1 className="text-3xl font-semibold text-neutral-950">Sign In</h1>
            <p className="mt-2 text-lg text-neutral-600">
              Sign in to your account to access exclusive features and personalized content.
            </p>
          </div>

          <div className="mt-10">
            <div className="space-y-4">
              <button
                onClick={handleGoogleLogin}
                disabled={authLoading || isLoading}
                className="flex w-full items-center justify-center gap-3 rounded-md bg-white px-3 py-2 text-sm font-semibold text-neutral-900 shadow-sm ring-1 ring-inset ring-neutral-300 hover:bg-neutral-50 disabled:opacity-70"
              >
                <svg className="h-5 w-5" aria-hidden="true" viewBox="0 0 24 24">
                  <path
                    d="M12.0003 4.75C13.7703 4.75 15.3553 5.36002 16.6053 6.54998L20.0303 3.125C17.9502 1.19 15.2353 0 12.0003 0C7.31028 0 3.25527 2.69 1.28027 6.60998L5.27028 9.70498C6.21525 6.86002 8.87028 4.75 12.0003 4.75Z"
                    fill="#EA4335"
                  />
                  <path
                    d="M23.49 12.275C23.49 11.49 23.415 10.73 23.3 10H12V14.51H18.47C18.18 15.99 17.34 17.25 16.08 18.1L19.945 21.1C22.2 19.01 23.49 15.92 23.49 12.275Z"
                    fill="#4285F4"
                  />
                  <path
                    d="M5.26498 14.2949C5.02498 13.5699 4.88501 12.7999 4.88501 11.9999C4.88501 11.1999 5.01998 10.4299 5.26498 9.7049L1.275 6.60986C0.46 8.22986 0 10.0599 0 11.9999C0 13.9399 0.46 15.7699 1.28 17.3899L5.26498 14.2949Z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12.0004 24.0001C15.2404 24.0001 17.9654 22.935 19.9454 21.095L16.0804 18.095C15.0054 18.82 13.6204 19.25 12.0004 19.25C8.8704 19.25 6.2104 17.14 5.2654 14.295L1.27539 17.39C3.25539 21.31 7.3104 24.0001 12.0004 24.0001Z"
                    fill="#34A853"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>

              <button
                onClick={handleMicrosoftLogin}
                disabled={authLoading || isLoading}
                className="flex w-full items-center justify-center gap-3 rounded-md bg-white px-3 py-2 text-sm font-semibold text-neutral-900 shadow-sm ring-1 ring-inset ring-neutral-300 hover:bg-neutral-50 disabled:opacity-70"
              >
                <svg className="h-5 w-5" aria-hidden="true" viewBox="0 0 24 24">
                  <path
                    d="M11.4008 2H2.4V11H11.4008V2Z"
                    fill="#F25022"
                  />
                  <path
                    d="M11.4008 13H2.4V22H11.4008V13Z"
                    fill="#00A4EF"
                  />
                  <path
                    d="M21.4004 2H12.4004V11H21.4004V2Z"
                    fill="#7FBA00"
                  />
                  <path
                    d="M21.4004 13H12.4004V22H21.4004V13Z"
                    fill="#FFB900"
                  />
                </svg>
                <span>Continue with Microsoft</span>
              </button>
            </div>
          </div>

          <p className="mt-10 text-center text-sm text-neutral-500">
            By continuing, you agree to our{' '}
            <Link href="/terms" className="font-medium text-neutral-800 hover:underline">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="/privacy" className="font-medium text-neutral-800 hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </FadeIn>
    </Container>
  )
} 