import { NextRequest, NextResponse } from 'next/server'
import { supabase, isSupabaseConfigured, diagnoseSupabaseConfig } from '@/lib/supabase'
import OpenAI from 'openai'

// Set API response timeout - Netlify serverless functions have a 10s limit
const API_TIMEOUT = 8000; // 8 seconds

// Initialize OpenAI client with proper error handling
let openai: OpenAI | null = null;
try {
  if (process.env.OPENAI_API_KEY) {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
} catch (error) {
  console.error('Error initializing OpenAI client:', error);
}

// Check if OpenAI is configured
function isOpenAIConfigured() {
  return !!openai && !!process.env.OPENAI_API_KEY;
}

export async function GET(request: NextRequest): Promise<Response> {
  // Create a timeout promise to prevent function from running too long
  const timeoutPromise = new Promise<Response>((_, reject) => {
    setTimeout(() => {
      reject(new Error('Request timeout - this may be due to Netlify function time limits'));
    }, API_TIMEOUT);
  });

  try {
    // Create the main API logic promise
    const apiPromise = handleGetRequest(request);
    
    // Race the API logic against the timeout
    return await Promise.race([apiPromise, timeoutPromise]);
  } catch (error) {
    console.error('Error in assessment results API:', error instanceof Error ? error.stack : 'Unknown error');
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    
    return NextResponse.json(
      { success: false, message: `Failed to fetch assessment results: ${errorMessage}` },
      { status: 500 }
    );
  }
}

// Separate function to handle the GET request logic
async function handleGetRequest(request: NextRequest): Promise<Response> {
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
          message: 'Database connection not configured. Please check environment variables on Netlify.',
          details: diagnostics.issues,
          recommendations: diagnostics.recommendations
        },
        { status: 500 }
      )
    }
    
    console.log('Supabase is configured, attempting to fetch assessment data')
    
    // Fetch assessment data from Supabase
    try {
      // Use a timeout for Supabase queries to prevent hanging
      const fetchTimeout = 5000; // 5 seconds
      
      // Create a timeout promise for Supabase query
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => {
          reject(new Error('Supabase query timeout'));
        }, fetchTimeout);
      });
      
      // Create the Supabase query promise
      const queryPromise = supabase
        .from('assessments')
        .select('*')
        .eq('session_id', sessionId)
        .single();
      
      // Race the query against the timeout
      const { data: assessment, error: assessmentError } = await Promise.race([
        queryPromise,
        timeoutPromise.then(() => { throw new Error('Supabase query timeout'); })
      ]);
      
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
        .from('ai_recommendation')
        .select('*')
        .eq('assessment_id', assessment.id)
        
      if (recommendationsError) {
        console.error('Error fetching recommendations:', recommendationsError.message, recommendationsError.code, recommendationsError.details)
        // Continue even if recommendations fetch fails
      }
      
      // Generate recommendations using OpenAI if none exist in the database
      let finalRecommendations;
      if (existingRecommendations && existingRecommendations.length > 0) {
        // Format the existing recommendations to ensure benefits and considerations are arrays
        finalRecommendations = existingRecommendations.map((rec: any) => ({
          ...rec,
          benefits: typeof rec.benefits === 'string' ? JSON.parse(rec.benefits) : rec.benefits,
          considerations: typeof rec.considerations === 'string' ? JSON.parse(rec.considerations) : rec.considerations
        }));
        console.log('Using existing recommendations from database')
      } else {
        console.log('No recommendations found, generating new ones')
        
        // This might take too long, so let's use mock recommendations if in production
        if (process.env.NODE_ENV === 'production') {
          finalRecommendations = generateMockRecommendations(assessmentData);
          console.log('Using mock recommendations in production to avoid timeouts');
        } else {
          finalRecommendations = await generateRecommendations(assessmentData);
        }
        
        // Save generated recommendations to database if possible
        if (isSupabaseConfigured() && finalRecommendations.length > 0) {
          try {
            // Prepare data for insertion
            const recommendationsToInsert = finalRecommendations.map((rec: any) => ({
              assessment_id: assessment.id,
              session_id: assessment.session_id,
              title: rec.title,
              complexity: rec.complexity,
              impact: rec.impact,
              timeline: rec.timeline,
              description: rec.description,
              benefits: JSON.stringify(rec.benefits),
              considerations: JSON.stringify(rec.considerations),
              created_at: new Date().toISOString()
            }));
            
            // Insert recommendations into the database
            const { error: insertError } = await supabase
              .from('ai_recommendation')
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
    
    const prompt = `Generate three distinct, highly-detailed AI implementation use cases as recommendations for a company with the following profile:

Company Name: ${assessment.companyName}
Industry: ${industryLabel}
Company Size: ${companySizeLabel}
Region: ${regionLabel}
Data Readiness: ${dataAvailabilityLabel}
Tech Infrastructure: ${techInfrastructureLabel}
AI Experience: ${aiExperienceLabel}
Primary Goals: ${primaryGoalsLabel}
Business Challenges: ${assessment.businessChallenges}

These 3 use cases should be notably different from each other and focus on different business areas or AI applications. Each use case should represent a specific, actionable AI implementation.

For each use case recommendation, provide:
1. A clear, specific title that describes the use case
2. Complexity level (Low, Medium, High) with brief justification
3. Business impact (Low, Medium, High) with expected ROI metrics
4. Implementation timeline (e.g., "2-4 Months") with key milestones
5. A comprehensive description (4-5 sentences) explaining the implementation approach
6. 4-5 specific, quantified benefits with percentage improvements or financial impacts where possible
7. 3-4 detailed considerations for implementation, including potential challenges
8. Technical requirements for successful implementation
9. Required AI capabilities and specific technologies recommended

Format the response as a JSON object with a key called "recommendations" containing an array of 3 objects with the fields: title, complexity, impact, timeline, description, benefits (array), considerations (array), technicalRequirements (array), and aiCapabilities (array).

Ensure the recommendations are highly specific to ${industryLabel} industry and ${assessment.companyName}'s unique challenges.
`;

    // Make sure OpenAI client is available
    if (!openai) {
      console.error('OpenAI client not initialized properly');
      return generateMockRecommendations(assessment);
    }

    // Call OpenAI API
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { 
          role: "system", 
          content: "You are an elite AI strategy consultant specializing in helping businesses implement AI solutions. You excel at creating detailed, actionable implementation plans with specific metrics, timelines, and technical requirements. Your recommendations are highly personalized to each company's industry, size, goals, and technical capabilities." 
        },
        { role: "user", content: prompt }
      ],
      temperature: 0.7,
      response_format: { type: "json_object" },
      max_tokens: 2500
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
      description: "Implement an AI-powered customer service assistant to handle routine inquiries, provide immediate responses, and escalate complex issues to human agents. The system would be trained on company FAQs, product information, and historical support tickets to ensure accurate responses. Implementation would involve NLP training, integration with existing CRM systems, and a phased rollout starting with common inquiry types.",
      benefits: [
        "Reduce customer service response time by up to 80%",
        "Handle 60-70% of routine inquiries automatically",
        "Decrease support costs by approximately 35% annually",
        "24/7 availability for customer support",
        "Free up human agents for complex customer needs"
      ],
      considerations: [
        "Integration with existing customer service platforms",
        "Training on company-specific knowledge and policies",
        "Multi-language support for regional operations",
        "Change management for customer service team adoption"
      ],
      technicalRequirements: [
        "Natural Language Processing capabilities",
        "API integration with existing CRM and ticketing systems",
        "Cloud infrastructure for scalability",
        "Knowledge base management system"
      ],
      aiCapabilities: [
        "Intent recognition and entity extraction",
        "Sentiment analysis for customer satisfaction monitoring",
        "Machine learning for continuous improvement of responses",
        "Multilingual language understanding"
      ],
      sort_order: 1
    },
    {
      title: "Predictive Analytics for Business Intelligence",
      complexity: "High",
      impact: "High",
      timeline: "6-9 Months",
      description: "Implement AI-driven predictive analytics to optimize business operations, improve forecasting, and enable data-driven decision making. The solution would integrate multiple data sources across the organization to create a unified analytics platform with real-time dashboards, automated reporting, and predictive models for key business metrics. A phased implementation would begin with the most critical business KPIs before expanding to more specialized areas.",
      benefits: [
        "Improve forecast accuracy by 25-40% for key business metrics",
        "Identify business opportunities and risks 2-3 months earlier than current methods",
        "Optimize resource allocation and planning, reducing operational costs by 15-20%",
        "Enable proactive instead of reactive decision making",
        "Potential revenue increase of 10-15% through identified opportunities"
      ],
      considerations: [
        "Data quality and availability assessment required before implementation",
        "Integration with existing business systems and data sources",
        "Training and change management for staff to adopt data-driven decision processes",
        "Governance framework for data access and model management"
      ],
      technicalRequirements: [
        "Data lake or warehouse architecture",
        "ETL pipelines for data integration",
        "Machine learning platform for model development and deployment",
        "Business intelligence visualization tools"
      ],
      aiCapabilities: [
        "Machine learning algorithms for time-series forecasting",
        "Anomaly detection for early warning systems",
        "Natural language generation for automated reporting",
        "Reinforcement learning for optimization problems"
      ],
      sort_order: 2
    },
    {
      title: "Intelligent Document Processing System",
      complexity: "Medium",
      impact: "Medium",
      timeline: "2-4 Months",
      description: "Implement AI-powered document processing to automate data extraction, classification, and routing of business documents like invoices, contracts, and forms. The system would use computer vision and NLP to understand document layouts, extract key information, verify data accuracy, and integrate with workflow systems. The implementation would include custom models trained on company-specific document types and integration with existing document management systems.",
      benefits: [
        "Reduce manual data entry by 85-95%, saving approximately 20-30 labor hours per week",
        "Process documents 10x faster than manual methods",
        "Improve data accuracy to over 98%, reducing errors and exception handling",
        "Accelerate business processes dependent on document processing by 40-60%",
        "Estimated cost savings of $100,000-$150,000 annually for mid-sized operations"
      ],
      considerations: [
        "Document types and format standardization assessment",
        "Integration with document management systems and downstream processes",
        "Training for different document layouts and languages",
        "Exception handling workflows for low-confidence results"
      ],
      technicalRequirements: [
        "OCR and computer vision capabilities",
        "Natural Language Processing for text understanding",
        "Integration APIs for existing document management systems",
        "Secure document storage and processing infrastructure"
      ],
      aiCapabilities: [
        "Document classification and entity extraction",
        "Layout analysis and form understanding",
        "Data validation and error detection",
        "Continuous learning from corrections and feedback"
      ],
      sort_order: 3
    }
  ];
  
  // Customize recommendations based on industry if possible
  if (assessment.industry) {
    switch(assessment.industry) {
      case 'finance':
        recommendations[0].title = "Financial Document Analysis AI";
        recommendations[0].description = "Implement AI-powered document analysis for financial statements, reports, and regulatory documents. The system would extract key financial data points, identify trends and anomalies, and assist with compliance verification. It would use specialized financial NLP models trained to understand industry terminology and document structures common in financial services.";
        recommendations[0].aiCapabilities = [
          "Financial document classification and understanding",
          "Numerical data extraction and verification",
          "Regulatory compliance checking",
          "Financial risk identification"
        ];
        break;
      case 'healthcare':
        recommendations[0].title = "Patient Data Analytics Platform";
        recommendations[0].description = "Deploy AI analytics to improve patient outcomes, optimize care pathways, and enhance operational efficiency. The platform would integrate EHR data, medical imaging, and clinical notes to provide comprehensive patient insights, predict at-risk patients, and recommend personalized treatment plans. Implementation would adhere to strict healthcare data security regulations while enabling valuable clinical insights.";
        recommendations[0].aiCapabilities = [
          "Medical data interpretation and integration",
          "Clinical outcome prediction",
          "Treatment effectiveness analysis",
          "Patient risk stratification"
        ];
        break;
      case 'retail':
        recommendations[0].title = "Customer Behavior Prediction System";
        recommendations[0].description = "Implement AI to analyze and predict customer behavior, personalize shopping experiences, and optimize inventory. The system would use purchase history, browsing patterns, and demographic data to create personalized recommendations, forecast demand, and inform merchandising decisions. Implementation would include real-time recommendation engines, inventory optimization, and customer segmentation analytics.";
        recommendations[0].aiCapabilities = [
          "Customer segmentation and targeting",
          "Demand forecasting and trend detection",
          "Personalized recommendation algorithms",
          "Inventory optimization"
        ];
        break;
    }
  }
  
  return recommendations;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId, assessmentId, recommendations } = body;

    if (!sessionId || !assessmentId || !recommendations || !Array.isArray(recommendations)) {
      return NextResponse.json(
        { success: false, error: 'Invalid request data' },
        { status: 400 }
      );
    }

    // Check if recommendations already exist
    const { data: existingRecs, error: checkError } = await supabase
      .from('ai_recommendation')
      .select('id')
      .eq('assessment_id', assessmentId);

    if (checkError) {
      console.error('Error checking existing recommendations:', checkError);
      return NextResponse.json(
        { success: false, error: 'Database error' },
        { status: 500 }
      );
    }

    if (existingRecs && existingRecs.length > 0) {
      return NextResponse.json({
        success: true,
        message: 'Recommendations already exist for this assessment',
      });
    }

    // Prepare data for insertion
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
    }));

    // Insert recommendations
    const { error: insertError } = await supabase
      .from('ai_recommendation')
      .insert(recommendationsData);

    if (insertError) {
      console.error('Error saving recommendations:', insertError);
      return NextResponse.json(
        { success: false, error: 'Failed to save recommendations' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Recommendations saved successfully',
    });
  } catch (error) {
    console.error('Unexpected error saving recommendations:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
} 