-- Enable pgcrypto extension for encryption
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Add encrypted_email column to authorized_buyers
ALTER TABLE public.authorized_buyers 
ADD COLUMN IF NOT EXISTS encrypted_email bytea;

-- Create function to encrypt email
CREATE OR REPLACE FUNCTION public.encrypt_email(email_text text, secret_key text)
RETURNS bytea
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN pgp_sym_encrypt(email_text, secret_key);
END;
$$;

-- Create function to decrypt email (only for authorized access)
CREATE OR REPLACE FUNCTION public.decrypt_email(encrypted_data bytea, secret_key text)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN pgp_sym_decrypt(encrypted_data, secret_key);
END;
$$;

-- Migrate existing emails to encrypted format using a placeholder key
-- Note: Real encryption key should be set via ENCRYPTION_KEY secret
UPDATE public.authorized_buyers
SET encrypted_email = pgp_sym_encrypt(email, 'temp_migration_key')
WHERE encrypted_email IS NULL;

-- Keep email column for now to ensure backward compatibility
-- Will be removed in a future migration once all systems are updated