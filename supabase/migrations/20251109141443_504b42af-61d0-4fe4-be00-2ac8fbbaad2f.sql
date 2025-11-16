-- Create table to store pre-created account credentials
CREATE TABLE IF NOT EXISTS public.pre_created_accounts (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email text NOT NULL UNIQUE,
  password text NOT NULL,
  pack_type text NOT NULL DEFAULT 'starter',
  used boolean NOT NULL DEFAULT false,
  used_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  used_at timestamp with time zone,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.pre_created_accounts ENABLE ROW LEVEL SECURITY;

-- Only owners can view all accounts
CREATE POLICY "Only owners can view pre-created accounts"
ON public.pre_created_accounts
FOR SELECT
USING (has_role(auth.uid(), 'owner'::app_role));

-- Only owners can update accounts (mark as used)
CREATE POLICY "Only owners can update pre-created accounts"
ON public.pre_created_accounts
FOR UPDATE
USING (has_role(auth.uid(), 'owner'::app_role))
WITH CHECK (has_role(auth.uid(), 'owner'::app_role));

-- Only owners can insert accounts
CREATE POLICY "Only owners can insert pre-created accounts"
ON public.pre_created_accounts
FOR INSERT
WITH CHECK (has_role(auth.uid(), 'owner'::app_role));

-- Function to get available account for a pack type
CREATE OR REPLACE FUNCTION public.get_available_account(p_pack_type text)
RETURNS TABLE(email text, password text)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = 'public'
AS $$
BEGIN
  RETURN QUERY
  SELECT pca.email, pca.password
  FROM public.pre_created_accounts pca
  WHERE pca.pack_type = p_pack_type 
    AND pca.used = false
  ORDER BY pca.created_at
  LIMIT 1;
END;
$$;

-- Function to mark account as used
CREATE OR REPLACE FUNCTION public.mark_account_used(p_email text, p_user_id uuid)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = 'public'
AS $$
BEGIN
  UPDATE public.pre_created_accounts
  SET used = true,
      used_by = p_user_id,
      used_at = now()
  WHERE email = p_email AND used = false;
  
  RETURN FOUND;
END;
$$;