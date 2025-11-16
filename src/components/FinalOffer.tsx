import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Zap, Target, Trophy, Instagram, DollarSign, TrendingUp, Package, Play } from 'lucide-react';
import VictoryEffects from './VictoryEffects';
import AnimatedBackground from './AnimatedBackground';
import { openShopifyCheckout } from '@/lib/shopifyCheckout';

interface FinalOfferProps {
  name: string;
  email: string;
  onNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onSubmit: () => void;
}

const FinalOffer = ({ onSubmit }: FinalOfferProps) => {
  const [spotsRemaining, setSpotsRemaining] = useState(47);

  // Decrease spots slowly over time
  useEffect(() => {
    const interval = setInterval(() => {
      setSpotsRemaining(prev => {
        if (prev > 8) {
          return prev - 1;
        }
        return prev;
      });
    }, 8000); // Decrease every 8 seconds

    return () => clearInterval(interval);
  }, []);

  const handleButtonClick = () => {
    onSubmit();
    openShopifyCheckout();
  };

  const handleClickHereButton = () => {
    openShopifyCheckout();
  };

  return (
    <div className="relative">
      <AnimatedBackground />
      <VictoryEffects />
      <Card className="bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 text-black p-3 sm:p-4 md:p-6 lg:p-8 border-4 border-blue-800 shadow-2xl relative z-10 max-w-4xl mx-auto">
        <div className="text-center">
          
          <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-extrabold mb-3 sm:mb-4 text-black leading-tight px-2">
            🎯 PERFECT! You're Ready for Our CHINA-CANADA Import Masterclass!
          </h1>
          <h2 className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl font-bold mb-4 sm:mb-6 text-black leading-tight px-2">
            Based on your results, you're qualified for our exclusive Canada Import System. Learn the same strategies and supplier network used by successful resellers!
          </h2>

          {/* Clean Button with gradient blue */}
          <div className="mb-4 sm:mb-6 px-2">
            <Button 
              onClick={handleClickHereButton}
              className="w-full bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 hover:from-blue-700 hover:via-blue-800 hover:to-blue-900 text-white text-lg sm:text-xl md:text-2xl font-bold py-4 sm:py-5 px-4 rounded-lg transform hover:scale-[1.02] transition-all duration-500 shadow-2xl border-2 border-blue-900 min-h-[60px] sm:min-h-[70px] flex items-center justify-center text-center relative z-10 touch-manipulation active:scale-95"
            >
              🍁 SECURE INSTANT ACCESS - CAD $97.90 🇨🇳
            </Button>
          </div>
          
          <div className="bg-gradient-to-r from-blue-900 to-blue-950 text-blue-100 p-3 sm:p-4 md:p-5 lg:p-6 rounded-lg mb-4 sm:mb-6 border-2 border-blue-700 mx-2">
            <h3 className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-extrabold mb-2 leading-tight">
              "CANADA RESELLER CHANNEL - COMPLETE SYSTEM"
            </h3>
            <p className="text-xs sm:text-sm md:text-sm lg:text-base leading-tight mb-3">
              The proven educational system for Canadian resellers - Regular Price: CAD $297 - Launch Special: Only CAD $97.90!
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-3">
              <div className="px-3 py-1.5 rounded-lg border-2 border-green-400 bg-green-400/20">
                <span className="text-green-300 font-black text-xs sm:text-sm uppercase">✓ ONE-TIME PAYMENT</span>
              </div>
              <div className="px-3 py-1.5 rounded-lg border-2 border-blue-300 bg-blue-300/20">
                <span className="text-blue-200 font-black text-xs sm:text-sm uppercase">✓ LIFETIME ACCESS</span>
              </div>
              <div className="px-3 py-1.5 rounded-lg border-2 border-purple-400 bg-purple-400/20">
                <span className="text-purple-300 font-black text-xs sm:text-sm uppercase">✓ NO MONTHLY FEES</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:gap-4 mb-6 sm:mb-8 px-2">
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 text-blue-950 p-3 sm:p-4 rounded-lg border-2 border-blue-700">
              <Package className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2" />
              <h4 className="font-bold text-sm sm:text-base mb-1">120+ VERIFIED SUPPLIERS</h4>
              <p className="text-xs sm:text-sm leading-tight">Direct supplier contacts tested and verified for the Canadian market - quality guaranteed</p>
            </div>
            <div className="bg-gradient-to-br from-blue-200 to-blue-300 text-blue-950 p-3 sm:p-4 rounded-lg border-2 border-blue-700">
              <DollarSign className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2" />
              <h4 className="font-bold text-sm sm:text-base mb-1">COMPLETE BUSINESS SYSTEM</h4>
              <p className="text-xs sm:text-sm leading-tight">Complete educational blueprint including Canadian customs, logistics, and proven scaling strategies</p>
            </div>
            <div className="bg-gradient-to-br from-blue-300 to-blue-400 text-blue-950 p-3 sm:p-4 rounded-lg border-2 border-blue-700">
              <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2" />
              <h4 className="font-bold text-sm sm:text-base mb-1">EXCLUSIVE CANADIAN NETWORK</h4>
              <p className="text-xs sm:text-sm leading-tight">Join 50+ successful resellers, weekly updates, group buying power, and insider tips</p>
            </div>
          </div>

          <div className="px-2">
            <Button 
              onClick={handleButtonClick}
              className="w-full bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 hover:from-blue-700 hover:via-blue-800 hover:to-blue-900 text-white text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold py-4 sm:py-5 md:py-6 px-2 sm:px-4 rounded-lg transform hover:scale-[1.02] transition-all duration-500 shadow-2xl border-2 border-blue-900 min-h-[80px] sm:min-h-[90px] md:min-h-[100px] flex items-center justify-center text-center relative z-10 touch-manipulation active:scale-95"
            >
              <span className="block leading-tight">
                🚀 YES! SECURE MY ACCESS<br />FOR CAD $97.90 NOW!
              </span>
            </Button>
          </div>

          <div className="mt-4 sm:mt-6 text-xs sm:text-sm text-black px-2">
            <p className="font-bold text-red-600">
              ⚠️ URGENT: Only {spotsRemaining} spots remaining for Canadian importers!
            </p>
            <div className="mt-2 space-y-1 leading-tight">
              <p>✅ Instant access to 120+ suppliers</p>
              <p>✅ Complete video masterclass training</p>
              <p>✅ Lifetime updates included</p>
              <p>✅ Canadian customs & duties guide</p>
            </div>
          </div>

          <div className="mt-4 sm:mt-6 bg-gradient-to-r from-blue-100 to-blue-200 border-2 border-blue-700 p-4 rounded-lg">
            <h3 className="font-bold text-blue-950 mb-2">🎯 YOUR COMPLETE PACKAGE TODAY:</h3>
            <div className="text-left text-xs sm:text-sm space-y-1 text-blue-950">
              <p>📋 120+ Verified Supplier Database (Electronics, Fashion, Home, Beauty)</p>
              <p>🎬 5-Module Video Masterclass - 220+ Minutes of Expert Training</p>
              <p>🛃 Canadian Customs & Duties Complete Guide</p>
              <p>📦 Shipping & Logistics Optimization System</p>
              <p>💰 Profit Calculator for Canadian Market</p>
              <p>🤝 Exclusive Reseller Community Access</p>
              <p>📈 Proven Scaling Strategies for growth</p>
              <p className="font-bold text-blue-900">💎 Regular Price: CAD $297 - Launch Special: CAD $97.90 (One-time)</p>
            </div>
          </div>

          <div className="mt-4 sm:mt-6 space-y-2 sm:space-y-3 px-2">
            <p className="text-sm sm:text-base md:text-lg font-bold text-black">Follow Real Reseller Club:</p>
            <div className="flex justify-center">
              <a 
                href="https://www.instagram.com/theresellerclub_?igsh=MTV1NnBodTk4M25nYw%3D%3D&utm_source=qr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white px-4 sm:px-6 py-3 sm:py-4 rounded-lg font-bold hover:scale-105 transition-all duration-200 border-2 border-blue-900 shadow-lg text-sm sm:text-base w-full sm:w-auto flex items-center justify-center gap-2 touch-manipulation active:scale-95"
              >
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                @theresellerclub_
              </a>
            </div>
          </div>

          <style dangerouslySetInnerHTML={{
            __html: `
              @keyframes scale {
                0%, 100% {
                  transform: scale(1);
                }
                50% {
                  transform: scale(1.05);
                }
              }
              @keyframes flash {
                0%, 100% {
                  opacity: 1;
                  background-color: #dc2626;
                }
                50% {
                  opacity: 0.8;
                  background-color: #b91c1c;
                }
              }
            `
          }} />
        </div>
      </Card>
    </div>
  );
};

export default FinalOffer;
