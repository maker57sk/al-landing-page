'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { 
  isDevelopment, 
  isLocalhost, 
  isAuthBypassed, 
  setAuthBypass, 
  shouldBypassAuth 
} from '@/utils/environment'

export interface DevBypassAuthProps {
  children: React.ReactNode
  redirectTo?: string
}

export function DevBypassAuth({
  children,
  redirectTo = '/auth/login',
}: DevBypassAuthProps) {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [isDevMode, setIsDevMode] = useState(false)
  const [isLocallyBypassed, setIsLocallyBypassed] = useState(false)

  useEffect(() => {
    // Check environment and load state
    const devMode = isDevelopment()
    setIsDevMode(devMode)
    
    if (devMode && isLocalhost() && isAuthBypassed()) {
      setIsLocallyBypassed(true)
    }
  }, [])

  useEffect(() => {
    // Only redirect if not in dev mode or not bypassed locally,
    // and user is not authenticated and not loading
    if (!isDevMode && !isLocallyBypassed && !isLoading && !user) {
      // Add the current path as a next parameter
      const currentPath = window.location.pathname
      const redirectPath = `${redirectTo}?next=${encodeURIComponent(currentPath)}`
      router.push(redirectPath)
    }
  }, [user, isLoading, redirectTo, router, isDevMode, isLocallyBypassed])
  
  // Function to toggle bypass authentication
  const toggleBypass = () => {
    const newBypassState = !isLocallyBypassed
    setIsLocallyBypassed(newBypassState)
    setAuthBypass(newBypassState)
  }

  // Show development mode controls if applicable
  const renderDevControls = () => {
    if (!isDevMode || !isLocalhost()) return null
    
    return (
      <div className="fixed top-0 right-0 bg-yellow-100 text-yellow-800 px-3 py-1 text-xs rounded-bl-md z-50 flex items-center shadow-md">
        <span className="mr-2">Dev Mode</span>
        <button 
          onClick={toggleBypass} 
          className={`px-2 py-0.5 rounded text-xs ${isLocallyBypassed ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          {isLocallyBypassed ? 'Auth Bypassed' : 'Bypass Auth'}
        </button>
      </div>
    )
  }

  // Show loading state
  if (!isDevMode && !isLocallyBypassed && isLoading) {
    return (
      <>
        {renderDevControls()}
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
      </>
    )
  }

  // If not authenticated and not bypassed, don't render children
  if (!isDevMode && !isLocallyBypassed && !user) {
    return renderDevControls()
  }

  // If authenticated or bypass enabled, render children
  return (
    <>
      {renderDevControls()}
      {children}
    </>
  )
} 