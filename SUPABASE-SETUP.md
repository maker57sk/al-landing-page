# Supabase Setup & Troubleshooting

## Initial Setup

### 1. Create a Supabase Project

1. Go to [app.supabase.com](https://app.supabase.com/) and sign up/login
2. Click "New Project"
3. Choose a name for your project (e.g., "aiml-uae-website")
4. Set a secure database password
5. Choose a region closest to your users
6. Click "Create New Project"

### 2. Get API Keys

1. Go to your project dashboard
2. In the left sidebar, click "Project Settings" (gear icon)
3. Click "API" in the submenu
4. Find your project URL and anon key under "Project API keys"

### 3. Configure Environment Variables

1. Create a `.env.local` file in your project root if you don't have one
2. Add the following variables:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. Restart your Next.js development server

### 4. Create Database Schema

Use the SQL Editor to create the necessary database schema:

1. Go to your Supabase project dashboard
2. Click "SQL Editor" in the left sidebar
3. Click "New Query"
4. Paste the SQL from the `supabase-schema-update.sql` file or the full table creation SQL

## Testing Connection

### Run the Test Script

Run the following command to check your Supabase connection and table structure:

```bash
npx tsx src/lib/test-supabase.ts
```

This will:
- Verify your environment variables are set
- Check if the connection to Supabase is working
- Verify the assessments table exists
- Check that all required columns are present

### Common Errors and Solutions

#### 1. "Supabase is not configured"

**Solution**: Check your `.env.local` file and make sure the variables are set correctly.

#### 2. "Error accessing assessments table" with "relation 'assessments' does not exist"

**Solution**: Run the SQL to create the assessments table:

```sql
-- Create assessments table if it doesn't exist
CREATE TABLE IF NOT EXISTS assessments (
  id BIGSERIAL PRIMARY KEY,
  session_id TEXT UNIQUE NOT NULL,
  company_name TEXT,
  industry TEXT,
  company_size TEXT,
  region TEXT,
  data_availability TEXT,
  tech_infrastructure TEXT,
  ai_experience TEXT,
  primary_goals TEXT,
  business_challenges TEXT,
  form_data JSONB,
  submitted_at TIMESTAMPTZ DEFAULT now(),
  processed BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

#### 3. "Missing required columns"

**Solution**: Run the SQL to add the missing columns:

```sql
ALTER TABLE assessments 
ADD COLUMN IF NOT EXISTS submitted_at TIMESTAMPTZ DEFAULT now(),
ADD COLUMN IF NOT EXISTS processed BOOLEAN DEFAULT false;
```

## Troubleshooting API Errors

### "Could not find the 'submitted_at' column of 'assessments' in the schema cache"

This error occurs when the `submitted_at` column is missing from your table schema. To fix:

1. Run the SQL from `supabase-schema-update.sql` to add the missing column
2. Restart your application or clear the Supabase cache

### "Database configuration error"

This means your environment variables are not properly set. Check:

1. `.env.local` file exists and has correct values
2. Next.js server has been restarted to load the new variables
3. No typos in variable names

## Manually Testing the API

You can test the assessment API directly using curl or Postman:

```bash
curl -X POST http://localhost:3000/api/assessment \
  -H "Content-Type: application/json" \
  -d '{
    "company-name": "Test Company",
    "industry": "technology",
    "company-size": "11-50",
    "region": "uae",
    "data-availability": "some-organized",
    "tech-infrastructure": "hybrid",
    "ai-experience": "beginners",
    "primary-goals": "efficiency",
    "business-challenges": "Testing the API"
  }'
``` 