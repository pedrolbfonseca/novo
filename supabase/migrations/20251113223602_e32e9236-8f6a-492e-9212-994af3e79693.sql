-- Add registered_ip column to user_roles table
ALTER TABLE public.user_roles 
ADD COLUMN IF NOT EXISTS registered_ip TEXT;

-- Add index for faster IP lookups
CREATE INDEX IF NOT EXISTS idx_user_roles_registered_ip ON public.user_roles(registered_ip);