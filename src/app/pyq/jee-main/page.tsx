'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Calendar, Search, ArrowRight } from 'lucide-react';
import {
  JEE_MAIN_PAPERS,
  enrichPaperWithCounts,
  getJeeMainYears,
} from '@/data/pyq';
import { getImportedPYQQuestions } from '@/lib/pyq/storage';
import { PYQPaperStatusBadge } from '@/components/pyq/PYQPaperStatusBadge';
import { PYQCompletenessStatus, PYQQuestion } from '@/types/pyq';
import { Reveal, HoverCard, SectionTransition } from '@/components/motion';

export default function PYQJeeMainIndexPage() {
  const [selectedYear, setSelectedYear] = useState<'all' | number>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | PYQCompletenessStatus>('all');
  const [query, setQuery] = useState('');
  const [importedQs, setImportedQs] = useState<PYQQuestion[]>([]);

  useEffect(() => {
    const sync = () => setImportedQs(getImportedPYQQuestions());
    sync();
    window.addEventListener('pyq_data_updated', sync);
    return () => window.removeEventListener('pyq_data_updated', sync);
  }, []);

  const years = useMemo(() => getJeeMainYears(), []);

  const papers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JEE_MAIN_PAPERS.map((p) => enrichPaperWithCounts(p, importedQs)).filter((p) => {
      if (selectedYear !== 'all' && p.examYear !== selectedYear) return false;
      if (statusFilter !== 'all' && p.computedStatus !== statusFilter) return false;
      if (!q) return true;
      return (
        p.sessionLabel.toLowerCase().includes(q) ||
        p.shiftLabel.toLowerCase().includes(q) ||
        (p.examDate && p.examDate.includes(q)) ||
        String(p.examYear).includes(q)
      );
    });
  }, [importedQs, query, selectedYear, statusFilter]);

  return (
    <SectionTransition className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Reveal className="rounded-3xl border border-hairline bg-surface-base p-6 sm:p-8 space-y-4 shadow-apple-sm">
        <Link
          href="/pyq"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-amber-600"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to PYQ Portal
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="type-h1 text-foreground">
              JEE Main Shift-Wise Paper Archive ({papers.length} Shifts)
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 type-body">
              Historical NTA shifts from 2019–2025 with year-accurate question counts, Section B rules, and marking schemes.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {years.map((yr) => (
              <Link
                key={yr}
                href={`/pyq/jee-main/${yr}`}
                className="px-3 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-xs font-mono font-bold text-amber-700 dark:text-amber-300"
              >
                {yr}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search date, session, shift..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs"
            />
          </div>

          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            aria-label="Filter by year"
            className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs"
          >
            <option value="all">All Years (2019–2025)</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | PYQCompletenessStatus)}
            aria-label="Filter by verification status"
            className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs"
          >
            <option value="all">All Paper Statuses</option>
            <option value="complete_verified">Complete &amp; Verified</option>
            <option value="partially_imported">Partially Imported</option>
            <option value="awaiting_verification">Awaiting Import / Verification</option>
          </select>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {papers.map((p) => (
          <HoverCard key={p.id}>
          <Link
            href={`/pyq/jee-main/${p.examYear}/${p.paperSlug}`}
            className="h-full rounded-2xl border border-hairline bg-surface-base p-5 space-y-3 hover:border-amber-500/60 shadow-apple-xs hover:shadow-apple-md transition-colors flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500">
                  <Calendar className="w-3 h-3" /> {p.examDate}
                </span>
                <PYQPaperStatusBadge status={p.computedStatus} />
              </div>

              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                JEE Main {p.examYear} · {p.sessionLabel} · {p.shiftLabel}
              </h2>

              <p className="text-[11px] text-slate-600 dark:text-slate-400">
                {p.patternSummary}
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="font-mono text-slate-500">
                {p.importedQuestionsCount}/{p.expectedQuestions} Q imported
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400">
                Open Paper <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
          </HoverCard>
        ))}
      </div>
    </SectionTransition>
  );
}
