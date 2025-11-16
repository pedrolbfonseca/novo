
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface Challenge {
  question: string;
  options: string[];
  points: number;
}

interface ChallengeCardProps {
  challenge: Challenge;
  currentStep: number;
  totalSteps: number;
  onAnswer: (answer: string, points: number) => void;
}

const ChallengeCard = ({ challenge, currentStep, totalSteps, onAnswer }: ChallengeCardProps) => {
  const handleOptionClick = (option: string, points: number) => {
    // Remove focus from the clicked button to prevent state persistence
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    onAnswer(option, points);
  };

  return (
    <Card className="bg-gradient-to-br from-yellow-200 via-white to-yellow-100 border-4 border-black p-3 sm:p-4 md:p-6 lg:p-8 shadow-2xl relative overflow-hidden max-w-4xl mx-auto">
      {/* Card Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-4 right-4 w-8 h-8 bg-black opacity-5 rounded-full"></div>
        <div className="absolute bottom-4 left-4 w-12 h-12 bg-yellow-400 opacity-10 rounded-full"></div>
      </div>

      <div className="text-center mb-4 sm:mb-6 md:mb-8 relative z-10">
        <h2 className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-bold mb-2 sm:mb-3 md:mb-4 text-black bg-yellow-400 inline-block px-2 sm:px-3 md:px-4 lg:px-6 py-1 sm:py-2 md:py-3 rounded-lg border-2 border-black">
          CHALLENGE {currentStep + 1} OF {totalSteps}
        </h2>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-black font-medium mt-2 sm:mt-3 md:mt-4 leading-relaxed px-2">
          {challenge.question}
        </p>
      </div>

      <div className="grid gap-2 sm:gap-3 md:gap-4 relative z-10">
        {challenge.options.map((option, index) => (
          <Button
            key={`challenge-${currentStep}-option-${index}-${option.slice(0, 10)}`}
            variant="outline"
            className="w-full p-3 sm:p-4 md:p-5 lg:p-6 text-left border-3 border-black bg-white text-black hover:bg-yellow-400 hover:text-black hover:border-black focus:bg-white focus:text-black active:bg-white active:text-black transition-all duration-200 text-xs sm:text-sm md:text-base lg:text-lg font-medium shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 min-h-[60px] sm:min-h-[70px] md:min-h-[80px] touch-manipulation"
            onClick={() => handleOptionClick(option, challenge.points)}
          >
            <div className="flex items-center justify-between w-full gap-2 sm:gap-3">
              <span className="flex-1 text-left leading-tight break-words hyphens-auto">
                {option}
              </span>
              <div className="relative w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-br from-yellow-300 to-yellow-500 text-black rounded-full flex items-center justify-center text-xs sm:text-sm font-extrabold border-3 border-black flex-shrink-0 shadow-lg animate-pulse">
                <div className="absolute inset-0 bg-yellow-400 rounded-full animate-ping opacity-75"></div>
                <span className="relative z-10 drop-shadow-sm">+{challenge.points}</span>
                <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-yellow-300 rounded-full border border-black"></div>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </Card>
  );
};

export default ChallengeCard;
