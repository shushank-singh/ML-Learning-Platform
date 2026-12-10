'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Reveal,
  Stagger,
  StaggerItem,
  FloatingText,
  GradientText,
  SpringButton,
  HoverCard,
  SectionTransition,
} from '@/components/motion';
import {
  Atom,
  Trophy,
  FileText,
  Network,
  Zap,
  Target,
  BookOpen,
  GraduationCap,
  ArrowRight,
  ExternalLink,
  BookMarked,
  Flame,
  Play,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  RefreshCw,
  Star,
  Pin,
} from 'lucide-react';
import { IIT_CURRICULUM_STATS } from '@/data/iit';
import { getPYQCatalogStats } from '@/data/pyq';
import {
  getJEEGiveaways,
  getJEEPinnedResources,
  getJEEStudyMaterials,
} from '@/lib/iit/jeemasterStore';
import { getImportedPYQQuestions } from '@/lib/pyq/storage';
import { getIITProgress, syncIITProgressFromCloud } from '@/lib/iit/progress';
import { computeIITDashboardMetrics } from '@/lib/iit/analytics';
import { useAuth } from '@/context/AuthContext';
import { IITTopicTutorWidget } from '@/components/iit/IITTopicTutorWidget';
import { JEEPinnedResource } from '@/types/jeemaster';
import { IITUserProgress } from '@/types/iit';

const EXPLORE_CARDS = [
  {
    title: 'JEE Hub',
    desc: 'Syllabus, notes, formulas & chapter workspace',
    href: '/iit/syllabus',
    icon: Atom,
    iconBg: 'bg-[#4F8CFF]/15 text-[#4F8CFF] border-[#4F8CFF]/30',
  },
  {
    title: 'Mock Hub',
    desc: 'Chapter-wise & full NTA CBT mock tests',
    href: '/iit/mock-tests',
    icon: Trophy,
    iconBg: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  },
  {
    title: 'Notes',
    desc: 'Long notes, short sheets & formulas',
    href: '/iit/notes',
    icon: FileText,
    iconBg: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
  },
  {
    title: 'Mind Maps',
    desc: 'Interactive chapter concept maps',
    href: '/iit/mind-maps',
    icon: Network,
    iconBg: 'bg-pink-500/15 text-pink-400 border-pink-500/30',
  },
  {
    title: 'DPP',
    desc: 'Daily Practice Problems & streaks',
    href: '/iit/dpp',
    icon: Zap,
    iconBg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  },
  {
    title: 'PYQ',
    desc: 'JEE Main & Advanced previous papers',
    href: '/pyq',
    icon: Target,
    iconBg: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
  },
  {
    title: 'Books',
    desc: 'NCERT open access & reference books',
    href: '/iit/books',
    icon: BookOpen,
    iconBg: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
  },
  {
    title: 'Coaching Material',
    desc: 'IIT PAL, NCERT Exemplar & worksheets',
    href: '/iit/coaching',
    icon: GraduationCap,
    iconBg: 'bg-violet-500/15 text-[#A66BFF] border-[#A66BFF]/30',
  },
];

const WHY_FEATURES = [
  {
    title: 'Curated Study Resources',
    desc: 'Structured Physics, Chemistry & Mathematics notes, formula sheets, mind maps, and verified materials organized chapter by chapter.',
    icon: BookMarked,
  },
  {
    title: 'Practice with Purpose',
    desc: 'Solve topic-wise DPPs, historical JEE Main shifts, and JEE Advanced papers built around authentic CBT patterns.',
    icon: Target,
  },
  {
    title: 'Fast & Distraction-Free',
    desc: 'Distraction-free light & dark interface, KaTeX math clarity, and keyboard search help students focus on concepts instead of clutter.',
    icon: Zap,
  },
  {
    title: 'Always Improving',
    desc: 'Admins can verify and import additional historical shifts, mind maps, and DPP sets while tracking your real progress.',
    icon: RefreshCw,
  },
];

export const IITDashboardHome: React.FC = () => {
  const { user, profile } = useAuth();
  const [progress, setProgress] = useState<IITUserProgress | null>(null);
  const [pinned, setPinned] = useState<JEEPinnedResource[]>([]);
  const [materialsCount, setMaterialsCount] = useState(0);
  const [giveawaysCount, setGiveawaysCount] = useState(0);
  const [importedPyqCount, setImportedPyqCount] = useState(0);

  useEffect(() => {
    const sync = () => {
      setProgress(getIITProgress());
      setPinned(getJEEPinnedResources().filter((p) => p.isPinned));
      setMaterialsCount(getJEEStudyMaterials().filter((m) => m.isPublished).length);
      setGiveawaysCount(getJEEGiveaways().filter((g) => g.isPublished).length);
      setImportedPyqCount(getImportedPYQQuestions().length);
    };
    sync();
    window.addEventListener('iit_progress_updated', sync);
    window.addEventListener('jeemaster_cms_updated', sync);
    window.addEventListener('pyq_data_updated', sync);
    if (user) void syncIITProgressFromCloud();
    return () => {
      window.removeEventListener('iit_progress_updated', sync);
      window.removeEventListener('jeemaster_cms_updated', sync);
      window.removeEventListener('pyq_data_updated', sync);
    };
  }, [user]);

  const metrics = useMemo(
    () => (progress ? computeIITDashboardMetrics(progress) : null),
    [progress]
  );

  const pyqStats = useMemo(() => getPYQCatalogStats(), []);
  const displayName =
    profile?.full_name || user?.user_metadata?.full_name || user?.email?.split('@')[0] || null;

  return (
    <SectionTransition className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16">
      {/* B. HERO SECTION */}
      <section className="text-center space-y-6 pt-2 pb-6 relative">
        <Stagger immediate staggerDelay={0.07} className="space-y-6">
          <StaggerItem>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-200/80 dark:border-amber-800/70 text-amber-700 dark:text-amber-300 text-xs font-semibold shadow-apple-xs">
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              <span>Your Complete JEE Preparation Hub{displayName ? ` · ${displayName}` : ''}</span>
            </div>
          </StaggerItem>

          <StaggerItem>
            <h1 className="type-display text-slate-900 dark:text-[#F5F7FF]">
              Crack IIT JEE with{' '}
              <FloatingText amplitude={7} duration={6.5}>
                <GradientText variant="iit">
                  JEE MASTER
                </GradientText>
              </FloatingText>
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="text-sm sm:text-base text-slate-600 dark:text-[#9AA6BF] max-w-2xl mx-auto type-body">
              Everything you need — Notes, Mind Maps, DPP, PYQs, Books &amp; Coaching Material.{' '}
              <strong className="text-slate-900 dark:text-[#F5F7FF]">All structured, all in one place.</strong>
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <SpringButton>
                <Link
                  href={metrics?.continueChapter ? `/iit/chapters/${metrics.continueChapter.id}` : '/iit/syllabus'}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white text-sm font-bold shadow-apple-md transition-colors"
                >
                  {metrics?.continueChapter ? <Play className="w-4 h-4" /> : null}
                  <span>{metrics?.continueChapter ? `Resume: ${metrics.continueChapter.title}` : 'Start Learning'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </SpringButton>

              <SpringButton>
                <Link
                  href="/pyq"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface-base border border-hairline hover:border-amber-400/60 text-foreground text-sm font-bold shadow-apple-xs transition-colors"
                >
                  <span>Solve PYQs</span>
                  <ArrowRight className="w-4 h-4 text-amber-500" />
                </Link>
              </SpringButton>
            </div>
          </StaggerItem>
        </Stagger>

        {/* Real Student Activity Snapshot Strip (if any activity recorded or signed in) */}
        {metrics && (metrics.completedChaptersCount > 0 || metrics.questionsAttempted > 0 || metrics.currentStreakDays > 0) && (
          <div className="max-w-3xl mx-auto mt-6 rounded-2xl border border-amber-500/25 bg-surface-base p-3.5 shadow-apple-xs flex flex-wrap items-center justify-center gap-5 text-xs">
            <span className="inline-flex items-center gap-1.5 font-bold text-amber-500">
              <Flame className="w-4 h-4" /> {metrics.currentStreakDays}d Streak
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-[#F5F7FF]">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              {metrics.completedChaptersCount}/{metrics.totalApplicableChapters} Chapters Done
            </span>
            <span className="text-slate-700 dark:text-[#9AA6BF]">
              Accuracy:{' '}
              <strong className="text-slate-900 dark:text-[#F5F7FF]">
                {metrics.overallAccuracyPct !== null ? `${metrics.overallAccuracyPct}%` : '—'}
              </strong>{' '}
              ({metrics.questionsAttempted} attempts)
            </span>
            <Link href="/iit/analytics" className="font-bold text-amber-600 dark:text-amber-400 hover:underline">
              Full Analytics →
            </Link>
          </div>
        )}
      </section>

      {/* C. PINNED RESOURCES */}
      <section className="space-y-5">
        <div className="text-center space-y-1.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-[#10121F] border border-slate-200 dark:border-white/10 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-[#9AA6BF]">
            <Star className="w-3.5 h-3.5 text-amber-500" />
            <span>Featured By Admin</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-[#F5F7FF] flex items-center justify-center gap-2">
            <Pin className="w-5 h-5 text-[#4F8CFF]" />
            <span>Pinned Resources</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-[#9AA6BF]">
            Hand-picked highlights for your JEE preparation.
          </p>
        </div>

        {pinned.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 text-center text-xs text-slate-500 dark:text-[#9AA6BF]">
            No resources currently pinned. Admins can feature items in <Link href="/iit/admin" className="text-[#4F8CFF] underline">CMS Admin</Link>.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {pinned.map((item) => {
              const cardContent = (
                <div className="h-full rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] hover:border-[#4F8CFF]/50 p-5 flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#4F8CFF]/20 to-[#A66BFF]/20 border border-[#4F8CFF]/30 text-[#4F8CFF] text-xs font-extrabold flex items-center justify-center">
                        {item.badgeLetter}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#A66BFF]">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-[#F5F7FF]">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-[#9AA6BF] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100 dark:border-white/5">
                    <span className="text-[10px] font-mono text-slate-400">{item.provider}</span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#4F8CFF]">
                      Open {item.isExternal ? <ExternalLink className="w-3 h-3" /> : <ArrowRight className="w-3 h-3" />}
                    </span>
                  </div>
                </div>
              );

              return item.isExternal ? (
                <a key={item.id} href={item.href} target="_blank" rel="noopener noreferrer">
                  {cardContent}
                </a>
              ) : (
                <Link key={item.id} href={item.href}>
                  {cardContent}
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* D. EXPLORE RESOURCES */}
      <Reveal className="space-y-5">
        <div className="text-center space-y-1.5">
          <h2 className="type-h2 text-slate-900 dark:text-[#F5F7FF]">
            Explore Resources
          </h2>
          <p className="text-xs text-slate-500 dark:text-[#9AA6BF]">
            Pick a section and start your structured JEE preparation.
          </p>
        </div>

        <Stagger staggerDelay={0.04} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {EXPLORE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <StaggerItem key={card.title} className="h-full">
                <HoverCard className="h-full">
                  <Link
                    href={card.href}
                    className="group h-full rounded-2xl border border-hairline bg-surface-base hover:border-amber-400/60 p-4 flex items-center justify-between gap-3 shadow-apple-xs hover:shadow-apple-md transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${card.iconBg}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-extrabold text-slate-900 dark:text-[#F5F7FF] flex items-center gap-1.5">
                          <span className="truncate">{card.title}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-[#9AA6BF] truncate">
                          {card.desc}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-500 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </HoverCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Reveal>

      {/* E. VERIFIED PLATFORM STATISTICS */}
      <section aria-label="Verified Platform Statistics" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-5 text-center space-y-1">
          <div className="text-2xl sm:text-3xl font-black font-mono text-[#4F8CFF]">
            {IIT_CURRICULUM_STATS.totalChapters}
          </div>
          <div className="text-xs font-semibold text-slate-600 dark:text-[#9AA6BF]">
            PCM Chapters Covered
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-5 text-center space-y-1">
          <div className="text-2xl sm:text-3xl font-black font-mono text-[#A66BFF]">
            {IIT_CURRICULUM_STATS.totalMockTests}
          </div>
          <div className="text-xs font-semibold text-slate-600 dark:text-[#9AA6BF]">
            CBT Mock Tests Ready
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-5 text-center space-y-1">
          <div className="text-2xl sm:text-3xl font-black font-mono text-amber-400">
            {IIT_CURRICULUM_STATS.totalQuestions + pyqStats.verifiedQuestionsCount + importedPyqCount}
          </div>
          <div className="text-xs font-semibold text-slate-600 dark:text-[#9AA6BF]">
            Verified Practice &amp; PYQs
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-5 text-center space-y-1">
          <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-400">
            {materialsCount + IIT_CURRICULUM_STATS.totalFormulas + giveawaysCount}
          </div>
          <div className="text-xs font-semibold text-slate-600 dark:text-[#9AA6BF]">
            Formulas &amp; Catalog Items
          </div>
        </div>
      </section>

      {/* F. WHY JEE MASTER */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-slate-100 dark:bg-[#10121F] border border-slate-200 dark:border-white/10 text-[10px] font-bold uppercase tracking-wider text-[#4F8CFF]">
            Why JEE MASTER
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-[#F5F7FF]">
            Built for Serious{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4F8CFF] to-[#A66BFF]">
              JEE Aspirants
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9AA6BF] max-w-xl mx-auto">
            Everything you need for JEE Main &amp; Advanced preparation in one distraction-free platform.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WHY_FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-5 space-y-3"
              >
                <div className="w-9 h-9 rounded-xl bg-[#4F8CFF]/15 border border-[#4F8CFF]/30 text-[#4F8CFF] flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-[#F5F7FF]">
                  {feat.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-[#9AA6BF] leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* G. FINAL CTA + JEE PRO PLAN CARD */}
      <section className="rounded-3xl border border-[#4F8CFF]/25 bg-white/80 dark:bg-[#10121F]/90 p-8 sm:p-10 text-center space-y-4">
        <span className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-[#4F8CFF]/20 to-[#A66BFF]/20 border border-[#4F8CFF]/30 text-[#4F8CFF] text-[10px] font-bold uppercase tracking-wider">
          Aspirant Membership &amp; Pro Access
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-[#F5F7FF]">
          Ready to Master JEE?
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9AA6BF] max-w-xl mx-auto">
          Study core PCM notes, formula sheets, and sample DPPs free — or unlock full-length Mock Hub analytics and unlimited AI Tutor sessions with Pro.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/iit/syllabus"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#A66BFF] text-white text-sm font-bold shadow-lg"
          >
            <span>Start Learning</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-xs font-bold text-amber-500 dark:text-amber-300 hover:bg-amber-500/25"
          >
            <Sparkles className="w-4 h-4" />
            <span>Explore Pro Plans</span>
          </Link>
          <Link
            href="/iit/giveaways"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 dark:bg-[#171A2A] border border-slate-200 dark:border-white/10 text-xs font-bold text-slate-800 dark:text-[#F5F7FF]"
          >
            <ShieldCheck className="w-4 h-4 text-[#4F8CFF]" />
            <span>Community &amp; Giveaways</span>
          </Link>
        </div>
      </section>

      {/* Floating AI Tutor with Friendly Greeting Bubble */}
      <IITTopicTutorWidget
        chapterId="iit-master-hub"
        subject="physics"
        chapterTitle="JEE MASTER Doubt Solver"
      />
    </SectionTransition>
  );
};
