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

-- Policy: Public read access for session management
CREATE POLICY "Public access" ON chat_sessions
  FOR ALL TO public
  USING (true)
  WITH CHECK (true);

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

-- Rate limiting table for serverless-compatible rate limiting
CREATE TABLE IF NOT EXISTS rate_limits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ip_hash text NOT NULL,
  endpoint text NOT NULL,
  request_count integer NOT NULL DEFAULT 0,
  reset_time timestamptz NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(ip_hash, endpoint)
);

-- Enable Row Level Security
ALTER TABLE rate_limits ENABLE ROW LEVEL SECURITY;

-- Service role only access
CREATE POLICY "Service role only" ON rate_limits
  FOR ALL TO service_role
  USING (true)
  WITH CHECK (true);

-- Index for performance
CREATE INDEX IF NOT EXISTS idx_rate_limits_lookup ON rate_limits(ip_hash, endpoint, reset_time);
CREATE INDEX IF NOT EXISTS idx_rate_limits_cleanup ON rate_limits(reset_time);
