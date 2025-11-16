-- Add pack_type column to access_codes table
ALTER TABLE public.access_codes 
ADD COLUMN IF NOT EXISTS pack_type text NOT NULL DEFAULT 'starter' 
CHECK (pack_type IN ('starter', 'all_in_one', 'premium_coaching'));

-- Add pack_type column to user_roles table
ALTER TABLE public.user_roles 
ADD COLUMN IF NOT EXISTS pack_type text 
CHECK (pack_type IN ('starter', 'all_in_one', 'premium_coaching'));

-- Function to generate random access codes
CREATE OR REPLACE FUNCTION generate_access_code() 
RETURNS TEXT AS $$
DECLARE
  chars TEXT := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  result TEXT := '';
  i INTEGER;
BEGIN
  FOR i IN 1..12 LOOP
    result := result || substr(chars, floor(random() * length(chars) + 1)::int, 1);
    IF i % 4 = 0 AND i < 12 THEN
      result := result || '-';
    END IF;
  END LOOP;
  RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Generate 100 codes for Starter pack
DO $$
DECLARE
  i INTEGER;
  new_code TEXT;
BEGIN
  FOR i IN 1..100 LOOP
    LOOP
      new_code := generate_access_code();
      BEGIN
        INSERT INTO public.access_codes (code, pack_type, used)
        VALUES (new_code, 'starter', false);
        EXIT;
      EXCEPTION WHEN unique_violation THEN
        NULL;
      END;
    END LOOP;
  END LOOP;
END $$;

-- Generate 100 codes for All In One pack
DO $$
DECLARE
  i INTEGER;
  new_code TEXT;
BEGIN
  FOR i IN 1..100 LOOP
    LOOP
      new_code := generate_access_code();
      BEGIN
        INSERT INTO public.access_codes (code, pack_type, used)
        VALUES (new_code, 'all_in_one', false);
        EXIT;
      EXCEPTION WHEN unique_violation THEN
        NULL;
      END;
    END LOOP;
  END LOOP;
END $$;

-- Generate 100 codes for Premium Coaching pack
DO $$
DECLARE
  i INTEGER;
  new_code TEXT;
BEGIN
  FOR i IN 1..100 LOOP
    LOOP
      new_code := generate_access_code();
      BEGIN
        INSERT INTO public.access_codes (code, pack_type, used)
        VALUES (new_code, 'premium_coaching', false);
        EXIT;
      EXCEPTION WHEN unique_violation THEN
        NULL;
      END;
    END LOOP;
  END LOOP;
END $$;

-- Drop old function and create new one with different return type
DROP FUNCTION IF EXISTS public.validate_and_use_access_code(text, uuid);

CREATE OR REPLACE FUNCTION public.validate_and_use_access_code(_code text, _user_id uuid)
RETURNS TABLE(valid boolean, pack_type text) AS $$
DECLARE
  code_pack_type TEXT;
BEGIN
  -- Check if code exists and is not used
  SELECT ac.pack_type INTO code_pack_type
  FROM public.access_codes ac
  WHERE ac.code = _code AND ac.used = false
  LIMIT 1;
  
  IF code_pack_type IS NOT NULL THEN
    -- Mark code as used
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
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = 'public';

-- Update user_roles policies to include pack_type access
DROP POLICY IF EXISTS "Users can view pack info" ON public.user_roles;
CREATE POLICY "Users can view pack info"
ON public.user_roles
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- Add indexes for faster code lookups
CREATE INDEX IF NOT EXISTS idx_access_codes_code ON public.access_codes(code) WHERE used = false;
CREATE INDEX IF NOT EXISTS idx_access_codes_pack_type ON public.access_codes(pack_type, used);