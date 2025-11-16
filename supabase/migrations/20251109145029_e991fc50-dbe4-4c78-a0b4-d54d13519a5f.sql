-- Fix infinite recursion in user_roles RLS policies
-- The problem is that policies are querying the same table they protect

-- Drop existing problematic policies
DROP POLICY IF EXISTS "Owners can manage all roles" ON public.user_roles;
DROP POLICY IF EXISTS "Users can view own roles" ON public.user_roles;
DROP POLICY IF EXISTS "Users can view pack info" ON public.user_roles;

-- Create new policies that don't cause recursion
-- Users can view their own roles using auth.uid() directly
CREATE POLICY "Users can view their own roles"
ON public.user_roles
FOR SELECT
USING (auth.uid() = user_id);

-- Owners can manage all roles (using the has_role function which is SECURITY DEFINER)
CREATE POLICY "Owners can manage all roles"
ON public.user_roles
FOR ALL
USING (public.has_role(auth.uid(), 'owner'));

-- Users can insert their own roles during signup
CREATE POLICY "Users can insert their own roles"
ON public.user_roles
FOR INSERT
WITH CHECK (auth.uid() = user_id);