'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Search, ExternalLink, Heart, BookmarkPlus } from 'lucide-react';
import {
  getJEEStudyMaterials,
  getResourceBookmarks,
  toggleResourceBookmark,
} from '@/lib/iit/jeemasterStore';
import { JEEStudyMaterialItem } from '@/types/jeemaster';
import { IITSubjectId } from '@/types/iit';

export default function IITBooksPage() {
  const [books, setBooks] = useState<JEEStudyMaterialItem[]>([]);
  const [subject, setSubject] = useState<'all' | IITSubjectId | 'pcm'>('all');
  const [query, setQuery] = useState('');
  const [bookmarks, setBookmarks] = useState<{ favorites: string[]; readingList: string[] }>({
    favorites: [],
    readingList: [],
  });

  useEffect(() => {
    const sync = () => {
      setBooks(getJEEStudyMaterials().filter((m) => m.kind === 'book' && m.isPublished));
      setBookmarks(getResourceBookmarks());
    };
    sync();
    window.addEventListener('jeemaster_cms_updated', sync);
    return () => window.removeEventListener('jeemaster_cms_updated', sync);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((b) => {
      if (subject !== 'all' && b.subject !== subject) return false;
      if (!q) return true;
      return b.title.toLowerCase().includes(q) || b.authorOrProvider.toLowerCase().includes(q);
    });
  }, [books, subject, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-400 text-xs font-bold">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Verified Textbooks &amp; Reference Catalog</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">JEE Books &amp; Official Open-Access Library</h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9AA6BF]">
          Includes legal open-access NCERT textbooks and verified external publisher references. We never host pirated commercial PDFs or fake download buttons.
        </p>

        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title or author..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070910] border border-slate-200 dark:border-white/10 text-xs"
            />
          </div>
          <select value={subject} onChange={(e) => setSubject(e.target.value as 'all' | IITSubjectId | 'pcm')} aria-label="Filter books by subject" className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070910] border border-slate-200 dark:border-white/10 text-xs">
            <option value="all">All Subjects</option>
            <option value="physics">Physics</option>
            <option value="chemistry">Chemistry</option>
            <option value="mathematics">Mathematics</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((b) => {
          const isFav = bookmarks.favorites.includes(b.id);
          const inList = bookmarks.readingList.includes(b.id);
          return (
            <div key={b.id} className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="px-2 py-0.5 rounded bg-[#4F8CFF]/15 text-[#4F8CFF] font-bold uppercase">
                    {b.subject} · {b.availability === 'open_access' ? 'Legal Open Access' : 'External Publisher'}
                  </span>
                  <div className="flex gap-1">
                    <button type="button" onClick={() => toggleResourceBookmark(b.id, 'favorites')} className={`p-1 rounded ${isFav ? 'text-rose-500' : 'text-slate-400'}`} title="Favorite">
                      <Heart className="w-3.5 h-3.5" />
                    </button>
                    <button type="button" onClick={() => toggleResourceBookmark(b.id, 'readingList')} className={`p-1 rounded ${inList ? 'text-amber-400' : 'text-slate-400'}`} title="Reading List">
                      <BookmarkPlus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <h2 className="text-base font-extrabold">{b.title}</h2>
                <p className="text-xs font-semibold text-[#A66BFF]">{b.authorOrProvider} · {b.editionOrYear}</p>
                <p className="text-xs text-slate-600 dark:text-[#9AA6BF] leading-relaxed">{b.description}</p>
                <p className="text-[11px] text-slate-500">Source: {b.sourceAttribution}</p>
              </div>

              {b.accessUrl ? (
                <a
                  href={b.accessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 w-full py-2 rounded-xl bg-slate-100 dark:bg-[#171A2A] hover:border-[#4F8CFF] border border-slate-200 dark:border-white/10 text-xs font-bold"
                >
                  <span>{b.availability === 'open_access' ? 'Open Official Textbook Portal' : 'Visit Official Publisher'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="text-xs text-slate-400 text-center">No external URL configured</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
