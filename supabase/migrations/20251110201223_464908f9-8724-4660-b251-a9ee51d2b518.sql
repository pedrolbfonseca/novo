-- Fix user_roles privilege escalation vulnerability
-- Users should NOT be able to update their own pack_type

-- Drop the existing permissive insert policy
DROP POLICY IF EXISTS "Users can insert their own roles" ON public.user_roles;

-- Create restrictive policy: users can only insert with role='user' and no pack_type
CREATE POLICY "Users can insert their own basic role"
ON public.user_roles
FOR INSERT
TO authenticated
WITH CHECK (
  auth.uid() = user_id 
  AND role = 'user'::app_role
  AND pack_type IS NULL
);

-- Create UPDATE policy: only owners can update roles and pack_types
CREATE POLICY "Only owners can update user roles"
ON public.user_roles
FOR UPDATE
TO authenticated
USING (has_role(auth.uid(), 'owner'::app_role))
WITH CHECK (has_role(auth.uid(), 'owner'::app_role));

-- Add INSERT policy for authorized_buyers (webhook only via service role)
CREATE POLICY "Service role can insert authorized buyers"
ON public.authorized_buyers
FOR INSERT
TO service_role
WITH CHECK (true);

-- Ensure only service role can modify authorized_buyers
DROP POLICY IF EXISTS "Only owners can update authorized buyers" ON public.authorized_buyers;
DROP POLICY IF EXISTS "Only owners can delete authorized buyers" ON public.authorized_buyers;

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