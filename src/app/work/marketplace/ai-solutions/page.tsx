'use client'

import { useState } from 'react'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import Link from 'next/link'

// Define types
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

// Define Zapier AI solution data
const solutionsData: Solution[] = [
  {
    id: 1,
    name: "Zapier AI Actions",
    provider: "Zapier",
    description: "Automate tasks using AI with natural language instructions. Zapier's AI Actions can summarize content, draft emails, analyze data, and generate creative content across your workflow.",
    categories: ["Workflow Automation", "Content Generation", "Language Processing"],
    industries: ["All Industries"]
  },
  {
    id: 2,
    name: "Zapier Email Parser",
    provider: "Zapier",
    description: "Extract structured data from emails automatically. Parse information from invoices, orders, and inquiries to automatically route data to your CRM, spreadsheets, or other business tools.",
    categories: ["Email Automation", "Document Processing", "Data Extraction"],
    industries: ["Retail", "Finance", "Technology", "Customer Service"]
  },
  {
    id: 3,
    name: "Zapier AI Summarizer",
    provider: "Zapier",
    description: "Automatically condense emails, articles, and documents into clear, concise summaries. Save time and extract key information quickly from any text-based content.",
    categories: ["Content Summarization", "Productivity", "Language Processing"],
    industries: ["Media", "Research", "Legal", "Education"]
  },
  {
    id: 4,
    name: "Zapier UI Generator",
    provider: "Zapier",
    description: "Create customized user interfaces for your Zaps without coding. Build branded forms, landing pages, and user experiences that connect directly to your automation workflows.",
    categories: ["User Interface", "No-Code Tools", "Custom Development"],
    industries: ["Marketing", "Technology", "Customer Service"]
  },
  {
    id: 5,
    name: "Zapier Data Formatter",
    provider: "Zapier",
    description: "Clean, transform, and standardize data automatically between your apps. Ensure consistency in your automation workflows with AI-powered data formatting.",
    categories: ["Data Processing", "Workflow Optimization", "Integration Tools"],
    industries: ["Finance", "Healthcare", "Technology", "Logistics"]
  },
  {
    id: 6,
    name: "Zapier Flow Builder",
    provider: "Zapier",
    description: "AI-assisted workflow designer that suggests optimal automation paths based on your business needs and connected apps. Reduce setup time and create more effective workflows.",
    categories: ["Workflow Design", "AI Assistant", "Process Automation"],
    industries: ["All Industries"]
  },
]

// Define filter options
const categoryOptions: Category[] = ["Workflow Automation", "Content Generation", "Language Processing", "Email Automation", "Document Processing", "Data Extraction", "Content Summarization", "Productivity", "User Interface", "No-Code Tools", "Custom Development", "Data Processing", "Workflow Optimization", "Integration Tools", "Workflow Design", "AI Assistant", "Process Automation"]
const industryOptions: Industry[] = ["All Industries", "Retail", "Finance", "Technology", "Customer Service", "Media", "Research", "Legal", "Education", "Marketing", "Healthcare", "Logistics"]

export default function ZapierSolutionsMarketplace() {
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([])
  const [selectedIndustries, setSelectedIndustries] = useState<Industry[]>([])
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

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
      <PageIntro eyebrow="Zapier AI Solutions" title="Zapier AI Tools and Integrations">
        <p>
          Explore our curated collection of Zapier AI solutions and integration tools
          to enhance your workflow automation. These solutions help you connect your
          business tools with AI-powered capabilities for greater efficiency and productivity.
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
                      placeholder="Search Zapier solutions..."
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
                    <div className="h-48 bg-purple-50 flex items-center justify-center">
                      <span className="text-2xl font-semibold text-purple-700">{solution.name}</span>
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
                          let bgColor: string, textColor: string;
                          if (category.includes('Workflow') || category.includes('Automation')) {
                            bgColor = 'bg-purple-100';
                            textColor = 'text-purple-800';
                          } else if (category.includes('Content') || category.includes('Language')) {
                            bgColor = 'bg-blue-100';
                            textColor = 'text-blue-800';
                          } else if (category.includes('Data') || category.includes('Processing')) {
                            bgColor = 'bg-green-100';
                            textColor = 'text-green-800';
                          } else if (category.includes('Interface') || category.includes('No-Code')) {
                            bgColor = 'bg-yellow-100';
                            textColor = 'text-yellow-800';
                          } else if (category.includes('AI')) {
                            bgColor = 'bg-red-100';
                            textColor = 'text-red-800';
                          } else {
                            bgColor = 'bg-neutral-100';
                            textColor = 'text-neutral-800';
                          }
                          
                          return (
                            <span key={category} className={`inline-flex items-center rounded-full ${bgColor} px-2.5 py-0.5 text-xs font-medium ${textColor}`}>
                              {category}
                            </span>
                          );
                        })}
                      </div>
                      <Link href="/contact">
                        <Button className="w-full">Learn More</Button>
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
                        <div className="h-24 w-24 bg-purple-50 flex items-center justify-center rounded-lg">
                          <span className="text-xl font-semibold text-purple-700">{solution.name[0]}</span>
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
                            let bgColor: string = 'bg-purple-100', textColor: string = 'text-purple-800';
                            if (category.includes('Content') || category.includes('Language')) {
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
                      </div>
                      <div className="md:w-1/4 mt-4 md:mt-0 flex justify-end">
                        <Link href="/contact">
                          <Button>Learn More</Button>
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
            <h2 className="text-2xl font-semibold mb-8">Need Help with Zapier Integrations?</h2>
            <p className="text-lg mb-10">
              Our team of Zapier experts can help you implement and optimize these solutions
              for your specific workflow needs. Get personalized assistance to maximize your
              automation potential.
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