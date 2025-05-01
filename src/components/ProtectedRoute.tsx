'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'

export interface ProtectedRouteProps {
  children: React.ReactNode
  redirectTo?: string
  bypassInDevelopment?: boolean
}

// Helper function to check if on localhost
const isLocalhostEnvironment = () => {
  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname;
    return hostname === 'localhost' || hostname === '127.0.0.1';
  }
  return false;
};

export function ProtectedRoute({
  children,
  redirectTo = '/auth/login',
  bypassInDevelopment = true,
}: ProtectedRouteProps) {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  
  // Check localStorage immediately when component renders
  const isLocalhost = isLocalhostEnvironment();
  
  // For debugging
  useEffect(() => {
    if (isLocalhost && bypassInDevelopment) {
      console.log('Development environment detected, bypassing authentication check');
    }
  }, [isLocalhost, bypassInDevelopment]);

  useEffect(() => {
    // Skip the effect completely if we're bypassing auth in development
    if (isLocalhost && bypassInDevelopment) {
      return;
    }

    if (!isLoading && !user) {
      console.log('Not authenticated, redirecting to login...');
      // Add the current path as a next parameter
      const currentPath = window.location.pathname;
      const redirectPath = `${redirectTo}?next=${encodeURIComponent(currentPath)}`;
      router.push(redirectPath);
    }
  }, [user, isLoading, redirectTo, router, isLocalhost, bypassInDevelopment]);

  // If bypassing auth in development and on localhost, render children immediately
  if (isLocalhost && bypassInDevelopment) {
    return <>{children}</>;
  }

  // Show loading state
  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="text-center">
          <div className="mb-4">
            <div className="relative h-12 w-12 mx-auto animate-spin">
              <div className="absolute h-full w-full rounded-full border-4 border-gray-200"></div>
              <div className="absolute h-full w-full rounded-full border-t-transparent border-4 border-neutral-950"></div>
            </div>
          </div>
          <h2 className="text-lg font-semibold text-neutral-950">Loading...</h2>
        </div>
      </div>
    );
  }

  // If not authenticated, don't render children
  if (!user) {
    return null;
  }

  // If authenticated, render children
  return <>{children}</>;
} 