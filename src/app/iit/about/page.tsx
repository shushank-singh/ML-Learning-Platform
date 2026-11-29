'use client';

import React from 'react';
import Link from 'next/link';
import { Info, Shield, BookCheck, Mail } from 'lucide-react';

export default function IITAboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4F8CFF]/15 border border-[#4F8CFF]/30 text-[#4F8CFF] text-xs font-bold">
          <Info className="w-3.5 h-3.5" />
          <span>About JEE MASTER · AzurLearn</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">Built for Concept-First JEE Mastery</h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9AA6BF] leading-relaxed">
          JEE MASTER combines structured Physics, Chemistry, and Mathematics notes, KaTeX formula sheets, interactive parameter visualizations, Mind Maps, DPPs, historical PYQs, NTA CBT simulation, and AI-guided doubt resolution in one unified workspace.
        </p>
      </div>

      <section id="privacy" className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 space-y-3 text-xs sm:text-sm">
        <h2 className="text-base font-extrabold flex items-center gap-2">
          <Shield className="w-4 h-4 text-emerald-400" />
          <span>Privacy Policy &amp; Data Isolation</span>
        </h2>
        <p className="text-slate-600 dark:text-[#9AA6BF] leading-relaxed">
          Student learning progress, mock test attempts, bookmarks, and PYQ analytics are scoped strictly to each authenticated user via Supabase Row Level Security (`auth.uid() = user_id`). No private attempt data is exposed across accounts, and no fake statistics are ever generated.
        </p>
      </section>

      <section id="terms" className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 space-y-3 text-xs sm:text-sm">
        <h2 className="text-base font-extrabold flex items-center gap-2">
          <BookCheck className="w-4 h-4 text-[#A66BFF]" />
          <span>Content Attribution &amp; Copyright Terms</span>
        </h2>
        <p className="text-slate-600 dark:text-[#9AA6BF] leading-relaxed">
          Official examination questions preserve source provenance (exam year, session, shift, and original question number). Commercial textbooks and coaching materials without open-access rights are only linked to official publisher pages or institutional portals like NCERT and IIT PAL.
        </p>
      </section>

      <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="space-y-1">
          <h2 className="text-base font-extrabold flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#4F8CFF]" /> Support &amp; Feedback
          </h2>
          <p className="text-slate-600 dark:text-[#9AA6BF]">Need help with a derivation or syllabus item? Ask the AI Tutor or explore the hub.</p>
        </div>
        <Link href="/iit/ai-tutor" className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#A66BFF] text-white font-bold">
          Open IIT AI Tutor
        </Link>
      </section>
    </div>
  );
}
