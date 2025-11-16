import React from 'react';
import { Star, Users, DollarSign, TrendingUp, MessageCircle, Zap, Eye, Lock, Crown, Gem, CheckCircle, Target, Package } from 'lucide-react';
import torontoHero from '@/assets/toronto-cn-tower-new.jpg';

const SocialProof = () => {
  const stats = [
    { icon: Users, number: '50+', label: 'Community Members', color: 'from-yellow-400 to-yellow-500' },
    { icon: Package, number: '120+', label: 'Verified Suppliers', color: 'from-yellow-500 to-yellow-600' },
    { icon: TrendingUp, number: '5-8', label: 'Days Delivery', color: 'from-yellow-400 to-yellow-600' },
    { icon: MessageCircle, number: '24/7', label: 'Community Support', color: 'from-yellow-500 to-yellow-400' }
  ];


  return (
    <section className="relative py-24 bg-black overflow-hidden">
      {/* Toronto Background Image */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${torontoHero})`,
            filter: 'brightness(0.3)'
          }}
        />
        {/* Dark overlay with red tint */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-red-950/50 to-black/85"></div>
      </div>
      
      {/* Red bubble effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-20 w-80 h-80 bg-red-600/10 rounded-full blur-3xl animate-float-elegant"></div>
        <div className="absolute bottom-1/4 right-20 w-96 h-96 bg-red-500/8 rounded-full blur-3xl animate-float-elegant" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-radial from-red-600/10 to-transparent rounded-full animate-pulse"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(220,38,38,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(220,38,38,0.02)_1px,transparent_1px)] bg-[size:80px_80px]"></div>
      </div>
      
      {/* Fade in do topo */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black to-transparent z-10"></div>
      {/* Fade out no fundo */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-10"></div>

      <div className="relative z-10 container mx-auto px-4 max-w-7xl">
        {/* Success stats section */}

      </div>

      {/* Hollywood-style background effects */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes glow {
            0%, 100% {
              text-shadow: 0 0 20px rgba(250, 204, 21, 0.5), 0 0 30px rgba(250, 204, 21, 0.3);
            }
            50% {
              text-shadow: 0 0 30px rgba(250, 204, 21, 0.8), 0 0 40px rgba(250, 204, 21, 0.5);
            }
          }
        `
      }} />
    </section>
  );
};

export default SocialProof;
