'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { DevBypassAuth } from '@/components/DevBypassAuth'
import { isDevelopment } from '@/utils/environment'
import ChatAssessmentEnhanced from '@/app/assessment/start/ChatAssessmentEnhanced'
import { motion } from 'framer-motion'

export default function AssessmentStart() {
  // Using state to avoid hydration mismatch
  const [isDevEnvironment, setIsDevEnvironment] = useState(false)
  
  // Set environment after component mounts
  useEffect(() => {
    setIsDevEnvironment(isDevelopment())
  }, [])
  
  // Choose the appropriate auth wrapper based on environment
  const AuthWrapper = isDevEnvironment ? DevBypassAuth : ProtectedRoute
  
  return (
    <AuthWrapper>
      <>
        <div className="relative overflow-hidden">
          {/* Background gradient elements */}
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500/20 rounded-full filter blur-3xl opacity-30" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-500/20 rounded-full filter blur-3xl opacity-30" />
          
          <PageIntro eyebrow="Interactive AI Assessment" title="Discover Your AI Transformation Path">
            <p className="text-lg max-w-3xl mx-auto">
              Chat with our intelligent assistant to uncover tailored AI opportunities for your business.
              Get a personalized roadmap to implement AI solutions that drive real results.
            </p>
            <motion.div 
              className="mt-6 flex flex-wrap items-center justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="flex items-center px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 rounded-full">
                <svg className="h-5 w-5 text-indigo-600 dark:text-indigo-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="ml-2 font-medium">100% Free Assessment</span>
              </div>
              <div className="flex items-center px-4 py-2 bg-blue-50 dark:bg-blue-900/30 rounded-full">
                <svg className="h-5 w-5 text-blue-600 dark:text-blue-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                <span className="ml-2 font-medium">Only 5 Minutes</span>
              </div>
              <div className="flex items-center px-4 py-2 bg-emerald-50 dark:bg-emerald-900/30 rounded-full">
                <svg className="h-5 w-5 text-emerald-600 dark:text-emerald-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 3.5a1.5 1.5 0 013 0V4a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-.5a1.5 1.5 0 000 3h.5a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-.5a1.5 1.5 0 00-3 0v.5a1 1 0 01-1 1H6a1 1 0 01-1-1v-3a1 1 0 00-1-1h-.5a1.5 1.5 0 010-3H4a1 1 0 001-1V6a1 1 0 011-1h3a1 1 0 001-1v-.5z" />
                </svg>
                <span className="ml-2 font-medium">Custom AI Roadmap</span>
              </div>
            </motion.div>
          </PageIntro>

          <Container className="mt-12 md:mt-16 pb-16 relative z-10">
            <div className="max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-950/40 dark:to-blue-950/40 p-1 rounded-2xl shadow-lg"
              >
                <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm rounded-xl overflow-hidden">
                  <div className="p-4 md:p-6">
                    <ChatAssessmentEnhanced />
                  </div>
                </div>
              </motion.div>
              
              <div className="mt-8 text-center text-sm text-neutral-600 dark:text-neutral-400">
                <p>Your data is secure and will never be shared with third parties.</p>
              </div>
            </div>
          </Container>
        </div>
      </>
    </AuthWrapper>
  )
} 