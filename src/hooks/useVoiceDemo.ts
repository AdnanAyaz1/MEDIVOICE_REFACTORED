'use client';

import { useState, useEffect, useCallback } from 'react';
import { CHAT_PAIRS } from '@/constants';

export function useVoiceDemo() {
  const [pairIndex, setPairIndex] = useState(0);
  const [phase, setPhase] = useState<'user' | 'ai' | 'idle'>('user');
  const [, setKey] = useState(0);

  const current = CHAT_PAIRS[pairIndex];

  const handleUserDone = useCallback(() => {
    setTimeout(() => setPhase('ai'), 400);
  }, []);

  const handleAiDone = useCallback(() => {
    setTimeout(() => {
      setPhase('idle');
      setTimeout(() => {
        setPairIndex((prev) => (prev + 1) % CHAT_PAIRS.length);
        setPhase('user');
        setKey((k) => k + 1);
      }, 2000);
    }, 1500);
  }, []);

  useEffect(() => {
    setPhase('user');
    setKey((k) => k + 1);
  }, []);

  return { pairIndex, phase, current, handleUserDone, handleAiDone };
}


