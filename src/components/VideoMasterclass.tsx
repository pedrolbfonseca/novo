import React from 'react';
import { Play, Lock, Star, TrendingUp, Users, Package } from 'lucide-react';
import { Card } from './ui/card';
import torontoSection3 from '@/assets/toronto-downtown-skyline.jpg';
import CrumpledPaperBackground from '@/components/CrumpledPaperBackground';

const VideoMasterclass = () => {
  const modules = [
    {
      id: 1,
      title: "Foundation & Supplier Mastery",
      description: "Connect with top-tier suppliers using exclusive messaging codes that link to a 2+ year SuperBuy buyer group with special discounts. Find 100% correct products fast, ensure top quality, faster shipping, and run your business extraordinarily without delays or worries.",
      icon: Package,
      duration: "45 min",
      locked: true,
    },
    {
      id: 2,
      title: "Product Selection & Import Strategy",
      description: "Specialize in choosing the right products that sell effortlessly with zero customer doubts about authenticity. Learn exceptional quality selection, critical details beyond just finding suppliers, and exclusive comparisons nobody else provides - insights that would take years to discover alone.",
      icon: TrendingUp,
      duration: "52 min",
      locked: true,
    },
    {
      id: 3,
      title: "Marketplace Domination System",
      description: "Master marketplace reselling to sell easily in under a week. Exclusive private eBay techniques for 800-1500% profit margins. Learn to dominate and stand out with perfect product photos, titles, descriptions, and customer communication - everything that influences sales.",
      icon: Users,
      duration: "48 min",
      locked: true,
    },
    {
      id: 4,
      title: "Advanced Revenue Accelerator",
      description: "Exclusive strategies used by top performers. This module reveals methods that create significant competitive advantages in the reseller market.",
      icon: Star,
      duration: "35 min",
      locked: true,
    },
    {
      id: 5,
      title: "Elite Market Positioning",
      description: "Premium tactics to compete at the highest level. Learn the insider approaches that separate professional resellers from casual sellers.",
      icon: Lock,
      duration: "40 min",
      locked: true,
    },
  ];

  return (
    <section className="relative py-12 sm:py-24 px-4 overflow-hidden">
      <CrumpledPaperBackground variant="white" />
      
      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Coming Soon Notice */}
        <div className="mb-8 p-6 bg-gradient-to-r from-primary/10 to-primary/5 border-2 border-primary/30 rounded-xl shadow-lg">
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Lock className="w-6 h-6 text-primary animate-pulse" />
            <p className="text-lg font-bold text-gray-900">
              <span className="text-primary">COMING SOON:</span> All 5 Video Modules Will Be Released on November 25th, 2024
            </p>
            <Lock className="w-6 h-6 text-primary animate-pulse" />
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-16 space-y-6">
          <div className="inline-block">
            <div className="glass-effect rounded-full px-6 py-2 mb-4">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                Exclusive Video Training
              </span>
            </div>
          </div>
          
          <h2 className="text-section mb-6 font-black">
            <span className="text-primary red-glow">COMPLETE VIDEO</span><br />
            <span className="text-gray-900">MASTERCLASS</span>
          </h2>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-semibold">
            5 comprehensive modules designed to transform your reselling business with proven strategies, 
            direct supplier access, and insider techniques used by successful resellers.
          </p>

          <div className="flex flex-wrap justify-center gap-8 pt-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Play className="w-6 h-6 text-primary" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-gray-900">220+</div>
                <div className="text-sm text-gray-600 font-medium">Minutes of Content</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Star className="w-6 h-6 text-primary" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-gray-900">5</div>
                <div className="text-sm text-gray-600 font-medium">Expert Modules</div>
              </div>
            </div>
          </div>
        </div>

        {/* Modules Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {modules.map((module, index) => {
            const Icon = module.icon;
            return (
              <Card
                key={module.id}
                className="group relative premium-card border-2 border-gray-100 hover:border-primary/50 transition-all duration-500 overflow-hidden"
              >
                {/* Card glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/5 transition-all duration-500" />
                
                {/* Content */}
                <div className="relative p-6 space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-primary to-primary/80 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-3xl font-bold text-gray-300">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-black text-gray-900 group-hover:text-primary transition-colors duration-300">
                    {module.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed font-medium">
                    {module.description}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <span className="text-sm text-gray-600 font-medium flex items-center gap-2">
                      <Play className="w-4 h-4" />
                      {module.duration}
                    </span>
                    <div className="flex flex-col items-end gap-1">
                      <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full">
                        <Lock className="w-4 h-4 text-primary" />
                        <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                          Locked
                        </span>
                      </div>
                      <span className="text-xs text-gray-500 font-medium">Release: Nov 25</span>
                    </div>
                  </div>
                </div>

                {/* Shimmer effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <Card className="inline-block premium-card border-2 border-gray-100 p-8">
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2 text-primary">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <p className="text-lg font-semibold text-gray-900">
                All 5 modules included in your complete package
              </p>
              <p className="text-sm text-gray-600 max-w-2xl font-medium">
                Lifetime access to all training materials, updates, and support resources
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default VideoMasterclass;