'use client';

import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { useHydratedReducedMotion } from './useHydratedReducedMotion';

export interface SpringButtonProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
}

/**
 * SpringButton: Lightweight wrapper adding tactile Apple-like spring press/hover
 * without altering child Link/button props, layout, or pointer-events.
 */
export const SpringButton: React.FC<SpringButtonProps> = ({
  children,
  className = '',
  ...props
}) => {
  const { reduced } = useHydratedReducedMotion();

  return (
    <motion.div
      whileHover={reduced ? undefined : { scale: 1.018 }}
      whileTap={reduced ? undefined : { scale: 0.975 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28, mass: 0.6 }}
      className={`inline-flex ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export interface HoverCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  lift?: number;
  className?: string;
}

/**
 * HoverCard: Subtle spring lift (transform-only, zero layout shift) for interactive cards.
 * Hydration-safe and static under prefers-reduced-motion.
 */
export const HoverCard: React.FC<HoverCardProps> = ({
  children,
  lift = -3,
  className = '',
  ...props
}) => {
  const { reduced } = useHydratedReducedMotion();

  return (
    <motion.div
      whileHover={reduced ? undefined : { y: lift }}
      transition={{ type: 'spring', stiffness: 360, damping: 26, mass: 0.7 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};
