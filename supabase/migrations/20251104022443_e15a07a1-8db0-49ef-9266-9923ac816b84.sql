-- Create campaign_settings table to manage timer and spots
CREATE TABLE IF NOT EXISTS public.campaign_settings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  campaign_name TEXT NOT NULL UNIQUE,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  total_spots INTEGER NOT NULL DEFAULT 100,
  spots_remaining INTEGER NOT NULL DEFAULT 100,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.campaign_settings ENABLE ROW LEVEL SECURITY;

-- Allow public read access to campaign settings
CREATE POLICY "Anyone can view campaign settings"
ON public.campaign_settings
FOR SELECT
USING (true);

-- Only owners can update/insert campaign settings
CREATE POLICY "Only owners can update campaign settings"
ON public.campaign_settings
FOR UPDATE
USING (has_role(auth.uid(), 'owner'::app_role));

CREATE POLICY "Only owners can insert campaign settings"
ON public.campaign_settings
FOR INSERT
WITH CHECK (has_role(auth.uid(), 'owner'::app_role));

-- Function to decrease spots (called after successful purchase)
CREATE OR REPLACE FUNCTION public.decrease_campaign_spots(campaign_name_param TEXT)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE public.campaign_settings
  SET spots_remaining = GREATEST(spots_remaining - 1, 0),
      updated_at = now()
  WHERE campaign_name = campaign_name_param;
END;
$$;

-- Insert initial campaign settings (31 days from tomorrow)
INSERT INTO public.campaign_settings (campaign_name, expires_at, total_spots, spots_remaining)
VALUES (
  'main_campaign',
  (CURRENT_DATE + INTERVAL '1 day' + INTERVAL '31 days'),
  100,
  100
)
ON CONFLICT (campaign_name) DO NOTHING;

-- Enable realtime for campaign_settings
ALTER PUBLICATION supabase_realtime ADD TABLE public.campaign_settings;