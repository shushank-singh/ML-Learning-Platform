'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Gift, Calendar, ExternalLink, ArrowRight } from 'lucide-react';
import { getJEEGiveaways } from '@/lib/iit/jeemasterStore';
import { JEEGiveawayItem } from '@/types/jeemaster';

export default function IITGiveawaysPage() {
  const [items, setItems] = useState<JEEGiveawayItem[]>([]);

  useEffect(() => {
    const sync = () => setItems(getJEEGiveaways().filter((g) => g.isPublished));
    sync();
    window.addEventListener('jeemaster_cms_updated', sync);
    return () => window.removeEventListener('jeemaster_cms_updated', sync);
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold">
          <Gift className="w-3.5 h-3.5" />
          <span>Community Challenges &amp; Verified Announcements</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">Giveaways &amp; Community Events</h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9AA6BF]">
          Admin-managed community study sprints and announcements. Zero fake prizes or fabricated winner lists.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-10 text-center text-xs text-slate-500">
          No active giveaways or community announcements right now.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((g) => (
            <div key={g.id} className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-bold uppercase">
                  {g.status}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-500">
                  <Calendar className="w-3.5 h-3.5" /> {g.startDate} → {g.endDate}
                </span>
              </div>
              <h2 className="text-lg font-extrabold">{g.title}</h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9AA6BF]">{g.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#171A2A]">
                  <strong className="block mb-1">Eligibility</strong>
                  <span className="text-slate-600 dark:text-[#9AA6BF]">{g.eligibility}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#171A2A]">
                  <strong className="block mb-1">Rules &amp; Transparency</strong>
                  <span className="text-slate-600 dark:text-[#9AA6BF]">{g.rules}</span>
                </div>
              </div>
              {g.entryUrl && (
                g.entryUrl.startsWith('http') ? (
                  <a href={g.entryUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#4F8CFF] text-white text-xs font-bold">
                    <span>Open Official Link</span> <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <Link href={g.entryUrl} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#A66BFF] text-white text-xs font-bold">
                    <span>Participate Now</span> <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
