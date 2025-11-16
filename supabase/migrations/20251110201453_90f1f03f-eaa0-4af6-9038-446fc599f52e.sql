-- Fix user_roles privilege escalation vulnerability
-- Drop ALL existing policies on user_roles
DROP POLICY IF EXISTS "Users can insert their own roles" ON public.user_roles;
DROP POLICY IF EXISTS "Users can insert their own basic role" ON public.user_roles;
DROP POLICY IF EXISTS "Only owners can update user roles" ON public.user_roles;

-- Create restrictive INSERT policy
CREATE POLICY "Users can insert their own basic role"
ON public.user_roles
FOR INSERT
TO authenticated
WITH CHECK (
  auth.uid() = user_id 
  AND role = 'user'::app_role
  AND pack_type IS NULL
);

-- Create UPDATE policy: only owners can update
CREATE POLICY "Only owners can update user roles"
ON public.user_roles
FOR UPDATE
TO authenticated
USING (has_role(auth.uid(), 'owner'::app_role))
WITH CHECK (has_role(auth.uid(), 'owner'::app_role));

-- Fix authorized_buyers policies - drop ALL first
DROP POLICY IF EXISTS "Only owners can update authorized buyers" ON public.authorized_buyers;
DROP POLICY IF EXISTS "Only owners can delete authorized buyers" ON public.authorized_buyers;
DROP POLICY IF EXISTS "Service role can insert authorized buyers" ON public.authorized_buyers;
DROP POLICY IF EXISTS "Service role can update authorized buyers" ON public.authorized_buyers;
DROP POLICY IF EXISTS "Service role can delete authorized buyers" ON public.authorized_buyers;

-- Create new service role policies for authorized_buyers
CREATE POLICY "Service role can insert authorized buyers"
ON public.authorized_buyers
FOR INSERT
TO service_role
WITH CHECK (true);

CREATE POLICY "Service role can update authorized buyers"
ON public.authorized_buyers
FOR UPDATE
TO service_role
USING (true)
WITH CHECK (true);

CREATE POLICY "Service role can delete authorized buyers"
ON public.authorized_buyers
FOR DELETE
TO service_role
USING (true);