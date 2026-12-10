'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { FileText, Search, Bookmark, Calculator, ArrowRight, Printer, Lock } from 'lucide-react';
import { IIT_CHAPTERS, getRevisionNotesForChapter } from '@/data/iit';
import { getIITProgress } from '@/lib/iit/progress';
import { IITMarkdownMath } from '@/components/iit/IITMarkdownMath';
import { IITClassLevel, IITSubjectId, IITUserProgress } from '@/types/iit';
import { useAuth } from '@/context/AuthContext';
import { isFreeIITNoteChapter } from '@/lib/entitlements/academyFreeTier';
import { AcademyPaywallGuard } from '@/components/payments/AcademyPaywallGuard';

export default function IITNotesLibraryPage() {
  const { isOwner, isAdmin, canAccessTrack } = useAuth();
  const hasFullIITAccess = isOwner || isAdmin || canAccessTrack('iit');
  const [subject, setSubject] = useState<'all' | IITSubjectId>('all');
  const [classLevel, setClassLevel] = useState<'all' | IITClassLevel>('all');
  const [viewFilter, setViewFilter] = useState<'all' | 'bookmarked' | 'recent'>('all');
  const [query, setQuery] = useState('');
  const [selectedChapterId, setSelectedChapterId] = useState(IIT_CHAPTERS[0]?.id || '');
  const [progress, setProgress] = useState<IITUserProgress | null>(null);

  useEffect(() => {
    const sync = () => setProgress(getIITProgress());
    sync();
    window.addEventListener('iit_progress_updated', sync);
    return () => window.removeEventListener('iit_progress_updated', sync);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return IIT_CHAPTERS.filter((c) => {
      if (subject !== 'all' && c.subject !== subject) return false;
      if (classLevel !== 'all' && c.classLevel !== classLevel) return false;
      if (viewFilter === 'bookmarked' && !progress?.bookmarkedChapterIds?.includes(c.id)) return false;
      if (viewFilter === 'recent' && progress?.lastVisited?.chapterId !== c.id) return false;
      if (!q) return true;
      return c.title.toLowerCase().includes(q) || c.subtitle.toLowerCase().includes(q);
    });
  }, [subject, classLevel, viewFilter, query, progress]);

  const activeChapter = IIT_CHAPTERS.find((c) => c.id === selectedChapterId) || filtered[0];
  const revNotes = useMemo(
    () => (activeChapter ? getRevisionNotesForChapter(activeChapter.id) : null),
    [activeChapter]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4F8CFF]/15 border border-[#4F8CFF]/30 text-[#4F8CFF] text-xs font-bold">
            <FileText className="w-3.5 h-3.5" />
            <span>Centralized Notes &amp; Revision Library</span>
          </div>
          <div className="flex flex-wrap gap-2 print:hidden">
            <a
              href="/iit/physics-notes/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#A66BFF] text-white text-xs font-bold"
            >
              <FileText className="w-3.5 h-3.5" /> Physics 30-Chapter Notes &amp; Simulations
            </a>
            <a
              href="/iit/chemistry-notes/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#10B981] to-[#3B82F6] text-white text-xs font-bold"
            >
              <FileText className="w-3.5 h-3.5" /> Chemistry 33-Chapter Notes &amp; Simulations
            </a>
            <Link href="/iit/formulas" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#171A2A] text-xs font-bold">
              <Calculator className="w-3.5 h-3.5 text-[#A66BFF]" /> Formula Vault
            </Link>
            <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#171A2A] text-xs font-bold">
              <Printer className="w-3.5 h-3.5" /> Print Sheet
            </button>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold">PCM Notes &amp; Rapid Revision Sheets ({filtered.length})</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 print:hidden">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search chapter notes..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070910] border border-slate-200 dark:border-white/10 text-xs"
            />
          </div>
          <select value={subject} onChange={(e) => setSubject(e.target.value as 'all' | IITSubjectId)} aria-label="Filter by subject" className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070910] border border-slate-200 dark:border-white/10 text-xs">
            <option value="all">All Subjects</option>
            <option value="physics">Physics</option>
            <option value="chemistry">Chemistry</option>
            <option value="mathematics">Mathematics</option>
          </select>
          <select value={classLevel} onChange={(e) => setClassLevel(e.target.value as 'all' | IITClassLevel)} aria-label="Filter by class" className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070910] border border-slate-200 dark:border-white/10 text-xs">
            <option value="all">Class 11 &amp; 12</option>
            <option value="11">Class 11</option>
            <option value="12">Class 12</option>
          </select>
          <select value={viewFilter} onChange={(e) => setViewFilter(e.target.value as 'all' | 'bookmarked' | 'recent')} aria-label="Filter by view" className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070910] border border-slate-200 dark:border-white/10 text-xs">
            <option value="all">All Chapters</option>
            <option value="bookmarked">Bookmarked Only</option>
            <option value="recent">Recently Viewed</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-4 max-h-[600px] overflow-y-auto space-y-1.5 print:hidden">
          {filtered.length === 0 ? (
            <p className="text-xs text-slate-500 p-4 text-center">No notes match this filter.</p>
          ) : (
            filtered.map((ch) => {
              const isLocked = !hasFullIITAccess && !isFreeIITNoteChapter(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setSelectedChapterId(ch.id)}
                  className={`w-full text-left p-3 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                    activeChapter?.id === ch.id
                      ? 'bg-[#4F8CFF]/15 border-[#4F8CFF] font-bold'
                      : 'bg-slate-50 dark:bg-[#171A2A] border-slate-200 dark:border-white/5'
                  }`}
                >
                  <span className="truncate">{ch.title}</span>
                  <span className="flex items-center gap-1.5 shrink-0">
                    {progress?.bookmarkedChapterIds?.includes(ch.id) && <Bookmark className="w-3.5 h-3.5 text-amber-400" />}
                    {isLocked && <Lock className="w-3.5 h-3.5 text-slate-400" />}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {activeChapter && revNotes && (
          !hasFullIITAccess && !isFreeIITNoteChapter(activeChapter.id) ? (
            <div className="lg:col-span-8">
              <AcademyPaywallGuard academy="iit">{null}</AcademyPaywallGuard>
            </div>
          ) : (
            <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase text-[#4F8CFF]">
                  {activeChapter.subject} · Class {activeChapter.classLevel} · Syllabus Mapped
                </span>
                <h2 className="text-xl font-extrabold">{activeChapter.title}</h2>
              </div>
              <Link
                href={`/iit/chapters/${activeChapter.id}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#A66BFF] text-white text-xs font-bold print:hidden"
              >
                <span>Open Full 10-Tab Workspace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#9AA6BF]">
                60-Second Rapid Notes
              </h3>
              <ul className="space-y-2">
                {revNotes.sixtySecondSummary.map((item, idx) => (
                  <li key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-[#171A2A] border border-slate-200 dark:border-white/5 text-xs sm:text-sm">
                    <IITMarkdownMath content={item} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 space-y-1.5 text-xs">
              <strong className="text-rose-400 uppercase tracking-wider block">Exam Traps</strong>
              {revNotes.twoMinuteHighYield.examTraps.map((t, i) => (
                <p key={i}>• <IITMarkdownMath content={t} /></p>
              ))}
            </div>
          </div>
          )
        )}
      </div>
    </div>
  );
}
