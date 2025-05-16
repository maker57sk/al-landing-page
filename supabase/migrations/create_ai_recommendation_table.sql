-- Create enum types for complexity and impact levels
CREATE TYPE complexity_level AS ENUM ('Low', 'Medium', 'High');
CREATE TYPE impact_level AS ENUM ('Low', 'Medium', 'High');

-- Create the ai_recommendation table
CREATE TABLE ai_recommendation (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  assessment_id UUID REFERENCES assessments(id) ON DELETE CASCADE,
  session_id TEXT,
  title TEXT NOT NULL,
  complexity complexity_level NOT NULL,
  impact impact_level NOT NULL,
  timeline TEXT NOT NULL,
  description TEXT NOT NULL,
  benefits JSONB NOT NULL,
  considerations JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);

-- Add comment to the table
COMMENT ON TABLE ai_recommendation IS 'Stores AI implementation recommendations generated for assessments';

-- Create index on assessment_id for faster lookup
CREATE INDEX ai_recommendation_assessment_id_idx ON ai_recommendation(assessment_id);

-- Create index on session_id for faster lookup
CREATE INDEX ai_recommendation_session_id_idx ON ai_recommendation(session_id); 