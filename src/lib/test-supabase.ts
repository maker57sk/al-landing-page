import { supabase, isSupabaseConfigured } from './supabase';

/**
 * Test Supabase connection and assessments table structure
 * Run this script to debug database connection issues:
 * 
 * ```
 * npx tsx src/lib/test-supabase.ts
 * ```
 */
async function testSupabase() {
  console.log('=== Supabase Connection Test ===');
  
  // Check configuration
  console.log('Supabase configuration status:');
  console.log('- isConfigured:', isSupabaseConfigured());
  console.log('- hasUrl:', Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL));
  console.log('- hasKey:', Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY));
  
  if (!isSupabaseConfigured()) {
    console.error('❌ Supabase is not configured. Check your environment variables.');
    return;
  }
  
  try {
    // Test connection by getting table information
    const { data: tableInfo, error: tableError } = await supabase
      .from('assessments')
      .select('*')
      .limit(1);
    
    if (tableError) {
      console.error('❌ Error accessing assessments table:', tableError);
      
      // Check if table exists
      const { data: tables, error: tablesError } = await supabase
        .from('information_schema.tables')
        .select('table_name')
        .eq('table_schema', 'public');
      
      if (tablesError) {
        console.error('❌ Could not check tables:', tablesError);
      } else {
        console.log('Available tables:', tables.map(t => t.table_name).join(', '));
      }
      
      return;
    }
    
    console.log('✅ Successfully connected to assessments table');
    
    // Check table structure
    const { data: columns, error: columnsError } = await supabase
      .from('information_schema.columns')
      .select('column_name, data_type')
      .eq('table_name', 'assessments')
      .eq('table_schema', 'public');
    
    if (columnsError) {
      console.error('❌ Error checking table structure:', columnsError);
      return;
    }
    
    console.log('Table structure:');
    columns.forEach(col => {
      console.log(`- ${col.column_name} (${col.data_type})`);
    });
    
    // Check for required columns
    const requiredColumns = [
      'id', 'session_id', 'company_name', 'industry', 
      'company_size', 'region', 'submitted_at', 'processed'
    ];
    
    const missingColumns = requiredColumns.filter(
      required => !columns.some(col => col.column_name === required)
    );
    
    if (missingColumns.length > 0) {
      console.error('❌ Missing required columns:', missingColumns.join(', '));
      console.log('Please run the SQL migration to add these columns.');
    } else {
      console.log('✅ All required columns exist');
    }
    
  } catch (error) {
    console.error('❌ Unexpected error testing Supabase:', error);
  }
}

// Auto-run if called directly
if (require.main === module) {
  testSupabase()
    .then(() => console.log('Test complete'))
    .catch(err => console.error('Test failed:', err));
}

export { testSupabase }; 