import { NextRequest, NextResponse } from 'next/server'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  // Generate a session ID for tracking the assessment
  const sessionId = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
  
  try {
    // Parse the request body
    const formData = await request.json()
    
    // Validate required fields
    const requiredFields = ['company-name', 'industry', 'company-size', 'region'];
    const missingFields = requiredFields.filter(field => !formData[field]);
    
    if (missingFields.length > 0) {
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
    
    // Check if Supabase is configured
    if (!isSupabaseConfigured()) {
      console.warn('Supabase not configured. Check your environment variables:')
      console.warn('NEXT_PUBLIC_SUPABASE_URL:', process.env.NEXT_PUBLIC_SUPABASE_URL ? 'Set' : 'Missing')
      console.warn('NEXT_PUBLIC_SUPABASE_ANON_KEY:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? 'Set' : 'Missing')
      
      // Return success with warning for development
      return NextResponse.json({
        success: true,
        warning: 'Database not configured, but continuing with assessment',
        message: 'Assessment data received',
        sessionId: sessionId
      })
    }
    
    // Create data object for better debugging
    const assessmentData = { 
      session_id: sessionId,
      company_name: formData['company-name'],
      industry: formData['industry'],
      company_size: formData['company-size'],
      region: formData['region'],
      data_availability: formData['data-availability'],
      tech_infrastructure: formData['tech-infrastructure'],
      ai_experience: formData['ai-experience'],
      primary_goals: formData['primary-goals'],
      business_challenges: formData['business-challenges'],
      form_data: formData, // Store the complete form data as JSON
      // Note: submitted_at is causing issues, so we'll handle it differently
      processed: false
    }
    
    console.log('Assessment data to insert:', JSON.stringify(assessmentData, null, 2))
    
    try {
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