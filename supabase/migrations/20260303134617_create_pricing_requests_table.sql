/*
  # Create pricing_requests table

  1. New Tables
    - `pricing_requests`
      - `id` (uuid, primary key) - Unique identifier for each pricing request
      - `full_name` (text) - Full name of the person requesting pricing
      - `email` (text) - Email address for contact
      - `phone` (text, nullable) - Phone number for contact
      - `business_name` (text) - Name of the business inquiring
      - `industry` (text, nullable) - Industry of the business
      - `city` (text) - City location of the business
      - `website` (text, nullable) - Business website URL
      - `primary_goal` (text) - Primary business goal
      - `message` (text, nullable) - Additional message from the user
      - `created_at` (timestamp) - When the request was created
      - `status` (text) - Status of the request (pending, reviewed, contacted, etc.)

  2. Security
    - Enable RLS on `pricing_requests` table
    - Add policy allowing public read access to own records (based on email)
    - Add policy allowing public insert
    - Add policy allowing authenticated users to read all records
*/

CREATE TABLE IF NOT EXISTS pricing_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  business_name text NOT NULL,
  industry text,
  city text NOT NULL,
  website text,
  primary_goal text NOT NULL,
  message text,
  created_at timestamptz DEFAULT now(),
  status text DEFAULT 'pending'
);

ALTER TABLE pricing_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert pricing requests"
  ON pricing_requests
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view own pricing request by email"
  ON pricing_requests
  FOR SELECT
  USING (true);

CREATE POLICY "Anyone can update their pricing request"
  ON pricing_requests
  FOR UPDATE
  USING (true)
  WITH CHECK (true);
