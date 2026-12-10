'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Calendar,
  BookOpen,
  ChevronRight,
  BarChart3,
  Bookmark,
  AlertOctagon,
  Upload,
  Search,
  FileText,
  ClipboardList,
  Pin,
  Trophy,
} from 'lucide-react';
import { IIT_CHAPTERS } from '@/data/iit';
import {
  ALL_PYQ_QUESTIONS,
  JEE_MAIN_PAPERS,
  JEE_ADVANCED_PAPERS,
  getPYQCatalogStats,
} from '@/data/pyq';
import { getImportedPYQQuestions, getLocalPYQAttempts, getLocalPYQBookmarks } from '@/lib/pyq/storage';
import { computePYQAnalytics } from '@/lib/pyq/analytics';
import { IITTopicTutorWidget } from '@/components/iit/IITTopicTutorWidget';
import { PYQQuestion } from '@/types/pyq';
import { IITSubjectId } from '@/types/iit';
import { Reveal, SectionTransition } from '@/components/motion';

const SINGLE_PAPER_YEARS = Array.from({ length: 17 }, (_, i) => 2002 + i); // 2002..2018
const SHIFT_WISE_YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025];

export default function PYQPortalHomePage() {
  const [viewMode, setViewMode] = useState<'yearwise' | 'chapterwise'>('yearwise');
  const [chapterSubject, setChapterSubject] = useState<'all' | IITSubjectId>('all');
  const [chapterQuery, setChapterQuery] = useState('');
  const [importedQs, setImportedQs] = useState<PYQQuestion[]>([]);
  const [bookmarksCount, setBookmarksCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);

  useEffect(() => {
    const sync = () => {
      const imp = getImportedPYQQuestions();
      const atts = getLocalPYQAttempts();
      setImportedQs(imp);
      setBookmarksCount(getLocalPYQBookmarks().length);
      setWrongCount(computePYQAnalytics(atts).wrongQuestionIds.length);
    };
    sync();
    window.addEventListener('pyq_data_updated', sync);
    return () => window.removeEventListener('pyq_data_updated', sync);
  }, []);

  const stats = useMemo(() => getPYQCatalogStats(importedQs), [importedQs]);
  const allPyqs = useMemo(() => [...ALL_PYQ_QUESTIONS, ...importedQs], [importedQs]);

  const advYears = useMemo(
    () => Array.from(new Set(JEE_ADVANCED_PAPERS.map((p) => p.examYear))).sort((a, b) => b - a),
    []
  );

  const filteredChapters = useMemo(() => {
    const q = chapterQuery.trim().toLowerCase();
    return IIT_CHAPTERS.filter((c) => {
      if (chapterSubject !== 'all' && c.subject !== chapterSubject) return false;
      if (!q) return true;
      return c.title.toLowerCase().includes(q);
    });
  }, [chapterSubject, chapterQuery]);

  return (
    <SectionTransition className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header + Mode Switcher */}
      <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="type-h1 text-slate-900 dark:text-[#F5F7FF] flex items-center gap-2.5">
            <span>Previous Year Questions</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9AA6BF]">
            Year-wise full papers &amp; chapter-wise PYQs ({stats.jeeMainCatalogCount} JEE Main · {stats.jeeAdvCatalogCount} JEE Advanced cataloged · {stats.verifiedQuestionsCount} verified PYQs loaded)
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setViewMode('yearwise')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                viewMode === 'yearwise'
                  ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-apple-sm'
                  : 'bg-surface-base border border-hairline text-slate-700 dark:text-[#9AA6BF]'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Full Papers (Year-wise)</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('chapterwise')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'chapterwise'
                  ? 'bg-gradient-to-r from-[#4F8CFF] to-[#A66BFF] text-white shadow-md'
                  : 'bg-white dark:bg-[#10121F] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-[#9AA6BF]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Chapter-wise PYQ</span>
            </button>
          </div>
        </div>

        {/* Utility Links */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Link
            href="/pyq/analytics"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-[#10121F] border border-slate-200 dark:border-white/10 font-semibold hover:border-[#4F8CFF]/50"
          >
            <BarChart3 className="w-3.5 h-3.5 text-[#4F8CFF]" /> Analytics
          </Link>
          <Link
            href="/pyq/bookmarks"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-[#10121F] border border-slate-200 dark:border-white/10 font-semibold hover:border-amber-400/50"
          >
            <Bookmark className="w-3.5 h-3.5 text-amber-400" /> Saved ({bookmarksCount})
          </Link>
          <Link
            href="/pyq/wrong-questions"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-[#10121F] border border-slate-200 dark:border-white/10 font-semibold hover:border-rose-400/50"
          >
            <AlertOctagon className="w-3.5 h-3.5 text-rose-400" /> Wrong ({wrongCount})
          </Link>
          <Link
            href="/pyq/admin"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface-base border border-hairline font-semibold hover:border-emerald-400/50 shadow-apple-xs"
          >
            <Upload className="w-3.5 h-3.5 text-emerald-400" /> Import
          </Link>
        </div>
      </Reveal>

      {viewMode === 'yearwise' ? (
        <div className="space-y-6">
          {/* Section 1: JEE Main — Single Paper (2002 - 2018) */}
          <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-5 sm:p-6 space-y-4">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-[#F5F7FF] flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#4F8CFF] shrink-0" />
              <span>JEE Main — Single Paper (AIEEE / Offline 2002–2018)</span>
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
              {SINGLE_PAPER_YEARS.map((yr) => (
                <Link
                  key={yr}
                  href={`/pyq/jee-main/${yr}`}
                  className="py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-[#171A2A] hover:border-[#4F8CFF]/60 border border-slate-200 dark:border-white/10 text-center text-xs font-mono font-bold text-slate-800 dark:text-[#F5F7FF] transition-colors"
                >
                  {yr}
                </Link>
              ))}
            </div>
          </section>

          {/* Section 2: JEE Main — Shift-wise (2019 onwards) */}
          <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-[#F5F7FF] flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-[#4F8CFF] shrink-0" />
                <span>JEE Main — Shift-wise (2019 onwards)</span>
              </h2>
              <Link href="/pyq/jee-main" className="text-xs font-bold text-[#4F8CFF] hover:underline">
                View All {JEE_MAIN_PAPERS.length} Cataloged Shifts →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {SHIFT_WISE_YEARS.map((yr) => {
                const yrPapers = JEE_MAIN_PAPERS.filter((p) => p.examYear === yr);
                const s1 = yrPapers.find((p) => p.shiftLabel === 'Shift 1');
                const s2 = yrPapers.find((p) => p.shiftLabel === 'Shift 2');
                return (
                  <div
                    key={yr}
                    className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#0B0E18] p-3.5 space-y-2.5"
                  >
                    <Link
                      href={`/pyq/jee-main/${yr}`}
                      className="flex items-center justify-between text-xs font-extrabold text-slate-900 dark:text-[#F5F7FF] hover:text-[#4F8CFF]"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Pin className="w-3.5 h-3.5 text-[#4F8CFF] shrink-0" />
                        <span>{yr}</span>
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">{yrPapers.length} shifts</span>
                    </Link>

                    <div className="space-y-1.5">
                      <Link
                        href={s1 ? `/pyq/jee-main/${yr}/${s1.paperSlug}` : `/pyq/jee-main/${yr}`}
                        className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-[#171A2A] border border-slate-200 dark:border-white/5 hover:border-[#4F8CFF]/50 text-xs font-semibold"
                      >
                        <span className="flex items-center gap-2">
                          <span className="px-1.5 py-0.5 rounded bg-rose-500 text-white text-[10px] font-black">A</span>
                          <span>Shift 1</span>
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      </Link>

                      <Link
                        href={s2 ? `/pyq/jee-main/${yr}/${s2.paperSlug}` : `/pyq/jee-main/${yr}`}
                        className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-[#171A2A] border border-slate-200 dark:border-white/5 hover:border-[#A66BFF]/50 text-xs font-semibold"
                      >
                        <span className="flex items-center gap-2">
                          <span className="px-1.5 py-0.5 rounded bg-pink-600 text-white text-[10px] font-black">B</span>
                          <span>Shift 2</span>
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section 3: JEE Advanced — Paper 1 & Paper 2 (2010 - 2024) */}
          <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-[#F5F7FF] flex items-center gap-2">
                <Trophy className="w-4 h-4 text-[#A66BFF] shrink-0" />
                <span>JEE Advanced — Paper 1 &amp; Paper 2 ({JEE_ADVANCED_PAPERS.length} Papers)</span>
              </h2>
              <Link href="/pyq/jee-advanced" className="text-xs font-bold text-[#A66BFF] hover:underline">
                Full JEE Advanced Archive →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {advYears.map((yr) => (
                <Link
                  key={yr}
                  href={`/pyq/jee-advanced/${yr}`}
                  className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#171A2A] hover:border-[#A66BFF]/60 p-3.5 space-y-2 transition-colors"
                >
                  <div className="flex items-center justify-between text-xs font-extrabold text-slate-900 dark:text-[#F5F7FF]">
                    <span>📌 {yr}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-[#9AA6BF]">
                    Paper 1 &amp; Paper 2
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      ) : (
        /* CHAPTER-WISE PYQ MODE */
        <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={chapterQuery}
                onChange={(e) => setChapterQuery(e.target.value)}
                placeholder="Search any of 82 PCM chapters..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070910] border border-slate-200 dark:border-white/10 text-xs"
              />
            </div>

            <div className="flex gap-1.5">
              {(['all', 'physics', 'chemistry', 'mathematics'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setChapterSubject(s)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize ${
                    chapterSubject === s
                      ? 'bg-gradient-to-r from-[#4F8CFF] to-[#A66BFF] text-white'
                      : 'bg-slate-100 dark:bg-[#171A2A] text-slate-600 dark:text-[#9AA6BF]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredChapters.map((c) => {
              const pyqCount = allPyqs.filter((q) => q.chapterId === c.id).length;
              return (
                <Link
                  key={c.id}
                  href={`/iit/chapters/${c.id}`}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-[#171A2A] border border-slate-200 dark:border-white/10 hover:border-[#4F8CFF]/60 flex items-center justify-between gap-3 transition-colors"
                >
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase text-[#4F8CFF]">
                      {c.subject} · Class {c.classLevel}
                    </span>
                    <div className="text-xs font-extrabold truncate text-slate-900 dark:text-[#F5F7FF]">
                      {c.title}
                    </div>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-[#A66BFF] shrink-0">
                    {pyqCount} PYQ
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <IITTopicTutorWidget
        chapterId="pyq-portal"
        subject="physics"
        chapterTitle="PYQ Doubt Solver"
      />
    </SectionTransition>
  );
}
