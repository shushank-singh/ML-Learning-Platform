'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useHydratedReducedMotion } from './useHydratedReducedMotion';

export interface SectionTransitionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * SectionTransition: Shared page/section entrance wrapper using opacity + small y-transform.
 * Hydration-safe and falls back to an instant/gentle fade under prefers-reduced-motion.
 */
export const SectionTransition: React.FC<SectionTransitionProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const { reduced } = useHydratedReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduced ? 0.01 : 0.42,
        delay: reduced ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
