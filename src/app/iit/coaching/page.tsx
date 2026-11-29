'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { GraduationCap, Search, ExternalLink, ShieldCheck } from 'lucide-react';
import { getJEEStudyMaterials } from '@/lib/iit/jeemasterStore';
import { JEEStudyMaterialItem } from '@/types/jeemaster';
import { IITSubjectId } from '@/types/iit';

export default function IITCoachingMaterialPage() {
  const [items, setItems] = useState<JEEStudyMaterialItem[]>([]);
  const [subject, setSubject] = useState<'all' | IITSubjectId | 'pcm'>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const sync = () =>
      setItems(getJEEStudyMaterials().filter((m) => m.kind === 'coaching_material' && m.isPublished));
    sync();
    window.addEventListener('jeemaster_cms_updated', sync);
    return () => window.removeEventListener('jeemaster_cms_updated', sync);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (subject !== 'all' && item.subject !== subject) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.authorOrProvider.toLowerCase().includes(q)
      );
    });
  }, [items, subject, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A66BFF]/15 border border-[#A66BFF]/30 text-[#A66BFF] text-xs font-bold">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Authorized Modules, Worksheets &amp; Institutional Lectures</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">Coaching Material &amp; Open Institutional Repositories</h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9AA6BF]">
          Features authorized institutional repositories (IIT PAL, NCERT Exemplar) and administrator-approved worksheets. Commercial coaching PDFs are never distributed without explicit authorization.
        </p>

        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search provider, module, worksheet..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070910] border border-slate-200 dark:border-white/10 text-xs"
            />
          </div>
          <select value={subject} onChange={(e) => setSubject(e.target.value as 'all' | IITSubjectId | 'pcm')} aria-label="Filter coaching materials by subject" className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070910] border border-slate-200 dark:border-white/10 text-xs">
            <option value="all">All Subjects</option>
            <option value="pcm">Full PCM</option>
            <option value="physics">Physics</option>
            <option value="chemistry">Chemistry</option>
            <option value="mathematics">Mathematics</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-10 text-center text-xs text-slate-500 space-y-3">
          <p>No coaching materials match your filter.</p>
          <Link href="/iit/admin" className="inline-block px-4 py-2 rounded-xl bg-[#A66BFF] text-white font-bold">
            Publish Authorized Material in CMS Admin
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((m) => (
            <div key={m.id} className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="px-2 py-0.5 rounded bg-[#A66BFF]/15 text-[#A66BFF] font-bold uppercase">
                    {m.resourceType}
                  </span>
                  <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                    <ShieldCheck className="w-3 h-3" /> {m.availability.replace('_', ' ')}
                  </span>
                </div>
                <h2 className="text-base font-extrabold">{m.title}</h2>
                <p className="text-xs font-semibold text-[#4F8CFF]">{m.authorOrProvider}</p>
                <p className="text-xs text-slate-600 dark:text-[#9AA6BF]">{m.description}</p>
                <p className="text-[11px] text-slate-500">Source: {m.sourceAttribution}</p>
              </div>

              {m.accessUrl ? (
                <a
                  href={m.accessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#171A2A] hover:border-[#A66BFF] border border-white/10 text-white text-xs font-bold"
                >
                  <span>Access Official Material</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <div className="py-2 rounded-xl bg-slate-100 dark:bg-[#171A2A] text-center text-xs text-slate-500">
                  Authorized file pending upload
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
