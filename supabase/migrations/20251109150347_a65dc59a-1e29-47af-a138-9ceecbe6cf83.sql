-- Fix search_path for generate_access_code function
CREATE OR REPLACE FUNCTION public.generate_access_code()
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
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
$function$;

-- Fix search_path for decrease_campaign_spots function
CREATE OR REPLACE FUNCTION public.decrease_campaign_spots(campaign_name_param text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
BEGIN
  UPDATE public.campaign_settings
  SET spots_remaining = GREATEST(spots_remaining - 1, 0),
      updated_at = now()
  WHERE campaign_name = campaign_name_param;
END;
$function$;