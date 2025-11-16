import React from 'react';

const PremiumBackground = () => {
  return (
    <>
      {/* Premium blood-red gradient orbs with elegant animations */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-red-600/25 via-primary/20 to-transparent rounded-full blur-3xl animate-float-elegant"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-gradient-to-r from-primary/25 via-red-700/20 to-transparent rounded-full blur-3xl animate-float-elegant" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-primary/12 to-transparent rounded-full animate-pulse-slow"></div>
        
        {/* Smaller accent orbs */}
        <div className="absolute top-10 right-1/3 w-64 h-64 bg-red-700/15 rounded-full blur-2xl animate-float-elegant" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-primary/15 rounded-full blur-2xl animate-float-elegant" style={{ animationDelay: '4s' }}></div>
        
        {/* Subtle diagonal lines overlay */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(220,38,38,0.08)_1px,transparent_1px),linear-gradient(-45deg,rgba(185,28,28,0.08)_1px,transparent_1px)] bg-[size:120px_120px]"></div>
        </div>
        
        {/* Radial gradient vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]"></div>
      </div>

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full animate-float-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>
    </>
  );
};

export default PremiumBackground;
