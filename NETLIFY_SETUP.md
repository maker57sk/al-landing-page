# Netlify Setup Guide for AIML UAE Website

This guide will help you properly configure your Netlify deployment to avoid 502 errors and ensure proper connection to Supabase.

## Function Size Issue and Solution

The original deployment was failing due to the Next.js serverless function exceeding Netlify's 250MB size limit. We've implemented the following solution:

1. Created a dedicated Netlify function (`netlify/functions/assessment-results.js`) to handle the assessment API
2. Added redirects to route API calls to our Netlify function
3. Optimized the `netlify.toml` configuration to reduce function size
4. Added separate dependency management for the functions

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

### Netlify Function Configuration

We've updated the Netlify configuration to optimize function bundling:

```toml
[functions]
  node_bundler = "esbuild"
  external_node_modules = ["@prisma/client", "bcrypt", "canvas", "aws-sdk", "sharp", "next"]
  
[build]
  command = "npm run build"
  publish = ".next"
  
[build.environment]
  NEXT_USE_NETLIFY_EDGE = "true"
  NODE_OPTIONS = "--max_old_space_size=4096"

[[plugins]]
  package = "@netlify/plugin-nextjs"
  
[build.processing]
  skip_processing = true

# Force functions to be bundled individually
[functions."api/*"]
  included_files = []
  external_node_modules = ["*"]
```

### Redirects

We've added redirects (`public/_redirects`) to route API calls to our Netlify functions:

```
# Redirect API routes to Netlify functions
/api/assessment/results /.netlify/functions/assessment-results 200
/api/* /.netlify/functions/:splat 200

# SPA fallback
/* /index.html 200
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
3. Navigate through your assessment flow and look for any requests to `/.netlify/functions/assessment-results`
4. Check for any error responses

## Troubleshooting

If you continue to experience issues:

1. Check Netlify function logs in your Netlify dashboard
2. Verify that all environment variables are correctly set
3. Make sure your Supabase database is accessible
4. Check that the Netlify function size is under the 250MB limit 