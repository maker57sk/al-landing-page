// Script to check if ai_recommendation table exists in Supabase
require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client with explicit env file path
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log('Supabase URL configured:', !!supabaseUrl);
console.log('Supabase Key configured:', !!supabaseKey);

if (!supabaseUrl || !supabaseKey) {
  console.error('Error: Supabase URL or key is missing in environment variables');
  console.log('Make sure you have a .env.local file with the following variables:');
  console.log('NEXT_PUBLIC_SUPABASE_URL=your_supabase_url');
  console.log('NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkTable() {
  try {
    console.log('Checking Supabase connection and tables...');

    // Try to query the assessments table
    console.log('\nChecking assessments table:');
    const { data: assessments, error: assessmentError } = await supabase
      .from('assessments')
      .select('id, session_id')
      .limit(1);
    
    if (assessmentError) {
      console.error('❌ Error accessing assessments table:', assessmentError.message);
    } else {
      console.log('✅ assessments table exists!');
      console.log(`Found ${assessments?.length || 0} assessments`);
      if (assessments && assessments.length > 0) {
        console.log('Sample assessment ID:', assessments[0].id);
        console.log('Sample session ID:', assessments[0].session_id);
      }
    }
    
    // Try to query the ai_recommendation table
    console.log('\nChecking ai_recommendation table:');
    const { data: recommendations, error: recommendationError } = await supabase
      .from('ai_recommendation')
      .select('id, assessment_id')
      .limit(1);
    
    if (recommendationError) {
      if (recommendationError.code === 'PGRST301') {
        console.error('❌ ai_recommendation table does NOT exist!');
        console.log('Error:', recommendationError.message);
        console.log('\nYou need to run the SQL migration script in the Supabase SQL editor:');
        console.log('File: supabase/migrations/create_ai_recommendation_table.sql');
        
        // Show the SQL content
        const fs = require('fs');
        try {
          const sqlContent = fs.readFileSync('supabase/migrations/create_ai_recommendation_table.sql', 'utf8');
          console.log('\nHere\'s the SQL you need to run:');
          console.log('----------------------------------------');
          console.log(sqlContent);
          console.log('----------------------------------------');
        } catch (readError) {
          console.error('Could not read SQL file:', readError.message);
        }
      } else {
        console.error('❌ Error accessing ai_recommendation table:', recommendationError.message);
      }
    } else {
      console.log('✅ ai_recommendation table exists!');
      console.log(`Found ${recommendations?.length || 0} recommendation records`);
      if (recommendations && recommendations.length > 0) {
        console.log('Sample recommendation ID:', recommendations[0].id);
        console.log('Sample assessment ID:', recommendations[0].assessment_id);
      }
    }
    
    // Try to insert a test record if table exists but is empty
    if (!recommendationError && (!recommendations || recommendations.length === 0)) {
      if (assessments && assessments.length > 0) {
        console.log('\nAttempting to insert a test recommendation...');
        
        const testRecommendation = {
          assessment_id: assessments[0].id,
          session_id: assessments[0].session_id,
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
        
        const { data, error } = await supabase
          .from('ai_recommendation')
          .insert([testRecommendation]);
        
        if (error) {
          console.error('❌ Failed to insert test record:', error.message);
        } else {
          console.log('✅ Successfully inserted a test recommendation!');
          console.log('Now try checking your Supabase dashboard to see if it appears.');
        }
      }
    }
    
  } catch (error) {
    console.error('Unexpected error:', error.message);
  }
}

// Run the check
checkTable(); 