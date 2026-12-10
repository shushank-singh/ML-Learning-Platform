'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import {
  JEE_MAIN_PAPERS,
  enrichPaperWithCounts,
  getQuestionsForPaper,
} from '@/data/pyq';
import { getImportedPYQQuestions } from '@/lib/pyq/storage';
import { PYQPaperStatusBadge } from '@/components/pyq/PYQPaperStatusBadge';
import { PYQExamSimulator } from '@/components/pyq/PYQExamSimulator';
import { PYQQuestion } from '@/types/pyq';
import { useAuth } from '@/context/AuthContext';
import { isFreePYQPaper } from '@/lib/entitlements/academyFreeTier';
import { AcademyPaywallGuard } from '@/components/payments/AcademyPaywallGuard';

export default function PYQJeeMainShiftPage() {
  const params = useParams<{ year: string; shift: string }>();
  const year = Number(params?.year || 2025);
  const shiftSlug = params?.shift || '';
  const { isOwner, isAdmin, canAccessTrack } = useAuth();
  const hasFullIITAccess = isOwner || isAdmin || canAccessTrack('iit');
  const [importedQs, setImportedQs] = useState<PYQQuestion[]>([]);

  useEffect(() => {
    setImportedQs(getImportedPYQQuestions());
  }, []);

  const rawPaper = JEE_MAIN_PAPERS.find(
    (p) => p.examYear === year && p.paperSlug === shiftSlug
  );

  const paper = useMemo(
    () => (rawPaper ? enrichPaperWithCounts(rawPaper, importedQs) : undefined),
    [rawPaper, importedQs]
  );

  const questions = useMemo(
    () => (paper ? getQuestionsForPaper(paper.id, importedQs) : []),
    [paper, importedQs]
  );

  if (!paper) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-xl font-extrabold">Paper Shift Not Found</h1>
        <Link href="/pyq/jee-main" className="text-xs font-bold text-amber-600 underline">
          Back to JEE Main Archive
        </Link>
      </div>
    );
  }

  if (!hasFullIITAccess && !isFreePYQPaper(paper.id)) {
    return <AcademyPaywallGuard academy="iit">{null}</AcademyPaywallGuard>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href={`/pyq/jee-main/${year}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-amber-600"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to JEE Main {year}
          </Link>
          <PYQPaperStatusBadge status={paper.computedStatus} />
        </div>

        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
          JEE Main {paper.examYear} · {paper.examDate} · {paper.sessionLabel} · {paper.shiftLabel}
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
          <span>{paper.patternSummary}</span>
          <span>
            Imported: <strong>{paper.importedQuestionsCount}/{paper.expectedQuestions}</strong> questions
          </span>
          <a
            href={paper.officialSourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline font-semibold"
          >
            <span>{paper.officialSourceRef}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      <PYQExamSimulator
        paper={paper}
        questions={questions}
        title={`JEE Main ${paper.examYear} (${paper.examDate} ${paper.shiftLabel})`}
        exam="JEE Main"
        mode="full_paper"
        durationMinutes={paper.durationMinutes}
      />
    </div>
  );
}
