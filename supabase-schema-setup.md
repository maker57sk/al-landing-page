# Updating Supabase Schema for Assessments

Follow these steps to fix the schema issues with your assessments table:

## 1. Log in to Supabase Dashboard

1. Go to [app.supabase.com](https://app.supabase.com/) and log in
2. Select your project

## 2. Access the SQL Editor

1. In the left sidebar, click on "SQL Editor"
2. Click "New Query" to create a new SQL query

## 3. Run the SQL Migration

1. Copy and paste the SQL from the `supabase-schema-update.sql` file
2. Click "Run" to execute the query

## 4. Verify the Schema Update

1. In the left sidebar, click on "Table Editor"
2. Select the "assessments" table
3. Verify that the `submitted_at` and `processed` columns exist

## 5. Test the API

After updating the schema, test the assessment submission again to make sure it works properly.

## Complete Table Creation (If Needed)

If the assessments table doesn't exist at all, use this SQL to create it:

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

-- Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_assessments_session_id ON assessments(session_id);
CREATE INDEX IF NOT EXISTS idx_assessments_submitted_at ON assessments(submitted_at);

-- Update permissions
ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Assessments are viewable by authenticated users only" 
ON assessments FOR SELECT 
USING (auth.role() = 'authenticated');

CREATE POLICY "Assessments are insertable by anyone" 
ON assessments FOR INSERT 
TO anon, authenticated 
WITH CHECK (true);
``` 