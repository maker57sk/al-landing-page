'use client'

import { useState } from 'react'
import { useId } from 'react'
import { Button } from '@/components/Button'
import { FadeIn } from '@/components/FadeIn'

function TextInput({
  label,
  ...props
}: React.ComponentPropsWithoutRef<'input'> & { label: string }) {
  let id = useId()

  return (
    <div className="group relative z-0 transition-all focus-within:z-10">
      <input
        type="text"
        id={id}
        {...props}
        placeholder=" "
        className="peer block w-full border border-neutral-300 bg-transparent px-6 pt-12 pb-4 text-base/6 text-neutral-950 ring-4 ring-transparent transition group-first:rounded-t-2xl group-last:rounded-b-2xl focus:border-neutral-950 focus:ring-neutral-950/5 focus:outline-hidden"
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute top-1/2 left-6 -mt-3 origin-left text-base/6 text-neutral-500 transition-all duration-200 peer-not-placeholder-shown:-translate-y-4 peer-not-placeholder-shown:scale-75 peer-not-placeholder-shown:font-semibold peer-not-placeholder-shown:text-neutral-950 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:font-semibold peer-focus:text-neutral-950"
      >
        {label}
      </label>
    </div>
  )
}

function RadioInput({
  label,
  ...props
}: React.ComponentPropsWithoutRef<'input'> & { label: string }) {
  return (
    <label className="flex gap-x-3">
      <input
        type="radio"
        {...props}
        className="h-6 w-6 flex-none appearance-none rounded-full border border-neutral-950/20 outline-hidden checked:border-[0.5rem] checked:border-neutral-950 focus-visible:ring-1 focus-visible:ring-neutral-950 focus-visible:ring-offset-2"
      />
      <span className="text-base/6 text-neutral-950">{label}</span>
    </label>
  )
}

export function ContactFormClient() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
    budget: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      setStatus('submitting')
      
      // For debugging - log what we're sending
      console.log('Submitting form data:', { ...formData })
      
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      // For debugging - log the response status
      console.log('Response status:', response.status)
      
      // Try to parse the response as JSON
      let data
      try {
        data = await response.json()
        console.log('Response data:', data)
      } catch (parseError) {
        console.error('Error parsing response:', parseError)
        const text = await response.text()
        console.error('Response text:', text)
        throw new Error('Could not parse server response')
      }
      
      if (!response.ok) {
        throw new Error(data?.error || `Server error: ${response.status}`)
      }
      
      setStatus('success')
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        message: '',
        budget: '',
      })
    } catch (error) {
      console.error('Form submission error:', error)
      setStatus('error')
      setErrorMessage(
        error instanceof Error 
          ? error.message 
          : 'An error occurred while submitting the form'
      )
    }
  }

  return (
    <FadeIn className="lg:order-last">
      {status === 'success' ? (
        <div className="rounded-2xl bg-neutral-50 p-8">
          <h2 className="font-display text-xl font-semibold text-neutral-950">
            Thank you!
          </h2>
          <p className="mt-4 text-base text-neutral-600">
            Your message has been sent successfully. We'll get back to you as soon as possible.
          </p>
          <Button 
            type="button" 
            className="mt-8"
            onClick={() => setStatus('idle')}
          >
            Send another message
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <h2 className="font-display text-base font-semibold text-neutral-950">
            Work inquiries
          </h2>
          {status === 'error' && (
            <div className="mt-4 rounded-lg bg-red-100 p-4 text-red-700">
              <p>{errorMessage || 'Something went wrong. Please try again.'}</p>
            </div>
          )}
          <div className="isolate mt-6 -space-y-px rounded-2xl bg-white/50">
            <TextInput 
              label="Name" 
              name="name" 
              autoComplete="name" 
              value={formData.name}
              onChange={handleChange}
              required
            />
            <TextInput
              label="Email"
              type="email"
              name="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <TextInput
              label="Company"
              name="company"
              autoComplete="organization"
              value={formData.company}
              onChange={handleChange}
            />
            <TextInput 
              label="Phone" 
              type="tel" 
              name="phone" 
              autoComplete="tel" 
              value={formData.phone}
              onChange={handleChange}
            />
            <TextInput 
              label="Message" 
              name="message" 
              value={formData.message}
              onChange={handleChange}
              required
            />
            <div className="border border-neutral-300 px-6 py-8 first:rounded-t-2xl last:rounded-b-2xl">
              <fieldset>
                <legend className="text-base/6 text-neutral-500">Budget</legend>
                <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <RadioInput 
                    label="Dh25K – Dh50K" 
                    name="budget" 
                    value="25" 
                    checked={formData.budget === '25'}
                    onChange={handleChange}
                  />
                  <RadioInput 
                    label="Dh50K – Dh100K" 
                    name="budget" 
                    value="50"
                    checked={formData.budget === '50'}
                    onChange={handleChange}
                  />
                  <RadioInput 
                    label="Dh100K – Dh150K" 
                    name="budget" 
                    value="100"
                    checked={formData.budget === '100'}
                    onChange={handleChange}
                  />
                  <RadioInput 
                    label="More than Dh150K" 
                    name="budget" 
                    value="150"
                    checked={formData.budget === '150'}
                    onChange={handleChange}
                  />
                </div>
              </fieldset>
            </div>
          </div>
          {/* eslint-disable-next-line react/no-unescaped-entities */}
          <Button 
            type="submit" 
            className="mt-10"
            disabled={status === 'submitting'}
          >
            {status === 'submitting' ? 'Submitting...' : "Let's work together"}
          </Button>
        </form>
      )}
    </FadeIn>
  )
} 