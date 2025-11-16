-- Drop the overly permissive policy
DROP POLICY IF EXISTS "Anyone can check authorized emails" ON public.authorized_buyers;

-- Drop any existing owner-only policy to recreate it
DROP POLICY IF EXISTS "Only owners can view authorized buyers" ON public.authorized_buyers;

-- Create the secure owner-only policy
CREATE POLICY "Only owners can view authorized buyers"
ON public.authorized_buyers
FOR SELECT
USING (has_role(auth.uid(), 'owner'::app_role));