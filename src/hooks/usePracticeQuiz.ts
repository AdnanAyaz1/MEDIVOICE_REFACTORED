'use client';

import { useState, useCallback } from 'react';
import { QUIZ_QUESTIONS, QUIZ_RECOMMENDATIONS } from '@/constants';

export function usePracticeQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = useCallback((label: string) => {
    const newAnswers = [...answers, label];
    setAnswers(newAnswers);

    if (step < QUIZ_QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setShowResult(true);
    }
  }, [step, answers]);

  const restart = useCallback(() => {
    setStep(0);
    setAnswers([]);
    setShowResult(false);
  }, []);

  const recommendedIndex = answers[2]?.includes('Missed') ? 0 : answers[2]?.includes('after-hours') || answers[2]?.includes('After') ? 1 : 2;
  const recommended = QUIZ_RECOMMENDATIONS[recommendedIndex];

  return { step, answers, showResult, handleAnswer, restart, recommended };
}


