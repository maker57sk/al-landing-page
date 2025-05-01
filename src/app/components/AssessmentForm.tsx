'use client'

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';

interface FormData {
  'company-name': string;
  'industry': string;
  'company-size': string;
  'region': string;
  'data-availability': string;
  'tech-infrastructure': string;
  'ai-experience': string;
  'primary-goals': string;
  'business-challenges': string;
}

export default function AssessmentForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    'company-name': '',
    'industry': '',
    'company-size': '',
    'region': '',
    'data-availability': '',
    'tech-infrastructure': '',
    'ai-experience': '',
    'primary-goals': '',
    'business-challenges': '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validate required fields
      const requiredFields = ['company-name', 'industry', 'company-size', 'region'];
      const missingFields = requiredFields.filter(field => !formData[field as keyof FormData]);
      
      if (missingFields.length > 0) {
        toast.error(`Please fill in all required fields: ${missingFields.join(', ')}`);
        setIsSubmitting(false);
        return;
      }

      const response = await fetch('/api/assessment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to submit assessment');
      }

      if (data.success && data.sessionId) {
        toast.success('Assessment submitted successfully!');
        // Redirect to results page with session ID
        router.push(`/assessment/results/${data.sessionId}`);
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (error) {
      console.error('Error submitting assessment:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to submit assessment. Please try again.');
      
      // Add retry button to toast if it's a server error
      if (error instanceof Error && error.message.includes('Failed to submit')) {
        toast((t: { id: string }) => (
          <div>
            <p>Failed to submit assessment.</p>
            <button
              onClick={() => {
                toast.dismiss(t.id);
                handleSubmit(e);
              }}
              className="mt-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Retry
            </button>
          </div>
        ), { duration: 5000 });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto p-6">
      <div className="space-y-4">
        <div>
          <label htmlFor="company-name" className="block text-sm font-medium text-gray-700">
            Company Name *
          </label>
          <input
            type="text"
            name="company-name"
            id="company-name"
            required
            value={formData['company-name']}
            onChange={handleInputChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="industry" className="block text-sm font-medium text-gray-700">
            Industry *
          </label>
          <select
            name="industry"
            id="industry"
            required
            value={formData.industry}
            onChange={handleInputChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          >
            <option value="">Select Industry</option>
            <option value="technology">Technology</option>
            <option value="healthcare">Healthcare</option>
            <option value="finance">Finance</option>
            <option value="retail">Retail</option>
            <option value="manufacturing">Manufacturing</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="company-size" className="block text-sm font-medium text-gray-700">
            Company Size *
          </label>
          <select
            name="company-size"
            id="company-size"
            required
            value={formData['company-size']}
            onChange={handleInputChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          >
            <option value="">Select Company Size</option>
            <option value="1-50">1-50 employees</option>
            <option value="51-200">51-200 employees</option>
            <option value="201-1000">201-1000 employees</option>
            <option value="1001+">1001+ employees</option>
          </select>
        </div>

        <div>
          <label htmlFor="region" className="block text-sm font-medium text-gray-700">
            Region *
          </label>
          <select
            name="region"
            id="region"
            required
            value={formData.region}
            onChange={handleInputChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          >
            <option value="">Select Region</option>
            <option value="uae">UAE</option>
            <option value="gcc">Other GCC Countries</option>
            <option value="mena">MENA Region</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="data-availability" className="block text-sm font-medium text-gray-700">
            Data Availability
          </label>
          <select
            name="data-availability"
            id="data-availability"
            value={formData['data-availability']}
            onChange={handleInputChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          >
            <option value="">Select Data Availability</option>
            <option value="structured">Structured Data Available</option>
            <option value="unstructured">Unstructured Data Available</option>
            <option value="both">Both Structured and Unstructured</option>
            <option value="limited">Limited Data Available</option>
          </select>
        </div>

        <div>
          <label htmlFor="tech-infrastructure" className="block text-sm font-medium text-gray-700">
            Technical Infrastructure
          </label>
          <select
            name="tech-infrastructure"
            id="tech-infrastructure"
            value={formData['tech-infrastructure']}
            onChange={handleInputChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          >
            <option value="">Select Technical Infrastructure</option>
            <option value="cloud">Cloud-based</option>
            <option value="on-premise">On-premise</option>
            <option value="hybrid">Hybrid</option>
            <option value="limited">Limited Infrastructure</option>
          </select>
        </div>

        <div>
          <label htmlFor="ai-experience" className="block text-sm font-medium text-gray-700">
            AI/ML Experience
          </label>
          <select
            name="ai-experience"
            id="ai-experience"
            value={formData['ai-experience']}
            onChange={handleInputChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          >
            <option value="">Select AI/ML Experience</option>
            <option value="none">No Experience</option>
            <option value="basic">Basic Understanding</option>
            <option value="intermediate">Some Implementation</option>
            <option value="advanced">Advanced Implementation</option>
          </select>
        </div>

        <div>
          <label htmlFor="primary-goals" className="block text-sm font-medium text-gray-700">
            Primary Goals with AI
          </label>
          <textarea
            name="primary-goals"
            id="primary-goals"
            rows={3}
            value={formData['primary-goals']}
            onChange={handleInputChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            placeholder="What are your main objectives for implementing AI?"
          />
        </div>

        <div>
          <label htmlFor="business-challenges" className="block text-sm font-medium text-gray-700">
            Business Challenges
          </label>
          <textarea
            name="business-challenges"
            id="business-challenges"
            rows={3}
            value={formData['business-challenges']}
            onChange={handleInputChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            placeholder="What are the main challenges you're trying to address?"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className={`
            inline-flex justify-center rounded-md border border-transparent bg-blue-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
            ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Submitting...
            </>
          ) : (
            'Submit Assessment'
          )}
        </button>
      </div>
    </form>
  );
} 