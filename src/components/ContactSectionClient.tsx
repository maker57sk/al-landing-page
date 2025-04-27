"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/Button';
import { PulsatingButton } from '@/components/magicui/pulsating-button';
import { AuroraText } from '@/components/magicui/aurora-text';

export function ContactSectionClient() {
  return (
    <FadeIn>
      <div className="-mx-6 rounded-4xl bg-gradient-to-br from-neutral-950 to-neutral-900 px-6 py-20 sm:mx-0 sm:py-32 md:px-12 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden opacity-30">
          <div className="absolute -top-[40%] -left-[10%] w-[70%] h-[70%] bg-gradient-to-r from-purple-600/40 to-blue-600/30 rounded-full filter blur-[120px] animate-blob"></div>
          <div className="absolute -bottom-[30%] -right-[10%] w-[60%] h-[60%] bg-gradient-to-r from-pink-600/30 to-orange-600/20 rounded-full filter blur-[120px] animate-blob animation-delay-2000"></div>
          <div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] bg-gradient-to-r from-blue-600/30 to-cyan-600/20 rounded-full filter blur-[120px] animate-blob animation-delay-4000"></div>
          
          {/* Dot pattern */}
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.8) 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }}></div>
        </div>
        
        <div className="mx-auto max-w-4xl relative z-10">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display text-4xl font-medium [text-wrap:balance] text-white sm:text-5xl mb-2">
                Tell us about your <span className="relative">
                  <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400">project</span>
                  <motion.span 
                    className="absolute bottom-0 left-0 w-full h-[5px] bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                  />
                </span>
              </h2>
              
              <motion.p 
                className="mt-4 text-lg text-neutral-300"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Ready to transform your business with AI? We&apos;d love to hear from you.
              </motion.p>
              
              <div className="mt-10 space-y-6">
                <div className="flex flex-col sm:flex-row gap-6">
                  <motion.div 
                    className="relative group"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    whileHover={{ scale: 1.03 }}
                  >
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full opacity-70 blur-sm group-hover:opacity-100 transition duration-300"></div>
                    <Link href="/contact">
                      <button className="relative flex items-center px-8 py-4 bg-neutral-900 rounded-full text-white font-medium text-lg">
                        <span className="mr-3">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                          </svg>
                        </span>
                        <AuroraText>Contact Us</AuroraText>
                      </button>
                    </Link>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
                    <Link href="/assessment">
                      <PulsatingButton pulseColor="rgba(59, 130, 246, 0.5)" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium text-lg rounded-full flex items-center">
                        <span className="mr-3">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v1.5M3 21v-6m0 0l2.77-.693a9 9 0 016.208.682l.108.054a9 9 0 006.086.71l3.114-.732a48.524 48.524 0 01-.005-10.499l-3.11.732a9 9 0 01-6.085-.711l-.108-.054a9 9 0 00-6.208-.682L3 4.5M3 15V4.5" />
                          </svg>
                        </span>
                        Free 5-Min AI Assessment
                      </PulsatingButton>
                    </Link>
                  </motion.div>
                </div>
                
                <motion.div 
                  className="mt-10 pt-10 border-t border-white/10 flex items-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                >
                  <div className="flex -space-x-2 mr-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-neutral-900 flex items-center justify-center bg-gradient-to-br from-neutral-800 to-neutral-900 shadow-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-white">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                        </svg>
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-white font-medium">Fast response guaranteed</p>
                    <p className="text-neutral-400 text-sm">Usually within 24 hours</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </FadeIn>
  );
} 