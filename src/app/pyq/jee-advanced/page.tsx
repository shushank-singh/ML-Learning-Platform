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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-3">
        <Link
          href="/pyq"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to PYQ Portal
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          JEE Advanced Historical Archive ({enriched.length} Paper Sets · 2010–2024)
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Paired Paper 1 &amp; Paper 2 sets preserving year-specific marking schemes. Currently{' '}
          <strong>{completeCount}</strong> complete verified and <strong>{partialCount}</strong> partially imported.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {years.map((yr) => {
          const pair = enriched.filter((p) => p.examYear === yr);
          const p1 = pair.find((p) => p.paperSlug === 'paper-1');
          const p2 = pair.find((p) => p.paperSlug === 'paper-2');
          return (
            <Link
              key={yr}
              href={`/pyq/jee-advanced/${yr}`}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 hover:border-indigo-500 transition-colors"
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
              <div className="flex justify-end text-xs font-bold text-indigo-600 dark:text-indigo-400">
                <span className="inline-flex items-center gap-1">
                  Open Paper 1 &amp; 2 <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
