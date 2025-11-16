import React from 'react';
import { Shield, Crown, Lock, CheckCircle, AlertCircle, Star, Zap } from 'lucide-react';
import torontoSection1 from '@/assets/toronto-section-1.jpg';

const ExclusiveReveal = () => {
  return (
    <section className="relative py-24 bg-black overflow-hidden">
      {/* Toronto Background Image */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${torontoSection1})`,
            filter: 'brightness(0.3)'
          }}
        />
        {/* Dark overlay with red tint */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-red-950/50 to-black/70"></div>
      </div>

      {/* Premium red background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float-elegant"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-red-700/15 rounded-full blur-3xl animate-float-elegant" style={{ animationDelay: '2s' }}></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(220,38,38,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(220,38,38,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 max-w-6xl">
        {/* Header Badge */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 glass-effect px-8 py-4 rounded-full mb-8 border-2 border-primary/50">
            <Crown className="w-6 h-6 text-primary animate-pulse" />
            <span className="text-lg font-bold text-primary">MARKET EXCLUSIVE</span>
            <Crown className="w-6 h-6 text-primary animate-pulse" />
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-6 font-black leading-tight px-2">
            <span className="text-primary red-glow">THE MOST COMPLETE</span><br />
            <span className="text-foreground">DIGITAL PACKAGE EVER RELEASED</span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed px-4">
            The first and only digital guide with <span className="text-primary font-bold">REAL supplier contacts</span> that top resellers use but never share
          </p>
        </div>

        {/* Main Content Card */}
        <div className="relative max-w-5xl mx-auto mb-16 px-2">
          {/* Glowing border */}
          <div className="absolute -inset-1 bg-gradient-to-r from-primary via-red-700 to-primary rounded-3xl blur-xl opacity-50 animate-gold-pulse"></div>
          
          <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 p-4 sm:p-6 md:p-8 lg:p-12 rounded-2xl sm:rounded-3xl border-2 border-primary/30">
            {/* Lock Icon with Animation */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl animate-pulse"></div>
                <div className="relative bg-gradient-to-r from-primary to-primary/80 p-6 rounded-full">
                  <Lock className="w-16 h-16 text-black" />
                </div>
              </div>
            </div>

            {/* Main Message */}
            <div className="text-center mb-8 sm:mb-12">
              <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-4 sm:mb-6 leading-tight px-2">
                🔓 THE SECRET THE BIG PLAYERS <span className="text-primary">NEVER SHARE</span>
              </h3>
              
              <div className="glass-effect p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl border-2 border-primary/30 mb-6 sm:mb-8">
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-foreground leading-relaxed mb-3 sm:mb-4">
                  For years, top Toronto resellers have been using the <span className="text-primary font-bold">same exclusive suppliers</span> to build 5-6 figure monthly businesses...
                </p>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-foreground leading-relaxed mb-3 sm:mb-4">
                  They <span className="text-red-400 font-bold">NEVER share</span> these contacts - even if you pay them thousands of dollars.
                </p>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-primary font-bold leading-relaxed">
                  Until NOW. I'm revealing EVERYTHING in this complete digital package.
                </p>
              </div>
            </div>

            {/* Key Differentiators Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-red-500/50 to-red-600/50 rounded-xl blur opacity-30"></div>
                <div className="relative bg-gradient-to-br from-red-950/50 to-red-900/50 p-6 rounded-xl border-2 border-red-500/30">
                  <div className="flex items-start gap-4 mb-4">
                    <AlertCircle className="w-8 h-8 text-red-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="text-xl font-bold text-red-400 mb-2">❌ OTHER "GURUS":</h4>
                      <ul className="space-y-2 text-foreground">
                        <li className="flex items-start gap-2">
                          <span className="text-red-400">•</span>
                          <span>Incomplete supplier lists</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-red-400">•</span>
                          <span>Generic AliExpress links anyone can find</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-red-400">•</span>
                          <span>No real sales strategies</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-red-400">•</span>
                          <span>Charge $500-$1000+ for basic info</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500/50 to-emerald-500/50 rounded-xl blur opacity-30"></div>
                <div className="relative bg-gradient-to-br from-green-950/50 to-emerald-900/50 p-6 rounded-xl border-2 border-green-500/30">
                  <div className="flex items-start gap-4 mb-4">
                    <CheckCircle className="w-8 h-8 text-green-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="text-xl font-bold text-green-400 mb-2">✅ THIS PACKAGE:</h4>
                      <ul className="space-y-2 text-foreground">
                        <li className="flex items-start gap-2">
                          <span className="text-green-400">•</span>
                          <span className="font-bold">120+ REAL verified supplier contacts</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-green-400">•</span>
                          <span className="font-bold">Exact suppliers top players use</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-green-400">•</span>
                          <span className="font-bold">Complete eBay/Marketplace strategies</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-green-400">•</span>
                          <span className="font-bold">Only CAD $49.97 - Complete system</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Statement */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-red-700 rounded-2xl blur opacity-30"></div>
              <div className="relative bg-gradient-to-r from-primary/20 to-red-700/20 p-8 rounded-2xl border-2 border-primary/50">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <Star className="w-8 h-8 text-primary" />
                  <h4 className="text-2xl md:text-3xl font-black text-primary text-center">
                    MARKET FIRST RELEASE
                  </h4>
                  <Star className="w-8 h-8 text-primary" />
                </div>
                <p className="text-lg md:text-xl text-center text-foreground leading-relaxed">
                  <span className="font-bold">Nobody across North America</span> has ever dropped a package this complete with real supplier contacts used by top professional resellers. This is your <span className="text-primary font-bold">one shot</span> to access what others pay consultants $500-$1000+ for way less complete info.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="glass-effect p-6 rounded-xl text-center border-2 border-primary/30 hover:border-primary/50 transition-all duration-300">
            <Shield className="w-12 h-12 text-primary mx-auto mb-3" />
            <h5 className="font-bold text-foreground mb-2">VERIFIED SUPPLIERS</h5>
            <p className="text-sm text-muted-foreground">Every contact tested and verified for quality, pricing and delivery</p>
          </div>
          
          <div className="glass-effect p-6 rounded-xl text-center border-2 border-primary/30 hover:border-primary/50 transition-all duration-300">
            <Zap className="w-12 h-12 text-primary mx-auto mb-3" />
            <h5 className="font-bold text-foreground mb-2">PROVEN STRATEGIES</h5>
            <p className="text-sm text-muted-foreground">Real methods used to generate consistent high-profit sales</p>
          </div>
          
          <div className="glass-effect p-6 rounded-xl text-center border-2 border-primary/30 hover:border-primary/50 transition-all duration-300">
            <Crown className="w-12 h-12 text-primary mx-auto mb-3" />
            <h5 className="font-bold text-foreground mb-2">TORONTO EXPERT</h5>
            <p className="text-sm text-muted-foreground">Created by established Toronto reselling authority with proven results</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExclusiveReveal;