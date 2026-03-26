-- Fix overly permissive RLS policy on chat_sessions
DROP POLICY IF EXISTS "Public access" ON chat_sessions;

-- Service role only for write operations
CREATE POLICY "Service role write" ON chat_sessions
  FOR ALL TO service_role
  USING (true)
  WITH CHECK (true);

-- Restrict anon key to only reading their own sessions (if we implement client-side session management)
-- For now, disable anon access entirely since we manage sessions server-side
CREATE POLICY "No anon access" ON chat_sessions
  FOR ALL TO anon
  USING (false)
  WITH CHECK (false);

-- Update resume_requests to be more restrictive too
DROP POLICY IF EXISTS "Service role only" ON resume_requests;

CREATE POLICY "Service role only" ON resume_requests
  FOR ALL TO service_role
  USING (true)
  WITH CHECK (true);

-- Explicitly deny anon access to resume_requests
CREATE POLICY "No anon access to resume_requests" ON resume_requests
  FOR ALL TO anon
  USING (false)
  WITH CHECK (false);
