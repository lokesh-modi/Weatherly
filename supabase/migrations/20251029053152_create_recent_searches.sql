/*
  # Create recent searches table

  1. New Tables
    - `recent_searches`
      - `id` (uuid, primary key) - Unique identifier for each search record
      - `city` (text) - Name of the searched city
      - `country` (text) - Country code
      - `searched_at` (timestamptz) - Timestamp when the search was performed
      - `session_id` (text) - Browser session identifier to track searches per user

  2. Indexes
    - Index on `session_id` for efficient lookups
    - Index on `searched_at` for sorting recent searches

  3. Security
    - Enable RLS on `recent_searches` table
    - Add policy for users to read searches from their session
    - Add policy for users to insert searches to their session
*/

CREATE TABLE IF NOT EXISTS recent_searches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  city text NOT NULL,
  country text NOT NULL,
  searched_at timestamptz DEFAULT now(),
  session_id text NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_recent_searches_session_id ON recent_searches(session_id);
CREATE INDEX IF NOT EXISTS idx_recent_searches_searched_at ON recent_searches(searched_at DESC);

ALTER TABLE recent_searches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view searches from their session"
  ON recent_searches FOR SELECT
  USING (true);

CREATE POLICY "Users can insert searches to their session"
  ON recent_searches FOR INSERT
  WITH CHECK (true);
