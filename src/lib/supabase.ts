import { createClient } from '@supabase/supabase-js'

// Check for environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// More detailed warnings for missing environment variables
if (!supabaseUrl) {
  console.warn('Missing NEXT_PUBLIC_SUPABASE_URL environment variable. Check your .env.local file.')
}

if (!supabaseAnonKey) {
  console.warn('Missing NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable. Check your .env.local file.')
}

// Create Supabase client with additional auth options
export const supabase = createClient(
  supabaseUrl || '',
  supabaseAnonKey || '',
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      // Set storage explicitly to use local storage
      storage: typeof window !== 'undefined' ? window.localStorage : undefined,
      detectSessionInUrl: true,
      flowType: 'pkce', // Use PKCE flow for OAuth providers
    },
    // Enable these for debugging then disable for production
    // db: {
    //   schema: 'public',
    // },
    global: {
      headers: {
        'x-application-name': 'aiml-uae-website',
      },
    },
  }
)

// Output current configuration to help with debugging
console.log('Supabase client initialized with URL:', supabaseUrl ? 'Valid URL' : 'MISSING URL')
console.log('Supabase client has anon key:', supabaseAnonKey ? 'Valid key' : 'MISSING KEY')

// Helper function to check if Supabase is configured
export const isSupabaseConfigured = () => {
  return Boolean(supabaseUrl && supabaseAnonKey)
} 