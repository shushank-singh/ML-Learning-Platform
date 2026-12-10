'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Network, Lock } from 'lucide-react';
import { IIT_CHAPTERS } from '@/data/iit';
import { getJEEMindMaps } from '@/lib/iit/jeemasterStore';
import { MindMapViewer } from '@/components/iit/visuals/MindMapViewer';
import { JEEMindMap } from '@/types/jeemaster';
import { IITSubjectId } from '@/types/iit';
import { useAuth } from '@/context/AuthContext';
import { isFreeIITMindMapChapter } from '@/lib/entitlements/academyFreeTier';
import { AcademyPaywallGuard } from '@/components/payments/AcademyPaywallGuard';

export default function IITMindMapsPage() {
  const { isOwner, isAdmin, canAccessTrack } = useAuth();
  const hasFullIITAccess = isOwner || isAdmin || canAccessTrack('iit');
  const [mindMaps, setMindMaps] = useState<JEEMindMap[]>([]);
  const [subject, setSubject] = useState<'all' | IITSubjectId>('all');
  const [selectedChapterId, setSelectedChapterId] = useState<string>(IIT_CHAPTERS[0]?.id || 'phy-units-measurements');

  useEffect(() => {
    const sync = () => setMindMaps(getJEEMindMaps().filter((m) => m.isPublished));
    sync();
    window.addEventListener('jeemaster_cms_updated', sync);
    return () => window.removeEventListener('jeemaster_cms_updated', sync);
  }, []);

  const chapters = useMemo(
    () => IIT_CHAPTERS.filter((c) => subject === 'all' || c.subject === subject),
    [subject]
  );

  const activeMap = mindMaps.find((m) => m.chapterId === selectedChapterId);
  const activeChapter = IIT_CHAPTERS.find((c) => c.id === selectedChapterId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="rounded-3xl border border-slate-200 dark:border-white/10 jee-card p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/15 border border-pink-500/30 text-pink-400 text-xs font-bold">
          <Network className="w-3.5 h-3.5" />
          <span>Interactive Visual Mind Maps ({mindMaps.length} Published)</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-[#F5F7FF]">
          Chapter Concept Maps
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9AA6BF]">
          Zoom, search nodes, collapse/expand branches, export JSON, and jump directly to chapter notes, formulas, and PYQs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-white/10 jee-card p-4 space-y-3">
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value as 'all' | IITSubjectId)}
            aria-label="Filter chapters by subject"
            className="w-full px-3 py-2 rounded-xl jee-card-elevated border border-slate-200 dark:border-white/10 text-xs"
          >
            <option value="all">All Subjects</option>
            <option value="physics">Physics</option>
            <option value="chemistry">Chemistry</option>
            <option value="mathematics">Mathematics</option>
          </select>

          <div className="max-h-[500px] overflow-y-auto space-y-1.5">
            {chapters.map((c) => {
              const hasMap = mindMaps.some((m) => m.chapterId === c.id);
              const isLocked = !hasFullIITAccess && !isFreeIITMindMapChapter(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedChapterId(c.id)}
                  className={`w-full text-left p-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                    selectedChapterId === c.id
                      ? 'bg-[#4F8CFF]/15 border-[#4F8CFF] font-bold'
                      : 'jee-card-elevated border-slate-200 dark:border-white/5'
                  }`}
                >
                  <span className="truncate">{c.title}</span>
                  <span className="flex items-center gap-1.5 shrink-0">
                    <span className={`text-[10px] font-mono ${hasMap ? 'text-emerald-400' : 'text-slate-400'}`}>
                      {hasMap ? 'Published' : 'Empty'}
                    </span>
                    {isLocked && <Lock className="w-3 h-3 text-slate-400" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-8">
          {!hasFullIITAccess && !isFreeIITMindMapChapter(selectedChapterId) ? (
            <AcademyPaywallGuard academy="iit">{null}</AcademyPaywallGuard>
          ) : (
            <MindMapViewer mindMap={activeMap} chapterTitle={activeChapter?.title} />
          )}
        </div>
      </div>
    </div>
  );
}
