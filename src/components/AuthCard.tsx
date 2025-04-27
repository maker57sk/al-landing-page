'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { MagicCard } from '@/components/magicui/magic-card'
import { ShineBorder } from '@/components/magicui/shine-border'
import { PulsatingButton } from '@/components/magicui/pulsating-button'
import { AnimatedGradientText } from '@/components/magicui/animated-gradient-text'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/Button'

type AuthMode = 'signin' | 'signup'

interface AuthCardProps {
  defaultMode?: AuthMode
  redirectPath?: string
}

export function AuthCard({ defaultMode = 'signin', redirectPath }: AuthCardProps) {
  const { signInWithEmail, signInWithGoogle, signUp, isLoading } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const next = searchParams?.get('next') || redirectPath || '/'
  
  const [mode, setMode] = useState<AuthMode>(defaultMode)
  const [authLoading, setAuthLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  
  // Form fields
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [fullName, setFullName] = useState('')

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')
    setAuthLoading(true)
    
    try {
      const result = await signInWithEmail(email, password)
      if (result.error) {
        setErrorMessage(result.error)
      } else {
        // Successful login, redirect with hard refresh
        window.location.href = next
      }
    } catch (error) {
      setErrorMessage('Failed to sign in. Please check your credentials.')
    } finally {
      setAuthLoading(false)
    }
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')
    setSuccessMessage('')
    
    // Validate passwords match
    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match')
      return
    }
    
    // Validate password strength (simple validation)
    if (password.length < 8) {
      setErrorMessage('Password must be at least 8 characters long')
      return
    }
    
    setAuthLoading(true)
    
    try {
      const result = await signUp(email, password, fullName)
      if (result.error) {
        setErrorMessage(result.error)
      } else {
        setSuccessMessage('Registration successful! Please check your email to confirm your account.')
        // Clear form
        setFullName('')
        setEmail('')
        setPassword('')
        setConfirmPassword('')
      }
    } catch (error) {
      setErrorMessage('Failed to sign up. Please try again.')
    } finally {
      setAuthLoading(false)
    }
  }

  const handleGoogleAuth = async () => {
    setAuthLoading(true)
    await signInWithGoogle()
    // Note: The actual redirect happens in the callback page
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <MagicCard className="overflow-hidden rounded-2xl">
        <div className="p-8">
          {/* Card Header */}
          <div className="text-center">
            <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 mb-2">
              <AnimatedGradientText>
                {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
              </AnimatedGradientText>
            </h1>
            <p className="text-neutral-600">
              {mode === 'signin' 
                ? 'Sign in to access your account and continue your journey'
                : 'Join us to unlock personalized AI features and insights'
              }
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex mt-8 mb-6 border-b border-neutral-200">
            <button
              className={`flex-1 pb-3 text-center font-medium transition-colors ${
                mode === 'signin'
                  ? 'text-neutral-950 border-b-2 border-neutral-950'
                  : 'text-neutral-500 hover:text-neutral-700'
              }`}
              onClick={() => setMode('signin')}
            >
              Sign In
            </button>
            <button
              className={`flex-1 pb-3 text-center font-medium transition-colors ${
                mode === 'signup'
                  ? 'text-neutral-950 border-b-2 border-neutral-950'
                  : 'text-neutral-500 hover:text-neutral-700'
              }`}
              onClick={() => setMode('signup')}
            >
              Sign Up
            </button>
          </div>

          {/* Success Message */}
          {successMessage && (
            <div className="rounded-md bg-green-50 p-4 mb-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-green-800">{successMessage}</p>
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {errorMessage && (
            <div className="rounded-md bg-red-50 p-4 mb-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-red-800">{errorMessage}</p>
                </div>
              </div>
            </div>
          )}

          {/* Sign In Form */}
          {mode === 'signin' && (
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-neutral-700">
                  Email
                </label>
                <div className="mt-1 relative rounded-md overflow-hidden">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full rounded-md border-0 py-2.5 px-3 text-neutral-950 shadow-sm ring-1 ring-inset ring-neutral-300 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-neutral-600 sm:text-sm"
                  />
                  <ShineBorder borderWidth={1} duration={3} className="opacity-0 group-focus-within:opacity-100" />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-neutral-700">
                  Password
                </label>
                <div className="mt-1 relative rounded-md overflow-hidden">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full rounded-md border-0 py-2.5 px-3 text-neutral-950 shadow-sm ring-1 ring-inset ring-neutral-300 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-neutral-600 sm:text-sm"
                  />
                  <ShineBorder borderWidth={1} duration={3} className="opacity-0 group-focus-within:opacity-100" />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm">
                  <Link href="/auth/reset-password" className="font-medium text-neutral-800 hover:underline">
                    Forgot password?
                  </Link>
                </div>
              </div>

              <div>
                <PulsatingButton
                  type="submit"
                  disabled={authLoading || isLoading}
                  className="flex w-full justify-center rounded-md py-2.5 text-sm font-semibold text-white"
                >
                  {authLoading ? 'Signing in...' : 'Sign In'}
                </PulsatingButton>
              </div>
            </form>
          )}

          {/* Sign Up Form */}
          {mode === 'signup' && (
            <form onSubmit={handleSignUp} className="space-y-4">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-neutral-700">
                  Full Name
                </label>
                <div className="mt-1 relative rounded-md overflow-hidden">
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="block w-full rounded-md border-0 py-2.5 px-3 text-neutral-950 shadow-sm ring-1 ring-inset ring-neutral-300 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-neutral-600 sm:text-sm"
                  />
                  <ShineBorder borderWidth={1} duration={3} className="opacity-0 group-focus-within:opacity-100" />
                </div>
              </div>

              <div>
                <label htmlFor="signup-email" className="block text-sm font-medium text-neutral-700">
                  Email
                </label>
                <div className="mt-1 relative rounded-md overflow-hidden">
                  <input
                    id="signup-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full rounded-md border-0 py-2.5 px-3 text-neutral-950 shadow-sm ring-1 ring-inset ring-neutral-300 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-neutral-600 sm:text-sm"
                  />
                  <ShineBorder borderWidth={1} duration={3} className="opacity-0 group-focus-within:opacity-100" />
                </div>
              </div>

              <div>
                <label htmlFor="signup-password" className="block text-sm font-medium text-neutral-700">
                  Password
                </label>
                <div className="mt-1 relative rounded-md overflow-hidden">
                  <input
                    id="signup-password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full rounded-md border-0 py-2.5 px-3 text-neutral-950 shadow-sm ring-1 ring-inset ring-neutral-300 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-neutral-600 sm:text-sm"
                  />
                  <ShineBorder borderWidth={1} duration={3} className="opacity-0 group-focus-within:opacity-100" />
                </div>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-neutral-700">
                  Confirm Password
                </label>
                <div className="mt-1 relative rounded-md overflow-hidden">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="block w-full rounded-md border-0 py-2.5 px-3 text-neutral-950 shadow-sm ring-1 ring-inset ring-neutral-300 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-neutral-600 sm:text-sm"
                  />
                  <ShineBorder borderWidth={1} duration={3} className="opacity-0 group-focus-within:opacity-100" />
                </div>
              </div>

              <div>
                <PulsatingButton
                  type="submit"
                  disabled={authLoading || isLoading}
                  className="flex w-full justify-center rounded-md py-2.5 text-sm font-semibold text-white"
                >
                  {authLoading ? 'Creating account...' : 'Create Account'}
                </PulsatingButton>
              </div>
            </form>
          )}

          {/* Social Login Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-neutral-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-2 text-neutral-500">Or continue with</span>
            </div>
          </div>

          {/* Social Login Buttons */}
          <div className="space-y-4">
            <button
              onClick={handleGoogleAuth}
              disabled={authLoading || isLoading}
              className="flex w-full items-center justify-center gap-3 rounded-md bg-white px-3 py-2.5 text-sm font-semibold text-neutral-900 shadow-sm ring-1 ring-inset ring-neutral-300 hover:bg-neutral-50 disabled:opacity-70 transition-colors"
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
          </div>

          {/* Terms & Privacy */}
          <p className="mt-6 text-center text-xs text-neutral-500">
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
      </MagicCard>
    </div>
  )
} 