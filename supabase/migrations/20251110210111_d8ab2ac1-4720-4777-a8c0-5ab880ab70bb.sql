-- Set pedrofonseccaca@hotmail.com as owner with VIP Diamond access
DO $$
DECLARE
  target_user_id UUID;
BEGIN
  -- Get user ID from auth.users
  SELECT id INTO target_user_id 
  FROM auth.users 
  WHERE email = 'pedrofonseccaca@hotmail.com';
  
  IF target_user_id IS NOT NULL THEN
    -- Update user_roles to owner with vip-diamond pack
    UPDATE public.user_roles
    SET role = 'owner',
        pack_type = 'vip-diamond'
    WHERE user_id = target_user_id;
    
    -- If no role exists, insert it
    IF NOT FOUND THEN
      INSERT INTO public.user_roles (user_id, role, pack_type)
      VALUES (target_user_id, 'owner', 'vip-diamond');
    END IF;
  END IF;
END $$;