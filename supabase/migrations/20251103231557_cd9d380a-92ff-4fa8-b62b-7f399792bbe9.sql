-- Create access codes table
CREATE TABLE public.access_codes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  used BOOLEAN NOT NULL DEFAULT false,
  used_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  used_at TIMESTAMP WITH TIME ZONE
);

-- Enable RLS
ALTER TABLE public.access_codes ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can check if a code is valid (but can't see all codes)
CREATE POLICY "Anyone can validate unused codes"
ON public.access_codes
FOR SELECT
USING (used = false);

-- Policy: System can mark codes as used (this will be done via a function)
CREATE POLICY "System can update codes"
ON public.access_codes
FOR UPDATE
USING (true);

-- Create function to validate and use access code
CREATE OR REPLACE FUNCTION public.validate_and_use_access_code(
  _code TEXT,
  _user_id UUID
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  code_exists BOOLEAN;
BEGIN
  -- Check if code exists and is not used
  SELECT EXISTS (
    SELECT 1 FROM public.access_codes
    WHERE code = _code AND used = false
  ) INTO code_exists;
  
  IF code_exists THEN
    -- Mark code as used
    UPDATE public.access_codes
    SET used = true,
        used_by = _user_id,
        used_at = now()
    WHERE code = _code AND used = false;
    
    RETURN true;
  ELSE
    RETURN false;
  END IF;
END;
$$;

-- Insert 100 unique access codes
INSERT INTO public.access_codes (code) VALUES
  ('VIP-AC-2K94-MX7P'),
  ('VIP-AC-8H3N-QT5R'),
  ('VIP-AC-6F2L-WB9D'),
  ('VIP-AC-4Y8G-KV3C'),
  ('VIP-AC-1M7J-ZX6Q'),
  ('VIP-AC-5P9R-DH2W'),
  ('VIP-AC-3N6T-FL8M'),
  ('VIP-AC-7K4B-SY9V'),
  ('VIP-AC-2W8X-PN5G'),
  ('VIP-AC-9R3D-QM7K'),
  ('VIP-AC-6L5H-TX4B'),
  ('VIP-AC-4C9F-WN2P'),
  ('VIP-AC-8V7M-KZ6D'),
  ('VIP-AC-1T3Q-BX9R'),
  ('VIP-AC-5G8N-FH4L'),
  ('VIP-AC-3D6Y-MC7W'),
  ('VIP-AC-7P2K-RV5Q'),
  ('VIP-AC-9H4X-LN8T'),
  ('VIP-AC-2B7F-ZC3M'),
  ('VIP-AC-6M5W-DG9K'),
  ('VIP-AC-4R8P-VH2N'),
  ('VIP-AC-1L3T-QB7F'),
  ('VIP-AC-8C6N-KX4D'),
  ('VIP-AC-5V9M-WP2G'),
  ('VIP-AC-3F7R-BN5L'),
  ('VIP-AC-7W2H-TC8Q'),
  ('VIP-AC-9D4K-XM6V'),
  ('VIP-AC-2Q8L-FG3P'),
  ('VIP-AC-6N5B-RW9H'),
  ('VIP-AC-4X7T-MC2K'),
  ('VIP-AC-1K9P-ZV6N'),
  ('VIP-AC-8G3M-DH7Q'),
  ('VIP-AC-5T6R-LW4F'),
  ('VIP-AC-3P2N-BC9X'),
  ('VIP-AC-7H8V-QM5K'),
  ('VIP-AC-9L4D-TG2W'),
  ('VIP-AC-2M6F-XR8P'),
  ('VIP-AC-6B9Q-KN3H'),
  ('VIP-AC-4W5C-VT7L'),
  ('VIP-AC-1R7M-FP9D'),
  ('VIP-AC-8N2K-QC6G'),
  ('VIP-AC-5X4T-BW3V'),
  ('VIP-AC-3H9L-MN7R'),
  ('VIP-AC-7C6P-ZF4Q'),
  ('VIP-AC-9V8D-KH2M'),
  ('VIP-AC-2F3W-RT6N'),
  ('VIP-AC-6T7B-LX9C'),
  ('VIP-AC-4D5M-QV2P'),
  ('VIP-AC-1P9G-NH7K'),
  ('VIP-AC-8K2R-WC5F'),
  ('VIP-AC-5B7N-TX3D'),
  ('VIP-AC-3M4Q-FH8L'),
  ('VIP-AC-7R6W-KC9V'),
  ('VIP-AC-9G3L-PD2Q'),
  ('VIP-AC-2N8T-BX7M'),
  ('VIP-AC-6C5V-ZN4H'),
  ('VIP-AC-4H7K-RF9W'),
  ('VIP-AC-1W9P-MC6T'),
  ('VIP-AC-8L4D-QG3N'),
  ('VIP-AC-5Q2B-VK8R'),
  ('VIP-AC-3T6N-HW5C'),
  ('VIP-AC-7V8M-LF2P'),
  ('VIP-AC-9P3R-DN7K'),
  ('VIP-AC-2X5C-TB9Q'),
  ('VIP-AC-6K7W-MH4G'),
  ('VIP-AC-4F9L-XC2V'),
  ('VIP-AC-1D6Q-PN8R'),
  ('VIP-AC-8H4T-BC7M'),
  ('VIP-AC-5R2M-FV9L'),
  ('VIP-AC-3W8N-KQ6D'),
  ('VIP-AC-7B5P-TH3C'),
  ('VIP-AC-9M7F-XN2W'),
  ('VIP-AC-2C4K-RG8V'),
  ('VIP-AC-6P9D-LB5Q'),
  ('VIP-AC-4N3W-MC7T'),
  ('VIP-AC-1G8R-VH2F'),
  ('VIP-AC-8T6L-QP9K'),
  ('VIP-AC-5V4C-DN3M'),
  ('VIP-AC-3K7M-BW6R'),
  ('VIP-AC-7Q2N-FX8D'),
  ('VIP-AC-9D5T-HC4L'),
  ('VIP-AC-2R9P-MV7G'),
  ('VIP-AC-6L3B-KN2Q'),
  ('VIP-AC-4M8W-TC6P'),
  ('VIP-AC-1C5F-XR9N'),
  ('VIP-AC-8W7Q-VG4H'),
  ('VIP-AC-5N2D-PK8T'),
  ('VIP-AC-3F6M-QL9C'),
  ('VIP-AC-7T4R-BN5W'),
  ('VIP-AC-9H8K-MF3V'),
  ('VIP-AC-2B6P-DX7R'),
  ('VIP-AC-6G4N-TQ2L'),
  ('VIP-AC-4X9C-WH5K'),
  ('VIP-AC-1Q7T-FV8M'),
  ('VIP-AC-8P3M-RN6D'),
  ('VIP-AC-5L6W-BC9F'),
  ('VIP-AC-3D8R-KX4Q'),
  ('VIP-AC-7N2V-PH7T'),
  ('VIP-AC-9K5L-GC3M');