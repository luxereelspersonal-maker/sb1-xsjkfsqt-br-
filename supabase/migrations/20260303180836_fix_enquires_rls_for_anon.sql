/*
  # Fix RLS policy for anonymous enquiry submissions

  1. Security Changes
    - Drop overly permissive policy using USING (true)
    - Add specific INSERT policy for anonymous users without WITH CHECK restrictions
    - Keep service role unrestricted for admin access
*/

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'enquires' AND policyname = 'Allow anon to insert'
  ) THEN
    DROP POLICY "Allow anon to insert" ON enquires;
  END IF;
END $$;

CREATE POLICY "Allow anon to insert enquiries"
  ON enquires
  FOR INSERT
  TO anon
  WITH CHECK (true);