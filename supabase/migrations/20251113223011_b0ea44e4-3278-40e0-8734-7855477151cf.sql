-- Drop the existing constraint if it exists
ALTER TABLE public.user_roles DROP CONSTRAINT IF EXISTS user_roles_pack_type_check;

-- Add new constraint with all valid pack types including vip-diamond
ALTER TABLE public.user_roles 
ADD CONSTRAINT user_roles_pack_type_check 
CHECK (pack_type IS NULL OR pack_type IN ('starter', 'all-in-one', 'vip-diamond'));

-- Update all NULL pack_types to vip-diamond for existing users
UPDATE public.user_roles SET pack_type = 'vip-diamond' WHERE pack_type IS NULL;