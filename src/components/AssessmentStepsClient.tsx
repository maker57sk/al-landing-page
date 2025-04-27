"use client";

import { FadeIn } from '@/components/FadeIn';
import { motion } from 'framer-motion';

export function AssessmentStepsClient() {
  const steps = [
    {
      number: 1,
      title: "5-Minute Questionnaire",
      description: "Quick questions about your business needs and challenges",
      gradient: "from-purple-600 to-blue-500",
      delay: 0.1
    },
    {
      number: 2,
      title: "Instant AI Analysis",
      description: "Our AI engine immediately processes your data",
      gradient: "from-blue-500 to-cyan-400",
      delay: 0.2
    },
    {
      number: 3,
      title: "Personalized AI Roadmap",
      description: "Get tailored AI recommendations with ROI estimates",
      gradient: "from-cyan-400 to-emerald-500",
      delay: 0.3
    },
    {
      number: 4,
      title: "Implementation Guide",
      description: "Access a ready-to-use plan and UAE-specific solutions",
      gradient: "from-amber-500 to-orange-600",
      delay: 0.4
    }
  ];

  return (
    <FadeIn>
      <div className="rounded-3xl bg-white shadow-lg p-6 lg:p-8 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(#3B82F6 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }}></div>
        </div>
        
        <div className="relative z-10">
          <h3 className="text-center font-display text-2xl font-semibold mb-8 text-neutral-950">
            How It Works
          </h3>
          
          <div className="space-y-6">
            {steps.map((step, index) => (
              <motion.div 
                key={step.number}
                className="flex items-start p-4 rounded-xl hover:bg-neutral-50 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  delay: step.delay,
                  duration: 0.5,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  scale: 1.02, 
                  backgroundColor: "rgba(248, 250, 252, 0.8)" 
                }}
              >
                <div className={`flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br ${step.gradient} text-white shadow-md`}>
                  <span className="text-lg font-semibold">{step.number}</span>
                </div>
                
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-neutral-950">
                    {step.title}
                  </h3>
                  <p className="text-neutral-600">
                    {step.description}
                  </p>
                  
                  {index < steps.length - 1 && (
                    <div className="ml-6 mt-4 h-8 border-l-2 border-dashed border-neutral-300"></div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Added decorative element */}
          <motion.div 
            className="mt-8 text-center text-sm font-medium text-neutral-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-neutral-100 to-neutral-200">
              Average completion time: <span className="text-neutral-950 font-semibold">4.8 minutes</span>
            </div>
          </motion.div>
        </div>
      </div>
    </FadeIn>
  );
} 