'use client'

import { PageIntro } from '@/components/PageIntro'
import { Button } from '@/components/Button'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useEffect } from 'react'
import { AuthCard } from '@/components/AuthCard'
import { EnhancedCard } from '@/components/EnhancedCard'
import { AnimatedList } from '@/components/magicui/animated-list'
import { AuroraText } from '@/components/magicui/aurora-text'
import { AnimatedGradientText } from '@/components/magicui/animated-gradient-text'
import { PulsatingButton } from '@/components/magicui/pulsating-button'
import { motion } from 'framer-motion'

// Define type for AnimatedList items
interface ListItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export function AssessmentContent() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  // Use useEffect for redirect to ensure it happens client-side after render
  useEffect(() => {
    if (!isLoading && user) {
      window.location.href = '/assessment/start'
    }
  }, [user, isLoading])

  const features: ListItem[] = [
    {
      title: "Personalized AI Opportunities",
      description: "Identify 3-5 high-ROI AI implementations specific to your business needs and industry.",
      icon: (
        <div className="flex-shrink-0 h-12 w-12 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
          </svg>
        </div>
      )
    },
    {
      title: "Implementation Roadmap",
      description: "Step-by-step action plan with timeframes, resource requirements, and expected outcomes.",
      icon: (
        <div className="flex-shrink-0 h-12 w-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center shadow-md">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6.878V6a2.25 2.25 0 012.25-2.25h7.5A2.25 2.25 0 0118 6v.878m-12 0c.235-.083.487-.128.75-.128h10.5c.263 0 .515.045.75.128m-12 0A2.25 2.25 0 004.5 9v.878m13.5-3A2.25 2.25 0 0119.5 9v.878m0 0a2.246 2.246 0 00-.75-.128H5.25c-.263 0-.515.045-.75.128m15 0A2.25 2.25 0 0121 12v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6c0-.98.626-1.813 1.5-2.122" />
          </svg>
        </div>
      )
    },
    {
      title: "ROI Analysis",
      description: "Detailed cost-benefit analysis with expected return on investment for each AI opportunity.",
      icon: (
        <div className="flex-shrink-0 h-12 w-12 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center shadow-md">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971z" />
          </svg>
        </div>
      )
    },
    {
      title: "UAE Technology Partners",
      description: "Curated list of UAE-based AI solution providers and experts matched to your needs.",
      icon: (
        <div className="flex-shrink-0 h-12 w-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-md">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
          </svg>
        </div>
      )
    }
  ];

  return (
    <div className="mx-auto max-w-5xl">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left column: Main content */}
        <div>
          <div className="inline-flex items-center px-3 py-1 mb-6 text-sm font-medium rounded-full bg-blue-100 text-blue-800">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Takes Only 5 Minutes</span>
          </div>
          
          <h1 className="font-display text-5xl font-medium tracking-tight text-neutral-950 [text-wrap:balance] sm:text-6xl mb-6">
            Unlock Your <span className="relative">
              <AnimatedGradientText>AI Potential</AnimatedGradientText>
            </span>
          </h1>
          
          <p className="mt-6 text-xl text-neutral-600 leading-relaxed">
            Our AI assessment helps businesses to discover high-impact AI opportunities tailored specifically to your industry, size, and goals.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-5">
            <Link href="/assessment/start" className="inline-block">
              <PulsatingButton>
                Start Free Assessment
              </PulsatingButton>
            </Link>
            <div className="flex items-center text-neutral-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span>No credit card required, 100% free</span>
            </div>
          </div>
          
          <div className="mt-8 flex items-center">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <motion.div 
                  key={i} 
                  className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-br from-neutral-200 to-neutral-300 flex items-center justify-center overflow-hidden"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-neutral-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                </motion.div>
              ))}
              <motion.div 
                className="w-10 h-10 rounded-full border-2 border-white bg-blue-600 flex items-center justify-center text-white text-xs font-medium"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.5 }}
              >
                500+
              </motion.div>
            </div>
            <motion.div 
              className="ml-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <p className="text-sm font-medium text-neutral-900">Trusted by 500+ businesses in UAE</p>
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((i) => (
                  <motion.svg 
                    key={i} 
                    className="w-4 h-4 text-yellow-400" 
                    fill="currentColor" 
                    viewBox="0 0 20 20"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: i * 0.1 }}
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </motion.svg>
                ))}
                <span className="ml-1 text-sm text-neutral-500">4.9/5</span>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Right column: Features and benefits */}
        <div className="relative">
          <div className="relative z-10">
            <EnhancedCard className="p-8">
              <h2 className="font-display text-xl font-semibold mb-6 text-center">
                <AuroraText>What You&apos;ll Get</AuroraText>
              </h2>
              
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <motion.div 
                    key={index}
                    className="flex gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    {feature.icon}
                    <div>
                      <h3 className="font-semibold text-lg text-neutral-900">{feature.title}</h3>
                      <p className="mt-1 text-neutral-600">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-8 pt-6 border-t border-neutral-200">
                <Link href="/assessment/start" className="block">
                  <PulsatingButton className="w-full text-base py-3">
                    Get Your Free Assessment →
                  </PulsatingButton>
                </Link>
              </div>
            </EnhancedCard>
          </div>
          
          {/* Background glow effects */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500 rounded-full filter blur-[80px] opacity-20"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500 rounded-full filter blur-[80px] opacity-20"></div>
        </div>
      </div>
      
      {/* Testimonials */}
      <div className="mt-24">
        <h2 className="font-display text-3xl font-medium text-center mb-12">
          <AuroraText>What UAE Businesses Say</AuroraText>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: "Ahmed Al Marzooqi",
              company: "TechInnovate Dubai",
              text: "The AI assessment helped us identify 3 areas where AI could improve our operations. We've already implemented one solution that's saving us AED 45,000 monthly.",
              position: "CTO"
            },
            {
              name: "Fatima Rahman",
              company: "HealthTech UAE",
              text: "As a healthcare startup, we weren't sure where to start with AI. This assessment gave us a clear roadmap that aligned perfectly with UAE's healthcare regulations.",
              position: "CEO"
            },
            {
              name: "Saeed Al Nahyan",
              company: "Retail Excellence Group",
              text: "The implementation roadmap was incredibly detailed. We followed it step by step and successfully deployed an AI customer service solution that increased satisfaction by 37%.",
              position: "Director of Innovation"
            }
          ].map((testimonial, index) => (
            <motion.div 
              key={index} 
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="flex items-center mb-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div className="ml-4">
                  <h3 className="font-semibold text-lg">{testimonial.name}</h3>
                  <p className="text-sm text-neutral-600">{testimonial.position}, {testimonial.company}</p>
                </div>
              </div>
              <p className="text-neutral-600 italic">&ldquo;{testimonial.text}&rdquo;</p>
              <div className="mt-4 flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* FAQ */}
      <div className="mt-24">
        <h2 className="font-display text-3xl font-medium text-center mb-12">
          <AuroraText>Frequently Asked Questions</AuroraText>
        </h2>
        
        <div className="space-y-6">
          {[
            {
              question: "How long does the assessment take?",
              answer: "The assessment takes approximately 5 minutes to complete. You'll answer a series of questions about your business, and our AI engine will generate your personalized report instantly."
            },
            {
              question: "Is this assessment really free?",
              answer: "Yes, the assessment is completely free with no hidden costs or obligations. We offer this as a way to help UAE businesses understand their AI potential and to showcase our expertise."
            },
            {
              question: "How detailed is the implementation roadmap?",
              answer: "The roadmap includes specific action items, estimated timelines, resource requirements, and expected outcomes. It's designed to be immediately actionable for your business, regardless of your technical expertise."
            },
            {
              question: "Is my data secure and confidential?",
              answer: "Absolutely. We adhere to stringent UAE data protection standards. Your information is encrypted, never shared with third parties, and only used to generate your personalized assessment report."
            }
          ].map((faq, index) => (
            <motion.div 
              key={index} 
              className="border border-neutral-200 rounded-xl p-6 hover:border-blue-300 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            >
              <h3 className="font-semibold text-lg text-neutral-900 mb-2">{faq.question}</h3>
              <p className="text-neutral-600">{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* CTA */}
      <div className="mt-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl font-medium mb-6">
            <AuroraText>Ready to Discover Your AI Potential?</AuroraText>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-neutral-600 mb-8">
            Join 500+ UAE businesses that have transformed their operations with our AI assessment. It only takes 5 minutes to get your personalized roadmap.
          </p>
          <Link href="/assessment/start">
            <PulsatingButton className="text-base px-8 py-4 shadow-md">
              Start Free Assessment Now
            </PulsatingButton>
          </Link>
        </motion.div>
      </div>
    </div>
  )
} 