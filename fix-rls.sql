-- Fix RLS policies for Supabase tables
-- This script only contains the RLS policy changes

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