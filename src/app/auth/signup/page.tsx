'use client'

import { Suspense } from 'react'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { useAuth } from '@/contexts/AuthContext'
import { AuthCard } from '@/components/AuthCard'

function SignupContent() {
  const { isLoading } = useAuth()

  // If still loading auth state, show loading spinner
  if (isLoading) {
    return (
      <Container className="mt-16 md:mt-24">
        <FadeIn>
          <div className="mx-auto max-w-md flex justify-center items-center min-h-[50vh]">
            <div className="text-center">
              <div className="mb-4">
                <div className="relative h-12 w-12 mx-auto animate-spin">
                  <div className="absolute h-full w-full rounded-full border-4 border-gray-200"></div>
                  <div className="absolute h-full w-full rounded-full border-4 border-neutral-950 border-t-transparent"></div>
                </div>
              </div>
              <h2 className="text-lg font-semibold text-neutral-950">Loading...</h2>
            </div>
          </div>
        </FadeIn>
      </Container>
    )
  }

  return (
    <Container className="mt-16 md:mt-24">
      <FadeIn>
        <AuthCard defaultMode="signup" />
      </FadeIn>
    </Container>
  )
}

// Loading fallback for the Suspense boundary
function SignupLoading() {
  return (
    <Container className="mt-16 md:mt-24">
      <FadeIn>
        <div className="mx-auto max-w-md flex justify-center items-center min-h-[50vh]">
          <div className="text-center">
            <div className="mb-4">
              <div className="relative h-12 w-12 mx-auto animate-spin">
                <div className="absolute h-full w-full rounded-full border-4 border-gray-200"></div>
                <div className="absolute h-full w-full rounded-full border-4 border-neutral-950 border-t-transparent"></div>
              </div>
            </div>
            <h2 className="text-lg font-semibold text-neutral-950">Loading...</h2>
          </div>
        </div>
      </FadeIn>
    </Container>
  )
}

export default function SignupPage() {
  return (
    <Suspense fallback={<SignupLoading />}>
      <SignupContent />
    </Suspense>
  )
} 