import { NextRequest, NextResponse } from 'next/server'
import { supabase, isSupabaseConfigured, diagnoseSupabaseConfig } from '@/lib/supabase'
import OpenAI from 'openai'

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Check if OpenAI is configured
function isOpenAIConfigured() {
  return !!process.env.OPENAI_API_KEY;
}

export async function GET(request: NextRequest) {
  try {
    // Get the session ID from the URL search parameters
    const url = new URL(request.url)
    const sessionId = url.searchParams.get('sessionId')
    
    if (!sessionId) {
      console.error('Session ID is missing in request')
      return NextResponse.json(
        { success: false, message: 'Session ID is required' },
        { status: 400 }
      )
    }
    
    console.log(`Fetching assessment data for session ID: ${sessionId}`)
    
    // For development mode, provide a mock response when in localhost
    const hostname = url.hostname;
    const isDevelopment = hostname === 'localhost' || hostname === '127.0.0.1';
    
    // Check if Supabase is configured
    if (!isSupabaseConfigured()) {
      // Run diagnostics to get more detailed information
      const diagnostics = diagnoseSupabaseConfig();
      console.warn('Supabase not configured:', diagnostics.issues.join(', '));
      console.warn('Recommendations:', diagnostics.recommendations.join(', '));
      
      if (isDevelopment) {
        console.log('Using mock data for development since Supabase is not configured')
        // Return mock data for development
        const mockAssessment = createMockAssessment(sessionId);
        const mockRecommendations = await generateRecommendations(mockAssessment);
        
        return NextResponse.json({
          success: true,
          assessment: mockAssessment,
          recommendations: mockRecommendations,
          note: "Using mock data because database is not configured"
        });
      }
      
      return NextResponse.json(
        { 
          success: false, 
          message: 'Database connection not configured. Please check environment variables.',
          details: diagnostics.issues,
          recommendations: diagnostics.recommendations
        },
        { status: 500 }
      )
    }
    
    console.log('Supabase is configured, attempting to fetch assessment data')
    
    // Fetch assessment data from Supabase
    try {
      const { data: assessment, error: assessmentError } = await supabase
        .from('assessments')
        .select('*')
        .eq('session_id', sessionId)
        .single()
        
      if (assessmentError) {
        console.error('Error fetching assessment data:', assessmentError.message, assessmentError.code, assessmentError.details)
        
        // If not found, return a specific error
        if (assessmentError.code === 'PGRST116') {
          // If in development, return mock data instead of error
          if (isDevelopment) {
            console.log('Assessment not found, returning mock data for development');
            const mockAssessment = createMockAssessment(sessionId);
            const mockRecommendations = await generateRecommendations(mockAssessment);
            
            return NextResponse.json({
              success: true,
              assessment: mockAssessment,
              recommendations: mockRecommendations,
              note: "Using mock data because actual assessment not found"
            });
          }
          
          return NextResponse.json(
            { success: false, message: 'Assessment not found' },
            { status: 404 }
          )
        }
        
        return NextResponse.json(
          { success: false, message: `Error fetching assessment data: ${assessmentError.message}` },
          { status: 500 }
        )
      }
      
      if (!assessment) {
        console.log('No assessment found with the given session ID')
        // If in development, return mock data instead of error
        if (isDevelopment) {
          console.log('Assessment not found, returning mock data for development');
          const mockAssessment = createMockAssessment(sessionId);
          const mockRecommendations = await generateRecommendations(mockAssessment);
          
          return NextResponse.json({
            success: true,
            assessment: mockAssessment,
            recommendations: mockRecommendations,
            note: "Using mock data because actual assessment not found"
          });
        }
        
        return NextResponse.json(
          { success: false, message: 'Assessment not found' },
          { status: 404 }
        )
      }
      
      console.log('Assessment data found, processing recommendations')
      
      // Convert the assessment to a user-friendly format
      const assessmentData = {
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
      };
      
      // Fetch any recommendations linked to this assessment
      const { data: existingRecommendations, error: recommendationsError } = await supabase
        .from('recommendations')
        .select('*')
        .eq('assessment_id', assessment.id)
        .order('sort_order', { ascending: true })
        
      if (recommendationsError) {
        console.error('Error fetching recommendations:', recommendationsError.message, recommendationsError.code, recommendationsError.details)
        // Continue even if recommendations fetch fails
      }
      
      // Generate recommendations using OpenAI if none exist in the database
      let finalRecommendations;
      if (existingRecommendations && existingRecommendations.length > 0) {
        finalRecommendations = existingRecommendations;
        console.log('Using existing recommendations from database')
      } else {
        console.log('No recommendations found, generating new ones')
        finalRecommendations = await generateRecommendations(assessmentData);
        
        // Save generated recommendations to database if possible
        if (isSupabaseConfigured() && finalRecommendations.length > 0) {
          try {
            // Prepare data for insertion
            const recommendationsToInsert = finalRecommendations.map((rec: any, index: number) => ({
              assessment_id: assessment.id,
              title: rec.title,
              complexity: rec.complexity,
              impact: rec.impact,
              timeline: rec.timeline,
              description: rec.description,
              benefits: rec.benefits,
              considerations: rec.considerations,
              sort_order: index + 1,
              created_at: new Date().toISOString()
            }));
            
            // Insert recommendations into the database
            const { error: insertError } = await supabase
              .from('recommendations')
              .insert(recommendationsToInsert);
              
            if (insertError) {
              console.error('Error saving recommendations to database:', insertError.message, insertError.code, insertError.details);
            } else {
              console.log('Successfully saved recommendations to database');
            }
          } catch (error) {
            console.error('Failed to save recommendations:', error instanceof Error ? error.message : 'Unknown error');
          }
        }
      }
      
      // Return the assessment data and recommendations
      console.log('Successfully generated assessment results, returning response')
      return NextResponse.json({
        success: true,
        assessment: assessmentData,
        recommendations: finalRecommendations
      })
    } catch (supabaseError) {
      console.error('Unexpected error when accessing Supabase:', supabaseError instanceof Error ? supabaseError.message : 'Unknown error')
      throw supabaseError; // Re-throw to be caught by the main try-catch
    }
  } catch (error) {
    console.error('Error processing assessment results request:', error instanceof Error ? error.stack : 'Unknown error')
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    
    return NextResponse.json(
      { success: false, message: `Failed to fetch assessment results: ${errorMessage}` },
      { status: 500 }
    )
  }
}

// Create a mock assessment for development
function createMockAssessment(sessionId: string) {
  return {
    id: 1,
    sessionId: sessionId,
    companyName: "Demo Company",
    industry: "technology",
    companySize: "51-200",
    region: "uae",
    dataAvailability: "structured",
    techInfrastructure: "cloud",
    aiExperience: "beginners",
    primaryGoals: "efficiency",
    businessChallenges: "Looking to improve operational efficiency and customer experience",
    createdAt: new Date().toISOString()
  };
}

// Function to generate recommendations using OpenAI
async function generateRecommendations(assessment: any) {
  // Check if OpenAI is configured
  if (!isOpenAIConfigured()) {
    console.warn('OpenAI not configured. Using static mock recommendations.');
    return generateMockRecommendations(assessment);
  }
  
  try {
    console.log('Generating AI recommendations based on assessment data');
    
    // Format assessment data for OpenAI prompt
    const industryLabel = getIndustryLabel(assessment.industry);
    const companySizeLabel = getCompanySizeLabel(assessment.companySize);
    const regionLabel = getRegionLabel(assessment.region);
    const dataAvailabilityLabel = getDataAvailabilityLabel(assessment.dataAvailability);
    const techInfrastructureLabel = getTechInfrastructureLabel(assessment.techInfrastructure);
    const aiExperienceLabel = getAIExperienceLabel(assessment.aiExperience);
    const primaryGoalsLabel = getPrimaryGoalsLabel(assessment.primaryGoals);
    
    const prompt = `Generate three personalized AI recommendations for a company with the following profile:

Company Name: ${assessment.companyName}
Industry: ${industryLabel}
Company Size: ${companySizeLabel}
Region: ${regionLabel}
Data Readiness: ${dataAvailabilityLabel}
Tech Infrastructure: ${techInfrastructureLabel}
AI Experience: ${aiExperienceLabel}
Primary Goals: ${primaryGoalsLabel}
Business Challenges: ${assessment.businessChallenges}

For each recommendation, provide:
1. A concise title
2. Complexity level (Low, Medium, High)
3. Business impact (Low, Medium, High)
4. Implementation timeline (e.g., "2-4 Months")
5. A brief description (2-3 sentences)
6. 3-4 specific benefits with quantified outcomes where possible
7. 2-3 considerations for implementation

Format the response as a JSON array with objects containing: title, complexity, impact, timeline, description, benefits (array), and considerations (array).
`;

    // Call OpenAI API
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { 
          role: "system", 
          content: "You are an AI strategy consultant specializing in helping businesses implement AI solutions. Provide specific, actionable recommendations tailored to the company's industry, size, and goals." 
        },
        { role: "user", content: prompt }
      ],
      temperature: 0.7,
      response_format: { type: "json_object" }
    });
    
    const responseContent = response.choices[0].message.content;
    if (!responseContent) {
      throw new Error('Empty response from OpenAI');
    }
    
    // Parse the JSON response
    const parsedResponse = JSON.parse(responseContent);
    
    if (!parsedResponse.recommendations || !Array.isArray(parsedResponse.recommendations)) {
      throw new Error('Invalid response format from OpenAI');
    }
    
    return parsedResponse.recommendations;
  } catch (error) {
    console.error('Error generating recommendations with OpenAI:', error);
    // Fall back to mock recommendations if OpenAI fails
    return generateMockRecommendations(assessment);
  }
}

// Helper functions to convert codes to human-readable labels
function getIndustryLabel(industry: string) {
  const industries: {[key: string]: string} = {
    'healthcare': 'Healthcare',
    'finance': 'Finance/Banking',
    'retail': 'Retail/E-commerce',
    'manufacturing': 'Manufacturing',
    'technology': 'Technology',
    'education': 'Education',
    'government': 'Government',
    'energy': 'Energy/Utilities',
    'transportation': 'Transportation',
    'other': 'Other'
  };
  return industries[industry] || industry;
}

function getCompanySizeLabel(size: string) {
  const sizes: {[key: string]: string} = {
    '1-10': '1-10 employees',
    '11-50': '11-50 employees',
    '51-200': '51-200 employees',
    '201-1000': '201-1000 employees',
    '1000+': '1000+ employees'
  };
  return sizes[size] || size;
}

function getRegionLabel(region: string) {
  const regions: {[key: string]: string} = {
    'uae': 'UAE',
    'gcc': 'Other GCC Countries',
    'mena': 'MENA Region',
    'global': 'Global'
  };
  return regions[region] || region;
}

function getDataAvailabilityLabel(data: string) {
  const dataOptions: {[key: string]: string} = {
    'organized': 'Well-organized data',
    'some-organized': 'Some organized data',
    'unstructured': 'Mostly unstructured data',
    'limited': 'Limited data available',
    'unknown': 'Not specified'
  };
  return dataOptions[data] || data;
}

function getTechInfrastructureLabel(tech: string | string[]) {
  const techs: {[key: string]: string} = {
    'cloud': 'Cloud-based',
    'on-premise': 'On-premise',
    'hybrid': 'Hybrid cloud/on-premise',
    'limited': 'Limited infrastructure',
    'unknown': 'Not specified'
  };
  
  if (Array.isArray(tech)) {
    return tech.map(t => techs[t] || t).join(', ');
  }
  
  return techs[tech] || tech;
}

function getAIExperienceLabel(experience: string) {
  const experiences: {[key: string]: string} = {
    'extensive': 'Extensive experience',
    'moderate': 'Moderate experience',
    'beginners': 'Beginners',
    'none': 'No experience with AI'
  };
  return experiences[experience] || experience;
}

function getPrimaryGoalsLabel(goals: string | string[]) {
  const goalOptions: {[key: string]: string} = {
    'efficiency': 'Improving operational efficiency',
    'customer': 'Enhancing customer experience',
    'products': 'Developing new products/services',
    'decision': 'Improving decision making',
    'costs': 'Reducing costs',
    'exploring': 'Exploring AI capabilities'
  };
  
  if (Array.isArray(goals)) {
    return goals.map(g => goalOptions[g] || g).join(', ');
  }
  
  return goalOptions[goals] || goals;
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