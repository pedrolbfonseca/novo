import React from 'react';
import { CheckCircle, Package, Users, Zap, Clock, Shield, Award, Target, Crown, Star, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import torontoSection2 from '@/assets/toronto-scarborough-bluffs.jpg';
import CrumpledPaperBackground from '@/components/CrumpledPaperBackground';

const Benefits = () => {
  const benefits = [
    {
      icon: Package,
      title: "120+ Verified Suppliers (China/USA/Canada)",
      description: "Complete contact list (95% Chinese + 5% American/Canadian suppliers). Direct access to the same factories top resellers use. Premium quality products delivered in 7-10 days to Canada.",
      highlight: "EXCLUSIVE",
      color: "from-primary/20 to-primary/10"
    },
    {
      icon: Target,
      title: 'Proven Sales Strategies',
      description: 'Step-by-step guide to sell on eBay, Marketplace and other platforms. Learn how to price, list and sell fast with high margins.',
      highlight: 'PROVEN',
      color: 'from-green-500/20 to-green-500/10'
    },
    {
      icon: Zap,
      title: "Up to 1500% Profit Margins",
      description: "Access wholesale factory prices and learn pricing strategies for exceptional margins. Premium products with receipts, original boxes, dust bags and all accessories included - top quality guaranteed.",
      highlight: "HIGH MARGINS",
      color: "from-red-600/20 to-red-700/10"
    },
    {
      icon: Users,
      title: 'Active Reseller Community',
      description: 'VIP Telegram group with 50+ active resellers sharing opportunities, tips and new suppliers daily. Network with successful sellers.',
      highlight: 'VIP',
      color: 'from-purple-500/20 to-purple-500/10'
    },
    {
      icon: Shield,
      title: "Premium Quality Products",
      description: "Luxury Bag Suppliers, Sneakers & Clothing - Premium Level Factories. All products come with receipts, original packaging, dust bags, and complete accessories. Authentic quality items that sell fast - typically within days. Perfect for building long-term customer trust.",
      highlight: "TOP QUALITY",
      color: "from-red-500/20 to-red-500/10"
    },
    {
      icon: Award,
      title: 'Complete Digital Package',
      description: 'Instant digital delivery via email. Supplier contacts + sales strategies + community access. Everything you need to start immediately.',
      highlight: 'COMPLETE',
      color: 'from-orange-500/20 to-orange-500/10'
    },
    {
      icon: Play,
      title: '5-Module Video Masterclass',
      description: '220+ minutes of exclusive training content. Learn supplier communication, product selection, import strategies, and marketplace domination from experienced resellers.',
      highlight: 'EXCLUSIVE',
      color: 'from-pink-500/20 to-pink-500/10'
    }
  ];

  return (
    <section className="relative py-12 sm:py-20 overflow-hidden">
      <CrumpledPaperBackground variant="snow" />

      <div className="relative z-10 container mx-auto px-4 max-w-7xl">
        {/* Section header */}
        <div className="text-center mb-8 sm:mb-16">
          <div className="inline-flex items-center gap-2 glass-effect px-6 py-3 rounded-full mb-4 sm:mb-6">
            <Star className="w-5 h-5 text-primary" />
            <span className="text-sm font-semibold text-primary">WORLD-CLASS VALUE</span>
          </div>
          
          <h2 className="text-section mb-6 font-black text-gray-900">
            <span className="text-primary">WHAT'S INCLUDED</span><br />
            <span>IN THIS DIGITAL GUIDE</span>
          </h2>
          
          <p className="text-xl text-gray-900 sm:text-gray-600 max-w-3xl mx-auto leading-relaxed font-semibold">
            Complete digital package: 120+ verified supplier contacts (95% China + 5% USA/Canada) with 7-10 days delivery + proven sales strategies for eBay, Marketplace and more. Premium products with up to 1500% margins.
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-20">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="group relative animate-scale-in-premium"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Glowing border effect */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${benefit.color} rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500`}></div>
              
              <div className="relative premium-card p-8 rounded-2xl hover:shadow-2xl transition-all duration-500 hover-scale-slow min-h-[360px] flex flex-col border-2 border-gray-100">
                {/* Highlight badge */}
                <div className="absolute -top-3 -right-3 bg-gradient-to-r from-primary to-primary/80 text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg">
                  {benefit.highlight}
                </div>

                {/* Icon */}
                <div className="bg-gradient-to-r from-primary to-primary/90 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-black mb-4 text-gray-900 group-hover:text-primary transition-colors duration-300">
                  {benefit.title}
                </h3>
                
                <p className="text-gray-900 sm:text-gray-600 leading-relaxed group-hover:text-gray-900 transition-colors duration-300 flex-1 font-medium">
                  {benefit.description}
                </p>
                
                {/* Decorative elements */}
                {index % 2 === 0 && (
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary rounded-full animate-ping"></div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Benefits;