'use client'

import { useEffect, useState, ReactNode } from 'react'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { DevBypassAuth } from '@/components/DevBypassAuth'
import { isDevelopment } from '@/utils/environment'
import ChatAssessmentEnhanced from '@/app/assessment/start/ChatAssessmentEnhanced'
import { motion } from 'framer-motion'

// Import MagicUI components
interface AnimatedGridPatternProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  speed?: "slow" | "medium" | "fast";
  [key: string]: any;
}

const AnimatedGridPattern = ({ 
  children, 
  className = "", 
  containerClassName = "", 
  speed = "slow",
  ...props 
}: AnimatedGridPatternProps) => {
  const patternOpacity = 0.05;
  
  return (
    <div className={`relative ${containerClassName}`} {...props}>
      <div className="absolute inset-0 z-0 overflow-hidden opacity-50">
        <div 
          className={`absolute inset-0 bg-grid-pattern ${
            speed === "fast" 
              ? "animate-grid-pattern-fast" 
              : speed === "medium"
              ? "animate-grid-pattern-medium"
              : "animate-grid-pattern-slow"
          }`}
          style={{
            backgroundSize: "30px 30px",
            backgroundImage: `linear-gradient(to right, rgba(var(--grid-color, 0, 0, 255), ${patternOpacity}) 1px, transparent 1px), 
                              linear-gradient(to bottom, rgba(var(--grid-color, 0, 0, 255), ${patternOpacity}) 1px, transparent 1px)`,
            maskImage: "radial-gradient(ellipse at center, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.8) 60%, rgba(0, 0, 0, 0) 80%)"
          }}
        ></div>
      </div>
      <div className={`relative z-10 ${className}`}>{children}</div>
    </div>
  );
};

// Text Animate component for enhancing text display
interface TextAnimateProps {
  children: ReactNode;
  text?: string;
  className?: string;
  once?: boolean;
  repeatDelay?: number;
  [key: string]: any;
}

const TextAnimate = ({ 
  children, 
  text, 
  className = "", 
  once = true, 
  repeatDelay = 0, 
  ...rest 
}: TextAnimateProps) => {
  const content = text || children;
  
  return (
    <span className={`inline-block ${className}`} {...rest}>
      {typeof content === "string" ? (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {content.split(" ").map((word, i) => (
            <motion.span
              key={`${word}-${i}`}
              className="inline-block"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: i * 0.1,
                duration: 0.4,
                ease: "easeIn"
              }}
            >
              {word}
              <span className="inline-block">&nbsp;</span>
            </motion.span>
          ))}
        </motion.span>
      ) : (
        content
      )}
    </span>
  );
};

// Shiny Border component for the assessment container
interface ShineBorderProps {
  children: ReactNode;
  className?: string;
  borderWidth?: number;
  interval?: number;
}

const ShineBorder = ({ 
  children, 
  className = "", 
  borderWidth = 1, 
  interval = 3 
}: ShineBorderProps) => {
  return (
    <div 
      className={`group relative p-[1px] overflow-hidden rounded-xl ${className}`}
      style={{
        background: `linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(59, 130, 246, 0.6) 50%, rgba(0,0,0,0) 100%)`,
        backgroundSize: '200% 100%',
        animation: `shine ${interval}s linear infinite`
      }}
    >
      <style jsx global>{`
        @keyframes shine {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
      {children}
    </div>
  );
};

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
        <AnimatedGridPattern
          containerClassName="min-h-screen"
          className="relative overflow-hidden"
          speed="slow"
        >
          {/* Background gradient elements */}
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500/20 rounded-full filter blur-3xl opacity-30" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-500/20 rounded-full filter blur-3xl opacity-30" />
          
          <PageIntro 
            eyebrow="Interactive AI Assessment"
            title="Discover Your AI Transformation Path"
          >
            <TextAnimate className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight">
              Discover Your AI Transformation Path
            </TextAnimate>
            <p className="text-lg max-w-3xl mx-auto mt-6">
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
              <ShineBorder className="shadow-xl" interval={5}>
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="bg-gradient-to-br from-indigo-50/90 to-blue-50/90 dark:from-indigo-950/90 dark:to-blue-950/90 rounded-xl"
                >
                  <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm rounded-xl overflow-hidden">
                    <div className="p-4 md:p-6">
                      <ChatAssessmentEnhanced />
                    </div>
                  </div>
                </motion.div>
              </ShineBorder>
              
              <div className="mt-8 text-center text-sm text-neutral-600 dark:text-neutral-400">
                <p>Your data is secure and will never be shared with third parties.</p>
              </div>
            </div>
          </Container>
        </AnimatedGridPattern>
      </>
    </AuthWrapper>
  )
} 