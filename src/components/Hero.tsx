import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Zap, Shield, Award, ChevronDown } from 'lucide-react';
import { openShopifyCheckout } from '@/lib/shopifyCheckout';
import torontoCNTower from '@/assets/toronto-cn-tower.jpg';
import logo from '@/assets/logo-new.png';
import CrumpledPaperBackground from '@/components/CrumpledPaperBackground';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleCTAClick = () => {
    const pricingSection = document.getElementById('pricing-section');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
      <CrumpledPaperBackground variant="white" />

      {/* Content */}
      <div 
        className={`relative z-10 container mx-auto px-4 sm:px-6 pt-24 sm:pt-32 pb-16 sm:pb-20 text-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8">
          {/* Logo */}
          <div className="flex justify-center mb-4">
            <img 
              src={logo} 
              alt="The Reseller Club" 
              className="h-16 sm:h-20 md:h-24 w-auto"
            />
          </div>
          
          {/* Main Headline - Gamified Style */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-tight px-2">
            <span className="block text-gray-900 mb-2">TORONTO</span>
            <span className="block text-primary red-glow">
              RESELLER CLUB
            </span>
          </h1>

          {/* Sub-headline */}
          <div className="space-y-3 sm:space-y-4 px-2">
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900">
              VERIFIED SUPPLIERS + PROVEN STRATEGIES
            </p>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-semibold">
              <span className="text-primary font-bold">Digital Guide:</span> 120+ verified suppliers (95% China + 5% USA/Canada) + complete marketplace selling system. Premium quality products with up to 1500% profit margins delivered in 7-10 days.
            </p>
          </div>

          {/* Video Player - Gamified Container */}
          <div className="relative max-w-4xl mx-auto px-2">
            <div className="relative aspect-video bg-black/50 rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-primary/30 shadow-2xl">
              <iframe
                src="https://player.vimeo.com/video/1135446029?badge=0&autopause=0&player_id=0&app_id=58479"
                className="absolute inset-0 w-full h-full"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                title="Toronto Reseller Club Video"
              />
            </div>
          </div>

          {/* Main CTA - Simple Solid Button */}
          <div className="pt-4 sm:pt-8 px-4">
            <Button 
              onClick={handleCTAClick}
              className="w-full sm:w-auto bg-gradient-to-r from-primary to-primary/90 hover:from-primary/95 hover:to-primary/85 text-white font-black text-lg sm:text-xl md:text-2xl px-8 sm:px-12 py-6 sm:py-8 rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 min-h-[56px] touch-manipulation"
            >
              <Zap className="w-6 h-6 sm:w-8 sm:h-8 mr-2 sm:mr-3" />
              I WANT ACCESS NOW!
            </Button>
          </div>

          {/* Benefits Grid - Futuristic Cards */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto pt-4 sm:pt-6 px-2">
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-primary/10 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
              <div className="relative premium-card p-4 sm:p-6 rounded-2xl border-2 border-gray-100 group-hover:border-primary/50 transition-all duration-500 hover-scale-slow min-h-[260px] flex flex-col">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-r from-primary to-primary/80 flex items-center justify-center mb-3 sm:mb-4 mx-auto">
                  <Shield className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <h3 className="font-black text-base sm:text-lg mb-2 text-gray-900 group-hover:text-primary transition-colors duration-500">120+ VERIFIED SUPPLIERS</h3>
                <p className="text-xs sm:text-sm text-gray-900 sm:text-gray-600 font-medium flex-1">Real contacts (95% China + 5% USA/Canada) with up to 1500% profit margins + direct communication templates</p>
              </div>
            </div>

            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-primary/10 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
              <div className="relative premium-card p-4 sm:p-6 rounded-2xl border-2 border-gray-100 group-hover:border-primary/50 transition-all duration-500 hover-scale-slow min-h-[260px] flex flex-col">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-r from-primary to-primary/80 flex items-center justify-center mb-3 sm:mb-4 mx-auto">
                  <Award className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <h3 className="font-black text-base sm:text-lg mb-2 text-gray-900 group-hover:text-primary transition-colors duration-500">COMPLETE SELLING STRATEGIES</h3>
                <p className="text-xs sm:text-sm text-gray-900 sm:text-gray-600 font-medium flex-1">Step-by-step for eBay, Marketplace & Kijiji + perfect listing creation (titles, photos, descriptions) + customer communication tactics</p>
              </div>
            </div>

            <div className="group relative sm:col-span-2 md:col-span-1">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-primary/10 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
              <div className="relative premium-card p-4 sm:p-6 rounded-2xl border-2 border-gray-100 group-hover:border-primary/50 transition-all duration-500 hover-scale-slow min-h-[260px] flex flex-col">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-r from-primary to-primary/80 flex items-center justify-center mb-3 sm:mb-4 mx-auto">
                  <Zap className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <h3 className="font-black text-base sm:text-lg mb-2 text-gray-900 group-hover:text-primary transition-colors duration-500">FULL IMPORT & BUSINESS SYSTEM</h3>
                <p className="text-xs sm:text-sm text-gray-900 sm:text-gray-600 font-medium flex-1">Product selection guide (avoid fake trends!) + import procedures + VIP Telegram community with active resellers</p>
              </div>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 pt-2 sm:pt-4 text-xs sm:text-sm px-4">
            <div className="flex items-center gap-2 text-gray-900 sm:text-gray-600 font-semibold">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              <span>Instant Access</span>
            </div>
            <div className="flex items-center gap-2 text-gray-900 sm:text-gray-600 font-semibold">
              <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              <span>30-Day Guarantee</span>
            </div>
            <div className="flex items-center gap-2 text-gray-900 sm:text-gray-600 font-semibold">
              <Award className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              <span>Lifetime Updates</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator - reduced spacing */}
      <div className="absolute bottom-2 sm:bottom-4 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="w-6 h-6 sm:w-8 sm:h-8 text-primary/60" />
      </div>
    </section>
  );
};

export default Hero;
