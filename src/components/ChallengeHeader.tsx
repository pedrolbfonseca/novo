
import React from 'react';

const ChallengeHeader = () => {
  return (
    <div className="text-center mb-8 sm:mb-10 md:mb-12">
      {/* Logo Section */}
      <div className="flex justify-center items-center mb-2 sm:mb-3 md:mb-4">
        <img 
          src="/lovable-uploads/d07b1e1a-bdcd-4d3e-bc31-0bd29fe1ae0f.png" 
          alt="Logo" 
          className="h-40 sm:h-50 md:h-60 lg:h-70 w-auto object-contain"
        />
      </div>
      
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold mb-4 sm:mb-5 md:mb-6 text-black leading-tight">
        🍁 Discover How We Generate CAD $10K-$50K Monthly Importing from China to Canada! 🇨🇳
      </h1>
      
      <div className="bg-red-600 text-white p-4 sm:p-6 rounded-lg mb-6 border-4 border-black shadow-xl">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-2">
          🔥 PROVEN SYSTEM THAT GENERATED OVER CAD $500K IN 2024
        </h2>
        <p className="text-sm sm:text-base md:text-lg">
          From Zero to 5-Figure Monthly Income in Less Than 6 Months
        </p>
      </div>
      
      <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-black max-w-4xl mx-auto leading-relaxed font-medium px-2">
        Take this quick assessment to discover which profitable product categories from China are perfect for the Canadian market. Whether you're a complete beginner or experienced importer, we'll show you the exact suppliers and strategies we use to generate consistent 5-figure monthly income.
      </p>
      
      <div className="mt-6 sm:mt-8 bg-yellow-200 border-4 border-black p-4 sm:p-6 rounded-lg">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div>
            <h3 className="font-bold text-lg sm:text-xl text-black">📦 500+</h3>
            <p className="text-sm sm:text-base text-black">Verified Suppliers</p>
          </div>
          <div>
            <h3 className="font-bold text-lg sm:text-xl text-black">💰 CAD $50K</h3>
            <p className="text-sm sm:text-base text-black">Highest Month</p>
          </div>
          <div>
            <h3 className="font-bold text-lg sm:text-xl text-black">🚀 95%</h3>
            <p className="text-sm sm:text-base text-black">Profit Margins</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChallengeHeader;
