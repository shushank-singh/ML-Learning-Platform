'use client';

import React from 'react';
import { useHydratedReducedMotion } from './useHydratedReducedMotion';

export interface GradientTextProps {
  children: React.ReactNode;
  variant?: 'shared' | 'ml' | 'medverse' | 'iit';
  className?: string;
}

const GRADIENT_MAP: Record<NonNullable<GradientTextProps['variant']>, string> = {
  shared:
    'from-indigo-600 via-violet-500 to-sky-500 dark:from-indigo-400 dark:via-violet-300 dark:to-cyan-300',
  ml:
    'from-indigo-600 via-blue-500 to-violet-600 dark:from-indigo-400 dark:via-sky-300 dark:to-violet-400',
  medverse:
    'from-teal-600 via-emerald-500 to-rose-500 dark:from-teal-300 dark:via-emerald-300 dark:to-rose-400',
  iit:
    'from-amber-600 via-orange-500 to-rose-500 dark:from-amber-300 dark:via-orange-400 dark:to-rose-400',
};

/**
 * GradientText: Smooth CSS background-position animated gradient headline text.
 * Hydration-safe and stops animating automatically under prefers-reduced-motion.
 */
export const GradientText: React.FC<GradientTextProps> = ({
  children,
  variant = 'shared',
  className = '',
}) => {
  const { mounted, reduced } = useHydratedReducedMotion();

  return (
    <span
      className={`bg-gradient-to-r bg-clip-text text-transparent ${GRADIENT_MAP[variant]} ${
        mounted && !reduced ? 'animate-gradient-text' : ''
      } ${className}`}
    >
      {children}
    </span>
  );
};
