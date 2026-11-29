'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import {
  JEE_ADVANCED_PAPERS,
  enrichPaperWithCounts,
  getQuestionsForPaper,
} from '@/data/pyq';
import { getImportedPYQQuestions } from '@/lib/pyq/storage';
import { PYQPaperStatusBadge } from '@/components/pyq/PYQPaperStatusBadge';
import { PYQExamSimulator } from '@/components/pyq/PYQExamSimulator';
import { PYQQuestion } from '@/types/pyq';

export default function PYQJeeAdvancedYearPage() {
  const params = useParams<{ year: string }>();
  const year = Number(params?.year || 2024);
  const [selectedPaperNum, setSelectedPaperNum] = useState<'paper-1' | 'paper-2'>('paper-1');
  const [importedQs, setImportedQs] = useState<PYQQuestion[]>([]);

  useEffect(() => {
    setImportedQs(getImportedPYQQuestions());
  }, []);

  const papers = useMemo(
    () =>
      JEE_ADVANCED_PAPERS.filter((p) => p.examYear === year).map((p) =>
        enrichPaperWithCounts(p, importedQs)
      ),
    [importedQs, year]
  );

  const activePaper = papers.find((p) => p.paperSlug === selectedPaperNum) || papers[0];
  const questions = useMemo(
    () => (activePaper ? getQuestionsForPaper(activePaper.id, importedQs) : []),
    [activePaper, importedQs]
  );

  if (!activePaper) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-xl font-extrabold">JEE Advanced {year} Not Found</h1>
        <Link href="/pyq/jee-advanced" className="text-xs font-bold text-indigo-600 underline">
          Back to JEE Advanced Archive
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/pyq/jee-advanced"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All JEE Advanced Years
          </Link>
          <PYQPaperStatusBadge status={activePaper.computedStatus} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              JEE Advanced {year} — {activePaper.shiftLabel}
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-400">{activePaper.patternSummary}</p>
          </div>

          <div className="flex gap-2">
            {(['paper-1', 'paper-2'] as const).map((slug) => (
              <button
                key={slug}
                type="button"
                onClick={() => setSelectedPaperNum(slug)}
                className={`px-4 py-2 rounded-xl text-xs font-bold ${
                  selectedPaperNum === slug
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {slug === 'paper-1' ? 'Paper 1' : 'Paper 2'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
          <span>
            Imported: <strong>{activePaper.importedQuestionsCount}/{activePaper.expectedQuestions}</strong> questions
          </span>
          <a
            href={activePaper.officialSourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline font-semibold"
          >
            <span>{activePaper.officialSourceRef}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      <PYQExamSimulator
        paper={activePaper}
        questions={questions}
        title={`JEE Advanced ${year} ${activePaper.shiftLabel}`}
        exam="JEE Advanced"
        mode="full_paper"
        durationMinutes={activePaper.durationMinutes}
      />
    </div>
  );
}
