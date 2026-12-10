'use client';

import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { useHydratedReducedMotion } from './useHydratedReducedMotion';

export interface StaggerProps {
  children: React.ReactNode;
  staggerDelay?: number;
  delayChildren?: number;
  className?: string;
  /** When true, animates immediately on mount instead of waiting for whileInView (ideal for hero sections). */
  immediate?: boolean;
}

/**
 * Stagger: Orchestrates child StaggerItem animations with a clean Apple-style cadence.
 * Hydration-safe and disables stagger under prefers-reduced-motion after mount.
 */
export const Stagger: React.FC<StaggerProps> = ({
  children,
  staggerDelay = 0.06,
  delayChildren = 0.04,
  className = '',
  immediate = false,
}) => {
  const { reduced } = useHydratedReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: reduced
        ? { staggerChildren: 0, delayChildren: 0 }
        : { staggerChildren: staggerDelay, delayChildren },
    },
  };

  if (immediate) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export interface StaggerItemProps {
  children: React.ReactNode;
  yOffset?: number;
  className?: string;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  yOffset = 14,
  className = '',
}) => {
  const { reduced } = useHydratedReducedMotion();

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: yOffset },
    visible: {
      opacity: 1,
      y: 0,
      transition: reduced
        ? { duration: 0.01 }
        : { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
};
