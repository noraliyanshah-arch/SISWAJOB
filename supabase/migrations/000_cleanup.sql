-- Cleanup script: Drop existing tables and types if they exist
-- Run this FIRST if you encounter errors, then run 001_initial_schema.sql
-- CASCADE will automatically drop all dependent objects (triggers, policies, etc.)

-- Drop tables in reverse order of dependencies (CASCADE handles everything)
DROP TABLE IF EXISTS reviews CASCADE;
DROP TABLE IF EXISTS disputes CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS services CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

-- Drop functions (if they exist)
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;
DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE;

-- Drop custom types (CASCADE handles dependencies)
DROP TYPE IF EXISTS service_category CASCADE;
DROP TYPE IF EXISTS dispute_status CASCADE;
DROP TYPE IF EXISTS payment_status CASCADE;
DROP TYPE IF EXISTS order_status CASCADE;
DROP TYPE IF EXISTS verification_status CASCADE;
DROP TYPE IF EXISTS user_role CASCADE;
