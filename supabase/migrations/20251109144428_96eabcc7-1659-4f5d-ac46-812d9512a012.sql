-- Create table to store authorized buyer emails from Shopify purchases
CREATE TABLE public.authorized_buyers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  pack_type TEXT NOT NULL,
  order_id TEXT NOT NULL,
  order_name TEXT,
  product_title TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.authorized_buyers ENABLE ROW LEVEL SECURITY;

-- Allow anyone to check if an email is authorized (for signup validation)
CREATE POLICY "Anyone can check authorized emails"
ON public.authorized_buyers
FOR SELECT
USING (true);

-- Only service role can insert authorized buyers (via webhook)
-- This will be handled by the edge function using service role key

-- Function to check if email is authorized and get pack type
CREATE OR REPLACE FUNCTION public.check_buyer_authorization(buyer_email TEXT)
RETURNS TABLE(authorized BOOLEAN, pack_type TEXT)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    EXISTS(SELECT 1 FROM public.authorized_buyers WHERE email = buyer_email) as authorized,
    (SELECT ab.pack_type FROM public.authorized_buyers ab WHERE ab.email = buyer_email LIMIT 1) as pack_type;
END;
$$;

-- Create index for faster email lookups
CREATE INDEX idx_authorized_buyers_email ON public.authorized_buyers(email);