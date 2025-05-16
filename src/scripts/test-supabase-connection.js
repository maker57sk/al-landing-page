const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

// Environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Define test data for insertion
const testFormData = {
  'company-name': 'Test Company',
  'industry': 'technology',
  'company-size': '1-10',
  'region': 'uae',
  'data-availability': 'organized',
  'tech-infrastructure': ['cloud', 'on-premise'],
  'ai-experience': 'beginners',
  'primary-goals': ['efficiency', 'customer'],
  'business-challenges': 'Testing the database connection'
};

// Generate a session ID
const sessionId = `test-${Date.now()}`;

console.log('=== Supabase Connection Test ===');
console.log('URL:', supabaseUrl ? 'Configured' : 'MISSING');
console.log('Key:', supabaseAnonKey ? 'Configured' : 'MISSING');

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('\nError: Missing Supabase credentials');
  console.log('Please check your .env.local file and ensure it contains:');
  console.log('NEXT_PUBLIC_SUPABASE_URL=your-project-url');
  console.log('NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key');
  process.exit(1);
}

// Create client
const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Main test function
async function testConnection() {
  try {
    console.log('\nTesting connection to Supabase...');
    
    // Test 1: Basic connection by getting service status
    console.log('\n--- Test 1: Basic Connection ---');
    try {
      const { error } = await supabase.from('assessments').select('count', { count: 'exact', head: true });
      if (error) throw error;
      console.log('✅ Successfully connected to Supabase!');
    } catch (error) {
      console.error('❌ Connection test failed:', error.message);
      console.log('This may indicate:');
      console.log('- Invalid Supabase URL or anon key');
      console.log('- Network connectivity issues');
      console.log('- The Supabase project is paused or unavailable');
      return;
    }
    
    // Test 2: Table existence
    console.log('\n--- Test 2: Table Existence ---');
    try {
      const { error } = await supabase.from('assessments').select('id').limit(1);
      if (error && error.code === 'PGRST204') {
        console.error('❌ The "assessments" table does not exist');
        console.log('You need to create the assessments table. SQL command:');
        console.log(`
CREATE TABLE assessments (
  id SERIAL PRIMARY KEY,
  session_id TEXT UNIQUE NOT NULL,
  company_name TEXT NOT NULL,
  industry TEXT NOT NULL,
  company_size TEXT NOT NULL,
  region TEXT NOT NULL,
  data_availability TEXT,
  tech_infrastructure TEXT,
  ai_experience TEXT,
  primary_goals TEXT,
  business_challenges TEXT,
  form_data JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  processed BOOLEAN DEFAULT FALSE
);`);
        return;
      } else if (error) {
        throw error;
      }
      console.log('✅ The "assessments" table exists!');
    } catch (error) {
      console.error('❌ Error checking table:', error.message);
      return;
    }
    
    // Test 3: Insert test data
    console.log('\n--- Test 3: Data Insertion ---');
    const assessmentData = { 
      session_id: sessionId,
      company_name: testFormData['company-name'],
      industry: testFormData['industry'],
      company_size: testFormData['company-size'],
      region: testFormData['region'],
      data_availability: testFormData['data-availability'],
      tech_infrastructure: Array.isArray(testFormData['tech-infrastructure']) 
        ? testFormData['tech-infrastructure'].join(',') 
        : testFormData['tech-infrastructure'],
      ai_experience: testFormData['ai-experience'],
      primary_goals: Array.isArray(testFormData['primary-goals']) 
        ? testFormData['primary-goals'].join(',') 
        : testFormData['primary-goals'],
      business_challenges: testFormData['business-challenges'],
      form_data: testFormData,
      processed: false
    };
    
    try {
      const { data, error } = await supabase
        .from('assessments')
        .insert([assessmentData])
        .select();
      
      if (error) throw error;
      console.log('✅ Successfully inserted test data!');
      console.log('Inserted record ID:', data[0].id);
      
      // Clean up the test data
      console.log('\n--- Cleaning up test data ---');
      const { error: deleteError } = await supabase
        .from('assessments')
        .delete()
        .eq('session_id', sessionId);
      
      if (deleteError) {
        console.warn('⚠️ Warning: Could not delete test data:', deleteError.message);
      } else {
        console.log('✅ Test data cleaned up successfully');
      }
    } catch (error) {
      console.error('❌ Error inserting data:', error.message);
      
      if (error.code === '42P01') {
        console.log('The assessments table does not exist.');
      } else if (error.code === '23505') {
        console.log('Duplicate key violation - the session_id already exists.');
      } else if (error.code === '42703') {
        console.log('Column does not exist - check your table schema.');
        console.log('Expected columns: session_id, company_name, industry, company_size, region, data_availability, tech_infrastructure, ai_experience, primary_goals, business_challenges, form_data, processed');
      } else if (error.code === '22P02') {
        console.log('Invalid input syntax - check data types.');
      } else {
        console.log('This may indicate:');
        console.log('- Missing required columns');
        console.log('- Incorrect data types');
        console.log('- Insufficient permissions');
      }
      return;
    }
    
    console.log('\n=== ALL TESTS PASSED ===');
    console.log('Your Supabase connection is working correctly');
    console.log('The assessments table exists and is functioning as expected');
    
  } catch (error) {
    console.error('Unexpected error during testing:', error);
  }
}

testConnection(); 