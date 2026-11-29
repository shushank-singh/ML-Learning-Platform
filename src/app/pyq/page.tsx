'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  FileText,
  BarChart3,
  Bookmark,
  AlertOctagon,
  Upload,
  ArrowRight,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { getPYQCatalogStats, ALL_PYQ_QUESTIONS } from '@/data/pyq';
import { computePYQAnalytics } from '@/lib/pyq/analytics';
import {
  getImportedPYQQuestions,
  getLocalPYQAttempts,
  getLocalPYQBookmarks,
} from '@/lib/pyq/storage';
import { PYQQuestion } from '@/types/pyq';

export default function PYQPortalHomePage() {
  const [importedQs, setImportedQs] = useState<PYQQuestion[]>([]);
  const [attemptsCount, setAttemptsCount] = useState(0);
  const [bookmarksCount, setBookmarksCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);

  useEffect(() => {
    const sync = () => {
      const imp = getImportedPYQQuestions();
      const atts = getLocalPYQAttempts();
      const bms = getLocalPYQBookmarks();
      const ana = computePYQAnalytics(atts);
      setImportedQs(imp);
      setAttemptsCount(atts.length);
      setBookmarksCount(bms.length);
      setWrongCount(ana.wrongQuestionIds.length);
    };
    sync();
    window.addEventListener('pyq_data_updated', sync);
    return () => window.removeEventListener('pyq_data_updated', sync);
  }, []);

  const stats = useMemo(() => getPYQCatalogStats(importedQs), [importedQs]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Hero */}
      <section className="rounded-3xl border border-amber-200 dark:border-amber-900/50 bg-gradient-to-br from-white via-amber-50/40 to-orange-50/30 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/70 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 text-xs font-bold">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Verified JEE Previous-Year Examination Portal (/pyq)</span>
        </div>

        <div className="space-y-2 max-w-3xl">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Historical JEE Main Shifts &amp; JEE Advanced Papers
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Attempt authentic shift-wise papers under realistic NTA CBT conditions with persistent timers, year-accurate marking schemes, verified provenance, and chapter/topic weakness analytics.
          </p>
        </div>

        {/* Honest Catalog vs Verified Availability Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-500">JEE Main Shift Catalog</span>
            <div className="text-2xl font-mono font-extrabold text-amber-600 dark:text-amber-400">
              {stats.jeeMainCatalogCount}
            </div>
            <p className="text-[11px] text-slate-500">
              {stats.jeeMainCompleteVerifiedCount} complete · {stats.jeeMainPartialCount} partial
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-500">JEE Advanced Catalog</span>
            <div className="text-2xl font-mono font-extrabold text-indigo-600 dark:text-indigo-400">
              {stats.jeeAdvCatalogCount}
            </div>
            <p className="text-[11px] text-slate-500">
              {stats.jeeAdvCompleteVerifiedCount} complete · {stats.jeeAdvPartialCount} partial
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-500">Verified PYQs Ready</span>
            <div className="text-2xl font-mono font-extrabold text-emerald-600 dark:text-emerald-400">
              {stats.verifiedQuestionsCount}
            </div>
            <p className="text-[11px] text-slate-500">
              {ALL_PYQ_QUESTIONS.length} built-in + {importedQs.length} imported
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-500">Your PYQ Activity</span>
            <div className="text-2xl font-mono font-extrabold text-violet-600 dark:text-violet-400">
              {attemptsCount}
            </div>
            <p className="text-[11px] text-slate-500">
              {bookmarksCount} saved · {wrongCount} wrong to retry
            </p>
          </div>
        </div>
      </section>

      {/* Main Examination Selectors */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Link
          href="/pyq/jee-main"
          className="group rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3 hover:border-amber-500 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 text-xs font-bold">
              NTA · 2019–2025 Shifts
            </span>
            <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-amber-500 transition-colors" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            JEE Main Shift-Wise Papers ({stats.jeeMainCatalogCount} Shifts)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Browse historical January, April, June, July, August, and September shifts with exact examination dates, Section A/B rules, and CBT simulation.
          </p>
        </Link>

        <Link
          href="/pyq/jee-advanced"
          className="group rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3 hover:border-indigo-500 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
              IITs · 2010–2024 Archives
            </span>
            <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-indigo-500 transition-colors" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            JEE Advanced Paper 1 &amp; Paper 2 ({stats.jeeAdvCatalogCount} Papers)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Paired Paper 1 and Paper 2 historical archives preserving year-specific SCQ, multi-correct partial marking, and numerical patterns.
          </p>
        </Link>
      </section>

      {/* Portal Sub-tools */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          href="/pyq/analytics"
          className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-500 space-y-2 transition-colors"
        >
          <BarChart3 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">PYQ Analytics</h3>
          <p className="text-xs text-slate-500">
            Chapter &amp; topic weakness detection, heatmaps, time vs accuracy, and personalized revision plan.
          </p>
        </Link>

        <Link
          href="/pyq/bookmarks"
          className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-amber-500 space-y-2 transition-colors"
        >
          <Bookmark className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Saved Bookmarks ({bookmarksCount})</h3>
          <p className="text-xs text-slate-500">
            Review bookmarked PYQs, personal mistake notes, and retry-queue problems.
          </p>
        </Link>

        <Link
          href="/pyq/wrong-questions"
          className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-rose-500 space-y-2 transition-colors"
        >
          <AlertOctagon className="w-5 h-5 text-rose-600 dark:text-rose-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Wrong Questions ({wrongCount})</h3>
          <p className="text-xs text-slate-500">
            Launch a focused retry session built exclusively from your previously missed PYQs.
          </p>
        </Link>

        <Link
          href="/pyq/admin"
          className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500 space-y-2 transition-colors"
        >
          <Upload className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Admin Import &amp; Review</h3>
          <p className="text-xs text-slate-500">
            Bulk import verified JSON/CSV papers, validate LaTeX &amp; tags, and track review states.
          </p>
        </Link>
      </section>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4 flex items-start gap-3 text-xs text-slate-600 dark:text-slate-400">
        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        <p>
          <strong>Verification Transparency:</strong> Every paper explicitly distinguishes between <em>Complete &amp; Verified</em>, <em>Partially Imported</em>, and <em>Awaiting Import / Verification</em>. Synthetic practice questions are never labeled as official PYQs.
        </p>
      </div>
    </div>
  );
}
