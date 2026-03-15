/*
  # Make business and city columns nullable

  1. Changes
    - Alter business column to allow NULL values
    - Alter city column to allow NULL values
    - These fields are now optional for form submission
*/

DO $$
BEGIN
  ALTER TABLE enquires ALTER COLUMN business DROP NOT NULL;
EXCEPTION WHEN OTHERS THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE enquires ALTER COLUMN city DROP NOT NULL;
EXCEPTION WHEN OTHERS THEN
  NULL;
END $$;