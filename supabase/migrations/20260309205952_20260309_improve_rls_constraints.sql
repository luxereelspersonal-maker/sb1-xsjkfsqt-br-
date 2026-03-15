/*
  # Improve RLS Constraints for Form Submission Tables

  1. Problem Statement
    - Form submission tables need to accept public submissions
    - Add validation constraints to enforce data quality without blocking submissions
    - Replace "WITH CHECK (true)" with validated column checks

  2. Solution
    - Add email format validation (contains @)
    - Require non-empty text fields for required columns
    - Maintain public submission capability while enforcing data integrity
    - Service role maintains unrestricted write access for admin operations

  3. Database Constraints
    - Add CHECK constraints for email format validation
    - Ensure required fields are not empty
    - Maintain backward compatibility with existing form submissions
*/

-- ENQUIRIES TABLE - Add email format validation constraint
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE table_name = 'enquiries' AND constraint_name = 'valid_enquiries_email'
  ) THEN
    ALTER TABLE enquiries ADD CONSTRAINT valid_enquiries_email CHECK (email ~ '@');
  END IF;
END $$;

-- Update policy with data validation
DROP POLICY IF EXISTS "Enquiries - Allow anonymous submissions" ON enquiries;

CREATE POLICY "Enquiries - Allow anonymous submissions"
  ON enquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    email IS NOT NULL AND 
    email ~ '@' AND 
    name IS NOT NULL AND 
    length(trim(name)) > 0
  );

-- ENQUIRES TABLE - Add email format validation constraint
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE table_name = 'enquires' AND constraint_name = 'valid_enquires_email'
  ) THEN
    ALTER TABLE enquires ADD CONSTRAINT valid_enquires_email CHECK (email ~ '@');
  END IF;
END $$;

-- Update policy with data validation
DROP POLICY IF EXISTS "Enquires - Allow anonymous submissions" ON enquires;

CREATE POLICY "Enquires - Allow anonymous submissions"
  ON enquires
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    email IS NOT NULL AND 
    email ~ '@' AND 
    name IS NOT NULL AND 
    length(trim(name)) > 0
  );

-- CEO_CALL_BOOKINGS TABLE - Add email format validation constraint
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE table_name = 'ceo_call_bookings' AND constraint_name = 'valid_ceo_bookings_email'
  ) THEN
    ALTER TABLE ceo_call_bookings ADD CONSTRAINT valid_ceo_bookings_email CHECK (email ~ '@');
  END IF;
END $$;

-- Update policy with data validation
DROP POLICY IF EXISTS "CEO Bookings - Allow anonymous submissions" ON ceo_call_bookings;

CREATE POLICY "CEO Bookings - Allow anonymous submissions"
  ON ceo_call_bookings
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    email IS NOT NULL AND 
    email ~ '@' AND 
    name IS NOT NULL AND 
    length(trim(name)) > 0
  );

-- PRICING_REQUESTS TABLE - Add email format validation constraint
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE table_name = 'pricing_requests' AND constraint_name = 'valid_pricing_requests_email'
  ) THEN
    ALTER TABLE pricing_requests ADD CONSTRAINT valid_pricing_requests_email CHECK (email ~ '@');
  END IF;
END $$;

-- Update policy with data validation
DROP POLICY IF EXISTS "Pricing Requests - Allow anonymous submissions" ON pricing_requests;

CREATE POLICY "Pricing Requests - Allow anonymous submissions"
  ON pricing_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    email IS NOT NULL AND 
    email ~ '@' AND 
    full_name IS NOT NULL AND 
    length(trim(full_name)) > 0 AND
    business_name IS NOT NULL AND
    length(trim(business_name)) > 0
  );
