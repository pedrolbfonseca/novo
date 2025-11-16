import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export type PackType = 'starter' | 'all-in-one' | 'vip-diamond';

export const useUserPack = () => {
  const [packType, setPackType] = useState<PackType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserPack = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        
        if (user) {
          const { data, error } = await supabase
            .from('user_roles')
            .select('pack_type')
            .eq('user_id', user.id)
            .single();

          if (error) {
            console.error('Error fetching user pack:', error);
          } else {
            // If pack_type is null, default to vip-diamond for all users
            const userPackType = data?.pack_type || 'vip-diamond';
            console.log('User pack type:', userPackType);
            setPackType(userPackType as PackType);
          }
        }
      } catch (error) {
        console.error('Error in fetchUserPack:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserPack();
  }, []);

  const hasAccess = (requiredPack: PackType): boolean => {
    if (!packType) return false;
    
    const packHierarchy: Record<PackType, number> = {
      'starter': 1,
      'all-in-one': 2,
      'vip-diamond': 3,
    };

    return packHierarchy[packType] >= packHierarchy[requiredPack];
  };

  return { packType, loading, hasAccess };
};
