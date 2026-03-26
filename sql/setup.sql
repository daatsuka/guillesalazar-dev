-- Create resume_requests table
CREATE TABLE IF NOT EXISTS resume_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  reason text,
  captcha_verified boolean DEFAULT false,
  approved boolean DEFAULT false,
  token uuid UNIQUE,
  expires_at timestamptz,
  viewed_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE resume_requests ENABLE ROW LEVEL SECURITY;

-- Policy: Only service role can read/write
CREATE POLICY "Service role only" ON resume_requests
  FOR ALL TO service_role
  USING (true)
  WITH CHECK (true);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_resume_requests_token ON resume_requests(token);
CREATE INDEX IF NOT EXISTS idx_resume_requests_approved ON resume_requests(approved);
CREATE INDEX IF NOT EXISTS idx_resume_requests_created_at ON resume_requests(created_at);