import React from 'react';
import { Shield, Star, TrendingUp, Clock, Award, Zap, Users } from 'lucide-react';
import torontoSuppliers from '@/assets/toronto-harbourfront.jpg';
import CrumpledPaperBackground from '@/components/CrumpledPaperBackground';

const SuppliersSection = () => {
  const features = [
    { icon: Shield, text: "120+ Verified Suppliers (China/USA/Canada)", color: "from-primary to-red-600" },
    { icon: Zap, text: "Complete Business Mastery - Stay Ahead of Competition", color: "from-primary to-red-700" },
    { icon: TrendingUp, text: "Profit Margins Up to 1500% - Sell Right & Choose Winning Products", color: "from-red-600 to-primary" }
  ];

  return (
    <section className="relative py-12 sm:py-24 overflow-hidden">
      <CrumpledPaperBackground variant="white" />

      <div className="relative z-10 container mx-auto px-4 max-w-5xl">
        <div className="space-y-8">
          <div className="space-y-4 text-center">
            <div className="relative">
              <h2 className="text-section leading-tight font-black">
                <span className="text-primary red-glow">VERIFIED TORONTO</span><br />
                <span className="text-gray-900">SUPPLIER DATABASE</span>
              </h2>
            </div>
              
            <div className="premium-card p-6 rounded-xl max-w-4xl mx-auto">
              <p className="text-lg sm:text-xl text-gray-900 leading-relaxed mb-4 text-center font-semibold">
                <strong className="text-primary">Complete Reselling System:</strong> Master every aspect of the business - from sourcing to selling. Learn how to choose winning products (avoid fake Instagram waves!), import correctly, sell on every platform (eBay, Marketplace, Kijiji), create perfect listings with titles and photos, and communicate with customers for maximum conversions.
              </p>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed text-center font-medium">
                Access 120+ verified suppliers (95% China + 5% USA/Canada) with up to 1500% profit margins. <strong className="text-primary">Don't fall for fake trends!</strong> Many people post old waves on Instagram while selling different products. We reveal the real strategies and current winning products. Everything influences your sales - product selection, photography, titles, descriptions, and customer communication. We teach it all.
              </p>
            </div>
          </div>

          <div className="space-y-4 max-w-3xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/30 to-primary/10 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                
                <div className="relative premium-card p-5 rounded-xl border-2 border-gray-100 group-hover:border-primary/40 transition-all duration-500 hover-scale-slow flex items-center gap-4">
                  <div className="bg-gradient-to-r from-primary to-primary/80 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-500">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-gray-900 font-semibold text-base sm:text-lg group-hover:text-primary transition-colors duration-500">{feature.text}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="relative mt-8 max-w-3xl mx-auto">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-primary/10 rounded-2xl blur opacity-30 animate-button-pulse-slow"></div>
            <div className="relative premium-card p-6 rounded-2xl border-2 border-gray-100 shadow-xl">
              <div className="flex items-center justify-center mb-4">
                <Award className="w-8 h-8 text-primary mr-3" />
                <h3 className="text-xl font-bold text-primary">TORONTO RESELLING EXPERT</h3>
              </div>
              <p className="text-center text-gray-900 mb-3 font-semibold">
                Created by a Toronto reselling authority with proven track record. Multiple students have already generated significant income using these exact suppliers and strategies.
              </p>
              <p className="text-center text-gray-600 text-sm font-medium">
                All suppliers rigorously tested for quality, reliability and delivery speed before inclusion.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Premium Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-6 text-center">
          {[
            { number: "120+", label: "Verified Suppliers", icon: Shield },
            { number: "26", label: "Active Members", icon: Users },
            { number: "1500%", label: "Max Profit Potential", icon: TrendingUp }
          ].map((stat, index) => (
            <div key={index} className="group relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/30 to-primary/10 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
              
              <div className="relative premium-card p-4 rounded-2xl border-2 border-gray-100 group-hover:border-primary/50 transition-all duration-500 hover-scale-slow">
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-2 transition-transform duration-500" />
                <h4 className="text-2xl sm:text-3xl font-bold text-primary group-hover:text-gray-900 transition-colors duration-500">{stat.number}</h4>
                <p className="text-gray-900 text-sm sm:text-base group-hover:text-primary transition-colors duration-500 font-semibold">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuppliersSection;
