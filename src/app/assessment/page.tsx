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

  // Use useEffect for redirect to ensure it happens client-side after render
  useEffect(() => {
    if (!isLoading && user) {
      window.location.href = '/assessment/start'
    }
  }, [user, isLoading])

  return (
    <>
      <PageIntro eyebrow="Free 5-Minute Assessment" title="Unlock Your Business's AI Potential">
        <p className="max-w-2xl mx-auto text-lg">
          Answer a few quick questions about your business to receive your
          personalized AI opportunity report and implementation roadmap.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <div className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm">
            <svg className="h-5 w-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="ml-2 font-medium">100% Free</span>
          </div>
          <div className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm">
            <svg className="h-5 w-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="ml-2 font-medium">Takes 5 Minutes</span>
          </div>
          <div className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm">
            <svg className="h-5 w-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="ml-2 font-medium">Personalized Results</span>
          </div>
        </div>
      </PageIntro>

      <Container className="mt-16 md:mt-24 pb-16">
        <FadeIn>
          <div className="mx-auto max-w-3xl">
            {isLoading ? (
              <div className="flex justify-center items-center min-h-[40vh]">
                <div className="text-center">
                  <div className="mb-4">
                    <div className="relative h-14 w-14 mx-auto animate-spin">
                      <div className="absolute h-full w-full rounded-full border-4 border-gray-200"></div>
                      <div className="absolute h-full w-full rounded-full border-4 border-neutral-950 border-t-transparent"></div>
                    </div>
                  </div>
                  <h2 className="text-xl font-semibold text-neutral-900">Checking account status...</h2>
                  <p className="text-neutral-500 mt-2">This will only take a moment</p>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-neutral-200 shadow-lg overflow-hidden">
                <div className="relative p-8 sm:p-10">
                  <div className="text-center">
                    <div className="mx-auto h-16 w-16 bg-neutral-100 text-neutral-900 rounded-full flex items-center justify-center mb-6">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                      </svg>
                    </div>

                    <h2 className="text-3xl font-bold text-neutral-900 mb-4">Sign In Required</h2>
                    <p className="text-neutral-600 mb-10 max-w-lg mx-auto">
                      To access the AI Assessment and receive your personalized report, please sign in or create a free account.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                      <div className="bg-neutral-50 p-8 rounded-xl border border-neutral-200 shadow-sm hover:shadow-md transition-shadow duration-300">
                        <div className="mb-6">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-neutral-900 mx-auto mb-3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
                          </svg>
                        </div>
                        <h3 className="text-xl font-semibold mb-3">Already have an account?</h3>
                        <p className="text-neutral-600 mb-6">Sign in to continue to the assessment</p>
                        <Link href="/auth/login?next=/assessment/start" className="w-full block">
                          <Button className="w-full">Sign In</Button>
                        </Link>
                      </div>
                      
                      <div className="bg-neutral-50 p-8 rounded-xl border border-neutral-200 shadow-sm hover:shadow-md transition-shadow duration-300">
                        <div className="mb-6">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-neutral-900 mx-auto mb-3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z" />
                          </svg>
                        </div>
                        <h3 className="text-xl font-semibold mb-3">New user?</h3>
                        <p className="text-neutral-600 mb-6">Create a free account to take the assessment</p>
                        <Link href="/auth/signup?next=/assessment/start" className="w-full block">
                          <Button className="w-full">Create Account</Button>
                        </Link>
                      </div>
                    </div>
                    
                    <div className="mt-10 border-t border-neutral-200 pt-8 max-w-2xl mx-auto">
                      <h3 className="text-xl font-semibold mb-6">Why do I need to sign in?</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left mb-8">
                        <div className="bg-neutral-50 p-6 rounded-lg hover:shadow-sm transition-shadow duration-300">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-neutral-900 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                          <h4 className="font-semibold mb-2">Save your progress</h4>
                          <p className="text-sm text-neutral-600">Return to your assessment anytime without losing data</p>
                        </div>
                        <div className="bg-neutral-50 p-6 rounded-lg hover:shadow-sm transition-shadow duration-300">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-neutral-900 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <h4 className="font-semibold mb-2">Access results</h4>
                          <p className="text-sm text-neutral-600">View and download your personalized report anytime</p>
                        </div>
                        <div className="bg-neutral-50 p-6 rounded-lg hover:shadow-sm transition-shadow duration-300">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-neutral-900 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                          <h4 className="font-semibold mb-2">Get recommendations</h4>
                          <p className="text-sm text-neutral-600">Receive tailored AI solutions for your business</p>
                        </div>
                      </div>
                      <p className="text-sm text-neutral-500 max-w-xl mx-auto">We respect your privacy and will never share your information without permission. See our <Link href="/privacy" className="underline hover:text-neutral-800 transition-colors duration-200">Privacy Policy</Link> for details.</p>
                    </div>
                    
                    {/* Add refresh button for logged in users */}
                    <div className="mt-8 text-sm bg-neutral-50 p-4 rounded-lg inline-block">
                      <p className="text-neutral-600 mb-2">Already signed in but seeing this page?</p>
                      <button 
                        onClick={() => window.location.reload()}
                        className="text-neutral-800 hover:text-neutral-950 font-medium flex items-center justify-center mx-auto group"
                        aria-label="Refresh the page"
                      >
                        <svg className="h-4 w-4 mr-1 group-hover:rotate-180 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        <span className="relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-neutral-800 after:transition-all after:duration-300 group-hover:after:w-full">Refresh Page</span>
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