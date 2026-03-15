/*
  # Add RLS Policies to Enquires Table

  1. Security
    - Allow public inserts (for anonymous form submissions)
    - Allow service role to read all enquiries
    - Add policy for public insert access
*/

CREATE POLICY "Allow public inserts"
  ON public.enquires
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow service role full access"
  ON public.enquires
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);