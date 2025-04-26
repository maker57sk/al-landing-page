#!/usr/bin/env node

// This is a simple script to test your Supabase connection
// Run it with: node test-supabase.js

require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

// Check environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing Supabase environment variables!');
  console.error('Make sure you have .env.local file with:');
  console.error('NEXT_PUBLIC_SUPABASE_URL=<your-url>');
  console.error('NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-key>');
  process.exit(1);
}

console.log('🔑 Supabase environment variables found!');
console.log(`URL: ${supabaseUrl.substring(0, 16)}...`);
console.log(`Key: ${supabaseAnonKey.substring(0, 5)}...`);

// Create Supabase client
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testSupabase() {
  console.log('\n🔎 Testing Supabase connection...');
  
  try {
    // Test 1: Basic connection test - just check if we can access the table
    const { data: connectionTest, error: connectionError } = await supabase
      .from('assessments')
      .select('id')
      .limit(1);
    
    if (connectionError) {
      console.error('❌ Connection test failed:', connectionError.message);
      console.error('Error details:', JSON.stringify(connectionError, null, 2));
      return false;
    }
    
    console.log('✅ Connection successful! Found table "assessments"');
    
    // Test 2: Insert test record
    const testSessionId = `test-${Math.random().toString(36).substring(2, 10)}`;
    console.log(`\n📝 Inserting test record with session_id: ${testSessionId}`);
    
    const { data: insertData, error: insertError } = await supabase
      .from('assessments')
      .insert([{
        session_id: testSessionId,
        company_name: 'Test Company',
        industry: 'test',
        form_data: { test: true }
      }])
      .select();
    
    if (insertError) {
      console.error('❌ Insert test failed:', insertError.message);
      console.error('Error details:', JSON.stringify(insertError, null, 2));
      
      // Common RLS error
      if (insertError.message.includes('policy')) {
        console.error('\n🔒 This appears to be a Row Level Security (RLS) issue.');
        console.error('Make sure you have run the updated supabase.sql script that includes:');
        console.error('CREATE POLICY "Anyone can insert assessments" ON assessments FOR INSERT WITH CHECK (true);');
      }
      
      return false;
    }
    
    console.log('✅ Test record inserted successfully!');
    console.log(`Data: ${JSON.stringify(insertData, null, 2)}`);
    
    // Test 3: Read back the record
    console.log('\n🔍 Verifying record by reading it back...');
    
    const { data: readData, error: readError } = await supabase
      .from('assessments')
      .select('*')
      .eq('session_id', testSessionId)
      .single();
    
    if (readError) {
      console.error('❌ Read test failed:', readError.message);
      console.error('Error details:', JSON.stringify(readError, null, 2));
      return false;
    }
    
    console.log('✅ Record successfully read back:');
    console.log(`ID: ${readData.id}`);
    console.log(`Session ID: ${readData.session_id}`);
    console.log(`Company: ${readData.company_name}`);
    
    return true;
  } catch (error) {
    console.error('❌ Unexpected error during tests:', error.message);
    return false;
  }
}

testSupabase()
  .then(success => {
    if (success) {
      console.log('\n🎉 All tests passed! Your Supabase connection is working correctly.');
      console.log('You should now be able to see data in your Supabase dashboard.');
    } else {
      console.error('\n❌ Tests failed. Please check the errors above and fix the issues.');
    }
    process.exit(success ? 0 : 1);
  })
  .catch(err => {
    console.error('Fatal error:', err);
    process.exit(1);
  }); 