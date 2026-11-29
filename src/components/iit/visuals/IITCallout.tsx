'use client';

import React from 'react';
import { IITMarkdownMath } from '@/components/iit/IITMarkdownMath';

export type IITCalloutVariant =
  | 'intuition'
  | 'definition'
  | 'derivation'
  | 'formula'
  | 'tip'
  | 'mistake'
  | 'insight'
  | 'experiment'
  | 'challenge'
  | 'practice'
  | 'takeaway';

const CALLOUT_STYLES: Record<
  IITCalloutVariant,
  { emoji: string; defaultTitle: string; container: string; titleCls: string }
> = {
  intuition: {
    emoji: '💡',
    defaultTitle: 'Concept Intuition',
    container:
      'bg-amber-50/70 dark:bg-amber-950/25 border-amber-200 dark:border-amber-800/60',
    titleCls: 'text-amber-800 dark:text-amber-300',
  },
  definition: {
    emoji: '📘',
    defaultTitle: 'Formal Definition',
    container:
      'bg-sky-50/70 dark:bg-sky-950/25 border-sky-200 dark:border-sky-800/60',
    titleCls: 'text-sky-800 dark:text-sky-300',
  },
  derivation: {
    emoji: '🧮',
    defaultTitle: 'Mathematical Derivation',
    container:
      'bg-indigo-50/60 dark:bg-indigo-950/25 border-indigo-200 dark:border-indigo-800/60',
    titleCls: 'text-indigo-800 dark:text-indigo-300',
  },
  formula: {
    emoji: '⚡',
    defaultTitle: 'Important Formula',
    container:
      'bg-violet-50/70 dark:bg-violet-950/25 border-violet-200 dark:border-violet-800/60',
    titleCls: 'text-violet-800 dark:text-violet-300',
  },
  tip: {
    emoji: '🎯',
    defaultTitle: 'JEE Exam Tip',
    container:
      'bg-teal-50/70 dark:bg-teal-950/25 border-teal-200 dark:border-teal-800/60',
    titleCls: 'text-teal-800 dark:text-teal-300',
  },
  mistake: {
    emoji: '⚠️',
    defaultTitle: 'Common Mistake & Trap',
    container:
      'bg-rose-50/70 dark:bg-rose-950/25 border-rose-200 dark:border-rose-800/60',
    titleCls: 'text-rose-800 dark:text-rose-300',
  },
  insight: {
    emoji: '🧠',
    defaultTitle: 'Conceptual Insight',
    container:
      'bg-purple-50/70 dark:bg-purple-950/25 border-purple-200 dark:border-purple-800/60',
    titleCls: 'text-purple-800 dark:text-purple-300',
  },
  experiment: {
    emoji: '🔬',
    defaultTitle: 'Experiment & Application',
    container:
      'bg-cyan-50/70 dark:bg-cyan-950/25 border-cyan-200 dark:border-cyan-800/60',
    titleCls: 'text-cyan-800 dark:text-cyan-300',
  },
  challenge: {
    emoji: '🔥',
    defaultTitle: 'JEE Advanced Challenge',
    container:
      'bg-orange-50/70 dark:bg-orange-950/25 border-orange-200 dark:border-orange-800/60',
    titleCls: 'text-orange-800 dark:text-orange-300',
  },
  practice: {
    emoji: '📝',
    defaultTitle: 'Practice Checkpoint',
    container:
      'bg-slate-50 dark:bg-slate-950/70 border-slate-200 dark:border-slate-800',
    titleCls: 'text-slate-800 dark:text-slate-200',
  },
  takeaway: {
    emoji: '✅',
    defaultTitle: 'Key Takeaway',
    container:
      'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-800/60',
    titleCls: 'text-emerald-800 dark:text-emerald-300',
  },
};

interface IITCalloutProps {
  variant: IITCalloutVariant;
  title?: string;
  content?: string;
  children?: React.ReactNode;
  className?: string;
}

export const IITCallout: React.FC<IITCalloutProps> = ({
  variant,
  title,
  content,
  children,
  className = '',
}) => {
  const cfg = CALLOUT_STYLES[variant];
  return (
    <div
      className={`rounded-2xl border p-4 space-y-1.5 ${cfg.container} ${className}`}
      role="note"
      aria-label={title || cfg.defaultTitle}
    >
      <div className={`flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider ${cfg.titleCls}`}>
        <span aria-hidden="true" className="text-sm leading-none">
          {cfg.emoji}
        </span>
        <span>{title || cfg.defaultTitle}</span>
      </div>
      {content && (
        <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
          <IITMarkdownMath content={content} />
        </div>
      )}
      {children}
    </div>
  );
};
