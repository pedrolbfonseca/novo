-- Add missing DELETE and UPDATE policies for authorized_buyers table
-- This allows owners to manage buyer records properly

-- Allow owners to delete authorized buyers
CREATE POLICY "Only owners can delete authorized buyers"
ON public.authorized_buyers
FOR DELETE
TO authenticated
USING (has_role(auth.uid(), 'owner'::app_role));

-- Allow owners to update authorized buyers
CREATE POLICY "Only owners can update authorized buyers"
ON public.authorized_buyers
FOR UPDATE
TO authenticated
USING (has_role(auth.uid(), 'owner'::app_role))
WITH CHECK (has_role(auth.uid(), 'owner'::app_role));