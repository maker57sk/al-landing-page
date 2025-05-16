import { NextRequest, NextResponse } from 'next/server'
import { supabase, isSupabaseConfigured, diagnoseSupabaseConfig } from '@/lib/supabase'

// Define type for connection test result
interface ConnectionTestResult {
  success: boolean;
  message: string;
  error?: string;
  errorCode?: string;
  details?: any;
  responseTime?: string;
  result?: any;
}

export async function GET(request: NextRequest) {
  // Get the hostname for development check
  const url = new URL(request.url)
  const hostname = url.hostname
  const isDevelopment = hostname === 'localhost' || hostname === '127.0.0.1'
  
  // Basic environment check
  const supabaseDiagnostics = diagnoseSupabaseConfig()
  const openaiConfigured = !!process.env.OPENAI_API_KEY
  
  // Only run connection test in development
  let connectionTestResult: ConnectionTestResult = { success: false, message: 'Connection test skipped in production' }
  
  if (isDevelopment && isSupabaseConfigured()) {
    try {
      // Simple ping to Supabase
      const startTime = Date.now()
      const { data, error } = await supabase.from('assessments').select('count(*)').limit(1)
      const responseTime = Date.now() - startTime
      
      if (error) {
        connectionTestResult = { 
          success: false, 
          message: 'Connection test failed', 
          error: error.message,
          errorCode: error.code,
          details: error.details 
        }
      } else {
        connectionTestResult = { 
          success: true, 
          message: 'Connection test successful', 
          responseTime: `${responseTime}ms`,
          result: data 
        }
      }
    } catch (error) {
      connectionTestResult = { 
        success: false, 
        message: 'Connection test threw an exception',
        error: error instanceof Error ? error.message : 'Unknown error'
      }
    }
  }
  
  // Collect all environment variables (only in development)
  const envVars = isDevelopment 
    ? {
        NODE_ENV: process.env.NODE_ENV,
        NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL ? 'Set (Hidden)' : 'Not set',
        NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? 'Set (Hidden)' : 'Not set',
        OPENAI_API_KEY: process.env.OPENAI_API_KEY ? 'Set (Hidden)' : 'Not set'
      }
    : {
        message: 'Environment variables hidden in production'
      }
  
  return NextResponse.json({
    timestamp: new Date().toISOString(),
    environment: isDevelopment ? 'development' : 'production',
    supabase: {
      configured: supabaseDiagnostics.isConfigured,
      issues: supabaseDiagnostics.issues,
      recommendations: supabaseDiagnostics.recommendations,
      connectionTest: connectionTestResult
    },
    openai: {
      configured: openaiConfigured
    },
    env: envVars
  })
} 