'use client'

import { useState } from 'react'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import Link from 'next/link'

type Category = string;
type Industry = string;

interface Solution {
  id: number;
  name: string;
  provider: string;
  description: string;
  categories: Category[];
  industries: Industry[];
}

// Define solution data
const solutionsData: Solution[] = [
  {
    id: 1,
    name: "CustomerAI",
    provider: "AI Innovators",
    description: "AI-powered customer service platform that handles routine inquiries, provides immediate responses in multiple languages, and offers seamless escalation to human agents.",
    categories: ["Customer Service", "Arabic Support", "Cloud-based"],
    industries: ["Retail", "Finance", "Technology"]
  },
  {
    id: 2,
    name: "InventoryPredict",
    provider: "Supply Chain AI",
    description: "Machine learning-powered inventory management system that optimizes stock levels, predicts demand patterns, and integrates with major ERP and supply chain systems.",
    categories: ["Inventory Management", "ERP Integration", "Cloud-based"],
    industries: ["Retail", "Manufacturing", "Logistics"]
  },
  {
    id: 3,
    name: "DocuAI",
    provider: "Document Intelligence",
    description: "AI document processing platform that automates data extraction, classification, and routing for invoices, contracts, and forms with multi-language support including Arabic.",
    categories: ["Document Processing", "Arabic Support", "On-premise Available"],
    industries: ["Finance", "Legal", "Government"]
  },
  {
    id: 4,
    name: "DataInsight",
    provider: "Analytics Masters",
    description: "Business intelligence platform with AI-driven analytics that provides actionable insights, automated reporting, and predictive analytics dashboards.",
    categories: ["Business Intelligence", "Predictive Analytics", "Cloud-based"],
    industries: ["Finance", "Healthcare", "Technology"]
  },
  {
    id: 5,
    name: "ProcessAutomation",
    provider: "Workflow AI",
    description: "End-to-end business process automation platform that uses AI to identify optimization opportunities, automate workflows, and provide real-time monitoring.",
    categories: ["Process Automation", "Workflow Optimization", "Arabic Support"],
    industries: ["Manufacturing", "Finance", "Healthcare"]
  },
  {
    id: 6,
    name: "AIConsult",
    provider: "Digital Transformation Experts",
    description: "Full-service AI implementation and consulting service with expertise in MENA region compliance, custom AI solution development, and change management.",
    categories: ["Consulting Services", "MENA Expertise", "Custom Development"],
    industries: ["All Industries"]
  },
]

// Define filter options
const categoryOptions = ["Customer Service", "Business Intelligence", "Document Processing", "Inventory Management", "Process Automation", "Predictive Analytics", "Arabic Support", "Cloud-based", "ERP Integration", "Consulting Services", "MENA Expertise"]
const industryOptions = ["Retail", "Finance", "Technology", "Manufacturing", "Healthcare", "Government", "Legal", "Logistics", "All Industries"]

export default function SolutionsMarketplace() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([])
  const [selectedIndustries, setSelectedIndustries] = useState<Industry[]>([])
  const [viewMode, setViewMode] = useState('grid') // grid or list

  // Filter solutions based on search term and filters
  const filteredSolutions = solutionsData.filter(solution => {
    // Search term filter
    const searchLower = searchTerm.toLowerCase()
    const matchesSearch = searchTerm === '' || 
      solution.name.toLowerCase().includes(searchLower) ||
      solution.provider.toLowerCase().includes(searchLower) ||
      solution.description.toLowerCase().includes(searchLower)
    
    // Category filter
    const matchesCategory = selectedCategories.length === 0 || 
      solution.categories.some(category => selectedCategories.includes(category))
    
    // Industry filter
    const matchesIndustry = selectedIndustries.length === 0 || 
      solution.industries.some(industry => selectedIndustries.includes(industry)) ||
      solution.industries.includes('All Industries')
    
    return matchesSearch && matchesCategory && matchesIndustry
  })

  // Toggle category selection
  const toggleCategory = (category: Category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter(c => c !== category))
    } else {
      setSelectedCategories([...selectedCategories, category])
    }
  }

  // Toggle industry selection
  const toggleIndustry = (industry: Industry) => {
    if (selectedIndustries.includes(industry)) {
      setSelectedIndustries(selectedIndustries.filter(i => i !== industry))
    } else {
      setSelectedIndustries([...selectedIndustries, industry])
    }
  }

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm('')
    setSelectedCategories([])
    setSelectedIndustries([])
  }

  return (
    <>
      <PageIntro eyebrow="AI Solutions Marketplace" title="UAE-Compliant AI Solutions">
        <p>
          Explore our curated selection of AI solutions and service providers
          that match your business needs. Each solution has been vetted for quality,
          reliability, and compliance with UAE regulations.
        </p>
      </PageIntro>

      <Container className="mt-16 md:mt-24">
        <FadeIn>
          <div className="mx-auto max-w-6xl">
            {/* Search and filters section */}
            <div className="mb-8 bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="w-full md:w-1/2">
                  <label htmlFor="search" className="sr-only">Search solutions</label>
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                      <svg className="h-5 w-5 text-neutral-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <input
                      id="search"
                      name="search"
                      className="block w-full rounded-md border-0 py-2 pl-10 text-neutral-950 shadow-sm ring-1 ring-inset ring-neutral-300 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-neutral-600 sm:text-sm"
                      placeholder="Search solutions..."
                      type="search"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-neutral-200' : 'bg-white hover:bg-neutral-100'}`}
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                  >
                    <svg className="h-5 w-5 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                  <button
                    className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-neutral-200' : 'bg-white hover:bg-neutral-100'}`}
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                  >
                    <svg className="h-5 w-5 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-neutral-700 mb-3">Filter by Category</h3>
                  <div className="flex flex-wrap gap-2">
                    {categoryOptions.map((category) => (
                      <button
                        key={category}
                        onClick={() => toggleCategory(category)}
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                          selectedCategories.includes(category)
                            ? 'bg-neutral-950 text-white'
                            : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-neutral-700 mb-3">Filter by Industry</h3>
                  <div className="flex flex-wrap gap-2">
                    {industryOptions.map((industry) => (
                      <button
                        key={industry}
                        onClick={() => toggleIndustry(industry)}
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                          selectedIndustries.includes(industry)
                            ? 'bg-neutral-950 text-white'
                            : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                        }`}
                      >
                        {industry}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {(selectedCategories.length > 0 || selectedIndustries.length > 0 || searchTerm) && (
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-neutral-200">
                  <div className="text-sm text-neutral-600">
                    {filteredSolutions.length} {filteredSolutions.length === 1 ? 'solution' : 'solutions'} found
                  </div>
                  <button
                    onClick={clearFilters}
                    className="text-sm font-medium text-neutral-700 hover:text-neutral-900"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>

            {/* Solutions grid/list */}
            {filteredSolutions.length === 0 ? (
              <div className="bg-white rounded-lg border border-neutral-200 p-8 text-center shadow-sm">
                <svg className="mx-auto h-12 w-12 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="mt-2 text-lg font-semibold text-neutral-900">No matching solutions</h3>
                <p className="mt-1 text-neutral-600">Try adjusting your filters or search term to find what you&apos;re looking for.</p>
                <div className="mt-6">
                  <button
                    onClick={clearFilters}
                    className="inline-flex items-center rounded-md bg-neutral-950 px-3 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
                  >
                    Clear all filters
                  </button>
                </div>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {filteredSolutions.map((solution) => (
                  <div key={solution.id} className="bg-white rounded-lg border border-neutral-200 shadow-md overflow-hidden h-full flex flex-col">
                    <div className="h-48 bg-neutral-100 flex items-center justify-center">
                      <span className="text-2xl font-semibold text-neutral-400">{solution.name}</span>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="mb-4">
                        <h3 className="text-xl font-semibold">{solution.name}</h3>
                        <p className="text-sm text-neutral-500">by {solution.provider}</p>
                      </div>
                      <p className="text-sm text-neutral-600 mb-4 flex-grow">
                        {solution.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {solution.categories.map((category) => {
                          let bgColor, textColor;
                          if (category.includes('Arabic') || category.includes('MENA')) {
                            bgColor = 'bg-green-100';
                            textColor = 'text-green-800';
                          } else if (category.includes('Cloud')) {
                            bgColor = 'bg-purple-100';
                            textColor = 'text-purple-800';
                          } else if (category.includes('Processing') || category.includes('Intelligence')) {
                            bgColor = 'bg-blue-100';
                            textColor = 'text-blue-800';
                          } else if (category.includes('Integration') || category.includes('Optimization')) {
                            bgColor = 'bg-yellow-100';
                            textColor = 'text-yellow-800';
                          } else if (category.includes('Custom')) {
                            bgColor = 'bg-red-100';
                            textColor = 'text-red-800';
                          } else {
                            bgColor = 'bg-blue-100';
                            textColor = 'text-blue-800';
                          }
                          
                          return (
                            <span key={category} className={`inline-flex items-center rounded-full ${bgColor} px-2.5 py-0.5 text-xs font-medium ${textColor}`}>
                              {category}
                            </span>
                          );
                        })}
                      </div>
                      <Link href="/contact">
                        <Button className="w-full">Contact Provider</Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg border border-neutral-200 shadow-md overflow-hidden">
                <div className="divide-y divide-neutral-200">
                  {filteredSolutions.map((solution) => (
                    <div key={solution.id} className="p-6 flex flex-col md:flex-row md:items-center gap-6">
                      <div className="md:w-1/4">
                        <div className="h-24 w-24 bg-neutral-100 flex items-center justify-center rounded-lg">
                          <span className="text-xl font-semibold text-neutral-400">{solution.name[0]}</span>
                        </div>
                      </div>
                      <div className="md:w-2/4">
                        <h3 className="text-lg font-semibold">{solution.name}</h3>
                        <p className="text-sm text-neutral-500 mb-2">by {solution.provider}</p>
                        <p className="text-sm text-neutral-600 mb-2">
                          {solution.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {solution.categories.map((category) => {
                            let bgColor = 'bg-blue-100', textColor = 'text-blue-800';
                            if (category.includes('Arabic') || category.includes('MENA')) {
                              bgColor = 'bg-green-100';
                              textColor = 'text-green-800';
                            }
                            
                            return (
                              <span key={category} className={`inline-flex items-center rounded-full ${bgColor} px-2.5 py-0.5 text-xs font-medium ${textColor}`}>
                                {category}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                      <div className="md:w-1/4 mt-4 md:mt-0 flex justify-end">
                        <Link href="/contact">
                          <Button>Contact Provider</Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </FadeIn>
      </Container>
      
      <Container className="mt-16 md:mt-24">
        <FadeIn>
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="text-2xl font-semibold mb-8">Looking for a Custom Solution?</h2>
            <p className="text-lg mb-10">
              Don&apos;t see what you&apos;re looking for? Our team can help you find or
              develop a custom AI solution tailored to your specific business needs.
            </p>
            
            <Link href="/contact">
              <Button>Schedule a Consultation</Button>
            </Link>
          </div>
        </FadeIn>
      </Container>
    </>
  )
} 