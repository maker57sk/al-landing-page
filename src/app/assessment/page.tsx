'use client'

import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import { Button } from '@/components/Button'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useEffect } from 'react'

export default function AssessmentLanding() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  // Log authentication state to help debug
  useEffect(() => {
    console.log('Auth state:', { user, isLoading, userEmail: user?.email })
  }, [user, isLoading])

  // Use useEffect for redirect to ensure it happens client-side after render
  useEffect(() => {
    if (!isLoading && user) {
      console.log('Redirecting to assessment/start...')
      // Use window.location for a hard navigation instead of router.push
      window.location.href = '/assessment/start'
    }
  }, [user, isLoading])

  return (
    <>
      <PageIntro eyebrow="Free 5-Minute Assessment" title="Unlock Your Business's AI Potential">
        <p>
          Answer a few quick questions about your business to receive your
          personalized AI opportunity report and implementation roadmap.
          This assessment is completely free and takes just 5 minutes to complete.
        </p>
        <div className="mt-4 flex items-center justify-center space-x-4">
          <div className="flex items-center">
            <svg className="h-5 w-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="ml-2 text-sm">100% Free</span>
          </div>
          <div className="flex items-center">
            <svg className="h-5 w-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="ml-2 text-sm">Takes 5 Minutes</span>
          </div>
          <div className="flex items-center">
            <svg className="h-5 w-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="ml-2 text-sm">Personalized Results</span>
          </div>
        </div>
      </PageIntro>

      <Container className="mt-16 md:mt-24">
        <FadeIn>
          <div className="mx-auto max-w-3xl">
            {isLoading ? (
              <div className="flex justify-center items-center min-h-[50vh]">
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
            ) : (
              <div className="bg-white rounded-lg border border-neutral-200 shadow-lg overflow-hidden">
                <div className="p-8">
                  <div className="text-center">
                    <h2 className="text-2xl font-semibold text-neutral-950 mb-4">Sign In Required</h2>
                    <p className="text-neutral-600 mb-8">
                      To access the AI Assessment and receive your personalized report, please sign in or create a free account. This helps us save your assessment results and provide you with a customized roadmap for your business.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-neutral-50 p-6 rounded-lg border border-neutral-200">
                        <h3 className="text-lg font-medium mb-2">Already have an account?</h3>
                        <p className="text-sm text-neutral-600 mb-4">Sign in to continue to the assessment</p>
                        <Link href="/auth/login?next=/assessment/start">
                          <Button>Sign In</Button>
                        </Link>
                      </div>
                      
                      <div className="bg-neutral-50 p-6 rounded-lg border border-neutral-200">
                        <h3 className="text-lg font-medium mb-2">New user?</h3>
                        <p className="text-sm text-neutral-600 mb-4">Create a free account to take the assessment</p>
                        <Link href="/auth/signup?next=/assessment/start">
                          <Button>Create Account</Button>
                        </Link>
                      </div>
                    </div>
                    
                    <div className="mt-8 border-t border-neutral-200 pt-6">
                      <h3 className="text-lg font-medium mb-4">Why do I need to sign in?</h3>
                      <ul className="text-sm text-neutral-700 text-left space-y-3 mb-6">
                        <li className="flex gap-2">
                          <svg className="h-5 w-5 text-green-500 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span><strong>Save your progress:</strong> You can return to your assessment at any time</span>
                        </li>
                        <li className="flex gap-2">
                          <svg className="h-5 w-5 text-green-500 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span><strong>Access your results:</strong> View and download your personalized report anytime</span>
                        </li>
                        <li className="flex gap-2">
                          <svg className="h-5 w-5 text-green-500 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span><strong>Get recommendations:</strong> Receive tailored AI solutions for your business</span>
                        </li>
                      </ul>
                      <p className="text-xs text-neutral-500">We respect your privacy and will never share your information without permission. See our <Link href="/privacy" className="underline">Privacy Policy</Link> for details.</p>
                    </div>
                    
                    {/* Add refresh button for logged in users */}
                    <div className="mt-6 text-sm">
                      <p className="text-neutral-500 mb-2">Already signed in but seeing this page?</p>
                      <button 
                        onClick={() => window.location.reload()}
                        className="text-neutral-800 hover:underline font-medium flex items-center justify-center mx-auto"
                      >
                        <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        Refresh Page
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </FadeIn>
      </Container>
    </>
  )
} 