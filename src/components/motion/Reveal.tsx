'use client';

import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { useHydratedReducedMotion } from './useHydratedReducedMotion';

export interface RevealProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
}

/**
 * Reveal: Fade + subtle slide-up entrance when entering the viewport (once).
 * Hydration-safe and respects prefers-reduced-motion after mount.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  duration = 0.5,
  yOffset = 18,
  className = '',
  ...props
}) => {
  const { reduced } = useHydratedReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduced ? 0.01 : duration,
        delay: reduced ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};
