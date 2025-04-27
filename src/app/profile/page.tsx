'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { Button } from '@/components/Button'
import { SectionIntro } from '@/components/SectionIntro'
import { GridPattern } from '@/components/GridPattern'
import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'
import { DevBypassAuth } from '@/components/DevBypassAuth'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { isDevelopment } from '@/utils/environment'

function ProfileContent() {
  const { user, signOut } = useAuth()
  const router = useRouter()
  const [showNotification, setShowNotification] = useState(false)

  // Handle sign out
  const handleSignOut = async () => {
    await signOut()
    router.push('/')
  }

  // Toggle notification dropdown
  const toggleNotification = () => {
    setShowNotification(!showNotification)
  }

  // Close notification when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Element
      if (showNotification && !target.closest('[data-notification-container]')) {
        setShowNotification(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showNotification])

  return (
    <>
      <div className="relative">
        <div className="bg-stone-50 border-b border-stone-200 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiNmOGY4ZjgiIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzYgMzRoLTJWMTZoMTB2MmgtOHYxNnptLTQtMmgtOFYxNmgydjE0aDZ2MnptLTE2LTJoLTh2LTZoOHY2em0wLThoLTh2LTZoOHY2em0yNCAxNmgtOHYtNmg4djZ6bTAtOGgtOHYtNmg4djZ6IiBmaWxsPSIjZWNlY2VjIi8+PC9nPjwvc3ZnPg==')] opacity-[0.03]"></div>
          <Container className="relative">
            <div className="py-3 px-4 flex items-center justify-between">
              <div className="flex items-center">
                <div className="flex-shrink-0 h-8 w-8 bg-[#f9f4ff] rounded-sm flex items-center justify-center border border-[#e2d5f8]">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#b392f0]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.25}>
                    <path d="M20 7h-9m9 7h-9m-5-7H3m4 7H3m15 2v6a1 1 0 01-1 1h-2v-5h-6v5H7a1 1 0 01-1-1V2a1 1 0 011-1h2v5h6V1h2a1 1 0 011 1v8z" />
                  </svg>
                </div>
                <div className="ml-3">
                  <span className="text-sm text-stone-800 tracking-tight">
                    <span className="font-medium tracking-wide">AI Assessment</span> <span className="text-[#b392f0] mx-1">|</span> Strategic analysis of implementation opportunities
                  </span>
                </div>
              </div>
              <div className="flex-shrink-0">
                <Link 
                  href="/assessment" 
                  className="inline-flex items-center px-3 py-1 border border-[#e2d5f8] text-xs font-medium text-stone-800 bg-[#f9f4ff] hover:bg-[#f3ebfe] transition-colors tracking-wide"
                >
                  View
                </Link>
              </div>
            </div>
          </Container>
        </div>

        <div className="absolute inset-0 top-1/4 bg-neutral-950 h-80 -z-10" />
        <Container className="mt-16 md:mt-24">
          <FadeIn>
            <SectionIntro
              eyebrow="Your Profile"
              title={user?.user_metadata?.full_name || 'Welcome Back'}
              className="mb-16"
            >
              <p>
                Manage your account settings and track your activity on the AIML UAE platform.
              </p>
            </SectionIntro>
          </FadeIn>

          <FadeIn>
            <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl">
              <div className="absolute right-0 top-0 h-20 w-20 p-6">
                <GridPattern
                  x="50%"
                  y="-20%"
                  patternTransform="translate(112 64)"
                />
              </div>
              
              <div className="relative px-6 pt-16 md:px-8 md:pt-20 lg:px-12">
                <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between">
                  <div className="flex flex-col md:flex-row md:items-center gap-6">
                    <div className="flex-shrink-0 relative border-4 border-white rounded-full h-24 w-24 overflow-hidden bg-neutral-100 shadow-lg">
                      {user?.user_metadata?.avatar_url ? (
                        <Image
                          src={user.user_metadata.avatar_url}
                          alt={user.user_metadata?.full_name || 'User'}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full w-full">
                          <span className="text-3xl text-neutral-500 font-medium">
                            {(user?.user_metadata?.full_name || user?.email || '?')[0].toUpperCase()}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <h1 className="text-2xl font-semibold text-neutral-950">
                        {user?.user_metadata?.full_name || 'User'}
                      </h1>
                      <p className="text-neutral-600">{user?.email}</p>
                    </div>
                  </div>
                  
                  <div className="mb-6 md:mb-0 flex items-center">
                    <div className="relative mr-6" data-notification-container>
                      <button 
                        className="relative p-2 text-neutral-500 hover:text-neutral-950 transition-colors rounded-full hover:bg-neutral-100"
                        onClick={toggleNotification}
                        aria-label="Notifications"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                        <span className="absolute top-0 right-0 h-4 w-4 bg-[#b392f0] rounded-sm border-2 border-white flex items-center justify-center text-[10px] text-white font-medium">
                          1
                        </span>
                      </button>
                      <div 
                        className={`absolute right-0 top-12 w-72 bg-white rounded-lg shadow-lg border border-neutral-200 p-4 z-10 transition-opacity duration-200 ${
                          showNotification ? 'opacity-100' : 'opacity-0 pointer-events-none'
                        }`}
                      >
                        <div className="font-medium text-stone-900 mb-2 tracking-tight">AI Assessment Tool</div>
                        <div className="text-sm text-stone-600 leading-relaxed">Complete your organization's assessment to receive implementation recommendations.</div>
                        <div className="mt-3">
                          <Link 
                            href="/assessment" 
                            className="text-sm text-[#b392f0] font-medium hover:text-[#9a70e0] transition-colors inline-flex items-center group"
                            onClick={() => setShowNotification(false)}
                          >
                            Access assessment
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1 transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <Button onClick={handleSignOut} invert>Sign Out</Button>
                  </div>
                </div>
                
                <FadeInStagger className="mt-12 grid gap-8 pb-16 md:grid-cols-2">
                  <FadeIn className="rounded-2xl border border-neutral-200 p-6">
                    <h2 className="font-display text-lg font-semibold text-neutral-950">Account Information</h2>
                    <div className="mt-6 space-y-4">
                      <div className="flex flex-col border-b border-neutral-100 pb-4">
                        <span className="text-sm text-neutral-500">Provider</span>
                        <span className="mt-1 text-neutral-950 capitalize">{user?.app_metadata?.provider || 'Email'}</span>
                      </div>
                      <div className="flex flex-col border-b border-neutral-100 pb-4">
                        <span className="text-sm text-neutral-500">Account ID</span>
                        <span className="mt-1 text-neutral-950">{user?.id?.substring(0, 8)}...</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm text-neutral-500">Last Sign In</span>
                        <span className="mt-1 text-neutral-950">
                          {new Date(user?.last_sign_in_at || '').toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </FadeIn>

                  <FadeIn className="rounded-2xl border border-neutral-200 p-6">
                    <h2 className="font-display text-lg font-semibold text-neutral-950">Your Activity</h2>
                    <p className="mt-2 text-sm text-neutral-600">Track your assessments and activity on AIML UAE.</p>
                    <div className="mt-6 space-y-4">
                      <div className="flex justify-between items-center border-b border-neutral-100 pb-4">
                        <span className="text-neutral-950">Assessments Completed</span>
                        <span className="font-medium text-neutral-950">0</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-950">Solutions Explored</span>
                        <span className="font-medium text-neutral-950">0</span>
                      </div>
                    </div>
                    
                    <div className="mt-8">
                      <div className="bg-stone-50 p-5 relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#b392f0] to-[#e2d5f8]"></div>
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiNmOGY4ZjgiIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzYgMzRoLTJWMTZoMTB2MmgtOHYxNnptLTQtMmgtOFYxNmgydjE0aDZ2MnptLTE2LTJoLTh2LTZoOHY2em0wLThoLTh2LTZoOHY2em0yNCAxNmgtOHYtNmg4djZ6bTAtOGgtOHYtNmg4djZ6IiBmaWxsPSIjZWNlY2VjIi8+PC9nPjwvc3ZnPg==')] opacity-[0.03]"></div>
                        <div className="flex items-center relative">
                          <div className="shrink-0 mr-5">
                            <div className="h-14 w-14 bg-white flex items-center justify-center border border-stone-200 group-hover:border-[#e2d5f8] transition-colors">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-stone-700 group-hover:text-[#b392f0] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}>
                                <path d="M21.8,18v1a2.00575,2.00575,0,0,1-2,2H4a2.00575,2.00575,0,0,1-2-2V4.2a2.00575,2.00575,0,0,1,2-2H9.51563a2.00593,2.00593,0,0,1,1.73437,1l1.5,2A2.00593,2.00593,0,0,0,14.48438,6.2H20a2.00575,2.00575,0,0,1,2,2v1" />
                                <polyline points="9.5 15 12 12.5 14.5 15" />
                                <line x1="12" y1="12.5" x2="12" y2="19" />
                              </svg>
                            </div>
                          </div>
                          <div>
                            <h3 className="font-medium text-stone-800 tracking-tight">AI Strategy Assessment</h3>
                            <p className="text-sm text-stone-600 mt-1 leading-relaxed">Complete your assessment to receive tailored implementation recommendations.</p>
                          </div>
                        </div>
                        <div className="mt-5">
                          <Button href="/assessment" className="w-full bg-stone-900 hover:bg-[#b392f0] border-none shadow-sm tracking-wide py-2.5 transition-colors">
                            Start Assessment
                          </Button>
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                  
                  <FadeIn className="rounded-2xl border border-neutral-200 p-6 md:col-span-2">
                    <h2 className="font-display text-lg font-semibold text-neutral-950">Recommended For You</h2>
                    <p className="mt-2 text-sm text-neutral-600">Personalized resources based on your profile and interests.</p>
                    
                    <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      <div className="relative overflow-hidden group">
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiNmOGY4ZjgiIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzYgMzRoLTJWMTZoMTB2MmgtOHYxNnptLTQtMmgtOFYxNmgydjE0aDZ2MnptLTE2LTJoLTh2LTZoOHY2em0wLThoLTh2LTZoOHY2em0yNCAxNmgtOHYtNmg4djZ6bTAtOGgtOHYtNmg4djZ6IiBmaWxsPSIjZWNlY2VjIi8+PC9nPjwvc3ZnPg==')] opacity-[0.03] group-hover:opacity-[0.05] transition-opacity"></div>
                        <div className="bg-white p-5 border border-stone-200 group-hover:border-[#e2d5f8] transition-colors">
                          <div className="absolute top-0 right-0 w-16 h-16">
                            <div className="absolute top-0 right-0 w-8 h-8 border-l border-b border-stone-200 group-hover:border-[#b392f0] transition-colors"></div>
                          </div>
                          <h3 className="font-medium text-stone-900 text-lg tracking-tight">
                            AI Assessment
                          </h3>
                          <p className="mt-2 text-sm text-stone-600 leading-relaxed">Generate a <strong className="font-medium text-[#b392f0]">detailed analysis</strong> of AI implementation opportunities aligned with strategic objectives.</p>
                          <div className="mt-4 flex items-center text-xs text-stone-500 mb-5">
                            <svg className="h-4 w-4 mr-1.5 text-[#b392f0]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                            <span className="tracking-wide">Vetted solution</span>
                          </div>
                          <div className="mt-4">
                            <Link 
                              href="/assessment" 
                              className="block text-center py-2.5 px-4 bg-stone-900 text-white font-medium hover:bg-[#b392f0] transition-colors shadow-sm tracking-wide group-hover:shadow relative overflow-hidden"
                            >
                              <span className="relative z-10">Access Assessment</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                      
                      <div className="rounded-xl bg-neutral-50 p-4">
                        <h3 className="font-medium text-neutral-950">AI Knowledge Hub</h3>
                        <p className="mt-1 text-sm text-neutral-600">Access training resources tailored for UAE professionals.</p>
                        <div className="mt-3">
                          <Link href="/blog" className="text-sm font-semibold text-neutral-950 hover:text-neutral-700">
                            Explore Resources →
                          </Link>
                        </div>
                      </div>
                      
                      <div className="rounded-xl bg-neutral-50 p-4">
                        <h3 className="font-medium text-neutral-950">AI Marketplace</h3>
                        <p className="mt-1 text-sm text-neutral-600">Find verified AI solutions for your organization.</p>
                        <div className="mt-3">
                          <Link href="/assessment/solutions" className="text-sm font-semibold text-neutral-950 hover:text-neutral-700">
                            Browse Solutions →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                </FadeInStagger>
              </div>
            </div>
          </FadeIn>
        </Container>
      </div>
    </>
  )
}

export default function ProfilePage() {
  // Using state to avoid hydration mismatch
  const [mounted, setMounted] = useState(false)
  const [showDevBypass, setShowDevBypass] = useState(false)
  const { isLoading } = useAuth()
  
  // Set mounted state after component mounts to avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
    // Only check development environment on the client side
    setShowDevBypass(isDevelopment())
  }, [])
  
  // Show loading state while determining environment
  if (!mounted) {
    return (
      <Container className="mt-16 md:mt-24">
        <div className="flex justify-center items-center min-h-[50vh]">
          <div className="text-center">
            <div className="mb-4">
              <div className="relative h-12 w-12 mx-auto animate-spin">
                <div className="absolute h-full w-full rounded-full border-4 border-gray-200"></div>
                <div className="absolute h-full w-full rounded-full border-4 border-neutral-950 border-t-transparent"></div>
              </div>
            </div>
            <h2 className="text-lg font-semibold text-neutral-950">Loading your profile...</h2>
          </div>
        </div>
      </Container>
    )
  }
  
  // After mounting, we can safely render the appropriate component
  if (showDevBypass) {
    return (
      <DevBypassAuth>
        <ProfileContent />
      </DevBypassAuth>
    )
  }
  
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  )
} 