'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Layers } from 'lucide-react';
import {
  JEE_ADVANCED_PAPERS,
  enrichPaperWithCounts,
  getJeeAdvancedYears,
} from '@/data/pyq';
import { getImportedPYQQuestions } from '@/lib/pyq/storage';
import { PYQPaperStatusBadge } from '@/components/pyq/PYQPaperStatusBadge';
import { PYQQuestion } from '@/types/pyq';
import { Reveal, HoverCard, SectionTransition } from '@/components/motion';

export default function PYQJeeAdvancedIndexPage() {
  const [importedQs, setImportedQs] = useState<PYQQuestion[]>([]);

  useEffect(() => {
    setImportedQs(getImportedPYQQuestions());
  }, []);

  const years = useMemo(() => getJeeAdvancedYears(), []);
  const enriched = useMemo(
    () => JEE_ADVANCED_PAPERS.map((p) => enrichPaperWithCounts(p, importedQs)),
    [importedQs]
  );

  const completeCount = enriched.filter((p) => p.computedStatus === 'complete_verified').length;
  const partialCount = enriched.filter((p) => p.computedStatus === 'partially_imported').length;

  return (
    <SectionTransition className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Reveal className="rounded-3xl border border-hairline bg-surface-base p-6 sm:p-8 space-y-3 shadow-apple-sm">
        <Link
          href="/pyq"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-amber-600"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to PYQ Portal
        </Link>
        <h1 className="type-h1 text-foreground">
          JEE Advanced Historical Archive ({enriched.length} Paper Sets · 2010–2024)
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 type-body">
          Paired Paper 1 &amp; Paper 2 sets preserving year-specific marking schemes. Currently{' '}
          <strong>{completeCount}</strong> complete verified and <strong>{partialCount}</strong> partially imported.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {years.map((yr) => {
          const pair = enriched.filter((p) => p.examYear === yr);
          const p1 = pair.find((p) => p.paperSlug === 'paper-1');
          const p2 = pair.find((p) => p.paperSlug === 'paper-2');
          return (
            <HoverCard key={yr}>
            <Link
              href={`/pyq/jee-advanced/${yr}`}
              className="block rounded-2xl border border-hairline bg-surface-base p-5 space-y-3 hover:border-amber-500/60 shadow-apple-xs hover:shadow-apple-md transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-indigo-600 dark:text-indigo-400">
                  <Layers className="w-4 h-4" /> JEE Advanced {yr}
                </span>
                <span className="text-[11px] font-mono text-slate-500">{p1?.examDate}</span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400">{p1?.patternSummary}</p>
              <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                {p1 && (
                  <div className="flex items-center justify-between">
                    <span>Paper 1 ({p1.importedQuestionsCount}/{p1.expectedQuestions} Q)</span>
                    <PYQPaperStatusBadge status={p1.computedStatus} />
                  </div>
                )}
                {p2 && (
                  <div className="flex items-center justify-between">
                    <span>Paper 2 ({p2.importedQuestionsCount}/{p2.expectedQuestions} Q)</span>
                    <PYQPaperStatusBadge status={p2.computedStatus} />
                  </div>
                )}
              </div>
              <div className="flex justify-end text-xs font-bold text-amber-600 dark:text-amber-400">
                <span className="inline-flex items-center gap-1">
                  Open Paper 1 &amp; 2 <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
            </HoverCard>
          );
        })}
      </div>
    </SectionTransition>
  );
}
