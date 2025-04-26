-- Create assessments table to store user assessment data
CREATE TABLE IF NOT EXISTS assessments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  session_id TEXT NOT NULL UNIQUE,
  company_name TEXT,
  industry TEXT,
  company_size TEXT,
  region TEXT,
  data_availability TEXT,
  tech_infrastructure TEXT,
  ai_experience TEXT,
  primary_goals TEXT,
  business_challenges TEXT,
  form_data JSONB, -- Stores the complete form data as JSON
  processed BOOLEAN DEFAULT FALSE
);

-- Create index for faster lookups by session_id
CREATE INDEX IF NOT EXISTS assessments_session_id_idx ON assessments (session_id);

-- Create recommendations table to store AI-generated recommendations
CREATE TABLE IF NOT EXISTS recommendations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  assessment_id UUID REFERENCES assessments(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  complexity TEXT CHECK (complexity IN ('Low', 'Medium', 'High')),
  impact TEXT CHECK (impact IN ('Low', 'Medium', 'High')),
  timeline TEXT,
  benefits JSONB,
  considerations JSONB,
  sort_order INTEGER
);

-- Create function to update the updated_at field
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update the updated_at field
CREATE TRIGGER update_assessments_updated_at
BEFORE UPDATE ON assessments
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();

-- Add Row Level Security (RLS) policies
ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE recommendations ENABLE ROW LEVEL SECURITY;

-- IMPORTANT: Drop any existing policies first to avoid conflicts
DROP POLICY IF EXISTS "Anyone can read assessment with session_id" ON assessments;
DROP POLICY IF EXISTS "Authenticated users can read their assessments" ON assessments;
DROP POLICY IF EXISTS "Service role can manage assessments" ON assessments;
DROP POLICY IF EXISTS "Anyone can insert assessments" ON assessments;
DROP POLICY IF EXISTS "Public read access to assessments" ON assessments;

-- For troubleshooting: Allow public read access to all assessment data
-- CAUTION: In production, you would want to restrict this
CREATE POLICY "Public read access to assessments" 
  ON assessments FOR SELECT 
  USING (true);

-- Allow public insert access to assessments (no auth needed)
CREATE POLICY "Anyone can insert assessments" 
  ON assessments FOR INSERT 
  WITH CHECK (true);

-- Allow service role to manage all data
CREATE POLICY "Service role can manage assessments" 
  ON assessments FOR ALL 
  USING (auth.uid() IS NOT NULL AND auth.role() = 'service_role');

-- Similar policies for recommendations table
DROP POLICY IF EXISTS "Anyone can read recommendations for their assessment" ON recommendations;
DROP POLICY IF EXISTS "Service role can manage recommendations" ON recommendations;
DROP POLICY IF EXISTS "Public read access to recommendations" ON recommendations;

-- For troubleshooting: Allow public read access to all recommendations
CREATE POLICY "Public read access to recommendations" 
  ON recommendations FOR SELECT 
  USING (true);

-- Allow service role to manage recommendations
CREATE POLICY "Service role can manage recommendations" 
  ON recommendations FOR ALL 
  USING (auth.uid() IS NOT NULL AND auth.role() = 'service_role'); 