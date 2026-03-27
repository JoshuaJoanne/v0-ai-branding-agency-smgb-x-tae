-- Create users table for access control
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to read their own record
CREATE POLICY "users_select_own" ON public.users 
  FOR SELECT 
  USING (email = auth.jwt() ->> 'email');

-- Allow service role to manage all users
CREATE POLICY "users_service_role" ON public.users 
  FOR ALL 
  USING (auth.role() = 'service_role');
