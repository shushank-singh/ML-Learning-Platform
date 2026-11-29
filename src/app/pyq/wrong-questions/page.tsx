'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, AlertOctagon } from 'lucide-react';
import { ALL_PYQ_QUESTIONS } from '@/data/pyq';
import { computePYQAnalytics } from '@/lib/pyq/analytics';
import { getImportedPYQQuestions, getLocalPYQAttempts } from '@/lib/pyq/storage';
import { PYQExamSimulator } from '@/components/pyq/PYQExamSimulator';
import { PYQQuestion, PYQTestAttempt } from '@/types/pyq';

export default function PYQWrongQuestionsPage() {
  const [attempts, setAttempts] = useState<PYQTestAttempt[]>([]);
  const [importedQs, setImportedQs] = useState<PYQQuestion[]>([]);

  useEffect(() => {
    const sync = () => {
      setAttempts(getLocalPYQAttempts());
      setImportedQs(getImportedPYQQuestions());
    };
    sync();
    window.addEventListener('pyq_data_updated', sync);
    return () => window.removeEventListener('pyq_data_updated', sync);
  }, []);

  const wrongQuestions = useMemo(() => {
    const ana = computePYQAnalytics(attempts);
    const wrongSet = new Set(ana.wrongQuestionIds);
    return [...ALL_PYQ_QUESTIONS, ...importedQs].filter((q) => wrongSet.has(q.id));
  }, [attempts, importedQs]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-2">
        <Link
          href="/pyq"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-rose-600"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to PYQ Portal
        </Link>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <AlertOctagon className="w-5 h-5 text-rose-500" />
          <span>Wrong &amp; Missed PYQs Retry Lab ({wrongQuestions.length})</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Focused retry session built automatically from questions you answered incorrectly in completed PYQ attempts.
        </p>
      </div>

      {wrongQuestions.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center text-xs text-slate-500">
          No incorrect PYQs recorded yet! Attempt a JEE Main or JEE Advanced paper to populate your error log.
        </div>
      ) : (
        <PYQExamSimulator
          questions={wrongQuestions}
          title="Focused Wrong-Question Retry Session"
          exam="JEE Main"
          mode="wrong_retry"
          durationMinutes={Math.max(15, wrongQuestions.length * 3)}
        />
      )}
    </div>
  );
}
