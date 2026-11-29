'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Bookmark, Trash2 } from 'lucide-react';
import { PYQ_QUESTIONS_BY_ID } from '@/data/pyq';
import { getLocalPYQBookmarks, removeLocalPYQBookmark } from '@/lib/pyq/storage';
import { IITMarkdownMath } from '@/components/iit/IITMarkdownMath';
import { PYQBookmarkRecord } from '@/types/pyq';

export default function PYQBookmarksPage() {
  const [bookmarks, setBookmarks] = useState<PYQBookmarkRecord[]>([]);

  useEffect(() => {
    const sync = () => setBookmarks(getLocalPYQBookmarks());
    sync();
    window.addEventListener('pyq_data_updated', sync);
    return () => window.removeEventListener('pyq_data_updated', sync);
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-2">
        <Link
          href="/pyq"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-amber-600"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to PYQ Portal
        </Link>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Bookmark className="w-5 h-5 text-amber-500" />
          <span>Saved PYQ Bookmarks ({bookmarks.length})</span>
        </h1>
      </div>

      {bookmarks.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center text-xs text-slate-500">
          No bookmarked PYQs yet. Bookmark tricky questions during any paper simulation or review.
        </div>
      ) : (
        <div className="space-y-4">
          {bookmarks.map((bm) => {
            const q = PYQ_QUESTIONS_BY_ID[bm.questionId];
            if (!q) return null;
            return (
              <div
                key={bm.questionId}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-slate-500">
                    {q.exam} | {q.examYear} | {q.shiftLabel} | {q.subject.toUpperCase()} | Q.{q.originalQuestionNumber}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeLocalPYQBookmark(bm.questionId)}
                    className="p-1.5 text-slate-400 hover:text-rose-500"
                    title="Remove bookmark"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-sm text-slate-900 dark:text-slate-100">
                  <IITMarkdownMath content={q.stem} />
                </div>
                {bm.personalNote && (
                  <p className="text-xs p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200">
                    <strong>Note:</strong> {bm.personalNote}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
