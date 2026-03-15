/*
  # Fix RLS Policies for Enquires Table

  1. Security
    - Drop all existing policies to start fresh
    - Create new policy allowing public (anon) inserts for form submissions
    - Allow service role for administrative access
*/

DROP POLICY IF EXISTS "Anyone can insert enquires" ON public.enquires;
DROP POLICY IF EXISTS "Anyone can view enquires" ON public.enquires;
DROP POLICY IF EXISTS "Anyone can update enquires" ON public.enquires;
DROP POLICY IF EXISTS "Allow public inserts" ON public.enquires;
DROP POLICY IF EXISTS "Allow service role full access" ON public.enquires;

CREATE POLICY "Allow anon to insert"
  ON public.enquires
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow service role all operations"
  ON public.enquires
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);