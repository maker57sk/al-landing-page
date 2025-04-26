'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'

export interface ProtectedRouteProps {
  children: React.ReactNode
  redirectTo?: string
}

export function ProtectedRoute({
  children,
  redirectTo = '/auth/login',
}: ProtectedRouteProps) {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      // Add the current path as a next parameter
      const currentPath = window.location.pathname
      const redirectPath = `${redirectTo}?next=${encodeURIComponent(currentPath)}`
      router.push(redirectPath)
    }
  }, [user, isLoading, redirectTo, router])

  // Show loading state
  if (isLoading) {
    return (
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
    )
  }

  // If not authenticated, don't render children
  if (!user) {
    return null
  }

  // If authenticated, render children
  return <>{children}</>
} 