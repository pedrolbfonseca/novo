
import React from 'react';
import { Instagram, Shield, CheckCircle, Users, Clock, MessageCircle, Award, Star, Zap } from 'lucide-react';
import logo from '@/assets/logo-new.png';

const Footer = () => {
  return (
    <footer className="relative py-24 bg-gray-50 overflow-hidden border-t border-gray-200">
      {/* Minimal effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Description - Updated with logo styling */}
          <div className="md:col-span-2">
            <img 
              src={logo} 
              alt="The Reseller Club" 
              className="h-16 w-auto mb-6 hover:scale-105 transition-transform duration-300"
            />
            <p className="text-gray-600 font-semibold leading-relaxed text-lg mb-6">
              Complete system to import from China and generate <strong className="text-primary">CAD $5K-15K monthly</strong> in the Canadian market with our proven reseller method.
            </p>
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-primary/10 rounded-2xl blur opacity-30"></div>
              <div className="relative premium-card p-4 rounded-2xl border-2 border-gray-100">
                <h4 className="font-bold mb-2 flex items-center gap-2 text-gray-900">
                  <Star className="w-5 h-5 text-primary" />
                  🎯 Join 50+ Successful Resellers!
                </h4>
                <p className="text-sm text-gray-600 font-medium">Start your profitable reselling journey today with <strong>5-8 days delivery</strong></p>
              </div>
            </div>
          </div>

          {/* Features & Benefits */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-gray-900 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-primary" />
              What You Get
            </h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-2 group">
                <CheckCircle className="w-4 h-4 text-primary mt-1 flex-shrink-0 transition-transform duration-500" />
                <span className="font-semibold group-hover:text-gray-900 transition-colors duration-500">120+ Verified Private Suppliers</span>
              </li>
              <li className="flex items-start gap-2 group">
                <CheckCircle className="w-4 h-4 text-primary mt-1 flex-shrink-0 transition-transform duration-500" />
                <span className="font-semibold group-hover:text-gray-900 transition-colors duration-500">Lifetime Updates Included</span>
              </li>
              <li className="flex items-start gap-2 group">
                <CheckCircle className="w-4 h-4 text-primary mt-1 flex-shrink-0 transition-transform duration-500" />
                <span className="font-semibold group-hover:text-gray-900 transition-colors duration-500">VIP Community Access</span>
              </li>
              <li className="flex items-start gap-2 group">
                <CheckCircle className="w-4 h-4 text-primary mt-1 flex-shrink-0 transition-transform duration-500" />
                <span className="font-semibold group-hover:text-gray-900 transition-colors duration-500">Instant Email Delivery</span>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-gray-900 flex items-center gap-2">
              <Users className="w-6 h-6 text-primary" />
              Contact & Support
            </h3>
            <div className="space-y-4">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-primary/10 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                <div className="relative premium-card p-4 rounded-xl border-2 border-gray-100 group-hover:border-primary/50 transition-all duration-500">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="font-bold text-gray-900">Support Hours</span>
                  </div>
                  <p className="text-gray-600 font-bold text-sm">9:00 AM - 8:00 PM (EST)</p>
                </div>
              </div>
              
              <a 
                href="https://www.instagram.com/theresellerclub_?igsh=MTV1NnBodTk4M25nYw%3D%3D&utm_source=qr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group relative block"
                aria-label="Follow The Resellers Club on Instagram"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-primary/10 rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
                <div className="relative flex items-center gap-3 text-white hover:text-white transition-colors p-3 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary rounded-xl border-2 border-gray-100 hover:border-primary/50 hover-scale-slow duration-500">
                  <Instagram className="w-5 h-5" />
                  <span className="font-bold">@theresellerclub_</span>
                </div>
              </a>

              <a 
                href="https://wa.me/message/S6XOEGXKTZM4K1" 
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-primary/10 rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
                <div className="relative flex items-center gap-3 text-white hover:text-white transition-colors p-3 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary rounded-xl border-2 border-gray-100 hover:border-primary/50 hover-scale-slow duration-500">
                  <MessageCircle className="w-5 h-5" />
                  <span className="font-bold">WhatsApp Chat</span>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 pt-8">
          <div className="grid md:grid-cols-2 gap-6 items-center mb-8">
            <div>
              <p className="text-gray-600 font-semibold text-sm mb-2">
                © 2024 Reseller Club. All rights reserved.
              </p>
              <p className="text-gray-900 font-bold text-sm">
                🚀 Transform your financial future with proven reselling strategies!
              </p>
            </div>
            <div className="md:text-right space-y-3">
            </div>
          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
