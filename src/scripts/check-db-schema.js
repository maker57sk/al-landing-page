const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase credentials. Check your .env.local file');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function checkSchema() {
  try {
    console.log('Checking Supabase connection and schema...');
    
    // Check if we can connect by fetching a row
    const { data: schemaData, error: schemaError } = await supabase
      .from('assessments')
      .select('*')
      .limit(1);
    
    if (schemaError) {
      console.error('Error accessing assessments table:', schemaError);
      console.log('\nAssessments table may not exist or you may not have permissions to access it.');
      console.log('SQL to create the table:');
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
);
      `);
      return;
    }

    console.log('Successfully connected to Supabase!');
    console.log('Assessments table exists and is accessible.');
    
    if (schemaData && schemaData.length > 0) {
      console.log('\nSample data (first row):');
      console.log(schemaData[0]);
    } else {
      console.log('\nAssessments table is empty.');
    }
    
    // Check table structure
    const { data: columns, error: columnsError } = await supabase
      .rpc('get_table_def', { table_name: 'assessments' });
    
    if (columnsError) {
      console.error('Error getting table definition:', columnsError);
      console.log('Note: The get_table_def function may not exist - this is expected if you haven\'t created it.');
    } else if (columns) {
      console.log('\nTable structure:');
      console.log(columns);
    }
    
    console.log('\nTest successful. Your database appears to be configured correctly.');
    
  } catch (error) {
    console.error('Unexpected error:', error);
  }
}

checkSchema(); 