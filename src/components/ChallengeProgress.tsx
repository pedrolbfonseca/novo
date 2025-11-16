
import React from 'react';
import { Progress } from '@/components/ui/progress';

interface ChallengeProgressProps {
  currentStep: number;
  totalSteps: number;
  showFinalOffer?: boolean;
}

const ChallengeProgress = ({ currentStep, totalSteps, showFinalOffer = false }: ChallengeProgressProps) => {
  let progressPercentage;
  
  if (showFinalOffer) {
    // Final page shows 100%
    progressPercentage = 100;
  } else if (currentStep === 3) {
    // Challenge 4 (index 3) shows 98%
    progressPercentage = 98;
  } else {
    // Normal calculation for other challenges
    progressPercentage = ((currentStep + 1) / totalSteps) * 100;
  }

  return (
    <div className="mb-8 w-full px-2">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-black">🎮 Challenge Progress</span>
        <span className="text-sm font-medium text-green-600">{Math.round(progressPercentage)}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-4">
        <div 
          className="h-full bg-green-500 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
    </div>
  );
};

export default ChallengeProgress;
