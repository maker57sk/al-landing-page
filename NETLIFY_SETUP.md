# Netlify Setup Guide for AIML UAE Website

This guide will help you properly configure your Netlify deployment to avoid 502 errors and ensure proper connection to Supabase.

## Environment Variables

Make sure to set up the following environment variables in your Netlify project settings:

1. Go to Netlify Dashboard > Your site > Site settings > Environment variables
2. Add the following variables:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL (e.g. `https://abcdefghijk.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon/public key (begins with `eyJ...`) |
| `OPENAI_API_KEY` | Your OpenAI API key (optional, for AI recommendation generation) |

## Required Netlify Settings

### Function Timeout

The default function timeout in Netlify is 10 seconds. This can be too short for functions that interact with multiple external services. Our code has been updated to handle this limitation, but you can also increase the timeout:

1. Create a `netlify.toml` file in your project root (if you don't already have one)
2. Add the following configuration:

```toml
[functions]
  node_bundler = "esbuild"
  included_files = ["**"]
  
[build]
  command = "npm run build"
  publish = ".next"
  
[build.environment]
  NEXT_USE_NETLIFY_EDGE = "true"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

## Supabase Requirements

Make sure your Supabase project:

1. Has the correct database schema with the `ai_recommendation` table
2. Has the proper RLS (Row Level Security) policies configured to allow public access for your API routes
3. Has CORS configured to allow your Netlify domain

## Testing Your Configuration

After deploying to Netlify with these settings:

1. Open your browser's developer tools (F12)
2. Go to the Network tab
3. Navigate through your assessment flow and look for any requests to `/api/assessment/results`
4. Check for any error responses

If you see 502 errors, check:
1. Netlify function logs in your Netlify dashboard
2. That all environment variables are correctly set
3. That your Supabase database is accessible

## Troubleshooting

If you continue to experience issues:

1. Check that your Supabase account has not exceeded free tier limits
2. Ensure your OpenAI API key has sufficient credits (if using OpenAI)
3. Try deploying a simplified version of the API route that only returns mock data to test the Netlify function
4. Consider reaching out to Netlify support if the issue persists 