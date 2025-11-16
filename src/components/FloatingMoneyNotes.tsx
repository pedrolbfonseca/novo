import React from 'react';
import money100USD from '@/assets/money-100-usd.png';
import money50USD from '@/assets/money-50-usd.png';
import money100CAD from '@/assets/money-100-cad.png';
import money20USD from '@/assets/money-20-usd.png';

const FloatingMoneyNotes = () => {
  const billImages = [money100USD, money50USD, money100CAD, money20USD];
  
  // Generate 20 floating money notes with random positions and animations
  const notes = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    image: billImages[Math.floor(Math.random() * billImages.length)],
    left: Math.random() * 100,
    delay: Math.random() * 15,
    duration: 15 + Math.random() * 10,
    rotation: -30 + Math.random() * 60,
    rotationSpeed: -180 + Math.random() * 360,
    horizontalDrift: -100 + Math.random() * 200,
    scale: 0.4 + Math.random() * 0.4,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {notes.map((note) => (
        <div
          key={note.id}
          className="absolute animate-float-money-realistic"
          style={{
            left: `${note.left}%`,
            top: '-15%',
            animationDelay: `${note.delay}s`,
            animationDuration: `${note.duration}s`,
            '--rotation-start': `${note.rotation}deg`,
            '--rotation-end': `${note.rotation + note.rotationSpeed}deg`,
            '--drift-x': `${note.horizontalDrift}px`,
            '--scale': note.scale,
          } as React.CSSProperties}
        >
          <img 
            src={note.image} 
            alt=""
            className="w-32 md:w-40 h-auto object-contain drop-shadow-2xl"
            style={{
              filter: 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.5))',
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default FloatingMoneyNotes;
