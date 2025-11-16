-- Remove password column from pre_created_accounts table
-- This eliminates the security risk of storing plaintext passwords
ALTER TABLE public.pre_created_accounts DROP COLUMN IF EXISTS password;

-- Drop and recreate the get_available_account function without password
DROP FUNCTION IF EXISTS public.get_available_account(text);

CREATE FUNCTION public.get_available_account(p_pack_type text)
RETURNS TABLE(email text)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = 'public'
AS $$
BEGIN
  RETURN QUERY
  SELECT pca.email
  FROM public.pre_created_accounts pca
  WHERE pca.pack_type = p_pack_type 
    AND pca.used = false
  ORDER BY pca.created_at
  LIMIT 1;
END;
$$;

COMMENT ON FUNCTION public.get_available_account IS 'Returns available pre-created email for account setup. Users will set their own passwords during signup.';