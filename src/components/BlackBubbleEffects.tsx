
import React from 'react';

const BlackBubbleEffects = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Large animated bubbles with enhanced effects - positioned to avoid header */}
      <div className="absolute top-20 left-10 w-40 h-40 bg-black/15 rounded-full animate-[float_4s_ease-in-out_infinite]">
        <div className="w-full h-full bg-gradient-to-br from-black/20 to-transparent rounded-full animate-[pulse_3s_ease-in-out_infinite]"></div>
      </div>
      
      <div className="absolute top-40 right-16 w-32 h-32 bg-black/20 rounded-full animate-[float_3.5s_ease-in-out_infinite_0.5s]">
        <div className="w-full h-full bg-gradient-to-br from-black/25 to-transparent rounded-full animate-[pulse_2.5s_ease-in-out_infinite]"></div>
      </div>
      
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-black/12 rounded-full animate-[float_5s_ease-in-out_infinite_1s]">
        <div className="w-full h-full bg-gradient-to-br from-black/18 to-transparent rounded-full animate-[pulse_4s_ease-in-out_infinite]"></div>
      </div>
      
      <div className="absolute bottom-40 right-10 w-36 h-36 bg-black/18 rounded-full animate-[float_3.8s_ease-in-out_infinite_1.5s]">
        <div className="w-full h-full bg-gradient-to-br from-black/22 to-transparent rounded-full animate-[pulse_3.2s_ease-in-out_infinite]"></div>
      </div>
      
      <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-black/25 rounded-full animate-[float_2.8s_ease-in-out_infinite_0.8s]">
        <div className="w-full h-full bg-gradient-to-br from-black/30 to-transparent rounded-full animate-[pulse_2.2s_ease-in-out_infinite]"></div>
      </div>
      
      <div className="absolute top-1/3 right-1/4 w-28 h-28 bg-black/16 rounded-full animate-[float_3.3s_ease-in-out_infinite_0.3s]">
        <div className="w-full h-full bg-gradient-to-br from-black/20 to-transparent rounded-full animate-[pulse_2.8s_ease-in-out_infinite]"></div>
      </div>
      
      {/* Medium bubbles with floating animation - positioned below header */}
      <div className="absolute top-3/4 left-1/2 w-20 h-20 bg-black/20 rounded-full animate-[float_2.5s_ease-in-out_infinite_1.2s]">
        <div className="w-full h-full bg-gradient-to-br from-black/25 to-transparent rounded-full"></div>
      </div>
      <div className="absolute top-2/3 left-3/4 w-44 h-44 bg-black/10 rounded-full animate-[float_4.2s_ease-in-out_infinite_0.7s]">
        <div className="w-full h-full bg-gradient-to-br from-black/15 to-transparent rounded-full animate-[pulse_3.5s_ease-in-out_infinite]"></div>
      </div>
      
      {/* Small floating bubbles with various animations - avoid top area on mobile */}
      <div className="absolute top-0 left-0 w-full h-full">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-[float_3s_ease-in-out_infinite]"
            style={{
              width: `${12 + (i * 2)}px`,
              height: `${12 + (i * 2)}px`,
              left: `${(i * 7) % 95 + 2}%`,
              top: `${Math.max(15, (i * 11) % 85 + 5)}%`, // Ensure bubbles start below header area
              background: `radial-gradient(circle, rgba(0,0,0,${0.1 + (i % 3) * 0.05}) 0%, transparent 70%)`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${2.5 + (i % 4) * 0.8}s`,
            }}
          >
            <div
              className="w-full h-full rounded-full animate-[pulse_2s_ease-in-out_infinite]"
              style={{
                background: `radial-gradient(circle, rgba(0,0,0,${0.15 + (i % 2) * 0.1}) 0%, transparent 60%)`,
                animationDelay: `${i * 0.2}s`,
              }}
            ></div>
          </div>
        ))}
      </div>
      
      {/* Gradient overlay bubbles for depth - positioned to avoid header */}
      <div className="absolute top-1/4 right-1/3 w-56 h-56 bg-gradient-to-br from-black/8 to-transparent rounded-full animate-[float_6s_ease-in-out_infinite_2s] opacity-60"></div>
      <div className="absolute bottom-1/4 left-1/5 w-64 h-64 bg-gradient-to-tl from-black/6 to-transparent rounded-full animate-[float_7s_ease-in-out_infinite_1.8s] opacity-50"></div>
      
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes float {
            0%, 100% {
              transform: translateY(0px) scale(1);
              opacity: 0.7;
            }
            25% {
              transform: translateY(-10px) scale(1.05);
              opacity: 0.9;
            }
            50% {
              transform: translateY(-20px) scale(1.1);
              opacity: 0.5;
            }
            75% {
              transform: translateY(-10px) scale(1.05);
              opacity: 0.8;
            }
          }
          
          @keyframes pulse {
            0%, 100% {
              transform: scale(1);
              opacity: 0.6;
            }
            50% {
              transform: scale(1.2);
              opacity: 0.3;
            }
          }
        `
      }} />
    </div>
  );
};

export default BlackBubbleEffects;
