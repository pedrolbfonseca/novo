-- Drop the overly permissive policy that exposes buyer emails publicly
DROP POLICY IF EXISTS "Anyone can check authorized emails" ON public.authorized_buyers;

-- Create a secure policy that only allows owners to view authorized buyers
CREATE POLICY "Only owners can view authorized buyers"
ON public.authorized_buyers
FOR SELECT
USING (has_role(auth.uid(), 'owner'::app_role));

-- Note: The check_buyer_authorization function will continue to work
-- because it uses SECURITY DEFINER and bypasses RLS policies