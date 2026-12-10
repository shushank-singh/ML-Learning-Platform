'use client';

import React from 'react';
import Link from 'next/link';
import {
  Compass,
  ArrowRight,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { Reveal, SpringButton } from '@/components/motion';

export const FinalCTASection: React.FC = () => {
  return (
    <Reveal>
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-700 p-5 sm:p-8 lg:p-12 text-white shadow-apple-lg border border-indigo-500/20">
        {/* Background ambient lighting */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-80 h-80 bg-white/[0.08] rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-80 h-80 bg-cyan-400/[0.12] rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 text-white text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
            <span>Begin Your AI Engineering Journey Today</span>
          </div>

          <h2 className="type-h1 text-white">
            Master Modern AI &amp; Machine Learning from First Principles
          </h2>

          <p className="text-sm sm:text-base text-indigo-100 max-w-2xl mx-auto type-body font-normal">
            From linear regression calculus to multi-agent state graphs and GPU serving, build the skills required for modern artificial intelligence engineering.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <SpringButton className="w-full sm:w-auto">
              <Link
                href="/curriculum"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-indigo-700 font-bold text-sm transition-colors shadow-apple-md w-full sm:w-auto min-h-[44px]"
              >
                <Compass className="w-4 h-4" />
                <span>Explore Full Curriculum</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </SpringButton>

            <SpringButton className="w-full sm:w-auto">
              <Link
                href="/code-lab"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-950/40 hover:bg-indigo-950/60 border border-white/25 text-white font-semibold text-sm transition-colors w-full sm:w-auto min-h-[44px]"
              >
                <Terminal className="w-4 h-4 text-cyan-300" />
                <span>Launch Python Code Lab</span>
              </Link>
            </SpringButton>
          </div>
        </div>
      </section>
    </Reveal>
  );
};

