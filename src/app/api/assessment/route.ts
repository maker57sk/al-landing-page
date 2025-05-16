import { NextRequest, NextResponse } from 'next/server'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  // Generate a session ID for tracking the assessment
  const sessionId = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
  
  try {
    // Parse the request body
    const formData = await request.json()
    
    // Enhanced logging at the start of the request
    console.log('===== ASSESSMENT SUBMISSION =====')
    console.log('Timestamp:', new Date().toISOString())
    console.log('Session ID:', sessionId)
    
    // Validate required fields
    const requiredFields = ['company-name', 'industry', 'company-size', 'region'];
    const missingFields = requiredFields.filter(field => !formData[field]);
    
    if (missingFields.length > 0) {
      console.error('Missing required fields:', missingFields);
      return NextResponse.json(
        { 
          success: false, 
          message: `Missing required fields: ${missingFields.join(', ')}` 
        },
        { status: 400 }
      )
    }
    
    // Enhanced logging
    console.log('Assessment form data:', JSON.stringify(formData, null, 2))
    console.log('Supabase configuration status:', {
      isConfigured: isSupabaseConfigured(),
      hasUrl: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
      hasKey: Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
    })
    
    console.log('Generated session ID:', sessionId)
    
    // For local development without Supabase
    if (!isSupabaseConfigured()) {
      console.warn('Supabase not configured. Using mock response for development.');
      
      const mockSessionId = `test-${Date.now()}`;
      
      return NextResponse.json({
        success: true,
        message: 'Assessment data received (DEVELOPMENT MODE)',
        sessionId: mockSessionId,
        warning: 'Results are using test data as database is not configured',
        timestamp: new Date().toISOString(),
        note: 'The results will be generated with OpenAI if configured, otherwise using default recommendations',
      });
    }
    
    // Process multi-select fields consistently
    const processMultiSelectField = (field: string) => {
      const value = formData[field];
      if (!value) return '';
      if (Array.isArray(value)) return value.join(',');
      if (typeof value === 'string') return value;
      return JSON.stringify(value); // Fallback
    };
    
    // Create data object for better debugging
    const assessmentData = { 
      session_id: sessionId,
      company_name: formData['company-name'] || '',
      industry: formData['industry'] || '',
      company_size: formData['company-size'] || '',
      region: formData['region'] || '',
      data_availability: formData['data-availability'] || '',
      tech_infrastructure: processMultiSelectField('tech-infrastructure'),
      ai_experience: formData['ai-experience'] || '',
      primary_goals: processMultiSelectField('primary-goals'),
      business_challenges: formData['business-challenges'] || '',
      form_data: formData, // Store the complete form data as JSON
      processed: false
    }
    
    console.log('Assessment data to insert:', JSON.stringify(assessmentData, null, 2))
    
    try {
      console.log('Attempting to insert data into Supabase...')
      // Store assessment data in Supabase
      const { data, error } = await supabase
        .from('assessments')
        .insert([assessmentData])
        .select()
        
      if (error) {
        console.error('Error storing assessment in Supabase:', error)
        console.error('Error details:', JSON.stringify(error, null, 2))
        
        // If it's a database constraint error, provide a more specific message
        if (error.code === '23505') { // Unique violation
          return NextResponse.json(
            { 
              success: false, 
              message: 'A duplicate session ID was generated. Please try again.',
              error: 'DUPLICATE_SESSION_ID',
              details: error.message
            },
            { status: 409 }
          )
        }
        
        // For schema-related errors, fall back to in-memory storage
        if (error.code === 'PGRST204') {
          console.warn('Schema error detected. Falling back to session-only storage')
          // Still return success so the user can continue
          return NextResponse.json({
            success: true,
            warning: 'Database schema error, but continuing with assessment',
            message: 'Assessment data received',
            sessionId: sessionId
          })
        }
        
        // Handle other database errors
        console.warn('Database error, but continuing with session-only storage')
        return NextResponse.json({
          success: true,
          warning: 'Database error, but continuing with assessment',
          message: 'Assessment data received',
          sessionId: sessionId,
          error: {
            code: error.code,
            message: error.message
          }
        })
      }
      
      console.log('Successfully inserted data into Supabase:', data)
      
      return NextResponse.json({
        success: true,
        message: 'Assessment data received and stored successfully',
        sessionId: sessionId,
        timestamp: new Date().toISOString()
      })
    } catch (dbError) {
      console.error('Database operation failed:', dbError)
      
      // Fall back to session-only storage
      return NextResponse.json({
        success: true,
        warning: 'Database operation failed, but continuing with assessment',
        message: 'Assessment data received',
        sessionId: sessionId,
        error: dbError instanceof Error ? dbError.message : 'Unknown database error'
      })
    }
  } catch (error) {
    console.error('Error processing assessment:', error)
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    
    // If the error is from JSON parsing, return a 400
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Invalid request format. Please check your data.',
          error: 'INVALID_JSON',
          details: errorMessage
        },
        { status: 400 }
      )
    }
    
    // For other errors, still return the sessionId to allow the flow to continue
    return NextResponse.json({
      success: true,
      warning: 'Error occurred, but continuing with assessment',
      message: 'Assessment data partially processed',
      sessionId: sessionId,
      error: {
        message: errorMessage,
        type: 'UNKNOWN_ERROR'
      }
    })
  }
} 