
import { useState, useEffect } from 'react';
import { toast } from "@/hooks/use-toast";
import { challenges } from '@/data/ChallengeData';

export const useChallenge = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [points, setPoints] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [showFinalOffer, setShowFinalOffer] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes

  // Timer countdown
  useEffect(() => {
    if (timeLeft > 0 && showFinalOffer) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, showFinalOffer]);

  const handleAnswer = (answer: string, pointValue: number) => {
    setAnswers([...answers, answer]);
    setPoints(points + pointValue);
    
    const encouragements = [
      "Great choice! 🔥",
      "Excellent decision! 💪",
      "We're almost there! ⚡",
      "You're on the right track! 🎯"
    ];
    
    toast({
      title: encouragements[Math.floor(Math.random() * encouragements.length)],
      description: `+${pointValue} points added!`,
    });

    setTimeout(() => {
      if (currentStep < challenges.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        setShowFinalOffer(true);
      }
    }, 1500);
  };

  const handleSubmit = () => {
    toast({
      title: "🎉 CONGRATULATIONS, FUTURE MILLIONAIRE!",
      description: "Access granted! Get ready for total transformation!",
    });
    
    console.log({ answers, points });
  };

  return {
    currentStep,
    points,
    answers,
    email,
    name,
    showFinalOffer,
    timeLeft,
    setEmail,
    setName,
    handleAnswer,
    handleSubmit,
    challenges
  };
};
