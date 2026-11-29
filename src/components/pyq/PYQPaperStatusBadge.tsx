'use client';

import React from 'react';
import { CheckCircle2, Clock, AlertCircle, ExternalLink } from 'lucide-react';
import { PYQCompletenessStatus } from '@/types/pyq';

const STATUS_CFG: Record<
  PYQCompletenessStatus,
  { label: string; cls: string; icon: React.ReactNode }
> = {
  complete_verified: {
    label: 'Complete & Verified',
    cls: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    icon: <CheckCircle2 className="w-3 h-3" />,
  },
  partially_imported: {
    label: 'Partially Imported',
    cls: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    icon: <AlertCircle className="w-3 h-3" />,
  },
  awaiting_verification: {
    label: 'Awaiting Import / Verification',
    cls: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700',
    icon: <Clock className="w-3 h-3" />,
  },
  source_linked_unavailable: {
    label: 'Official Source Linked',
    cls: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
    icon: <ExternalLink className="w-3 h-3" />,
  },
};

export const PYQPaperStatusBadge: React.FC<{ status: PYQCompletenessStatus }> = ({ status }) => {
  const cfg = STATUS_CFG[status];
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${cfg.cls}`}>
      {cfg.icon}
      <span>{cfg.label}</span>
    </span>
  );
};
