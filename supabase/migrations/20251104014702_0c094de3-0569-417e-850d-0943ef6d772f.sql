-- Add owner role to app_role enum if not exists
DO $$ BEGIN
  ALTER TYPE public.app_role ADD VALUE IF NOT EXISTS 'owner';
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Drop existing permissive policy for access_codes
DROP POLICY IF EXISTS "System can update codes" ON public.access_codes;

-- Create strict RLS policies for access_codes
-- Only owners can view access codes
CREATE POLICY "Only owners can view access codes"
ON public.access_codes
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'owner'));

-- Only owners can insert access codes
CREATE POLICY "Only owners can insert access codes"
ON public.access_codes
FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'owner'));

-- Only owners can update access codes
CREATE POLICY "Only owners can update access codes"
ON public.access_codes
FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'owner'))
WITH CHECK (public.has_role(auth.uid(), 'owner'));

-- Only owners can delete access codes
CREATE POLICY "Only owners can delete access codes"
ON public.access_codes
FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'owner'));

-- Update validate_and_use_access_code to be secure
-- This function runs with security definer so it can check codes during signup
DROP FUNCTION IF EXISTS public.validate_and_use_access_code(text, uuid);

CREATE OR REPLACE FUNCTION public.validate_and_use_access_code(_code text, _user_id uuid)
RETURNS TABLE(valid boolean, pack_type text)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  code_pack_type TEXT;
BEGIN
  -- Check if code exists and is not used
  SELECT ac.pack_type INTO code_pack_type
  FROM public.access_codes ac
  WHERE ac.code = _code AND ac.used = false
  LIMIT 1;
  
  IF code_pack_type IS NOT NULL THEN
    -- Mark code as used atomically
    UPDATE public.access_codes
    SET used = true,
        used_by = _user_id,
        used_at = now()
    WHERE code = _code AND used = false;
    
    RETURN QUERY SELECT true, code_pack_type;
  ELSE
    RETURN QUERY SELECT false, NULL::text;
  END IF;
END;
$$;