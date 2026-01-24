-- Fix RLS policies to allow profile creation during registration
-- Run this script to fix the "row-level security policy" error

-- Drop existing policies that might be blocking inserts
DROP POLICY IF EXISTS "Users can view their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can create their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;
DROP POLICY IF EXISTS "Anyone can view verified runner profiles" ON profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;

-- Recreate profiles policies with proper INSERT policy
CREATE POLICY "Users can view their own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can create their own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Anyone can view verified runner profiles"
  ON profiles FOR SELECT
  USING (verification_status = 'verified' AND role = 'runner');

CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Fix the trigger function properly with correct verification_status handling
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  user_role_val user_role;
  verification_val verification_status;
BEGIN
  -- Determine role and verification status
  user_role_val := COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'customer');
  IF user_role_val = 'runner' THEN
    verification_val := 'pending';
  ELSE
    verification_val := 'verified';
  END IF;

  INSERT INTO public.profiles (
    id, 
    full_name, 
    email, 
    phone_number, 
    role, 
    verification_status, 
    wallet_balance
  )
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'User'),
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'phone_number', ''),
    user_role_val,
    verification_val,
    0.00
  );
  RETURN NEW;
EXCEPTION
  WHEN unique_violation THEN
    -- Profile already exists, just return
    RETURN NEW;
  WHEN OTHERS THEN
    -- Log error but don't fail the user creation
    RAISE WARNING 'Error creating profile for user %: %', NEW.id, SQLERRM;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;
