'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useHydratedReducedMotion } from './useHydratedReducedMotion';

export interface FloatingTextProps {
  children: React.ReactNode;
  /** Amplitude in px (default 7px, within ±6–10px spec) */
  amplitude?: number;
  /** Duration in seconds (default 6.5s, within 5–8s spec) */
  duration?: number;
  delay?: number;
  className?: string;
  as?: 'span' | 'div';
}

/**
 * FloatingText: Gentle vertical float (±6–10px over 5–8s) for hero keywords only.
 * Hydration-safe and disables the floating loop under prefers-reduced-motion.
 */
export const FloatingText: React.FC<FloatingTextProps> = ({
  children,
  amplitude = 7,
  duration = 6.5,
  delay = 0,
  className = '',
  as = 'span',
}) => {
  const { mounted, reduced } = useHydratedReducedMotion();
  const safeAmp = Math.min(Math.max(amplitude, 6), 10);
  const safeDuration = Math.min(Math.max(duration, 5), 8);
  const Component = as === 'div' ? motion.div : motion.span;

  return (
    <Component
      animate={mounted && !reduced ? { y: [-safeAmp, safeAmp, -safeAmp] } : { y: 0 }}
      transition={
        mounted && !reduced
          ? {
              duration: safeDuration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay,
            }
          : { duration: 0 }
      }
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </Component>
  );
};
