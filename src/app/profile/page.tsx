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

  // Handle sign out
  const handleSignOut = async () => {
    await signOut()
    router.push('/')
  }

  return (
    <>
      <div className="relative">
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
                  
                  <div className="mb-6 md:mb-0">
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
                      <Button href="/assessment" className="w-full">
                        Start Assessment
                      </Button>
                    </div>
                  </FadeIn>
                  
                  <FadeIn className="rounded-2xl border border-neutral-200 p-6 md:col-span-2">
                    <h2 className="font-display text-lg font-semibold text-neutral-950">Recommended For You</h2>
                    <p className="mt-2 text-sm text-neutral-600">Personalized resources based on your profile and interests.</p>
                    
                    <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      <div className="rounded-xl bg-neutral-50 p-4">
                        <h3 className="font-medium text-neutral-950">Free AI Assessment</h3>
                        <p className="mt-1 text-sm text-neutral-600">Discover AI opportunities for your business in 5 minutes.</p>
                        <div className="mt-3">
                          <Link href="/assessment" className="text-sm font-semibold text-neutral-950 hover:text-neutral-700">
                            Start Now →
                          </Link>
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