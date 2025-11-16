import React from 'react';
import { Lock, Crown, TrendingUp } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { PackType } from '@/hooks/useUserPack';

interface LockedContentProps {
  requiredPack: PackType;
  currentPack: PackType | null;
  contentTitle: string;
  whatsappLink?: string;
}

const LockedContent: React.FC<LockedContentProps> = ({ requiredPack, currentPack, contentTitle, whatsappLink }) => {
  const getPackDisplayName = (pack: PackType): string => {
    const names: Record<PackType, string> = {
      'starter': 'STARTER - Focus Bundle',
      'all-in-one': 'ALL IN ONE Bundle',
      'vip-diamond': 'VIP DIAMOND - Premium Coaching',
    };
    return names[pack];
  };

  const getUpgradeMessage = (): string => {
    if (currentPack === 'starter') {
      if (requiredPack === 'all-in-one') {
        return 'Upgrade to ALL IN ONE Bundle to unlock this content';
      }
      return 'Upgrade to ALL IN ONE Bundle or VIP DIAMOND to unlock this content';
    }
    if (currentPack === 'all-in-one' && requiredPack === 'vip-diamond') {
      return 'Upgrade to VIP DIAMOND - Premium Coaching to unlock this content';
    }
    return 'Upgrade your package to unlock this content';
  };

  return (
    <Card className="premium-card border-2 border-gray-100 p-8 md:p-12">
      <div className="text-center space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-red-50 to-orange-50 rounded-full border-2 border-gray-200">
          <Lock className="w-10 h-10 text-primary" />
        </div>
        
        <div className="space-y-3">
          <h3 className="text-3xl font-bold text-gray-900">{contentTitle}</h3>
          <div className="inline-block bg-red-50 border-2 border-red-200 rounded-full px-6 py-2">
            <p className="text-gray-900 font-semibold">
              🔒 Content Locked
            </p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto space-y-4">
          <p className="text-gray-900 text-lg">
            This section is not available with your current package.
          </p>
          
          <div className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200">
            <p className="text-gray-900 font-semibold mb-2">Your Current Package:</p>
            <p className="text-primary text-xl font-bold">{currentPack ? getPackDisplayName(currentPack) : 'Unknown'}</p>
          </div>

          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-6 border-2 border-red-200">
            <div className="flex items-center justify-center gap-2 mb-3">
              <TrendingUp className="w-6 h-6 text-primary" />
              <p className="text-gray-900 font-bold text-lg">Upgrade Required</p>
            </div>
            <p className="text-gray-900 text-base">
              {getUpgradeMessage()}
            </p>
          </div>

          <div className="pt-4 space-y-4">
            <div className="flex items-center justify-center gap-2 text-gray-600 text-sm">
              <Crown className="w-4 h-4" />
              <span>Required Package: {getPackDisplayName(requiredPack)}</span>
            </div>
            
            {whatsappLink && (
              <div className="flex justify-center">
                <Button
                  onClick={() => window.open(whatsappLink, '_blank')}
                  className="bg-gradient-to-r from-primary to-red-600 text-white font-bold px-8 py-6 text-lg hover:opacity-90 transition-opacity duration-300"
                >
                  🚀 Upgrade Now - Get Instant Access
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default LockedContent;
