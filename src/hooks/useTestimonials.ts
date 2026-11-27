'use client';

import { useState, useEffect, useCallback } from 'react';
import { TESTIMONIALS } from '@/constants';

export function useTestimonials() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = useCallback(() => {
    setDirection(1);
    setActive((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setActive((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  const goTo = useCallback((index: number) => {
    setDirection(index > active ? 1 : -1);
    setActive(index);
  }, [active]);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const currentTestimonial = TESTIMONIALS[active];

  return {
    active,
    direction,
    currentTestimonial,
    next,
    prev,
    goTo,
    testimonials: TESTIMONIALS,
  };
}


