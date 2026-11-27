'use client';

import { useState, useCallback } from 'react';
import { SCENARIOS } from '@/constants';
import type { InteractivePhoneState } from '@/types';

export function useInteractivePhone() {
  const [state, setState] = useState<InteractivePhoneState>({
    activeIndex: 0,
    showAi: false,
  });

  const handleScenario = useCallback((index: number) => {
    setState({ activeIndex: index, showAi: false });
    setTimeout(() => setState((prev) => ({ ...prev, showAi: true })), 800);
  }, []);

  return {
    activeScenario: SCENARIOS[state.activeIndex],
    showAi: state.showAi,
    handleScenario,
  };
}


