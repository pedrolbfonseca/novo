-- Create a secure function to check if an access code is valid and unused
-- This allows verification during signup without exposing the access_codes table
CREATE OR REPLACE FUNCTION public.check_access_code_validity(_code text)
RETURNS TABLE(valid boolean, pack_type text)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = 'public'
AS $$
DECLARE
  code_pack_type TEXT;
  code_used BOOLEAN;
BEGIN
  -- Check if code exists and get its status
  SELECT ac.pack_type, ac.used INTO code_pack_type, code_used
  FROM public.access_codes ac
  WHERE ac.code = _code
  LIMIT 1;
  
  -- Return validity and pack type
  IF code_pack_type IS NOT NULL AND code_used = false THEN
    RETURN QUERY SELECT true, code_pack_type;
  ELSE
    RETURN QUERY SELECT false, NULL::text;
  END IF;
END;
$$;