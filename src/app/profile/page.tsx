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
import { motion, AnimatePresence } from 'framer-motion'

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
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-stone-50 border-b border-stone-200 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiNmOGY4ZjgiIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzYgMzRoLTJWMTZoMTB2MmgtOHYxNnptLTQtMmgtOFYxNmgydjE0aDZ2MnptLTE2LTJoLTh2LTZoOHY2em0wLThoLTh2LTZoOHY2em0yNCAxNmgtOHYtNmg4djZ6bTAtOGgtOHYtNmg4djZ6IiBmaWxsPSIjZWNlY2VjIi8+PC9nPjwvc3ZnPg==')] opacity-[0.03]"></div>
          <Container className="relative">
            <div className="py-3 px-4 flex items-center justify-between">
              <div className="flex items-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-shrink-0 h-8 w-8 bg-[#f9f4ff] rounded-sm flex items-center justify-center border border-[#e2d5f8]"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-[#b392f0]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.25}
                  >
                    <path d="M20 7h-9m9 7h-9m-5-7H3m4 7H3m15 2v6a1 1 0 01-1 1h-2v-5h-6v5H7a1 1 0 01-1-1V2a1 1 0 011-1h2v5h6V1h2a1 1 0 011 1v8z" />
                  </svg>
                </motion.div>
                <div className="ml-3">
                  <span className="text-sm text-stone-800 tracking-tight">
                    <span className="font-medium tracking-wide">
                      AI Assessment
                    </span>{' '}
                    <span className="text-[#b392f0] mx-1">|</span> Strategic
                    analysis of implementation opportunities
                  </span>
                </div>
              </div>
              <div className="flex-shrink-0">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Link
                    href="/assessment"
                    className="inline-flex items-center px-3 py-1 border border-[#e2d5f8] text-xs font-medium text-stone-800 bg-[#f9f4ff] hover:bg-[#f3ebfe] transition-colors tracking-wide"
                  >
                    View
                  </Link>
                </motion.div>
              </div>
            </div>
          </Container>
        </motion.div>

        <div className="absolute inset-0 top-1/4 bg-neutral-950 h-80 -z-10" />
        <Container className="mt-16 md:mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <SectionIntro
              eyebrow="Your Profile"
              title={user?.user_metadata?.full_name || 'Welcome Back'}
              className="mb-16"
            >
              <p>Manage your account settings and track your activity on the AIML UAE platform.</p>
            </SectionIntro>
          </motion.div>

          <FadeIn>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl backdrop-blur-sm backdrop-filter border border-neutral-100/80">
                <div className="absolute inset-0 bg-gradient-to-br from-white to-neutral-50/50 opacity-80"></div>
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
                      <motion.div 
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                        className="flex-shrink-0 relative border-4 border-white rounded-full h-24 w-24 overflow-hidden bg-neutral-100 shadow-lg group"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-[#b392f0]/20 to-[#e2d5f8]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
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
                      </motion.div>
                      
                      <div>
                        <h1 className="text-2xl font-semibold text-neutral-950">
                          {user?.user_metadata?.full_name || 'User'}
                        </h1>
                        <p className="text-neutral-600">{user?.email}</p>
                      </div>
                    </div>
                    
                    <div className="mb-6 md:mb-0 flex items-center">
                      <div className="relative mr-6" data-notification-container>
                        <motion.button 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="relative p-2 text-neutral-500 hover:text-neutral-950 transition-colors rounded-full hover:bg-neutral-100"
                          onClick={toggleNotification}
                          aria-label="Notifications"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                          </svg>
                          <motion.span 
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute top-0 right-0 h-4 w-4 bg-[#b392f0] rounded-sm border-2 border-white flex items-center justify-center text-[10px] text-white font-medium"
                          >
                            1
                          </motion.span>
                        </motion.button>
                        <AnimatePresence>
                          {showNotification && (
                            <motion.div 
                              initial={{ opacity: 0, y: -10, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -10, scale: 0.95 }}
                              transition={{ duration: 0.2 }}
                              className="absolute right-0 top-12 w-72 bg-white rounded-lg shadow-lg border border-neutral-200 p-4 z-10"
                            >
                              <div className="font-medium text-stone-900 mb-2 tracking-tight">AI Assessment Tool</div>
                              <div className="text-sm text-stone-600 leading-relaxed">Complete your organization&apos;s assessment to receive implementation recommendations.</div>
                              <div className="mt-3">
                                <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                                  <Link 
                                    href="/assessment" 
                                    className="text-sm text-[#b392f0] font-medium hover:text-[#9a70e0] transition-colors inline-flex items-center group"
                                    onClick={() => setShowNotification(false)}
                                  >
                                    Access assessment
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1 transform group-hover:translate-x-0.5 transition-transform">
                                      <path d="M14 5L21 12M21 12L14 19M21 12H3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                  </Link>
                                </motion.div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                      <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                        <Button onClick={handleSignOut} invert>Sign Out</Button>
                      </motion.div>
                    </div>
                  </div>

                  <FadeInStagger className="mt-12 grid gap-8 pb-16 md:grid-cols-2">
                    <motion.div
                      whileHover={{
                        y: -5,
                        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)',
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 20,
                      }}
                      className="rounded-2xl border border-neutral-200 bg-white p-6"
                    >
                      <h2 className="flex items-center font-display text-lg font-semibold text-neutral-950">
                        <svg
                          className="mr-2 h-5 w-5 text-[#b392f0]"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M19.4 15C19.2669 15.3016 19.2272 15.6362 19.286 15.9606C19.3448 16.285 19.4995 16.5843 19.73 16.82L19.79 16.88C19.976 17.0657 20.1235 17.2863 20.2241 17.5291C20.3248 17.7719 20.3766 18.0322 20.3766 18.295C20.3766 18.5578 20.3248 18.8181 20.2241 19.0609C20.1235 19.3037 19.976 19.5243 19.79 19.71C19.6043 19.896 19.3837 20.0435 19.1409 20.1441C18.8981 20.2448 18.6378 20.2966 18.375 20.2966C18.1122 20.2966 17.8519 20.2448 17.6091 20.1441C17.3663 20.0435 17.1457 19.896 16.96 19.71L16.9 19.65C16.6643 19.4195 16.365 19.2648 16.0406 19.206C15.7162 19.1472 15.3816 19.1869 15.08 19.32C14.7842 19.4468 14.532 19.6572 14.3543 19.9255C14.1766 20.1938 14.0813 20.5082 14.08 20.83V21C14.08 21.5304 13.8693 22.0391 13.4942 22.4142C13.1191 22.7893 12.6104 23 12.08 23C11.5496 23 11.0409 22.7893 10.6658 22.4142C10.2907 22.0391 10.08 21.5304 10.08 21V20.91C10.0723 20.579 9.96512 20.258 9.77251 19.9887C9.5799 19.7194 9.31074 19.5143 9 19.4C8.69838 19.2669 8.36381 19.2272 8.03941 19.286C7.71502 19.3448 7.41568 19.4995 7.18 19.73L7.12 19.79C6.93425 19.976 6.71368 20.1235 6.47088 20.2241C6.22808 20.3248 5.96783 20.3766 5.705 20.3766C5.44217 20.3766 5.18192 20.3248 4.93912 20.2241C4.69632 20.1235 4.47575 19.976 4.29 19.79C4.10405 19.6043 3.95653 19.3837 3.85588 19.1409C3.75523 18.8981 3.70343 18.6378 3.70343 18.375C3.70343 18.1122 3.75523 17.8519 3.85588 17.6091C3.95653 17.3663 4.10405 17.1457 4.29 16.96L4.35 16.9C4.58054 16.6643 4.73519 16.365 4.794 16.0406C4.85282 15.7162 4.81312 15.3816 4.68 15.08C4.55324 14.7842 4.34276 14.532 4.07447 14.3543C3.80618 14.1766 3.49179 14.0813 3.17 14.08H3C2.46957 14.08 1.96086 13.8693 1.58579 13.4942C1.21071 13.1191 1 12.6104 1 12.08C1 11.5496 1.21071 11.0409 1.58579 10.6658C1.96086 10.2907 2.46957 10.08 3 10.08H3.09C3.42099 10.0723 3.742 9.96512 4.0113 9.77251C4.28059 9.5799 4.48572 9.31074 4.6 9C4.73312 8.69838 4.77282 8.36381 4.714 8.03941C4.65519 7.71502 4.50054 7.41568 4.27 7.18L4.21 7.12C4.02405 6.93425 3.87653 6.71368 3.77588 6.47088C3.67523 6.22808 3.62343 5.96783 3.62343 5.705C3.62343 5.44217 3.67523 5.18192 3.77588 4.93912C3.87653 4.69632 4.02405 4.47575 4.21 4.29C4.39575 4.10405 4.61632 3.95653 4.85912 3.85588C5.10192 3.75523 5.36217 3.70343 5.625 3.70343C5.88783 3.70343 6.14808 3.75523 6.39088 3.85588C6.63368 3.95653 6.85425 4.10405 7.04 4.29L7.1 4.35C7.33568 4.58054 7.63502 4.73519 7.95941 4.794C8.28381 4.85282 8.61838 4.81312 8.92 4.68H9C9.29577 4.55324 9.54802 4.34276 9.72569 4.07447C9.90337 3.80618 9.99872 3.49179 10 3.17V3C10 2.46957 10.2107 1.96086 10.5858 1.58579C10.9609 1.21071 11.4696 1 12 1C12.5304 1 13.0391 1.21071 13.4142 1.58579C13.7893 1.96086 14 2.46957 14 3V3.09C14.0013 3.41179 14.0966 3.72618 14.2743 3.99447C14.452 4.26276 14.7042 4.47324 15 4.6C15.3016 4.73312 15.6362 4.77282 15.9606 4.714C16.285 4.65519 16.5843 4.50054 16.82 4.27L16.88 4.21C17.0657 4.02405 17.2863 3.87653 17.5291 3.77588C17.7719 3.67523 18.0322 3.62343 18.295 3.62343C18.5578 3.62343 18.8181 3.67523 19.0609 3.77588C19.3037 3.87653 19.5243 4.02405 19.71 4.21C19.896 4.39575 20.0435 4.61632 20.1441 4.85912C20.2448 5.10192 20.2966 5.36217 20.2966 5.625C20.2966 5.88783 20.2448 6.14808 20.1441 6.39088C20.0435 6.63368 19.896 6.85425 19.71 7.04L19.65 7.1C19.4195 7.33568 19.2648 7.63502 19.206 7.95941C19.1472 8.28381 19.1869 8.61838 19.32 8.92V9C19.4468 9.29577 19.6572 9.54802 19.9255 9.72569C20.1938 9.90337 20.5082 9.99872 20.83 10H21C21.5304 10 22.0391 10.2107 22.4142 10.5858C22.7893 10.9609 23 11.4696 23 12C23 12.5304 22.7893 13.0391 22.4142 13.4142C22.0391 13.7893 21.5304 14 21 14H20.91C20.5882 14.0013 20.2738 14.0966 20.0055 14.2743C19.7372 14.452 19.5268 14.7042 19.4 15Z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Account Information
                      </h2>
                      <div className="mt-6 space-y-4">
                        <motion.div
                          whileHover={{ x: 5 }}
                          className="flex flex-col border-b border-neutral-100 pb-4"
                        >
                          <span className="text-sm text-neutral-500">
                            Provider
                          </span>
                          <span className="mt-1 font-medium text-neutral-950 capitalize">
                            {user?.app_metadata?.provider || 'Email'}
                          </span>
                        </motion.div>
                        <motion.div
                          whileHover={{ x: 5 }}
                          className="flex flex-col border-b border-neutral-100 pb-4"
                        >
                          <span className="text-sm text-neutral-500">
                            Account ID
                          </span>
                          <span className="mt-1 font-medium text-neutral-950">
                            {user?.id?.substring(0, 8)}...
                          </span>
                        </motion.div>
                        <motion.div
                          whileHover={{ x: 5 }}
                          className="flex flex-col"
                        >
                          <span className="text-sm text-neutral-500">
                            Last Sign In
                          </span>
                          <span className="mt-1 font-medium text-neutral-950">
                            {new Date(
                              user?.last_sign_in_at || '',
                            ).toLocaleDateString()}
                          </span>
                        </motion.div>
                      </div>
                    </motion.div>

                    <motion.div
                      whileHover={{
                        y: -5,
                        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)',
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 20,
                      }}
                      className="rounded-2xl border border-neutral-200 bg-white p-6"
                    >
                      <h2 className="flex items-center font-display text-lg font-semibold text-neutral-950">
                        <svg
                          className="mr-2 h-5 w-5 text-[#b392f0]"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M12 8V12L15 15"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M12 22C16.9706 22 21 17.9706 21 13C21 8.02944 16.9706 4 12 4C7.02944 4 3 8.02944 3 13C3 17.9706 7.02944 22 12 22Z"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M19 2L21 4"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M5 2L3 4"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Your Activity
                      </h2>
                      <p className="mt-2 text-sm text-neutral-600">
                        Track your assessments and activity on AIML UAE.
                      </p>
                      <div className="mt-6 space-y-4">
                        <motion.div
                          whileHover={{ x: 5 }}
                          className="flex items-center justify-between border-b border-neutral-100 pb-4"
                        >
                          <span className="text-neutral-950">
                            Assessments Completed
                          </span>
                          <span className="rounded-md bg-neutral-100 px-2 py-1 font-medium text-neutral-950">
                            0
                          </span>
                        </motion.div>
                        <motion.div
                          whileHover={{ x: 5 }}
                          className="flex items-center justify-between"
                        >
                          <span className="text-neutral-950">
                            Solutions Explored
                          </span>
                          <span className="rounded-md bg-neutral-100 px-2 py-1 font-medium text-neutral-950">
                            0
                          </span>
                        </motion.div>
                      </div>

                      <div className="mt-8">
                        <div className="group relative overflow-hidden rounded-xl bg-stone-50 p-5">
                          <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-[#b392f0] to-[#e2d5f8]"></div>
                          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiNmOGY4ZjgiIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzYgMzRoLTJWMTZoMTB2MmgtOHYxNnptLTQtMmgtOFYxNmgydjE0aDZ2MnptLTE2LTJoLTh2LTZoOHY2em0wLThoLTh2LTZoOHY2em0yNCAxNmgtOHYtNmg4djZ6bTAtOGgtOHYtNmg4djZ6IiBmaWxsPSIjZWNlY2VjIi8+PC9nPjwvc3ZnPg==')] opacity-[0.03]"></div>
                          <div className="relative flex items-center">
                            <motion.div
                              whileHover={{ rotate: 15 }}
                              className="mr-5 shrink-0"
                            >
                              <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-stone-200 bg-white shadow-sm transition-colors group-hover:border-[#e2d5f8]">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="h-7 w-7 text-stone-700 transition-colors group-hover:text-[#b392f0]"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={1}
                                >
                                  <circle cx="12" cy="12" r="10" />
                                  <path d="M12 8v4" />
                                  <path d="M12 16h.01" />
                                </svg>
                              </div>
                            </motion.div>
                            <div>
                              <h3 className="font-medium tracking-tight text-stone-800">
                                AI Strategy Assessment
                              </h3>
                              <p className="mt-1 text-sm leading-relaxed text-stone-600">
                                Complete your assessment to receive tailored
                                implementation recommendations.
                              </p>
                            </div>
                          </div>
                          <div className="mt-5">
                            <motion.div
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              <Button
                                href="/assessment"
                                className="w-full border-none bg-gradient-to-r from-[#b392f0] to-[#9a70e0] py-2.5 tracking-wide shadow-md transition-all hover:from-[#9a70e0] hover:to-[#8352d8]"
                              >
                                Start Assessment
                              </Button>
                            </motion.div>
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      whileHover={{
                        y: -5,
                        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)',
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 20,
                      }}
                      className="rounded-2xl border border-neutral-200 bg-white p-6 md:col-span-2"
                    >
                      <h2 className="flex items-center font-display text-lg font-semibold text-neutral-950">
                        <svg
                          className="mr-2 h-5 w-5 text-[#b392f0]"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M9.5 13.75C9.5 14.72 10.25 15.5 11.17 15.5H13.05C13.85 15.5 14.5 14.82 14.5 13.97C14.5 13.06 14.1 12.73 13.51 12.52L10.5 11.47C9.91 11.26 9.51001 10.94 9.51001 10.02C9.51001 9.18 10.16 8.49001 10.96 8.49001H12.84C13.76 8.49001 14.51 9.27001 14.51 10.24"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M12 7.5V16.5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12C2 6.48 6.48 2 12 2"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M17 3V7H21"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M22 2L17 7"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Recommended For You
                      </h2>
                      <p className="mt-2 text-sm text-neutral-600">
                        Personalized resources based on your profile and
                        interests.
                      </p>

                      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        <motion.div
                          whileHover={{ y: -8 }}
                          transition={{
                            type: 'spring',
                            stiffness: 300,
                            damping: 20,
                          }}
                          className="group relative overflow-hidden rounded-xl"
                        >
                          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiNmOGY4ZjgiIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzYgMzRoLTJWMTZoMTB2MmgtOHYxNnptLTQtMmgtOFYxNmgydjE0aDZ2MnptLTE2LTJoLTh2LTZoOHY2em0wLThoLTh2LTZoOHY2em0yNCAxNmgtOHYtNmg4djZ6bTAtOGgtOHYtNmg4djZ6IiBmaWxsPSIjZWNlY2VjIi8+PC9nPjwvc3ZnPg==')] opacity-[0.03] transition-opacity group-hover:opacity-[0.05]"></div>
                          <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm transition-colors group-hover:border-[#e2d5f8]">
                            <div className="absolute top-0 right-0 h-16 w-16">
                              <div className="absolute top-0 right-0 h-8 w-8 border-b border-l border-stone-200 transition-colors group-hover:border-[#b392f0]"></div>
                            </div>
                            <motion.div
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.4, duration: 0.5 }}
                              className="absolute -top-2 -right-2 rotate-3 transform rounded-md bg-[#b392f0] px-2 py-1 text-xs font-medium text-white shadow-sm"
                            >
                              NEW
                            </motion.div>
                            <h3 className="text-lg font-medium tracking-tight text-stone-900">
                              AI Assessment
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-stone-600">
                              Generate a{' '}
                              <strong className="font-medium text-[#b392f0]">
                                detailed analysis
                              </strong>{' '}
                              of AI implementation opportunities aligned with
                              strategic objectives.
                            </p>
                            <div className="mt-4 mb-5 flex items-center text-xs text-stone-500">
                              <svg
                                className="mr-1.5 h-4 w-4 text-[#b392f0]"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={1.5}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                                />
                              </svg>
                              <span className="tracking-wide">
                                Vetted solution
                              </span>
                            </div>
                            <div className="mt-4">
                              <motion.div
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                              >
                                <Link
                                  href="/assessment"
                                  className="relative block overflow-hidden rounded-md bg-gradient-to-r from-[#b392f0] to-[#9a70e0] px-4 py-2.5 text-center font-medium tracking-wide text-white shadow-md transition-all group-hover:shadow-lg hover:from-[#9a70e0] hover:to-[#8352d8]"
                                >
                                  <span className="relative z-10">
                                    Access Assessment
                                  </span>
                                  <motion.div
                                    initial={{ left: '-100%' }}
                                    whileHover={{ left: '100%' }}
                                    transition={{ duration: 0.5 }}
                                    className="absolute top-0 bottom-0 left-0 h-full w-full bg-white opacity-20"
                                  ></motion.div>
                                </Link>
                              </motion.div>
                            </div>
                          </div>
                        </motion.div>

                        <motion.div
                          whileHover={{ y: -5 }}
                          transition={{
                            type: 'spring',
                            stiffness: 300,
                            damping: 20,
                          }}
                          className="rounded-xl border border-neutral-200 bg-gradient-to-br from-neutral-50 to-white p-5 shadow-sm"
                        >
                          <div className="mb-3 flex items-start">
                            <div className="mr-3 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md border border-[#e2d5f8] bg-[#f9f4ff]">
                              <svg
                                className="h-5 w-5 text-[#b392f0]"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={1.5}
                                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                                />
                              </svg>
                            </div>
                            <h3 className="font-medium text-neutral-950">
                              AI Knowledge Hub
                            </h3>
                          </div>
                          <p className="text-sm text-neutral-600">
                            Access training resources tailored for UAE
                            professionals.
                          </p>
                          <div className="mt-4">
                            <motion.div
                              whileHover={{ x: 5 }}
                              transition={{ type: 'spring', stiffness: 400 }}
                            >
                              <Link
                                href="/blog"
                                className="inline-flex items-center text-sm font-semibold text-[#b392f0] transition-colors hover:text-[#9a70e0]"
                              >
                                Explore Resources
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="ml-1"
                                >
                                  <path
                                    d="M14 5L21 12M21 12L14 19M21 12H3"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </Link>
                            </motion.div>
                          </div>
                        </motion.div>

                        <motion.div
                          whileHover={{ y: -5 }}
                          transition={{
                            type: 'spring',
                            stiffness: 300,
                            damping: 20,
                          }}
                          className="rounded-xl border border-neutral-200 bg-gradient-to-br from-neutral-50 to-white p-5 shadow-sm"
                        >
                          <div className="mb-3 flex items-start">
                            <div className="mr-3 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md border border-[#e2d5f8] bg-[#f9f4ff]">
                              <svg
                                className="h-5 w-5 text-[#b392f0]"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={1.5}
                                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                                />
                              </svg>
                            </div>
                            <h3 className="font-medium text-neutral-950">
                              AI Marketplace
                            </h3>
                          </div>
                          <p className="text-sm text-neutral-600">
                            Find verified AI solutions for your organization.
                          </p>
                          <div className="mt-4">
                            <motion.div
                              whileHover={{ x: 5 }}
                              transition={{ type: 'spring', stiffness: 400 }}
                            >
                              <Link
                                href="/assessment/solutions"
                                className="inline-flex items-center text-sm font-semibold text-[#b392f0] transition-colors hover:text-[#9a70e0]"
                              >
                                Browse Solutions
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="ml-1"
                                >
                                  <path
                                    d="M14 5L21 12M21 12L14 19M21 12H3"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </Link>
                            </motion.div>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  </FadeInStagger>
                </div>
              </div>
            </motion.div>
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
        <div className="flex min-h-[50vh] items-center justify-center">
          <div className="text-center">
            <div className="mb-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="relative mx-auto h-16 w-16"
              >
                <motion.div
                  animate={{
                    rotate: 360,
                    transition: {
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'linear',
                    },
                  }}
                  className="absolute h-full w-full"
                >
                  <div className="absolute h-full w-full rounded-full border-4 border-t-[#b392f0] border-r-[#d1bcf4] border-b-[#e2d5f8] border-l-[#f3ebfe] opacity-50"></div>
                </motion.div>
                <motion.div
                  animate={{
                    rotate: -360,
                    transition: {
                      duration: 3,
                      repeat: Infinity,
                      ease: 'linear',
                    },
                  }}
                  className="absolute inset-0 top-1/8 left-1/8 m-auto h-3/4 w-3/4"
                >
                  <div className="absolute h-full w-full rounded-full border-4 border-t-[#9a70e0] border-r-[#b392f0] border-b-[#d1bcf4] border-l-[#e2d5f8]"></div>
                </motion.div>
              </motion.div>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg font-semibold text-neutral-950"
            >
              Loading your profile...
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-2 text-sm text-neutral-500"
            >
              Preparing your personalized dashboard
            </motion.p>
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
