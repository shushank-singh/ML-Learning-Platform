'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Hydration-safe wrapper around framer-motion's useReducedMotion().
 * Framer Motion initializes matchMedia synchronously during the first client render,
 * while SSR returns null—causing hydration mismatches whenever reduced motion is enabled.
 * Returning false until after mount guarantees identical SSR and initial client markup.
 */
export function useHydratedReducedMotion(): { mounted: boolean; reduced: boolean } {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return {
    mounted,
    reduced: mounted ? Boolean(prefersReduced) : false,
  };
}
