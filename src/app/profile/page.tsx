'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { Button } from '@/components/Button'
import { useAuth } from '@/contexts/AuthContext'

export default function ProfilePage() {
  const { user, signOut, isLoading } = useAuth()
  const router = useRouter()

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/auth/login?next=/profile')
    }
  }, [user, isLoading, router])

  // Handle sign out
  const handleSignOut = async () => {
    await signOut()
    router.push('/')
  }

  // Show loading state
  if (isLoading) {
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

  // If not authenticated (should redirect, but just in case)
  if (!user) {
    return null
  }

  return (
    <Container className="mt-16 md:mt-24">
      <FadeIn>
        <div className="mx-auto max-w-3xl">
          <div className="bg-white rounded-lg border border-neutral-200 shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 h-32 md:h-48 relative"></div>
            
            <div className="px-4 sm:px-6 lg:px-8 pb-6">
              <div className="flex flex-col sm:flex-row sm:items-end -mt-12">
                <div className="flex-shrink-0 relative border-4 border-white rounded-full h-24 w-24 sm:h-32 sm:w-32 overflow-hidden">
                  {user.user_metadata?.avatar_url ? (
                    <Image
                      src={user.user_metadata.avatar_url}
                      alt={user.user_metadata?.full_name || 'User'}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="bg-neutral-200 flex items-center justify-center h-full w-full">
                      <span className="text-3xl text-neutral-500">
                        {(user.user_metadata?.full_name || user.email || '?')[0].toUpperCase()}
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="mt-6 sm:mt-0 sm:ml-6 flex-1">
                  <div className="flex flex-col-reverse sm:flex-row sm:items-end justify-between">
                    <div>
                      <h1 className="text-2xl font-semibold text-neutral-950">
                        {user.user_metadata?.full_name || 'User'}
                      </h1>
                      <p className="text-neutral-600">{user.email}</p>
                    </div>
                    <div className="mb-4 sm:mb-0">
                      <Button onClick={handleSignOut} invert>Sign Out</Button>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
                  <h2 className="text-lg font-semibold mb-4">Account Information</h2>
                  <dl className="space-y-3">
                    <div>
                      <dt className="text-sm text-neutral-500">Provider</dt>
                      <dd className="text-neutral-800 mt-1 capitalize">{user.app_metadata?.provider || 'Email'}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-neutral-500">Account ID</dt>
                      <dd className="text-neutral-800 mt-1">{user.id.substring(0, 8)}...</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-neutral-500">Last Sign In</dt>
                      <dd className="text-neutral-800 mt-1">
                        {new Date(user.last_sign_in_at || '').toLocaleDateString()}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
                  <h2 className="text-lg font-semibold mb-4">Your Activity</h2>
                  <p className="text-neutral-600 mb-4">Track your assessments and activity on AIML UAE.</p>
                  <ul className="space-y-3">
                    <li className="flex justify-between items-center">
                      <span className="text-neutral-800">Assessments Completed</span>
                      <span className="font-medium">0</span>
                    </li>
                    <li className="flex justify-between items-center">
                      <span className="text-neutral-800">Solutions Explored</span>
                      <span className="font-medium">0</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </Container>
  )
} 