import React from 'react';

interface CrumpledPaperBackgroundProps {
  variant?: 'white' | 'snow' | 'light-gray';
}

const CrumpledPaperBackground = ({ variant = 'white' }: CrumpledPaperBackgroundProps) => {
  const bgColorClass = {
    'white': 'bg-white',
    'snow': 'bg-gray-50',
    'light-gray': 'bg-gray-100'
  }[variant];

  return (
    <div className={`absolute inset-0 ${bgColorClass} overflow-hidden`}>
      {/* Base paper texture */}
      <div className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 30%, rgba(0,0,0,0.03) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(0,0,0,0.04) 0%, transparent 50%),
            radial-gradient(circle at 40% 70%, rgba(0,0,0,0.02) 0%, transparent 50%),
            radial-gradient(circle at 90% 80%, rgba(0,0,0,0.03) 0%, transparent 50%),
            radial-gradient(circle at 10% 90%, rgba(0,0,0,0.02) 0%, transparent 50%),
            radial-gradient(circle at 60% 40%, rgba(0,0,0,0.025) 0%, transparent 50%),
            radial-gradient(circle at 30% 50%, rgba(0,0,0,0.035) 0%, transparent 50%),
            radial-gradient(circle at 70% 60%, rgba(0,0,0,0.028) 0%, transparent 50%)
          `
        }}
      />
      
      {/* Crumpled paper creases - lighter */}
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(135deg, transparent 25%, rgba(0,0,0,0.015) 25%, rgba(0,0,0,0.015) 50%, transparent 50%),
            linear-gradient(45deg, transparent 30%, rgba(0,0,0,0.01) 30%, rgba(0,0,0,0.01) 70%, transparent 70%)
          `,
          backgroundSize: '80px 80px, 120px 120px'
        }}
      />
      
      {/* Random crease lines */}
      <div className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `
            linear-gradient(23deg, transparent 48%, rgba(0,0,0,0.012) 49%, rgba(0,0,0,0.012) 51%, transparent 52%),
            linear-gradient(67deg, transparent 48%, rgba(0,0,0,0.01) 49%, rgba(0,0,0,0.01) 51%, transparent 52%),
            linear-gradient(157deg, transparent 48%, rgba(0,0,0,0.015) 49%, rgba(0,0,0,0.015) 51%, transparent 52%),
            linear-gradient(112deg, transparent 48%, rgba(0,0,0,0.008) 49%, rgba(0,0,0,0.008) 51%, transparent 52%)
          `,
          backgroundSize: '400px 400px, 350px 350px, 300px 300px, 450px 450px',
          backgroundPosition: '0 0, 100px 100px, 200px 50px, 50px 200px'
        }}
      />
      
      {/* Shadow spots for depth */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 15% 25%, rgba(0,0,0,0.08) 0%, transparent 40%),
            radial-gradient(ellipse at 85% 15%, rgba(0,0,0,0.06) 0%, transparent 40%),
            radial-gradient(ellipse at 45% 75%, rgba(0,0,0,0.07) 0%, transparent 40%),
            radial-gradient(ellipse at 75% 85%, rgba(0,0,0,0.05) 0%, transparent 40%),
            radial-gradient(ellipse at 25% 60%, rgba(0,0,0,0.06) 0%, transparent 40%)
          `
        }}
      />
      
      {/* Paper grain texture */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0,0,0,0.008) 2px,
            rgba(0,0,0,0.008) 4px
          )`
        }}
      />
    </div>
  );
};

export default CrumpledPaperBackground;
