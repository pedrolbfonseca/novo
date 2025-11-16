
import React from 'react';

const AnimatedBackground = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Light bubble 1 */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-200 opacity-20 rounded-full animate-pulse">
        <div className="w-full h-full bg-gradient-to-br from-yellow-100 to-yellow-300 rounded-full animate-bounce"></div>
      </div>
      
      {/* Light bubble 2 */}
      <div className="absolute top-32 right-16 w-24 h-24 bg-yellow-100 opacity-25 rounded-full animate-ping">
        <div className="w-full h-full bg-gradient-to-br from-white to-yellow-200 rounded-full"></div>
      </div>
      
      {/* Light bubble 3 */}
      <div className="absolute bottom-20 left-20 w-40 h-40 bg-white opacity-15 rounded-full animate-pulse">
        <div className="w-full h-full bg-gradient-to-br from-yellow-50 to-yellow-200 rounded-full animate-bounce"></div>
      </div>
      
      {/* Light bubble 4 */}
      <div className="absolute bottom-40 right-10 w-28 h-28 bg-yellow-200 opacity-30 rounded-full animate-bounce">
        <div className="w-full h-full bg-gradient-to-br from-yellow-100 to-white rounded-full animate-pulse"></div>
      </div>
      
      {/* Light bubble 5 */}
      <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-yellow-100 opacity-20 rounded-full animate-ping">
        <div className="w-full h-full bg-gradient-to-br from-white to-yellow-100 rounded-full"></div>
      </div>
      
      {/* Light bubble 6 */}
      <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-white opacity-25 rounded-full animate-pulse">
        <div className="w-full h-full bg-gradient-to-br from-yellow-50 to-yellow-150 rounded-full animate-bounce"></div>
      </div>
      
      {/* Additional floating bubbles */}
      <div className="absolute top-3/4 left-1/2 w-12 h-12 bg-yellow-100 opacity-20 rounded-full animate-ping"></div>
      <div className="absolute top-1/4 left-3/4 w-36 h-36 bg-yellow-50 opacity-15 rounded-full animate-pulse"></div>
    </div>
  );
};

export default AnimatedBackground;
