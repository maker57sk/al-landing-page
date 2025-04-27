"use client";

import Link from 'next/link';
import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/Button';
import { PulsatingButton } from "@/components/magicui/pulsating-button";
import { AuroraText } from '@/components/magicui/aurora-text';
import { EnhancedCard } from '@/components/EnhancedCard';
import { motion } from 'framer-motion';

export function AiAssessmentClient() {
  return (
    <FadeIn>
      <EnhancedCard className="p-8 sm:p-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6 inline-block rounded-full bg-gradient-to-r from-purple-600 to-pink-500 px-5 py-2 shadow-lg">
            <span className="text-sm font-medium uppercase tracking-wider text-white">100% Free</span>
          </div>
          
          <h2 className="font-display text-4xl font-semibold tracking-tight text-neutral-950 mb-4">
            Unlock Your <span className="relative inline-block">
              <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 bg-clip-text text-transparent">
                AI Potential
              </span>
              <motion.span 
                className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 rounded"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </span> with Our Free Assessment
          </h2>
          
          <p className="mt-5 text-lg text-neutral-600 leading-relaxed">
            In just 5 minutes, discover exactly how AI can transform your business. 
            Get an instant, personalized roadmap <span className="font-semibold">worth AED 5,000</span> - completely free, no strings attached.
          </p>
          
          <div className="mt-10 space-y-5">
            <motion.div 
              className="flex items-start p-4 rounded-xl bg-neutral-50 hover:bg-white hover:shadow-md transition-all duration-300"
              whileHover={{ scale: 1.02, x: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 text-white shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-base font-semibold text-neutral-900">Identify 3+ high-ROI AI opportunities</h3>
                <p className="text-neutral-600">Discover the exact AI applications that will generate the most value for your specific business</p>
              </div>
            </motion.div>
            
            <motion.div 
              className="flex items-start p-4 rounded-xl bg-neutral-50 hover:bg-white hover:shadow-md transition-all duration-300"
              whileHover={{ scale: 1.02, x: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-base font-semibold text-neutral-900">Detailed implementation roadmap</h3>
                <p className="text-neutral-600">Step-by-step action plan with timelines and resource estimates to implement each AI opportunity</p>
              </div>
            </motion.div>
            
            <motion.div 
              className="flex items-start p-4 rounded-xl bg-neutral-50 hover:bg-white hover:shadow-md transition-all duration-300"
              whileHover={{ scale: 1.02, x: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-emerald-500 text-white shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 01-1.161.886l-.143.048a1.107 1.107 0 00-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 01-1.652.928l-.679-.906a1.125 1.125 0 00-1.906.172L4.5 15.75l-.612.153M12.75 3.031a9 9 0 00-8.862 12.872M12.75 3.031a9 9 0 016.69 14.036m0 0l-.177-.529A2.25 2.25 0 0017.128 15H16.5l-.324-.324a1.453 1.453 0 00-2.328.377l-.036.073a1.586 1.586 0 01-.982.816l-.99.282c-.55.157-.894.702-.8 1.267l.073.438c.08.474.49.821.97.821.846 0 1.598.542 1.865 1.345l.215.643m5.276-3.67a9.012 9.012 0 01-5.276 3.67m0 0a9 9 0 01-10.275-4.835M15.75 9c0 .896-.393 1.7-1.016 2.25" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-base font-semibold text-neutral-900">UAE-specific AI solutions</h3>
                <p className="text-neutral-600">Access AI solutions and partners that are tailored to UAE&apos;s market and regulatory environment</p>
              </div>
            </motion.div>
          </div>
          
          <div className="mt-10 flex flex-wrap gap-6">
            <Link href="/assessment">
              <PulsatingButton pulseColor="rgba(158, 122, 255, 0.3)" className="px-8 py-3 text-white font-medium">
                Start Free Assessment Now
              </PulsatingButton>
            </Link>
            <Link href="/assessment/solutions">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button invert className="px-6 py-3">
                  <AuroraText>Explore AI Solutions</AuroraText>
                </Button>
              </motion.div>
            </Link>
          </div>
          
          <div className="mt-6 flex items-center justify-center sm:justify-start">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className={`w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br ${
                  ['from-purple-500 to-indigo-600', 
                   'from-blue-500 to-cyan-400',
                   'from-emerald-500 to-teal-600',
                   'from-amber-500 to-orange-600',
                   'from-red-500 to-pink-600'][i-1]
                }`}></div>
              ))}
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-neutral-950">500+ businesses assessed</p>
              <p className="text-xs text-neutral-500">No credit card required</p>
            </div>
          </div>
        </motion.div>
      </EnhancedCard>
    </FadeIn>
  );
} 