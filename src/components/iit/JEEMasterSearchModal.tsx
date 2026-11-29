'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, X, BookOpen, Calculator, HelpCircle, BookMarked, ArrowRight } from 'lucide-react';
import { ALL_IIT_FORMULAS, ALL_IIT_QUESTIONS, IIT_CHAPTERS } from '@/data/iit';
import { ALL_PYQ_QUESTIONS } from '@/data/pyq';
import { INITIAL_STUDY_MATERIALS } from '@/data/iit/jeemasterCatalog';

interface JEEMasterSearchModalProps {
  open: boolean;
  onClose: () => void;
}

export const JEEMasterSearchModal: React.FC<JEEMasterSearchModalProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { chapters: IIT_CHAPTERS.slice(0, 5), formulas: [], questions: [], materials: [] };
    return {
      chapters: IIT_CHAPTERS.filter(
        (c) => c.title.toLowerCase().includes(q) || c.subtitle.toLowerCase().includes(q)
      ).slice(0, 6),
      formulas: ALL_IIT_FORMULAS.filter(
        (f) => f.title.toLowerCase().includes(q) || f.variables.toLowerCase().includes(q)
      ).slice(0, 4),
      questions: [...ALL_PYQ_QUESTIONS, ...ALL_IIT_QUESTIONS]
        .filter((item) => item.stem.toLowerCase().includes(q))
        .slice(0, 4),
      materials: INITIAL_STUDY_MATERIALS.filter(
        (m) => m.title.toLowerCase().includes(q) || m.authorOrProvider.toLowerCase().includes(q)
      ).slice(0, 4),
    };
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center pt-16 px-4"
      onClick={onClose}
      role="dialog"
      aria-label="Global JEE MASTER Search"
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-[#4F8CFF]/30 bg-[#10121F] text-[#F5F7FF] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search className="w-4 h-4 text-[#4F8CFF] shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search PCM chapters, formulas, PYQs, NCERT/books..."
            className="flex-1 bg-transparent text-sm text-[#F5F7FF] placeholder-[#9AA6BF] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-[#9AA6BF] hover:text-white"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5 text-xs">
          {results.chapters.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#9AA6BF] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#4F8CFF]" /> Chapters &amp; Notes
              </span>
              {results.chapters.map((c) => (
                <Link
                  key={c.id}
                  href={`/iit/chapters/${c.id}`}
                  onClick={onClose}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#171A2A] hover:border-[#4F8CFF]/50 border border-white/5 transition-colors"
                >
                  <div>
                    <div className="font-bold text-[#F5F7FF]">{c.title}</div>
                    <div className="text-[11px] text-[#9AA6BF] capitalize">
                      {c.subject} · Class {c.classLevel}
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#9AA6BF]" />
                </Link>
              ))}
            </div>
          )}

          {results.formulas.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#9AA6BF] flex items-center gap-1.5">
                <Calculator className="w-3.5 h-3.5 text-[#A66BFF]" /> Formulas
              </span>
              {results.formulas.map((f) => (
                <Link
                  key={f.id}
                  href={`/iit/chapters/${f.chapterId}`}
                  onClick={onClose}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#171A2A] border border-white/5"
                >
                  <span className="font-semibold text-[#F5F7FF]">{f.title}</span>
                  <span className="text-[10px] font-mono text-[#A66BFF] capitalize">{f.subject}</span>
                </Link>
              ))}
            </div>
          )}

          {results.questions.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#9AA6BF] flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-emerald-400" /> Practice &amp; PYQs
              </span>
              {results.questions.map((item) => (
                <Link
                  key={item.id}
                  href={'paperId' in item ? '/pyq' : '/iit/practice'}
                  onClick={onClose}
                  className="block p-2.5 rounded-xl bg-[#171A2A] border border-white/5 truncate text-[#F5F7FF]"
                >
                  {item.stem.slice(0, 110)}...
                </Link>
              ))}
            </div>
          )}

          {results.materials.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#9AA6BF] flex items-center gap-1.5">
                <BookMarked className="w-3.5 h-3.5 text-amber-400" /> Books &amp; Coaching Materials
              </span>
              {results.materials.map((m) => (
                <Link
                  key={m.id}
                  href={m.kind === 'book' ? '/iit/books' : '/iit/coaching'}
                  onClick={onClose}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#171A2A] border border-white/5"
                >
                  <span className="font-semibold text-[#F5F7FF]">{m.title}</span>
                  <span className="text-[10px] text-[#9AA6BF]">{m.authorOrProvider}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
