'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Calendar, ArrowRight } from 'lucide-react';
import { JEE_MAIN_PAPERS, enrichPaperWithCounts } from '@/data/pyq';
import { getImportedPYQQuestions } from '@/lib/pyq/storage';
import { PYQPaperStatusBadge } from '@/components/pyq/PYQPaperStatusBadge';
import { PYQQuestion } from '@/types/pyq';

export default function PYQJeeMainYearPage() {
  const params = useParams<{ year: string }>();
  const year = Number(params?.year || 2025);
  const [importedQs, setImportedQs] = useState<PYQQuestion[]>([]);

  useEffect(() => {
    setImportedQs(getImportedPYQQuestions());
  }, []);

  const papers = useMemo(
    () =>
      JEE_MAIN_PAPERS.filter((p) => p.examYear === year).map((p) =>
        enrichPaperWithCounts(p, importedQs)
      ),
    [importedQs, year]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-2">
        <Link
          href="/pyq/jee-main"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-amber-600"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> All JEE Main Years
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          JEE Main {year} — All Shifts ({papers.length})
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Select an individual shift date to inspect paper rules or start a timed NTA CBT simulation.
        </p>
      </div>

      {papers.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-xs text-slate-500">
          No shifts cataloged for year {year}.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {papers.map((p) => (
            <Link
              key={p.id}
              href={`/pyq/jee-main/${p.examYear}/${p.paperSlug}`}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 hover:border-amber-500 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500">
                  <Calendar className="w-3 h-3" /> {p.examDate}
                </span>
                <PYQPaperStatusBadge status={p.computedStatus} />
              </div>
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {p.sessionLabel} · {p.shiftLabel}
              </h2>
              <p className="text-[11px] text-slate-500">{p.patternSummary}</p>
              <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="font-mono text-slate-500">
                  {p.importedQuestionsCount}/{p.expectedQuestions} Q
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-amber-600">
                  Launch <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
