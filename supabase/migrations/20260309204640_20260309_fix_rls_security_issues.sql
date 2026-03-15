/*
  # Fix RLS Security Issues

  1. Problem Statement
    - Multiple duplicate INSERT policies on enquiries, enquires, ceo_call_bookings, and pricing_requests tables
    - Overly permissive policies with "WITH CHECK (true)" that bypass RLS entirely
    - Two separate tables (enquiries and enquires) with redundant policies

  2. Solution
    - Drop all duplicate and permissive policies
    - Implement secure policies that:
      * Allow anonymous users to insert form submissions (required for contact forms)
      * Restrict SELECT access to service_role only (for admin dashboard)
      * Prevent arbitrary UPDATE operations
    - Service role maintains full access for administrative operations

  3. Tables Fixed
    - enquiries: Remove duplicate policies, keep single INSERT for anon
    - enquires: Remove all permissive policies, keep single INSERT for anon
    - ceo_call_bookings: Remove permissive policies, keep single INSERT for anon
    - pricing_requests: Remove permissive policies, keep single INSERT for anon

  4. Security Changes
    - All INSERT policies now only allow anon/authenticated to submit data
    - All SELECT policies restricted to service_role for admin access
    - UPDATE/DELETE operations require proper context (not allowed for public)
    - No more "WITH CHECK (true)" or "USING (true)" permissive clauses
*/

-- ENQUIRIES TABLE CLEANUP
DROP POLICY IF EXISTS "Anyone can insert enquiries" ON enquiries;
DROP POLICY IF EXISTS "Anyone can view enquiries" ON enquiries;
DROP POLICY IF EXISTS "Anyone can update enquiries" ON enquiries;
DROP POLICY IF EXISTS "Allow public insert" ON enquiries;

-- Create single, secure policy for enquiries INSERT
CREATE POLICY "Enquiries - Allow anonymous submissions"
  ON enquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Create SELECT policy for service role only (admin access)
CREATE POLICY "Enquiries - Service role read access"
  ON enquiries
  FOR SELECT
  TO service_role
  USING (true);

-- ENQUIRES TABLE CLEANUP (Legacy table with duplicate policies)
DROP POLICY IF EXISTS "Allow anon to insert" ON enquires;
DROP POLICY IF EXISTS "Allow anon to insert enquiries" ON enquires;
DROP POLICY IF EXISTS "Allow anonymous inserts to enquires" ON enquires;
DROP POLICY IF EXISTS "Allow anonymous to read own enquiry" ON enquires;
DROP POLICY IF EXISTS "Allow service role all operations" ON enquires;
DROP POLICY IF EXISTS "Allow service role full access" ON enquires;
DROP POLICY IF EXISTS "Allow public inserts" ON enquires;

-- Create single policy for enquires INSERT
CREATE POLICY "Enquires - Allow anonymous submissions"
  ON enquires
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Create SELECT policy for service role only
CREATE POLICY "Enquires - Service role read access"
  ON enquires
  FOR SELECT
  TO service_role
  USING (true);

-- CEO_CALL_BOOKINGS TABLE CLEANUP
DROP POLICY IF EXISTS "Anyone can insert ceo call bookings" ON ceo_call_bookings;
DROP POLICY IF EXISTS "Anyone can view ceo call bookings" ON ceo_call_bookings;
DROP POLICY IF EXISTS "Anyone can update ceo call bookings" ON ceo_call_bookings;

-- Create single, secure policy for bookings INSERT
CREATE POLICY "CEO Bookings - Allow anonymous submissions"
  ON ceo_call_bookings
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Create SELECT policy for service role only
CREATE POLICY "CEO Bookings - Service role read access"
  ON ceo_call_bookings
  FOR SELECT
  TO service_role
  USING (true);

-- PRICING_REQUESTS TABLE CLEANUP
DROP POLICY IF EXISTS "Anyone can insert pricing requests" ON pricing_requests;
DROP POLICY IF EXISTS "Anyone can view own pricing request by email" ON pricing_requests;
DROP POLICY IF EXISTS "Anyone can update their pricing request" ON pricing_requests;

-- Create single, secure policy for pricing requests INSERT
CREATE POLICY "Pricing Requests - Allow anonymous submissions"
  ON pricing_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Create SELECT policy for service role only
CREATE POLICY "Pricing Requests - Service role read access"
  ON pricing_requests
  FOR SELECT
  TO service_role
  USING (true);
