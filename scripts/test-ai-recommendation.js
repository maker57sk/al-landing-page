// Test script to insert data into the ai_recommendation table
require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Error: Supabase URL or key is missing in environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function insertTestRecommendation() {
  try {
    console.log('Fetching an existing assessment to link recommendation to...');
    
    // First, get an existing assessment ID from the database
    const { data: assessments, error: fetchError } = await supabase
      .from('assessments')
      .select('id, session_id')
      .limit(1);
    
    if (fetchError) {
      throw new Error(`Error fetching assessment: ${fetchError.message}`);
    }
    
    if (!assessments || assessments.length === 0) {
      throw new Error('No assessments found in the database. Create an assessment first.');
    }
    
    const assessmentId = assessments[0].id;
    const sessionId = assessments[0].session_id;
    
    console.log(`Found assessment with ID: ${assessmentId} and session ID: ${sessionId}`);
    
    // Create a test recommendation
    const testRecommendation = {
      assessment_id: assessmentId,
      session_id: sessionId,
      title: 'Test AI Recommendation',
      complexity: 'Medium',
      impact: 'High',
      timeline: '3-6 Months',
      description: 'This is a test recommendation to verify the table is working correctly.',
      benefits: JSON.stringify([
        'Test benefit 1',
        'Test benefit 2'
      ]),
      considerations: JSON.stringify([
        'Test consideration 1',
        'Test consideration 2'
      ])
    };
    
    console.log('Inserting test recommendation...');
    
    // Insert the test recommendation
    const { data, error } = await supabase
      .from('ai_recommendation')
      .insert([testRecommendation]);
    
    if (error) {
      throw new Error(`Error inserting recommendation: ${error.message}`);
    }
    
    console.log('Test recommendation inserted successfully!');
    console.log('Check your Supabase dashboard for the new record.');
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Run the test
insertTestRecommendation(); 