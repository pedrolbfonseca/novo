
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Trophy } from 'lucide-react';

interface TimerAndPointsProps {
  timeLeft: number;
  points: number;
  showTimer: boolean;
}

const TimerAndPoints = ({ timeLeft, points, showTimer }: TimerAndPointsProps) => {
  const formatTime = (seconds: number) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (days > 0) {
      return `${days}d ${hours}h ${mins.toString().padStart(2, '0')}m ${secs.toString().padStart(2, '0')}s`;
    } else if (hours > 0) {
      return `${hours}h ${mins.toString().padStart(2, '0')}m ${secs.toString().padStart(2, '0')}s`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="text-center mb-8">
      {showTimer && (
        <>
          <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full text-xl font-bold animate-blink-red-white">
            ⏰ OFFER EXPIRES IN: {formatTime(timeLeft)}
          </div>
        </>
      )}
      {!showTimer && (
        <div className="flex flex-col items-center gap-4">
          <Badge variant="secondary" className="text-lg px-4 py-2 bg-black text-yellow-400 animate-pulse">
            <Trophy className="w-5 h-5 mr-2" />
            {points} POINTS
          </Badge>
        </div>
      )}
    </div>
  );
};

export default TimerAndPoints;
