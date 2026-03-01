CREATE TABLE prompt_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL,
  input_type TEXT NOT NULL CHECK (input_type IN ('text', 'image')),
  created_at TIMESTAMPTZ DEFAULT now(),
  prompt_length INTEGER NOT NULL
);

-- Enable RLS (Row Level Security)
ALTER TABLE prompt_logs ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts
CREATE POLICY "Allow anonymous inserts" ON prompt_logs FOR INSERT WITH CHECK (true);

-- Deny selects, updates, deletes as this is just an append-only log table
CREATE POLICY "Deny all selects" ON prompt_logs FOR SELECT USING (false);
CREATE POLICY "Deny all updates" ON prompt_logs FOR UPDATE USING (false);
CREATE POLICY "Deny all deletes" ON prompt_logs FOR DELETE USING (false);
