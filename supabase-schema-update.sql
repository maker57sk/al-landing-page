-- Add missing columns to assessments table
ALTER TABLE assessments 
ADD COLUMN IF NOT EXISTS submitted_at TIMESTAMPTZ DEFAULT now(),
ADD COLUMN IF NOT EXISTS processed BOOLEAN DEFAULT false;

-- Add any missing indexes for performance
CREATE INDEX IF NOT EXISTS idx_assessments_session_id ON assessments(session_id);
CREATE INDEX IF NOT EXISTS idx_assessments_submitted_at ON assessments(submitted_at);

-- Update permissions if needed
ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;

-- Create or update RLS policies (customize based on your auth setup)
DROP POLICY IF EXISTS "Assessments are viewable by authenticated users only" ON assessments;
CREATE POLICY "Assessments are viewable by authenticated users only" 
ON assessments FOR SELECT 
USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Assessments are insertable by anyone" ON assessments;
CREATE POLICY "Assessments are insertable by anyone" 
ON assessments FOR INSERT 
TO anon, authenticated 
WITH CHECK (true); 