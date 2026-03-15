/*
  # Create enquiries table

  1. New Tables
    - `enquiries`
      - `id` (uuid, primary key) - Unique identifier for each enquiry
      - `name` (text) - Name of the person submitting the enquiry
      - `email` (text) - Email address for contact
      - `phone` (text, nullable) - Phone number for contact
      - `business` (text) - Business name or description
      - `city` (text) - City location
      - `interests` (jsonb) - Array of selected interests (JSON format)
      - `message` (text, nullable) - Additional message from the user
      - `created_at` (timestamp) - When the enquiry was created
      - `status` (text) - Status of the enquiry (pending, reviewed, contacted, etc.)

  2. Security
    - Enable RLS on `enquiries` table
    - Add policy allowing public insert
    - Add policy allowing public read access
    - Add policy allowing public update
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  business text NOT NULL,
  city text NOT NULL,
  interests jsonb DEFAULT '[]'::jsonb,
  message text,
  created_at timestamptz DEFAULT now(),
  status text DEFAULT 'pending'
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert enquiries"
  ON enquiries
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view enquiries"
  ON enquiries
  FOR SELECT
  USING (true);

CREATE POLICY "Anyone can update enquiries"
  ON enquiries
  FOR UPDATE
  USING (true)
  WITH CHECK (true);
