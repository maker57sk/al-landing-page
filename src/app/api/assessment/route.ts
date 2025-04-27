import { NextRequest, NextResponse } from 'next/server'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'

export async function POST(request: NextRequest) {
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
    console.log('Supabase configured:', isSupabaseConfigured())
    
    // Generate a session ID for tracking the assessment
    const sessionId = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
    console.log('Generated session ID:', sessionId)
    
    // Check if Supabase is configured
    if (isSupabaseConfigured()) {
      try {
        console.log('Attempting to insert data into Supabase...')
        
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
          submitted_at: new Date().toISOString(),
          processed: false
        }
        
        console.log('Assessment data to insert:', JSON.stringify(assessmentData, null, 2))
        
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
              { success: false, message: 'A duplicate session ID was generated. Please try again.' },
              { status: 409 }
            )
          }
          
          // Continue execution - we'll still return results even if storage failed
        } else {
          console.log('Successfully inserted data into Supabase:', data)
        }
      } catch (supabaseError) {
        // Log the error but continue - this ensures users get results even if DB fails
        console.error('Supabase operation failed:', supabaseError)
        console.error('Error details:', JSON.stringify(supabaseError, null, 2))
      }
    } else {
      console.warn('Supabase not configured. Assessment data not stored.')
      console.warn('Check your environment variables: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY')
    }
    
    return NextResponse.json({
      success: true,
      message: 'Assessment data received successfully',
      sessionId: sessionId,
      // Include a timestamp in the response
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error processing assessment:', error)
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    
    return NextResponse.json(
      { success: false, message: `Failed to process assessment data: ${errorMessage}` },
      { status: 500 }
    )
  }
} 