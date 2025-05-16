# Supabase Setup Guide

This document will help you set up Supabase for the AIML UAE website.

## Prerequisites

1. A Supabase account (sign up at [supabase.com](https://supabase.com) if you don't have one)
2. Node.js and npm installed

## Setup Instructions

### 1. Create a Supabase Project

1. Log in to your Supabase dashboard at [app.supabase.com](https://app.supabase.com)
2. Click "New Project"
3. Fill in your project details:
   - Name: `aiml-uae-website` (or any name you prefer)
   - Database Password: Create a secure password
   - Region: Choose a region close to your users (UAE/Middle East if available)
4. Click "Create New Project"

### 2. Set Up Environment Variables

1. In your Supabase project dashboard, go to "Settings" > "API"
2. Copy the "Project URL" and "anon public" key
3. Create a `.env.local` file in the root of this project (if it doesn't exist)
4. Add the following variables:

```
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
OPENAI_API_KEY=your_openai_api_key
```

5. Replace `your_project_url` and `your_anon_key` with the values from Supabase
6. For OpenAI integration, add your OpenAI API key (sign up at [openai.com](https://openai.com) if needed)

### 3. Create Required Database Tables

Run the following SQL in your Supabase SQL Editor (Database > SQL Editor):

```sql
-- Create assessments table
CREATE TABLE public.assessments (
    id BIGSERIAL PRIMARY KEY,
    session_id VARCHAR NOT NULL UNIQUE,
    company_name VARCHAR,
    industry VARCHAR,
    company_size VARCHAR,
    region VARCHAR,
    data_availability VARCHAR,
    tech_infrastructure VARCHAR,
    ai_experience VARCHAR,
    primary_goals VARCHAR,
    business_challenges TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create recommendations table
CREATE TABLE public.recommendations (
    id BIGSERIAL PRIMARY KEY,
    assessment_id BIGINT REFERENCES public.assessments(id),
    title VARCHAR NOT NULL,
    complexity VARCHAR,
    impact VARCHAR,
    timeline VARCHAR,
    description TEXT,
    benefits JSONB,
    considerations JSONB,
    sort_order INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add RLS policies if needed
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recommendations ENABLE ROW LEVEL SECURITY;

-- Create policy for anonymous access
CREATE POLICY "Allow anonymous access to assessments" 
ON public.assessments FOR SELECT USING (true);

CREATE POLICY "Allow anonymous access to recommendations" 
ON public.recommendations FOR SELECT USING (true);

-- Create policy for anonymous inserts
CREATE POLICY "Allow anonymous inserts to assessments"
ON public.assessments FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow anonymous inserts to recommendations"
ON public.recommendations FOR INSERT WITH CHECK (true);
```

### 4. Restart Your Development Server

After making these changes, restart your Next.js development server:

```bash
npm run dev
```

### 5. Testing Your Setup

1. Visit `/api/diagnostics` on your local development server to check if Supabase is configured correctly
2. You should see a JSON response with connection status and configuration details

### Troubleshooting

If you encounter issues:

1. **Supabase connection error**: Double-check your project URL and anon key in `.env.local`
2. **Missing environment variables**: Ensure your `.env.local` file is in the project root and contains all required variables
3. **Database not found**: Make sure you've run the SQL commands to create the required tables
4. **Server not picking up changes**: Restart your Next.js server after updating environment variables

For more help, check the [Supabase documentation](https://supabase.com/docs) or [contact support](mailto:support@example.com). 