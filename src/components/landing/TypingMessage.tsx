'use client';

import { useState, useEffect } from 'react';
import type { TypingMessageProps } from '@/types';

export function TypingMessage({ text, onComplete }: TypingMessageProps) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed('');
    setDone(false);
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        setDone(true);
        clearInterval(timer);
        onComplete?.();
      }
    }, 18);
    return () => clearInterval(timer);
  }, [text, onComplete]);

  return (
    <span>
      {displayed}
      {!done && <span className="typing-cursor" />}
    </span>
  );
}
