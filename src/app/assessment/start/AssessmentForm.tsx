'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/Button'
import React from 'react'

export default function AssessmentForm() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Company info
    'company-name': '',
    'industry': '',
    'company-size': '',
    'region': '',
    // Tech assessment
    'data-availability': '',
    'tech-infrastructure': '',
    'ai-experience': '',
    // Business goals
    'primary-goals': '',
    'business-challenges': ''
  })

  const totalSteps = 3

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const nextStep = () => {
    // Validate current step
    if (currentStep === 1) {
      if (!formData['company-name'] || !formData['industry'] || !formData['company-size'] || !formData['region']) {
        setError('Please complete all fields before proceeding')
        return
      }
    } else if (currentStep === 2) {
      if (!formData['data-availability'] || !formData['tech-infrastructure'] || !formData['ai-experience']) {
        setError('Please complete all fields before proceeding')
        return
      }
    }

    setError('')
    setCurrentStep(currentStep + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const prevStep = () => {
    setError('')
    setCurrentStep(currentStep - 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    
    if (!formData['primary-goals'] || !formData['business-challenges']) {
      setError('Please complete all fields before submitting')
      return
    }

    setIsSubmitting(true)
    setError('')
    
    try {
      const response = await fetch('/api/assessment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Failed to submit assessment')
      }

      const data = await response.json()
      
      // Store the session ID in localStorage or sessionStorage if needed
      sessionStorage.setItem('assessmentSessionId', data.sessionId)
      
      // Redirect to results page
      router.push('/assessment/results')
    } catch (err) {
      console.error('Error submitting assessment:', err)
      setError('There was an error submitting your assessment. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Render progress bar
  const renderProgressBar = () => {
    return (
      <div className="mb-8">
        <div className="relative pt-8">
          <div className="mb-4 flex justify-between text-sm font-medium">
            <div className={`text-center ${currentStep >= 1 ? 'text-neutral-950' : 'text-neutral-400'}`}>
              Company Info
            </div>
            <div className={`text-center ${currentStep >= 2 ? 'text-neutral-950' : 'text-neutral-400'}`}>
              Technology
            </div>
            <div className={`text-center ${currentStep >= 3 ? 'text-neutral-950' : 'text-neutral-400'}`}>
              Business Goals
            </div>
          </div>

          <div className="overflow-hidden rounded-full bg-neutral-200">
            <div
              className="h-2 rounded-full bg-neutral-950 transition-all duration-500"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            ></div>
          </div>

          <div className="absolute top-0 flex w-full justify-between">
            <div className={`flex h-8 w-8 items-center justify-center rounded-full ${currentStep >= 1 ? 'bg-neutral-950 text-white' : 'bg-neutral-200 text-neutral-400'}`}>
              1
            </div>
            <div className={`flex h-8 w-8 items-center justify-center rounded-full ${currentStep >= 2 ? 'bg-neutral-950 text-white' : 'bg-neutral-200 text-neutral-400'}`}>
              2
            </div>
            <div className={`flex h-8 w-8 items-center justify-center rounded-full ${currentStep >= 3 ? 'bg-neutral-950 text-white' : 'bg-neutral-200 text-neutral-400'}`}>
              3
            </div>
          </div>
        </div>
        <p className="mt-4 text-center text-sm text-neutral-600">
          Step {currentStep} of {totalSteps} - {Math.round((currentStep / totalSteps) * 100)}% Complete
        </p>
      </div>
    )
  }

  return (
    <form className="mx-auto max-w-3xl" onSubmit={handleSubmit}>
      {renderProgressBar()}

      {error && (
        <div className="mb-6 rounded-md bg-red-50 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Error</h3>
              <div className="mt-2 text-sm text-red-700">
                <p>{error}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    
      <div className="space-y-10">
        {/* Step 1: Company Information */}
        {currentStep === 1 && (
          <>
            <div className="space-y-1">
              <h2 className="text-lg font-semibold leading-8 text-neutral-950">
                Company Information
              </h2>
              <p className="text-sm text-neutral-600">Tell us about your organization to help us provide relevant AI recommendations.</p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
              <div className="sm:col-span-3">
                <label htmlFor="company-name" className="block text-sm font-medium leading-6 text-neutral-950">
                  Company name
                </label>
                <div className="mt-2">
                  <input
                    type="text"
                    name="company-name"
                    id="company-name"
                    value={formData['company-name']}
                    onChange={handleInputChange}
                    className="block w-full rounded-md border-0 py-1.5 text-neutral-950 shadow-sm ring-1 ring-inset ring-neutral-300 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-neutral-600 sm:text-sm sm:leading-6"
                    required
                  />
                </div>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="industry" className="block text-sm font-medium leading-6 text-neutral-950">
                  Industry
                </label>
                <div className="mt-2">
                  <select
                    id="industry"
                    name="industry"
                    value={formData['industry']}
                    onChange={handleInputChange}
                    className="block w-full rounded-md border-0 py-1.5 text-neutral-950 shadow-sm ring-1 ring-inset ring-neutral-300 focus:ring-2 focus:ring-inset focus:ring-neutral-600 sm:text-sm sm:leading-6"
                    required
                  >
                    <option value="">Select industry</option>
                    <option value="finance">Finance & Banking</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="retail">Retail & E-commerce</option>
                    <option value="manufacturing">Manufacturing</option>
                    <option value="technology">Technology</option>
                    <option value="education">Education</option>
                    <option value="government">Government</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <p className="mt-1 text-xs text-neutral-500">Your industry helps us identify the most relevant AI applications.</p>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="company-size" className="block text-sm font-medium leading-6 text-neutral-950">
                  Company size
                </label>
                <div className="mt-2">
                  <select
                    id="company-size"
                    name="company-size"
                    value={formData['company-size']}
                    onChange={handleInputChange}
                    className="block w-full rounded-md border-0 py-1.5 text-neutral-950 shadow-sm ring-1 ring-inset ring-neutral-300 focus:ring-2 focus:ring-inset focus:ring-neutral-600 sm:text-sm sm:leading-6"
                    required
                  >
                    <option value="">Select size</option>
                    <option value="small">Small (1-50 employees)</option>
                    <option value="medium">Medium (51-250 employees)</option>
                    <option value="large">Large (251-1000 employees)</option>
                    <option value="enterprise">Enterprise (1000+ employees)</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="region" className="block text-sm font-medium leading-6 text-neutral-950">
                  Region
                </label>
                <div className="mt-2">
                  <select
                    id="region"
                    name="region"
                    value={formData['region']}
                    onChange={handleInputChange}
                    className="block w-full rounded-md border-0 py-1.5 text-neutral-950 shadow-sm ring-1 ring-inset ring-neutral-300 focus:ring-2 focus:ring-inset focus:ring-neutral-600 sm:text-sm sm:leading-6"
                    required
                  >
                    <option value="">Select region</option>
                    <option value="uae">UAE</option>
                    <option value="gcc">Other GCC</option>
                    <option value="mena">MENA</option>
                    <option value="europe">Europe</option>
                    <option value="americas">Americas</option>
                    <option value="asia">Asia Pacific</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <p className="mt-1 text-xs text-neutral-500">We&apos;ll provide regionally compliant AI solutions.</p>
              </div>
            </div>
          </>
        )}

        {/* Step 2: Technology Assessment */}
        {currentStep === 2 && (
          <>
            <div className="space-y-1">
              <h2 className="text-lg font-semibold leading-8 text-neutral-950">
                Technology Assessment
              </h2>
              <p className="text-sm text-neutral-600">Help us understand your current technology landscape to recommend suitable AI solutions.</p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
              <div className="sm:col-span-6">
                <label htmlFor="data-availability" className="block text-sm font-medium leading-6 text-neutral-950">
                  What type of data does your organization collect and store?
                </label>
                <div className="mt-2">
                  <select
                    id="data-availability"
                    name="data-availability"
                    value={formData['data-availability']}
                    onChange={handleInputChange}
                    className="block w-full rounded-md border-0 py-1.5 text-neutral-950 shadow-sm ring-1 ring-inset ring-neutral-300 focus:ring-2 focus:ring-inset focus:ring-neutral-600 sm:text-sm sm:leading-6"
                    required
                  >
                    <option value="">Select data availability</option>
                    <option value="structured">Structured data (databases, spreadsheets)</option>
                    <option value="unstructured">Unstructured data (documents, images, etc.)</option>
                    <option value="both">Both structured and unstructured data</option>
                    <option value="limited">Limited data collection</option>
                    <option value="none">No significant data collection</option>
                  </select>
                </div>
                <p className="mt-1 text-xs text-neutral-500">Data is the foundation of AI. Different AI solutions require different types of data.</p>
              </div>

              <div className="sm:col-span-6">
                <label htmlFor="tech-infrastructure" className="block text-sm font-medium leading-6 text-neutral-950">
                  How would you describe your current technology infrastructure?
                </label>
                <div className="mt-2">
                  <select
                    id="tech-infrastructure"
                    name="tech-infrastructure"
                    value={formData['tech-infrastructure']}
                    onChange={handleInputChange}
                    className="block w-full rounded-md border-0 py-1.5 text-neutral-950 shadow-sm ring-1 ring-inset ring-neutral-300 focus:ring-2 focus:ring-inset focus:ring-neutral-600 sm:text-sm sm:leading-6"
                    required
                  >
                    <option value="">Select infrastructure level</option>
                    <option value="advanced">Advanced (cloud-based, modern tech stack)</option>
                    <option value="moderate">Moderate (mix of cloud and on-premises)</option>
                    <option value="legacy">Legacy systems (primarily on-premises)</option>
                    <option value="minimal">Minimal technology adoption</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-6">
                <label htmlFor="ai-experience" className="block text-sm font-medium leading-6 text-neutral-950">
                  What is your organization&apos;s experience with AI?
                </label>
                <div className="mt-2">
                  <select
                    id="ai-experience"
                    name="ai-experience"
                    value={formData['ai-experience']}
                    onChange={handleInputChange}
                    className="block w-full rounded-md border-0 py-1.5 text-neutral-950 shadow-sm ring-1 ring-inset ring-neutral-300 focus:ring-2 focus:ring-inset focus:ring-neutral-600 sm:text-sm sm:leading-6"
                    required
                  >
                    <option value="">Select experience level</option>
                    <option value="extensive">Extensive (multiple AI implementations)</option>
                    <option value="moderate">Moderate (one or two AI projects)</option>
                    <option value="beginners">Beginners (planning first AI project)</option>
                    <option value="none">No experience with AI</option>
                  </select>
                </div>
                <p className="mt-1 text-xs text-neutral-500">We&apos;ll tailor the complexity of our recommendations based on your AI maturity.</p>
              </div>
            </div>
          </>
        )}

        {/* Step 3: Business Challenges & Goals */}
        {currentStep === 3 && (
          <>
            <div className="space-y-1">
              <h2 className="text-lg font-semibold leading-8 text-neutral-950">
                Business Challenges & Goals
              </h2>
              <p className="text-sm text-neutral-600">Help us understand your specific needs to provide the most relevant AI recommendations.</p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
              <div className="sm:col-span-6">
                <label htmlFor="primary-goals" className="block text-sm font-medium leading-6 text-neutral-950">
                  What are your primary goals for implementing AI?
                </label>
                <div className="mt-2">
                  <select
                    id="primary-goals"
                    name="primary-goals"
                    value={formData['primary-goals']}
                    onChange={handleInputChange}
                    className="block w-full rounded-md border-0 py-1.5 text-neutral-950 shadow-sm ring-1 ring-inset ring-neutral-300 focus:ring-2 focus:ring-inset focus:ring-neutral-600 sm:text-sm sm:leading-6"
                    required
                  >
                    <option value="">Select primary goal</option>
                    <option value="efficiency">Improving operational efficiency</option>
                    <option value="customer">Enhancing customer experience</option>
                    <option value="products">Developing new products/services</option>
                    <option value="decision">Improving decision making</option>
                    <option value="costs">Reducing costs</option>
                    <option value="exploring">Exploring AI capabilities</option>
                  </select>
                </div>
                <p className="mt-1 text-xs text-neutral-500">This helps us prioritize AI solutions that align with your goals.</p>
              </div>

              <div className="sm:col-span-6">
                <label htmlFor="business-challenges" className="block text-sm font-medium leading-6 text-neutral-950">
                  What business challenges are you trying to solve?
                </label>
                <div className="mt-2">
                  <textarea
                    id="business-challenges"
                    name="business-challenges"
                    rows={4}
                    value={formData['business-challenges']}
                    onChange={handleInputChange}
                    className="block w-full rounded-md border-0 py-1.5 text-neutral-950 shadow-sm ring-1 ring-inset ring-neutral-300 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-neutral-600 sm:text-sm sm:leading-6"
                    placeholder="Describe your key business challenges..."
                    required
                  />
                </div>
                <p className="mt-1 text-xs text-neutral-500">Be specific about your pain points for more accurate recommendations.</p>
              </div>
            </div>

            <div className="mt-4 rounded-md bg-blue-50 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1V9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3 flex-1 md:flex md:justify-between">
                  <p className="text-sm text-blue-700">
                    Your free AI Assessment Report will be generated immediately after submission.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="mt-10 flex items-center justify-between border-t border-neutral-200 pt-6">
        {currentStep > 1 && (
          <Button type="button" invert onClick={prevStep}>
            Back
          </Button>
        )}
        {currentStep < totalSteps ? (
          <div className={`${currentStep > 1 ? '' : 'ml-auto'}`}>
            <Button type="button" onClick={nextStep}>
              Continue
            </Button>
          </div>
        ) : (
          <div className={`${currentStep > 1 ? '' : 'ml-auto'}`}>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Processing...' : 'Get My Free AI Assessment'}
            </Button>
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-center">
        <div className="text-center text-sm text-neutral-500">
          <div className="mb-1 flex items-center justify-center">
            <svg className="mr-1 h-4 w-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            100% secure and confidential
          </div>
          <div>We never share your information with third parties.</div>
        </div>
      </div>
    </form>
  )
} 