
import React from 'react';

const VictoryEffects = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Confetti particles */}
      <div className="absolute top-0 left-1/4 w-3 h-3 bg-yellow-400 animate-bounce" style={{ animationDelay: '0s', animationDuration: '2s' }}></div>
      <div className="absolute top-10 left-1/3 w-2 h-2 bg-red-500 animate-bounce" style={{ animationDelay: '0.3s', animationDuration: '1.8s' }}></div>
      <div className="absolute top-5 right-1/4 w-4 h-4 bg-blue-500 animate-bounce" style={{ animationDelay: '0.6s', animationDuration: '2.2s' }}></div>
      <div className="absolute top-16 right-1/3 w-3 h-3 bg-green-500 animate-bounce" style={{ animationDelay: '0.9s', animationDuration: '1.9s' }}></div>
      
      {/* Explosion effects */}
      <div className="absolute top-1/4 left-1/4 w-16 h-16 bg-yellow-300 rounded-full opacity-20 animate-ping" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-orange-400 rounded-full opacity-15 animate-ping" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-1/3 left-1/3 w-12 h-12 bg-red-400 rounded-full opacity-25 animate-ping" style={{ animationDelay: '1.5s' }}></div>
      
      {/* Star burst effects */}
      <div className="absolute top-20 left-1/2 transform -translate-x-1/2">
        <div className="w-8 h-8 relative">
          <div className="absolute inset-0 bg-yellow-400 transform rotate-45 animate-spin" style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' }}></div>
        </div>
      </div>
      
      <div className="absolute bottom-32 right-16">
        <div className="w-6 h-6 relative">
          <div className="absolute inset-0 bg-blue-400 transform rotate-45 animate-spin" style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)', animationDelay: '0.7s' }}></div>
        </div>
      </div>
      
      {/* Trophy sparkles */}
      <div className="absolute top-8 left-12 text-yellow-400 text-2xl animate-pulse">✨</div>
      <div className="absolute top-32 right-8 text-yellow-400 text-xl animate-pulse" style={{ animationDelay: '0.5s' }}>⭐</div>
      <div className="absolute bottom-20 left-8 text-yellow-400 text-3xl animate-pulse" style={{ animationDelay: '1s' }}>🎉</div>
      <div className="absolute bottom-40 right-20 text-yellow-400 text-2xl animate-pulse" style={{ animationDelay: '1.5s' }}>🏆</div>
      
      {/* Floating celebration text */}
      <div className="absolute top-1/2 left-8 transform -translate-y-1/2 text-black font-bold text-lg opacity-30 animate-bounce" style={{ animationDelay: '2s' }}>
        PARABÉNS!
      </div>
      <div className="absolute top-1/3 right-8 text-black font-bold text-lg opacity-30 animate-bounce" style={{ animationDelay: '2.5s' }}>
        VIP!
      </div>
      
      {/* Moving particles */}
      <div className="absolute top-0 left-0 w-full h-full">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 bg-gradient-to-r ${
              i % 4 === 0 ? 'from-yellow-400 to-orange-400' :
              i % 4 === 1 ? 'from-red-400 to-pink-400' :
              i % 4 === 2 ? 'from-blue-400 to-purple-400' :
              'from-green-400 to-teal-400'
            } rounded-full animate-bounce`}
            style={{
              left: `${(i * 7) % 90 + 5}%`,
              top: `${(i * 11) % 80 + 10}%`,
              animationDelay: `${i * 0.2}s`,
              animationDuration: `${1.5 + (i % 3) * 0.5}s`
            }}
          ></div>
        ))}
      </div>
      
      {/* Success ribbons */}
      <div className="absolute top-4 left-4 w-32 h-2 bg-gradient-to-r from-yellow-400 to-orange-400 opacity-40 transform rotate-12 animate-pulse"></div>
      <div className="absolute bottom-8 right-4 w-24 h-2 bg-gradient-to-r from-green-400 to-blue-400 opacity-40 transform -rotate-12 animate-pulse" style={{ animationDelay: '1s' }}></div>
    </div>
  );
};

export default VictoryEffects;
