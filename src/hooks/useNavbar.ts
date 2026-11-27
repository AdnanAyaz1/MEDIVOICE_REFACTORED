'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

export function useNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolledRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Check initial scroll position once on mount
    const initialScrolled = window.scrollY > 30;
    scrolledRef.current = initialScrolled;
    setScrolled(initialScrolled);

    // Ultra-lightweight rAF scroll listener with boolean change gate
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isScrolled = window.scrollY > 30;
          if (isScrolled !== scrolledRef.current) {
            scrolledRef.current = isScrolled;
            setScrolled(isScrolled);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleNavClick = useCallback(
    (href: string) => {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
      setMobileOpen(false);
    },
    [],
  );

  const toggleMobile = useCallback(() => {
    setMobileOpen((prev) => !prev);
  }, []);

  return {
    scrolled,
    mobileOpen,
    setMobileOpen,
    toggleMobile,
    handleNavClick,
  };
}
