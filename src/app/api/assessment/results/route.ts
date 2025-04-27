import { NextRequest, NextResponse } from 'next/server'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    // Get the session ID from the URL search parameters
    const url = new URL(request.url)
    const sessionId = url.searchParams.get('sessionId')
    
    if (!sessionId) {
      return NextResponse.json(
        { success: false, message: 'Session ID is required' },
        { status: 400 }
      )
    }
    
    console.log(`Fetching assessment data for session ID: ${sessionId}`)
    
    // Check if Supabase is configured
    if (!isSupabaseConfigured()) {
      console.warn('Supabase not configured. Cannot fetch assessment data.')
      return NextResponse.json(
        { success: false, message: 'Database connection not configured' },
        { status: 500 }
      )
    }
    
    // Fetch assessment data from Supabase
    const { data: assessment, error: assessmentError } = await supabase
      .from('assessments')
      .select('*')
      .eq('session_id', sessionId)
      .single()
      
    if (assessmentError) {
      console.error('Error fetching assessment data:', assessmentError)
      
      // If not found, return a specific error
      if (assessmentError.code === 'PGRST116') {
        return NextResponse.json(
          { success: false, message: 'Assessment not found' },
          { status: 404 }
        )
      }
      
      return NextResponse.json(
        { success: false, message: 'Error fetching assessment data' },
        { status: 500 }
      )
    }
    
    if (!assessment) {
      return NextResponse.json(
        { success: false, message: 'Assessment not found' },
        { status: 404 }
      )
    }
    
    // Fetch any recommendations linked to this assessment
    const { data: recommendations, error: recommendationsError } = await supabase
      .from('recommendations')
      .select('*')
      .eq('assessment_id', assessment.id)
      .order('sort_order', { ascending: true })
      
    if (recommendationsError) {
      console.error('Error fetching recommendations:', recommendationsError)
      // Continue even if recommendations fetch fails
    }
    
    // Generate mock recommendations if none exist in the database
    const finalRecommendations = recommendations && recommendations.length > 0 
      ? recommendations 
      : generateMockRecommendations(assessment);
    
    // Return the assessment data and recommendations
    return NextResponse.json({
      success: true,
      assessment: {
        id: assessment.id,
        sessionId: assessment.session_id,
        companyName: assessment.company_name,
        industry: assessment.industry,
        companySize: assessment.company_size,
        region: assessment.region,
        dataAvailability: assessment.data_availability,
        techInfrastructure: assessment.tech_infrastructure,
        aiExperience: assessment.ai_experience,
        primaryGoals: assessment.primary_goals,
        businessChallenges: assessment.business_challenges,
        createdAt: assessment.created_at,
      },
      recommendations: finalRecommendations
    })
    
  } catch (error) {
    console.error('Error processing assessment results request:', error)
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    
    return NextResponse.json(
      { success: false, message: `Failed to fetch assessment results: ${errorMessage}` },
      { status: 500 }
    )
  }
}

// Helper function to generate mock recommendations based on assessment data
function generateMockRecommendations(assessment: any) {
  const recommendations = [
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
      ],
      sort_order: 1
    },
    {
      title: "Predictive Analytics for Business Intelligence",
      complexity: "High",
      impact: "High",
      timeline: "6-9 Months",
      description: "Implement AI-driven predictive analytics to optimize business operations, improve forecasting, and enable data-driven decision making.",
      benefits: [
        "Improve forecast accuracy by 25-40%",
        "Identify business opportunities and risks earlier",
        "Optimize resource allocation and planning",
        "Enable proactive instead of reactive decision making"
      ],
      considerations: [
        "Data quality and availability assessment",
        "Integration with existing business systems",
        "Training and change management for staff"
      ],
      sort_order: 2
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
      ],
      sort_order: 3
    }
  ];
  
  // Customize recommendations based on industry if possible
  if (assessment.industry) {
    switch(assessment.industry) {
      case 'finance':
        recommendations[0].title = "Financial Document Analysis AI";
        recommendations[0].description = "Implement AI-powered document analysis for financial statements, reports, and regulatory documents.";
        break;
      case 'healthcare':
        recommendations[0].title = "Patient Data Analytics Platform";
        recommendations[0].description = "Deploy AI analytics to improve patient outcomes, optimize care pathways, and enhance operational efficiency.";
        break;
      case 'retail':
        recommendations[0].title = "Customer Behavior Prediction System";
        recommendations[0].description = "Implement AI to analyze and predict customer behavior, personalize shopping experiences, and optimize inventory.";
        break;
    }
  }
  
  return recommendations;
} 