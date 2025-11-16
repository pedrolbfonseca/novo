-- Fix Critical Security Issue: Remove public access to unused codes
-- Users should only validate codes through the secure RPC function

-- Drop the insecure SELECT policy that exposes all unused codes
DROP POLICY IF EXISTS "Anyone can validate unused codes" ON public.access_codes;

-- The existing RPC function validate_and_use_access_code already provides
-- secure validation without exposing the codes to public enumeration
-- No new policies needed - validation happens server-side only