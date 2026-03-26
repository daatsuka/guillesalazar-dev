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

-- SECURE Policy: Only service role can read/write
CREATE POLICY "Service role only" ON resume_requests
  FOR ALL TO service_role
  USING (true)
  WITH CHECK (true);

-- Explicitly deny anon access
CREATE POLICY "No anon access to resume_requests" ON resume_requests
  FOR ALL TO anon
  USING (false)
  WITH CHECK (false);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_resume_requests_token ON resume_requests(token);
CREATE INDEX IF NOT EXISTS idx_resume_requests_approved ON resume_requests(approved);
CREATE INDEX IF NOT EXISTS idx_resume_requests_created_at ON resume_requests(created_at);

-- Chat sessions table for conversation persistence
CREATE TABLE IF NOT EXISTS chat_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  messages jsonb NOT NULL DEFAULT '[]',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE chat_sessions ENABLE ROW LEVEL SECURITY;

-- SECURE Policy: Service role only for write operations
CREATE POLICY "Service role write" ON chat_sessions
  FOR ALL TO service_role
  USING (true)
  WITH CHECK (true);

-- Explicitly deny anon access - all chat operations are server-side only
CREATE POLICY "No anon access" ON chat_sessions
  FOR ALL TO anon
  USING (false)
  WITH CHECK (false);

-- Index for performance
CREATE INDEX IF NOT EXISTS idx_chat_sessions_session_id ON chat_sessions(session_id);
CREATE INDEX IF NOT EXISTS idx_chat_sessions_created_at ON chat_sessions(created_at);

-- Auto-cleanup function for old sessions (>7 days)
CREATE OR REPLACE FUNCTION cleanup_old_chat_sessions()
RETURNS void AS $$
BEGIN
  DELETE FROM chat_sessions 
  WHERE created_at < NOW() - INTERVAL '7 days';
END;
$$ LANGUAGE plpgsql;
