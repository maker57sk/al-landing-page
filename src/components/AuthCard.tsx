'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { EnhancedCard } from '@/components/EnhancedCard'
import { PulsatingButton } from '@/components/magicui/pulsating-button'
import { AnimatedGradientText } from '@/components/magicui/animated-gradient-text'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/Button'
import { motion, AnimatePresence } from 'framer-motion'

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

  // Field focus states for animations
  const [focusedField, setFocusedField] = useState<string | null>(null)

  // Clear error/success messages on mode change
  useEffect(() => {
    setErrorMessage('')
    setSuccessMessage('')
  }, [mode])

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
      <EnhancedCard 
        className="overflow-hidden"
        particleColors={["#9E7AFF", "#FE8BBB", "#3B82F6", "#10B981"]} 
        particleSize={6}
        borderGradient={true}
        glowEffect={true}
      >
        <div className="p-8 sm:p-10">
          {/* Card Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 mb-3">
              <AnimatedGradientText>
                {mode === 'signin' ? 'Welcome Back' : 'Join Us Today'}
              </AnimatedGradientText>
            </h1>
            <p className="text-neutral-600 max-w-sm mx-auto">
              {mode === 'signin' 
                ? 'Sign in to access your personalized AI insights and assessments'
                : 'Create an account to unlock the full power of our AI assessment tools'
              }
            </p>
          </div>

          {/* Social Login Section - Moved higher for better visibility */}
          <div className="mb-8">
            <button
              onClick={handleGoogleAuth}
              disabled={authLoading || isLoading}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-medium text-neutral-900 
                shadow-sm ring-1 ring-inset ring-neutral-200 hover:bg-neutral-50 hover:shadow-md disabled:opacity-70 transition-all duration-200"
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

          {/* Divider */}
          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-neutral-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-4 text-neutral-500">or use email</span>
            </div>
          </div>

          {/* Tab Navigation with animated underline */}
          <div className="flex justify-center mb-8">
            <div className="relative flex rounded-full p-1 bg-neutral-100">
              <button
                className={`relative z-10 px-6 py-2 text-sm font-medium transition-colors duration-200 ${
                  mode === 'signin' ? 'text-neutral-900' : 'text-neutral-500 hover:text-neutral-700'
                }`}
                onClick={() => setMode('signin')}
              >
                Sign In
              </button>
              <button
                className={`relative z-10 px-6 py-2 text-sm font-medium transition-colors duration-200 ${
                  mode === 'signup' ? 'text-neutral-900' : 'text-neutral-500 hover:text-neutral-700'
                }`}
                onClick={() => setMode('signup')}
              >
                Sign Up
              </button>
              <motion.div 
                className="absolute inset-0 z-0 h-full rounded-full bg-white shadow-sm"
                initial={false}
                animate={{
                  x: mode === 'signin' ? 0 : '100%',
                  width: '50%'
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            </div>
          </div>

          {/* Success & Error Messages */}
          <AnimatePresence>
            {successMessage && (
              <motion.div 
                className="rounded-xl bg-green-50 p-4 mb-6"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-green-100 rounded-full p-1">
                    <svg className="h-4 w-4 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="ml-3 text-sm font-medium text-green-800">{successMessage}</p>
                </div>
              </motion.div>
            )}

            {errorMessage && (
              <motion.div 
                className="rounded-xl bg-red-50 p-4 mb-6"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-red-100 rounded-full p-1">
                    <svg className="h-4 w-4 text-red-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="ml-3 text-sm font-medium text-red-800">{errorMessage}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Sign In Form */}
          <AnimatePresence mode="wait">
            {mode === 'signin' && (
              <motion.form 
                key="signin-form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleSignIn} 
                className="space-y-5"
              >
                <div>
                  <div className={`group relative rounded-xl border ${
                    focusedField === 'email' 
                      ? 'border-neutral-800 ring-1 ring-neutral-800' 
                      : 'border-neutral-300'
                  } transition-all duration-200 focus-within:border-neutral-800 focus-within:ring-1 focus-within:ring-neutral-800`}>
                    <label 
                      htmlFor="email" 
                      className={`absolute -top-2 left-3 inline-block bg-white px-1 text-xs font-medium ${
                        focusedField === 'email' ? 'text-neutral-800' : 'text-neutral-500'
                      } transition-colors duration-200 group-focus-within:text-neutral-800`}
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      className="block w-full rounded-xl border-0 bg-transparent py-3 px-3 text-neutral-950 focus:ring-0 sm:text-sm"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <div className={`group relative rounded-xl border ${
                    focusedField === 'password' 
                      ? 'border-neutral-800 ring-1 ring-neutral-800' 
                      : 'border-neutral-300'
                  } transition-all duration-200 focus-within:border-neutral-800 focus-within:ring-1 focus-within:ring-neutral-800`}>
                    <label 
                      htmlFor="password" 
                      className={`absolute -top-2 left-3 inline-block bg-white px-1 text-xs font-medium ${
                        focusedField === 'password' ? 'text-neutral-800' : 'text-neutral-500'
                      } transition-colors duration-200 group-focus-within:text-neutral-800`}
                    >
                      Password
                    </label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onFocus={() => setFocusedField('password')}
                      onBlur={() => setFocusedField(null)}
                      className="block w-full rounded-xl border-0 bg-transparent py-3 px-3 text-neutral-950 focus:ring-0 sm:text-sm"
                      placeholder="••••••••"
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-end">
                    <Link 
                      href="/auth/reset-password" 
                      className="text-xs font-medium text-neutral-600 hover:text-neutral-900 transition-colors duration-200"
                    >
                      Forgot password?
                    </Link>
                  </div>
                </div>

                <div className="pt-2">
                  <PulsatingButton
                    type="submit"
                    disabled={authLoading || isLoading}
                    className="flex w-full justify-center rounded-xl py-3 text-sm font-medium text-white"
                    pulseColor="rgba(0,0,0,0.1)"
                  >
                    {authLoading ? (
                      <div className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Signing in...
                      </div>
                    ) : 'Sign In'}
                  </PulsatingButton>
                </div>
              </motion.form>
            )}

            {/* Sign Up Form */}
            {mode === 'signup' && (
              <motion.form 
                key="signup-form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleSignUp} 
                className="space-y-5"
              >
                <div>
                  <div className={`group relative rounded-xl border ${
                    focusedField === 'fullName' 
                      ? 'border-neutral-800 ring-1 ring-neutral-800' 
                      : 'border-neutral-300'
                  } transition-all duration-200 focus-within:border-neutral-800 focus-within:ring-1 focus-within:ring-neutral-800`}>
                    <label 
                      htmlFor="fullName" 
                      className={`absolute -top-2 left-3 inline-block bg-white px-1 text-xs font-medium ${
                        focusedField === 'fullName' ? 'text-neutral-800' : 'text-neutral-500'
                      } transition-colors duration-200 group-focus-within:text-neutral-800`}
                    >
                      Full Name
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      onFocus={() => setFocusedField('fullName')}
                      onBlur={() => setFocusedField(null)}
                      className="block w-full rounded-xl border-0 bg-transparent py-3 px-3 text-neutral-950 focus:ring-0 sm:text-sm"
                      placeholder="John Smith"
                    />
                  </div>
                </div>

                <div>
                  <div className={`group relative rounded-xl border ${
                    focusedField === 'signup-email' 
                      ? 'border-neutral-800 ring-1 ring-neutral-800' 
                      : 'border-neutral-300'
                  } transition-all duration-200 focus-within:border-neutral-800 focus-within:ring-1 focus-within:ring-neutral-800`}>
                    <label 
                      htmlFor="signup-email" 
                      className={`absolute -top-2 left-3 inline-block bg-white px-1 text-xs font-medium ${
                        focusedField === 'signup-email' ? 'text-neutral-800' : 'text-neutral-500'
                      } transition-colors duration-200 group-focus-within:text-neutral-800`}
                    >
                      Email
                    </label>
                    <input
                      id="signup-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setFocusedField('signup-email')}
                      onBlur={() => setFocusedField(null)}
                      className="block w-full rounded-xl border-0 bg-transparent py-3 px-3 text-neutral-950 focus:ring-0 sm:text-sm"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <div className={`group relative rounded-xl border ${
                    focusedField === 'signup-password' 
                      ? 'border-neutral-800 ring-1 ring-neutral-800' 
                      : 'border-neutral-300'
                  } transition-all duration-200 focus-within:border-neutral-800 focus-within:ring-1 focus-within:ring-neutral-800`}>
                    <label 
                      htmlFor="signup-password" 
                      className={`absolute -top-2 left-3 inline-block bg-white px-1 text-xs font-medium ${
                        focusedField === 'signup-password' ? 'text-neutral-800' : 'text-neutral-500'
                      } transition-colors duration-200 group-focus-within:text-neutral-800`}
                    >
                      Password
                    </label>
                    <input
                      id="signup-password"
                      name="password"
                      type="password"
                      autoComplete="new-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onFocus={() => setFocusedField('signup-password')}
                      onBlur={() => setFocusedField(null)}
                      className="block w-full rounded-xl border-0 bg-transparent py-3 px-3 text-neutral-950 focus:ring-0 sm:text-sm"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <div>
                  <div className={`group relative rounded-xl border ${
                    focusedField === 'confirmPassword' 
                      ? 'border-neutral-800 ring-1 ring-neutral-800' 
                      : 'border-neutral-300'
                  } transition-all duration-200 focus-within:border-neutral-800 focus-within:ring-1 focus-within:ring-neutral-800`}>
                    <label 
                      htmlFor="confirmPassword" 
                      className={`absolute -top-2 left-3 inline-block bg-white px-1 text-xs font-medium ${
                        focusedField === 'confirmPassword' ? 'text-neutral-800' : 'text-neutral-500'
                      } transition-colors duration-200 group-focus-within:text-neutral-800`}
                    >
                      Confirm Password
                    </label>
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      autoComplete="new-password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      onFocus={() => setFocusedField('confirmPassword')}
                      onBlur={() => setFocusedField(null)}
                      className="block w-full rounded-xl border-0 bg-transparent py-3 px-3 text-neutral-950 focus:ring-0 sm:text-sm"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <PulsatingButton
                    type="submit"
                    disabled={authLoading || isLoading}
                    className="flex w-full justify-center rounded-xl py-3 text-sm font-medium text-white"
                    pulseColor="rgba(0,0,0,0.1)"
                  >
                    {authLoading ? (
                      <div className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Creating account...
                      </div>
                    ) : 'Create Account'}
                  </PulsatingButton>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Terms & Privacy */}
          <p className="mt-8 text-center text-xs text-neutral-500">
            By continuing, you agree to our{' '}
            <Link href="/terms" className="font-medium text-neutral-800 hover:text-neutral-950 transition-colors duration-200">
              Terms
            </Link>{' '}
            and{' '}
            <Link href="/privacy" className="font-medium text-neutral-800 hover:text-neutral-950 transition-colors duration-200">
              Privacy Policy
            </Link>
          </p>
        </div>
      </EnhancedCard>
    </div>
  )
} 