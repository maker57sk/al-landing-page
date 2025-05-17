// Netlify function for assessment results
const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client
function initSupabase() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing Supabase credentials');
  }
  
  return createClient(supabaseUrl, supabaseKey);
}

// Basic mock recommendations if needed
const mockRecommendations = [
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
    description: "Implement AI-driven predictive analytics to optimize inventory levels, reduce stockouts, and minimize overstock situations.",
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
    description: "Implement AI-powered document processing to automate data extraction, classification, and routing of business documents.",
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
];

exports.handler = async (event, context) => {
  // Set up CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Content-Type': 'application/json'
  };

  // Handle OPTIONS request for CORS
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ message: 'CORS enabled' })
    };
  }

  try {
    // Parse query parameters
    const params = event.queryStringParameters;
    const sessionId = params?.session || params?.sessionId;
    
    if (!sessionId) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ 
          success: false, 
          message: 'Session ID is required' 
        })
      };
    }
    
    console.log(`Fetching assessment data for session ID: ${sessionId}`);
    
    // Initialize Supabase
    const supabase = initSupabase();
    
    // Fetch assessment data
    const { data: assessment, error: assessmentError } = await supabase
      .from('assessments')
      .select('*')
      .eq('session_id', sessionId)
      .single();
    
    if (assessmentError) {
      console.error('Error fetching assessment:', assessmentError);
      
      if (assessmentError.code === 'PGRST116') {
        return {
          statusCode: 404,
          headers,
          body: JSON.stringify({ 
            success: false, 
            message: 'Assessment not found' 
          })
        };
      }
      
      throw new Error(`Error fetching assessment: ${assessmentError.message}`);
    }
    
    if (!assessment) {
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ 
          success: false, 
          message: 'Assessment not found' 
        })
      };
    }
    
    // Format assessment data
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
      createdAt: assessment.created_at
    };
    
    // Fetch recommendations
    const { data: recommendationData, error: recommendationError } = await supabase
      .from('ai_recommendation')
      .select('*')
      .eq('assessment_id', assessment.id);
    
    if (recommendationError) {
      console.error('Error fetching recommendations:', recommendationError);
    }
    
    let recommendations;
    
    if (recommendationData && recommendationData.length > 0) {
      // Parse any JSON strings in the data
      recommendations = recommendationData.map(rec => ({
        title: rec.title,
        complexity: rec.complexity,
        impact: rec.impact,
        timeline: rec.timeline,
        description: rec.description,
        benefits: typeof rec.benefits === 'string' ? JSON.parse(rec.benefits) : rec.benefits,
        considerations: typeof rec.considerations === 'string' ? JSON.parse(rec.considerations) : rec.considerations
      }));
    } else {
      // Use mock recommendations
      recommendations = mockRecommendations;
      
      // Save mock recommendations to database
      try {
        const recommendationsToInsert = mockRecommendations.map(rec => ({
          assessment_id: assessment.id,
          session_id: assessment.session_id,
          title: rec.title,
          complexity: rec.complexity,
          impact: rec.impact,
          timeline: rec.timeline,
          description: rec.description,
          benefits: JSON.stringify(rec.benefits),
          considerations: JSON.stringify(rec.considerations)
        }));
        
        const { error: insertError } = await supabase
          .from('ai_recommendation')
          .insert(recommendationsToInsert);
        
        if (insertError) {
          console.error('Error saving recommendations:', insertError);
        }
      } catch (saveError) {
        console.error('Failed to save recommendations:', saveError);
      }
    }
    
    // Return successful response
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        assessment: assessmentData,
        recommendations
      })
    };
    
  } catch (error) {
    console.error('Error in assessment results function:', error);
    
    return {
      statusCode: 500,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ 
        success: false, 
        message: `Failed to fetch assessment results: ${error.message}` 
      })
    };
  }
}; 