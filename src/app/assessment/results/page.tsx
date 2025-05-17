'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import Link from 'next/link'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'

// Define types for solution data
type ComplexityLevel = 'Low' | 'Medium' | 'High';
type ImpactLevel = 'Low' | 'Medium' | 'High';

interface Recommendation {
  title: string;
  complexity: ComplexityLevel;
  impact: ImpactLevel;
  timeline: string;
  description: string;
  benefits: string[];
  considerations: string[];
}

interface RoadmapPhase {
  phase: string;
  title: string;
  timeline: string;
  tasks: string[];
}

// Function to save recommendations to Supabase
async function saveRecommendationsToSupabase(
  sessionId: string,
  assessmentId: string,
  recommendations: Recommendation[]
) {
  if (!isSupabaseConfigured()) {
    console.error('Supabase not configured, skipping recommendation save')
    return false
  }
  
  try {
    // First, check if recommendations already exist for this assessment
    const { data: existingRecs } = await supabase
      .from('ai_recommendation')
      .select('id')
      .eq('assessment_id', assessmentId)
    
    if (existingRecs && existingRecs.length > 0) {
      console.log('Recommendations already exist for this assessment, skipping save')
      return true
    }
    
    // Prepare data for insertion - don't include sort_order which isn't in our schema
    const recommendationsData = recommendations.map(rec => ({
      assessment_id: assessmentId,
      session_id: sessionId,
      title: rec.title,
      complexity: rec.complexity,
      impact: rec.impact,
      timeline: rec.timeline,
      description: rec.description,
      benefits: JSON.stringify(rec.benefits),
      considerations: JSON.stringify(rec.considerations)
    }))
    
    // Insert recommendations
    const { error } = await supabase
      .from('ai_recommendation')
      .insert(recommendationsData)
    
    if (error) {
      console.error('Error saving recommendations:', error)
      return false
    }
    
    console.log('Recommendations saved successfully')
    return true
  } catch (error) {
    console.error('Error saving recommendations:', error)
    return false
  }
}

// Function to fetch recommendations from Supabase
async function fetchRecommendationsFromSupabase(assessmentId: string): Promise<Recommendation[] | null> {
  if (!isSupabaseConfigured()) {
    console.error('Supabase not configured, skipping recommendation fetch')
    return null
  }
  
  try {
    const { data, error } = await supabase
      .from('ai_recommendation')
      .select('*')
      .eq('assessment_id', assessmentId)
    
    if (error) {
      console.error('Error fetching recommendations:', error)
      return null
    }
    
    if (!data || data.length === 0) {
      console.log('No recommendations found for this assessment')
      return null
    }
    
    // Convert the data format
    const recommendations: Recommendation[] = data.map(rec => ({
      title: rec.title,
      complexity: rec.complexity as ComplexityLevel,
      impact: rec.impact as ImpactLevel,
      timeline: rec.timeline,
      description: rec.description,
      benefits: typeof rec.benefits === 'string' ? JSON.parse(rec.benefits) : rec.benefits,
      considerations: typeof rec.considerations === 'string' ? JSON.parse(rec.considerations) : rec.considerations
    }))
    
    return recommendations
  } catch (error) {
    console.error('Error fetching recommendations:', error)
    return null
  }
}

export default function AssessmentResults() {
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('recommendations')
  const [activeRecommendation, setActiveRecommendation] = useState(0)
  const [assessmentData, setAssessmentData] = useState<any>(null)
  const [recommendations, setRecommendations] = useState<Recommendation[]>([
    {
      title: "Customer Service AI Assistant",
      complexity: "Medium",
      impact: "High",
      timeline: "3-6 Months",
      description: "Implement an AI-powered customer service assistant to handle routine inquiries, provide immediate responses, and escalate complex issues to human agents.",
      benefits: [
        "Reduce customer service response time by up to 80%",
        "Handle 60-70% of routine inquiries automatically",
        "24/7 availability for customer support",
        "Free up human agents for complex customer needs"
      ],
      considerations: [
        "Integration with existing customer service platforms",
        "Training on company-specific knowledge and policies",
        "Multi-language support for regional operations"
      ]
    },
    {
      title: "Predictive Analytics for Inventory Management",
      complexity: "High",
      impact: "High",
      timeline: "6-9 Months",
      description: "Implement AI-driven predictive analytics to optimize inventory levels, reduce stockouts, and minimize overstock situations based on historical data, seasonal trends, and external factors.",
      benefits: [
        "Reduce inventory costs by 15-25%",
        "Decrease stockouts by up to 80%",
        "Improve fulfillment rates by 10-15%",
        "Optimize working capital allocation"
      ],
      considerations: [
        "Data quality and availability assessment",
        "Integration with ERP and supply chain systems",
        "Model training and ongoing optimization"
      ]
    },
    {
      title: "Document Processing Automation",
      complexity: "Medium",
      impact: "Medium",
      timeline: "2-4 Months",
      description: "Implement AI-powered document processing to automate data extraction, classification, and routing of business documents like invoices, contracts, and forms.",
      benefits: [
        "Reduce manual data entry by 80-90%",
        "Process documents 10x faster",
        "Improve data accuracy to over 95%",
        "Accelerate business processes dependent on document processing"
      ],
      considerations: [
        "Document types and format standardization",
        "Integration with document management systems",
        "Training for different document layouts and languages"
      ]
    }
  ])
  const [error, setError] = useState<string | null>(null)

  // Mock fallback assessment data
  const mockAssessmentData = {
    id: 'mock-123',
    sessionId: 'mock-session',
    companyName: 'Sample Company',
    industry: 'Technology',
    companySize: '100-500',
    region: 'Middle East',
    dataAvailability: 'Medium',
    techInfrastructure: 'Advanced',
    aiExperience: 'Limited',
    primaryGoals: ['Increase Efficiency', 'Reduce Costs'],
    businessChallenges: ['Legacy Systems Integration', 'Data Quality']
  }

  // Retry handler
  const handleRetry = () => {
    setError(null)
    setLoading(true)
    fetchAssessmentData()
  }

  // Function to handle fatal errors by redirecting to fallback page
  const handleFatalError = (errorMessage: string) => {
    if (typeof window !== 'undefined') {
      const encodedError = encodeURIComponent(errorMessage);
      window.location.href = `/assessment/error-fallback?details=${encodedError}`;
    }
  }

  // Move fetchAssessmentData outside useEffect for retry
  async function fetchAssessmentData() {
    try {
      // Try to get sessionId from URL first, then from sessionStorage
      let sessionId: string | null = null;
      
      // Check URL for sessionId
      if (typeof window !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        sessionId = urlParams.get('session');
        console.log('Looking for session ID in URL:', sessionId);
      }
      
      // If not in URL, try sessionStorage
      if (!sessionId) {
        sessionId = sessionStorage.getItem('assessmentSessionId');
        console.log('Looking for session ID in sessionStorage:', sessionId);
      }
      
      if (!sessionId) {
        console.error('No session ID found in URL or sessionStorage');
        setError('Your session has expired or is invalid. Please restart the assessment.');
        setLoading(false);
        return;
      }
      
      console.log('Using session ID for fetching results:', sessionId);
      
      // Track if data was successfully fetched
      let dataFetched = false;
      let assessmentId = '';
      
      // Determine if we're in production or development
      const isProduction = process.env.NODE_ENV === 'production';
      
      // First try to fetch from the Netlify function in production or API route in development
      try {
        // In production, use the Netlify function endpoint
        const apiUrl = isProduction 
          ? `/.netlify/functions/assessment-results?sessionId=${sessionId}`
          : `/api/assessment/results?sessionId=${sessionId}`;
          
        console.log('Fetching from endpoint:', apiUrl);
        const response = await fetch(apiUrl);
        
        if (response.ok) {
          const data = await response.json()
          if (data.success && data.assessment) {
            setAssessmentData(data.assessment)
            assessmentId = data.assessment.id
            // If we have recommendations, use them instead of the mock data
            if (data.recommendations && data.recommendations.length > 0) {
              setRecommendations(data.recommendations)
            }
            dataFetched = true;
            setTimeout(() => {
              setLoading(false)
            }, 1000)
            return
          } else {
            const errorMsg = data.message || 'Could not load your assessment results. Please try again later.';
            setError(errorMsg)
            setLoading(false)
            return
          }
        } else if (response.status === 404) {
          setError('We could not find your assessment results. Your session may have expired or there was a problem saving your data. Please try again or restart the assessment.')
          setLoading(false)
          return
        } else if (response.status >= 500) {
          // For server errors, attempt to get error details
          try {
            const errorData = await response.text();
            console.error('Server error response:', errorData);
            
            // If we're in Netlify and getting a 502, redirect to fallback page
            if (response.status === 502 && errorData.includes('cloudflare.com')) {
              handleFatalError('Server connection error (502). This may be due to a temporary issue with our API service.');
              return;
            }
            
            setError(`A server error occurred: ${errorData || response.statusText}`);
          } catch (parseError) {
            setError(`A server error occurred: ${response.statusText}`);
          }
          setLoading(false);
          return;
        } else {
          const text = await response.text()
          setError(`An error occurred: ${text || response.statusText}`)
          setLoading(false)
          return
        }
      } catch (apiError: any) {
        console.error('API fetch error:', apiError);
        console.log('API fetch failed, trying Supabase directly');
        // Continue to next fetch method, don't return
      }
      
      // Fallback to direct Supabase query if API fails
      if (isSupabaseConfigured()) {
        try {
          // Fetch assessment data from Supabase
          const { data, error } = await supabase
            .from('assessments')
            .select('*')
            .eq('session_id', sessionId)
            .single()
            
          if (error) {
            console.error('Error fetching assessment data from Supabase:', error)
          } else if (data) {
            const formattedAssessment = {
              id: data.id,
              sessionId: data.session_id,
              companyName: data.company_name,
              industry: data.industry,
              companySize: data.company_size,
              region: data.region,
              dataAvailability: data.data_availability,
              techInfrastructure: data.tech_infrastructure,
              aiExperience: data.ai_experience,
              primaryGoals: data.primary_goals,
              businessChallenges: data.business_challenges
            }
            
            setAssessmentData(formattedAssessment)
            assessmentId = data.id
            console.log('Assessment data retrieved directly from Supabase:', data)
            dataFetched = true;
            
            // Try to fetch recommendations for this assessment
            const storedRecommendations = await fetchRecommendationsFromSupabase(data.id)
            if (storedRecommendations && storedRecommendations.length > 0) {
              console.log('Retrieved recommendations from database:', storedRecommendations)
              setRecommendations(storedRecommendations)
            } else {
              // If no recommendations in the database, save the default ones
              console.log('No stored recommendations found, saving default recommendations')
              if (sessionId) {
                saveRecommendationsToSupabase(sessionId, data.id, recommendations)
              }
            }
          }
        } catch (supabaseError) {
          console.error('Supabase fetch error:', supabaseError);
        }
      } else {
        console.log('Supabase not configured, using mock data')
      }
      
      // If no data was fetched from either source, use the mock data
      if (!dataFetched) {
        console.log('No data fetched from API or Supabase, using mock assessment data');
        setAssessmentData(mockAssessmentData);
      }
      
      // Always set loading to false, even if we couldn't fetch data
      // This ensures users don't get stuck on the loading screen
      setTimeout(() => {
        // If assessmentData is still null after all fetch attempts, use the mock data
        if (!assessmentData) {
          console.log('Using mock assessment data as fallback')
          setAssessmentData(mockAssessmentData)
        }
        setLoading(false)
      }, 1500)
    } catch (error) {
      console.error('Unexpected error during fetch:', error);
      console.log('Using mock assessment data due to unexpected error');
      setAssessmentData(mockAssessmentData);
      setError('An unexpected error occurred. Please try again later.')
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAssessmentData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const roadmapPhases: RoadmapPhase[] = [
    {
      phase: "Phase 1",
      title: "Assessment & Planning",
      timeline: "1-2 Months",
      tasks: [
        "Detailed assessment of technical requirements and data availability",
        "Resource allocation and team formation",
        "Success metrics definition and measurement plan"
      ]
    },
    {
      phase: "Phase 2",
      title: "Proof of Concept",
      timeline: "2-3 Months",
      tasks: [
        "Implement document processing automation as initial quick win",
        "Conduct limited deployment with selected users/departments",
        "Collect feedback and refine implementation approach"
      ]
    },
    {
      phase: "Phase 3",
      title: "Scaled Deployment",
      timeline: "4-6 Months",
      tasks: [
        "Implement customer service AI assistant",
        "Scale document processing to all departments",
        "Begin data collection for predictive analytics"
      ]
    },
    {
      phase: "Phase 4",
      title: "Advanced Implementation",
      timeline: "6-12 Months",
      tasks: [
        "Develop and deploy predictive analytics for inventory",
        "Integrate AI systems with core business processes",
        "Establish continuous improvement framework"
      ]
    }
  ]

  const renderComplexityBadge = (complexity: ComplexityLevel) => {
    switch(complexity) {
      case 'Low':
        return <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800">Low Complexity</span>
      case 'Medium':
        return <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800">Medium Complexity</span>
      case 'High':
        return <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-800">High Complexity</span>
      default:
        return null
    }
  }

  const renderImpactBadge = (impact: ImpactLevel) => {
    switch(impact) {
      case 'Low':
        return <span className="inline-flex items-center rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-800">Low Impact</span>
      case 'Medium':
        return <span className="inline-flex items-center rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-800">Medium Impact</span>
      case 'High':
        return <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800">High Impact</span>
      default:
        return null
    }
  }

  const renderTimelineBadge = (timeline: string) => {
    if (timeline.includes("2-4")) {
      return <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800">{timeline}</span>
    } else if (timeline.includes("3-6")) {
      return <span className="inline-flex items-center rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-800">{timeline}</span>
    } else {
      return <span className="inline-flex items-center rounded-full bg-orange-100 px-3 py-1 text-sm font-medium text-orange-800">{timeline}</span>
    }
  }

  // Add a helper function to ensure benefits and considerations are arrays
  const ensureArray = (possibleArray: any): any[] => {
    if (!possibleArray) return [];
    if (Array.isArray(possibleArray)) return possibleArray;
    if (typeof possibleArray === 'string') {
      try {
        const parsed = JSON.parse(possibleArray);
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        return [];
      }
    }
    return [];
  };

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="mb-4">
            <div className="relative h-12 w-12 mx-auto animate-spin">
              <div className="absolute h-full w-full rounded-full border-4 border-gray-200"></div>
              <div className="absolute h-full w-full rounded-full border-4 border-neutral-950 border-t-transparent"></div>
            </div>
          </div>
          <h2 className="text-lg font-semibold text-neutral-950">Generating Your AI Assessment</h2>
          <p className="text-neutral-600">Analyzing your business profile and identifying opportunities...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
        <div className="max-w-md mx-auto p-8 rounded-lg shadow-lg border border-red-200 bg-red-50 text-center">
          <div className="flex flex-col items-center">
            <svg className="h-10 w-10 text-red-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z" />
            </svg>
            <h2 className="text-xl font-semibold text-red-800 mb-2">Something went wrong</h2>
            <p className="text-red-700 mb-6">{error}</p>
            <div className="flex flex-col gap-2 w-full">
              <Button onClick={handleRetry} className="w-full">Retry</Button>
              <Link href="/assessment/start" className="w-full">
                <Button className="w-full" invert>Restart Assessment</Button>
              </Link>
            </div>
            <div className="mt-4 text-sm text-red-600">
              If this problem persists, please check:
              <ul className="list-disc pl-5 text-left mt-2">
                <li>Your internet connection</li>
                <li>Database connection settings are correctly configured</li>
                <li>The assessment session hasn&apos;t expired</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <ProtectedRoute bypassInDevelopment={true}>
      <>
        <PageIntro eyebrow="Your Free Assessment Results" title="Your AI Implementation Opportunities">
          <p>
            Based on your business profile, we&apos;ve identified the following AI implementation 
            opportunities tailored to your specific needs. Each recommendation includes 
            expected benefits, implementation complexity, and estimated timeline.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <div className="bg-green-50 rounded-full px-4 py-2 flex items-center">
              <svg className="h-5 w-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-green-700 font-medium">Assessment complete! Your personalized AI roadmap is ready.</span>
            </div>
            
            <button
              onClick={async () => {
                try {
                  if (!assessmentData?.id || !assessmentData?.sessionId) {
                    alert('Cannot save: Missing assessment information.');
                    return;
                  }
                  
                  console.log('Saving recommendations...');
                  const result = await saveRecommendationsToSupabase(
                    assessmentData.sessionId,
                    assessmentData.id,
                    recommendations
                  );
                  
                  if (result) {
                    alert('Recommendations saved successfully!');
                  } else {
                    alert('Failed to save recommendations. Please try again.');
                  }
                } catch (error) {
                  console.error('Error saving recommendations:', error);
                  alert(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
                }
              }}
              className="bg-blue-50 hover:bg-blue-100 rounded-full px-4 py-2 flex items-center transition-colors"
            >
              <svg className="h-5 w-5 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 4a2 2 0 00-2 2v8a2 2 0 002 2h10a2 2 0 002-2V6a2 2 0 00-2-2h-1.5l-1.2-1.6c-.4-.5-1-.8-1.7-.8h-2.2c-.7 0-1.3.3-1.7.8L5.8 4H5zm5 10a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
              </svg>
              <span className="text-blue-700 font-medium">Save Recommendations</span>
            </button>
          </div>
        </PageIntro>

        <Container className="mt-12 md:mt-16">
          <FadeIn>
            <div className="mx-auto max-w-5xl">
              {/* Tabs */}
              <div className="border-b border-neutral-200">
                <nav className="-mb-px flex space-x-8">
                  <button
                    onClick={() => setActiveTab('recommendations')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === 'recommendations' 
                        ? 'border-neutral-950 text-neutral-950' 
                        : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
                    }`}
                  >
                    Key Recommendations
                  </button>
                  <button
                    onClick={() => setActiveTab('roadmap')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === 'roadmap' 
                        ? 'border-neutral-950 text-neutral-950' 
                        : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
                    }`}
                  >
                    Implementation Roadmap
                  </button>
                  <button
                    onClick={() => setActiveTab('nextSteps')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === 'nextSteps' 
                        ? 'border-neutral-950 text-neutral-950' 
                        : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
                    }`}
                  >
                    Next Steps
                  </button>
                </nav>
              </div>

              {/* Tab Content */}
              {activeTab === 'recommendations' && (
                <div className="mt-8">
                  <div className="flex flex-col md:flex-row gap-8">
                    {/* Recommendation Cards */}
                    <div className="md:w-1/3 space-y-4">
                      {recommendations.map((rec, index) => (
                        <div 
                          key={index}
                          className={`p-4 rounded-lg cursor-pointer transition ${
                            activeRecommendation === index 
                              ? 'bg-neutral-950 text-white' 
                              : 'bg-white border border-neutral-200 hover:bg-neutral-50'
                          }`}
                          onClick={() => setActiveRecommendation(index)}
                        >
                          <h3 className={`font-semibold ${activeRecommendation === index ? 'text-white' : 'text-neutral-950'}`}>
                            {rec.title}
                          </h3>
                          <div className="mt-2 flex items-center gap-2">
                            <div className={`h-2 w-2 rounded-full ${rec.impact === 'High' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                            <p className={`text-xs ${activeRecommendation === index ? 'text-white' : 'text-neutral-500'}`}>
                              {rec.impact} Impact | {rec.complexity} Complexity
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Recommendation Details */}
                    <div className="md:w-2/3 bg-white rounded-lg border border-neutral-200 shadow-md overflow-hidden">
                      <div className="bg-neutral-950 px-6 py-4">
                        <h3 className="text-xl font-semibold text-white">
                          {recommendations.length > 0 && recommendations[activeRecommendation] 
                            ? recommendations[activeRecommendation].title 
                            : 'Loading recommendation...'}
                        </h3>
                      </div>
                      <div className="p-6">
                        <div className="flex flex-wrap gap-3 mb-6">
                          {recommendations.length > 0 && recommendations[activeRecommendation] && (
                            <>
                              {renderImpactBadge(recommendations[activeRecommendation].impact)}
                              {renderComplexityBadge(recommendations[activeRecommendation].complexity)}
                              {renderTimelineBadge(recommendations[activeRecommendation].timeline)}
                            </>
                          )}
                        </div>
                        
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-base font-semibold">Description</h4>
                            <p className="mt-1 text-sm text-neutral-600">
                              {recommendations.length > 0 && recommendations[activeRecommendation]
                                ? recommendations[activeRecommendation].description
                                : 'Loading description...'}
                            </p>
                          </div>
                          
                          <div>
                            <h4 className="text-base font-semibold">Expected Benefits</h4>
                            <ul className="mt-1 text-sm text-neutral-600 list-disc pl-5 space-y-1">
                              {recommendations.length > 0 && recommendations[activeRecommendation]
                                ? ensureArray(recommendations[activeRecommendation].benefits).map((benefit, index) => (
                                    <li key={index}>{benefit}</li>
                                  ))
                                : <li>Loading benefits...</li>}
                            </ul>
                          </div>
                          
                          <div>
                            <h4 className="text-base font-semibold">Implementation Considerations</h4>
                            <ul className="mt-1 text-sm text-neutral-600 list-disc pl-5 space-y-1">
                              {recommendations.length > 0 && recommendations[activeRecommendation]
                                ? ensureArray(recommendations[activeRecommendation].considerations).map((consideration, index) => (
                                    <li key={index}>{consideration}</li>
                                  ))
                                : <li>Loading considerations...</li>}
                            </ul>
                          </div>

                          <div className="pt-4 mt-4 border-t border-neutral-200">
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-neutral-500">Want to implement this solution?</span>
                              <Link href="/assessment/solutions">
                                <Button>Find Providers</Button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'roadmap' && (
                <div className="mt-8">
                  <div className="text-sm text-neutral-500 mb-4">
                    Based on your assessment, we recommend this implementation sequence for maximum business impact.
                  </div>
                  
                  <div className="relative">
                    {/* Timeline */}
                    <div className="absolute left-12 top-0 h-full w-0.5 bg-neutral-200"></div>
                    
                    {roadmapPhases.map((phase, index) => (
                      <div key={index} className="relative mb-16 pl-28">
                        <div className="absolute left-0 top-0 flex h-24 w-24 items-center justify-center rounded-full bg-neutral-950 text-white">
                          <span className="text-xl font-semibold">{phase.phase}</span>
                        </div>
                        <div className="rounded-lg border border-neutral-200 bg-white p-6 shadow-md">
                          <div className="flex justify-between items-start mb-4">
                            <h3 className="text-xl font-semibold">{phase.title}</h3>
                            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                              {phase.timeline}
                            </span>
                          </div>
                          <ul className="space-y-2 text-neutral-600">
                            {phase.tasks.map((task, taskIndex) => (
                              <li key={taskIndex} className="flex items-start">
                                <div className="mr-2 mt-1 h-1.5 w-1.5 rounded-full bg-neutral-950"></div>
                                <span>{task}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg mt-8">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1V9z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-blue-800">Pro Tip</h3>
                        <div className="mt-2 text-sm text-blue-700">
                          <p>This roadmap is customized based on your assessment responses. You can adjust the timeline to fit your organization&apos;s capacity and priorities.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'nextSteps' && (
                <div className="mt-8">
                  <div className="text-center">
                    <h2 className="text-2xl font-semibold mb-4">Ready to Start Your AI Journey?</h2>
                    <p className="text-lg mb-10 max-w-3xl mx-auto">
                      Our team of experts is ready to help you turn these recommendations into reality.
                      Schedule a free consultation to discuss your assessment results.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 mb-12">
                      <div className="bg-white rounded-lg border border-neutral-200 shadow-sm p-6 hover:shadow-md transition">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 mb-4">
                          <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Schedule a Consultation</h3>
                        <p className="text-neutral-600 mb-4">Discuss your assessment with our AI experts and refine your implementation plan.</p>
                        <Link href="/contact">
                          <Button className="w-full">Book a Call</Button>
                        </Link>
                      </div>

                      <div className="bg-white rounded-lg border border-neutral-200 shadow-sm p-6 hover:shadow-md transition">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 mb-4">
                          <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Browse AI Solutions</h3>
                        <p className="text-neutral-600 mb-4">Explore our marketplace of pre-vetted AI solutions aligned with your needs.</p>
                        <Link href="/assessment/solutions">
                          <Button className="w-full" invert>Explore Solutions</Button>
                        </Link>
                      </div>

                      <div className="bg-white rounded-lg border border-neutral-200 shadow-sm p-6 hover:shadow-md transition">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 mb-4">
                          <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Download Report</h3>
                        <p className="text-neutral-600 mb-4">Get a detailed PDF of your assessment results and implementation roadmap.</p>
                        <Button className="w-full" invert>Download PDF</Button>
                      </div>
                    </div>

                    <div className="bg-neutral-50 rounded-lg p-6 mb-8">
                      <div className="text-left">
                        <h3 className="text-lg font-semibold mb-2">What our customers say</h3>
                        <blockquote className="italic text-neutral-700">
                          &quot;The assessment was incredibly insightful and the implementation roadmap provided us with a clear path forward. We&apos;ve already implemented the document processing solution and are seeing a 40% reduction in processing time.&quot;
                        </blockquote>
                        <div className="mt-4 text-sm">
                          <strong>Ahmed Al-Mansour</strong>, CTO at Gulf Financial Services
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </FadeIn>
        </Container>
      </>
    </ProtectedRoute>
  )
} 