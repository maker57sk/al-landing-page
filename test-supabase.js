#!/usr/bin/env node

// This is a simple script to test your Supabase connection
// Run it with: node test-supabase.js

require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

async function testSupabaseConnection() {
  console.log('Testing Supabase connection...');

  // Log environment variables (don't log the full key in a real app)
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  console.log('Supabase URL exists:', !!supabaseUrl);
  console.log('Anon Key exists:', !!supabaseKey);
  
  if (supabaseKey) {
    // Only show the first and last few characters for security
    const keyPreview = supabaseKey.substring(0, 4) + 
      '...' + 
      supabaseKey.substring(supabaseKey.length - 4);
    console.log('Key preview:', keyPreview);
  }
  
  // Validate env vars
  if (!supabaseUrl || !supabaseKey) {
    console.error('❌ Missing required environment variables!');
    console.error('Make sure you have a .env.local file with:');
    console.error('- NEXT_PUBLIC_SUPABASE_URL');
    console.error('- NEXT_PUBLIC_SUPABASE_ANON_KEY');
    return;
  }
  
  try {
    // Create Supabase client
    console.log('Creating Supabase client...');
    const supabase = createClient(
      supabaseUrl,
      supabaseKey
    );
    
    // Test a simple query
    console.log('Testing query...');
    const { data, error } = await supabase
      .from('contacts')
      .select('id')
      .limit(1);
    
    if (error) {
      console.error('❌ Query error:', error);
      return;
    }
    
    console.log('✅ Successfully connected to Supabase!');
    console.log('Query result:', data);
    
    // Test insert
    console.log('\nTesting insert...');
    const testData = {
      name: 'Test User',
      email: 'test@example.com',
      message: 'This is a test from Node.js script',
      company: 'Test Co',
      phone: '1234567890',
      budget: '25'
    };
    
    const { error: insertError } = await supabase
      .from('contacts')
      .insert([testData]);
    
    if (insertError) {
      console.error('❌ Insert error:', insertError);
      return;
    }
    
    console.log('✅ Successfully inserted test data!');
    
  } catch (error) {
    console.error('❌ Connection error:', error);
  }
}

testSupabaseConnection(); 