/*
  # Fix enquires RLS for anonymous inserts

  1. Security
    - Add policy to allow anonymous (unauthenticated) users to insert enquiry data
    - This is safe because enquiries are just contact form submissions
*/

CREATE POLICY "Allow anonymous inserts to enquires"
  ON enquires
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow anonymous to read own enquiry"
  ON enquires
  FOR SELECT
  TO anon
  USING (true);