/*
  # Create ceo_call_bookings table

  1. New Tables
    - `ceo_call_bookings`
      - `id` (uuid, primary key) - Unique identifier for each booking
      - `name` (text) - Name of the person booking the call
      - `email` (text) - Email address of the person
      - `selected_slot` (timestamp) - The selected time slot for the call
      - `status` (text) - Status of the booking (confirmed, cancelled, completed, etc.)
      - `created_at` (timestamp) - When the booking was created

  2. Security
    - Enable RLS on `ceo_call_bookings` table
    - Add policy allowing public insert
    - Add policy allowing public read access
    - Add policy allowing public update
*/

CREATE TABLE IF NOT EXISTS ceo_call_bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  selected_slot timestamptz NOT NULL,
  status text DEFAULT 'confirmed',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE ceo_call_bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert ceo call bookings"
  ON ceo_call_bookings
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view ceo call bookings"
  ON ceo_call_bookings
  FOR SELECT
  USING (true);

CREATE POLICY "Anyone can update ceo call bookings"
  ON ceo_call_bookings
  FOR UPDATE
  USING (true)
  WITH CHECK (true);
