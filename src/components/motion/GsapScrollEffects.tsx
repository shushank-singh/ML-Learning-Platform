'use client';

import React, { useEffect } from 'react';

let isPluginRegistered = false;

export interface GsapScrollEffectsProps {
  /** Optional root selector to scope ScrollTrigger queries (defaults to document). */
  scopeSelector?: string;
}

/**
 * GsapScrollEffects: Lightweight, dynamically imported ScrollTrigger enhancer for Tier 1
 * landing and pricing pages only. Animates only transform and opacity, respects
 * prefers-reduced-motion, and cleans up all triggers via gsap.context().revert() on unmount.
 */
export const GsapScrollEffects: React.FC<GsapScrollEffectsProps> = ({ scopeSelector }) => {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let cancelled = false;
    let revertFn: (() => void) | undefined;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);

      if (cancelled) return;

      if (!isPluginRegistered) {
        gsap.registerPlugin(ScrollTrigger);
        isPluginRegistered = true;
      }

      const scopeEl = scopeSelector ? document.querySelector(scopeSelector) : document.body;
      if (!scopeEl) return;

      const ctx = gsap.context(() => {
        const revealNodes = gsap.utils.toArray<HTMLElement>('[data-gsap-reveal]');
        revealNodes.forEach((node) => {
          gsap.fromTo(
            node,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: node,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });

        const driftNodes = gsap.utils.toArray<HTMLElement>('[data-gsap-scroll-drift]');
        driftNodes.forEach((node) => {
          gsap.fromTo(
            node,
            { y: 12 },
            {
              y: -12,
              ease: 'none',
              scrollTrigger: {
                trigger: node,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.75,
              },
            }
          );
        });
      }, scopeEl);

      revertFn = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revertFn?.();
    };
  }, [scopeSelector]);

  return null;
};
