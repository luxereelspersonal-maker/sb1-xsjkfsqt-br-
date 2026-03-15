/*
  # Create enquiries table

  1. New Tables
    - `enquiries`
      - `id` (uuid, primary key)
      - `name` (text) - Customer name
      - `email` (text) - Customer email
      - `phone` (text, nullable) - Customer phone number
      - `business` (text) - Business name
      - `city` (text) - City location
      - `interests` (jsonb) - Array of interest IDs
      - `message` (text, nullable) - Optional message
      - `created_at` (timestamp) - Creation timestamp

  2. Security
    - Enable RLS on `enquiries` table
    - Add policy for inserting new enquiries (public access)
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  business text NOT NULL,
  city text NOT NULL,
  interests jsonb NOT NULL,
  message text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public insert"
  ON enquiries FOR INSERT
  WITH CHECK (true);
