'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  Cpu,
  Stethoscope,
  ArrowRight,
  Layers,
  Box,
  PlayCircle,
  CheckSquare,
  Terminal,
  Sliders,
  Sparkles,
  CheckCircle2,
  GraduationCap,
} from 'lucide-react';
import { getOverallPlatformStats } from '@/data/learningPlatformConfig';
import { IIT_CURRICULUM_STATS } from '@/data/iit';
import {
  Stagger,
  StaggerItem,
  FloatingText,
  GradientText,
  SpringButton,
  HoverCard,
  SectionTransition,
} from '@/components/motion';
import {
  MBBS_CURRICULUM_STATS,
  SCIENTIFIC_ANIMATIONS,
  HEART_STRUCTURES,
  SKELETON_STRUCTURES,
  BRAIN_STRUCTURES,
  LUNGS_STRUCTURES,
  KIDNEYS_STRUCTURES,
  LIVER_STRUCTURES,
  EYE_STRUCTURES,
} from '@/data/medverse';

const PlatformFooter = dynamic(
  () => import('@/components/dashboard/PlatformFooter').then((m) => m.PlatformFooter),
  { ssr: true }
);
const GsapScrollEffects = dynamic(
  () => import('@/components/motion/GsapScrollEffects').then((m) => m.GsapScrollEffects),
  { ssr: false }
);

export const PlatformHomeOverview: React.FC = () => {
  const engineeringStats = useMemo(() => getOverallPlatformStats(null), []);
  const totalGlbStructures =
    HEART_STRUCTURES.length +
    SKELETON_STRUCTURES.length +
    BRAIN_STRUCTURES.length +
    LUNGS_STRUCTURES.length +
    KIDNEYS_STRUCTURES.length +
    LIVER_STRUCTURES.length +
    EYE_STRUCTURES.length;

  const featuredImplementedTools = [
    {
      wing: 'Engineering',
      title: 'Python Code Lab & ML Playground',
      href: '/code-lab',
      icon: Terminal,
      accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/70',
      description: 'Run Python in-browser via Pyodide WebAssembly and tune ML visualizers interactively.',
    },
    {
      wing: 'Engineering',
      title: 'DSA, Python & Java Visual Labs',
      href: '/playground',
      icon: Sliders,
      accent: 'text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/70',
      description: 'Step through trees, graphs, gradient descent, CPython memory frames, and JVM internals.',
    },
    {
      wing: 'Engineering',
      title: 'AI Tutor & Mock Interviews',
      href: '/ai-tutor',
      icon: Sparkles,
      accent: 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/70',
      description: 'Contextual concept guidance alongside timed engineering interview and coding rounds.',
    },
    {
      wing: 'Doctor',
      title: '3D Anatomical Atlas (7 GLB Organs)',
      href: '/doctor/anatomy',
      icon: Box,
      accent: 'text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/70',
      description: `${totalGlbStructures} selectable structures across Heart, Skeleton, Brain, Lungs, Kidneys, Liver, and Eye with X-Ray, 3D Pins, and Draw/PNG.`,
    },
    {
      wing: 'Doctor',
      title: 'Scientific Animation Studio',
      href: '/doctor/animations',
      icon: PlayCircle,
      accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/70',
      description: `${SCIENTIFIC_ANIMATIONS.length} timeline-driven mechanisms with scrubbing, 0.5x/1x/2x speeds, Step-by-Step mode, and skeleton elbow kinematics.`,
    },
    {
      wing: 'Doctor',
      title: 'MBBS Notes, Cases & SM-2 Quizzes',
      href: '/doctor/quizzes',
      icon: CheckSquare,
      accent: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/70',
      description: 'High-yield 60s/2m structured MBBS notes, synthetic clinical cases, and spaced-repetition retention tracking.',
    },
  ];

  return (
    <SectionTransition className="min-h-screen bg-[var(--background)] text-[var(--foreground)] font-sans transition-colors duration-200">
      <GsapScrollEffects scopeSelector="#landing-gsap-scope" />
      <div id="landing-gsap-scope" className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-12 sm:space-y-16">
        {/* 1. HERO: CONCISE IMPLEMENTED PLATFORM OVERVIEW */}
        <section className="relative overflow-hidden rounded-3xl surface-gradient-soft shadow-apple-lg p-6 sm:p-10 lg:p-12">
          <div data-gsap-scroll-drift className="hidden sm:block absolute -top-32 -left-24 w-96 h-96 bg-indigo-500/[0.06] dark:bg-indigo-500/[0.1] rounded-full blur-2xl pointer-events-none" />
          <div data-gsap-scroll-drift className="hidden sm:block absolute -bottom-32 -right-24 w-96 h-96 bg-teal-500/[0.06] dark:bg-teal-500/[0.09] rounded-full blur-2xl pointer-events-none" />

          <Stagger immediate staggerDelay={0.07} className="relative z-10 max-w-4xl space-y-5">
            <StaggerItem>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800/80 text-indigo-700 dark:text-indigo-300 text-xs font-semibold shadow-apple-xs">
                <Layers className="w-3.5 h-3.5" />
                <span>AzurLearn Multi-Academy Learning Hub</span>
              </div>
            </StaggerItem>

            <StaggerItem>
              <h1 className="type-display text-slate-900 dark:text-white">
                Interactive Learning Built for{' '}
                <FloatingText amplitude={7} duration={6.5}>
                  <GradientText variant="shared">
                    Engineering &amp; Medicine.
                  </GradientText>
                </FloatingText>
              </h1>
            </StaggerItem>

            <StaggerItem>
              <p className="text-sm sm:text-base lg:text-lg text-slate-600 dark:text-slate-300 type-body max-w-3xl">
                Explore live code execution, ML simulations, and CS mastery in our{' '}
                <strong className="text-indigo-600 dark:text-indigo-400 font-semibold">Engineering Platform</strong>, launch real WebGL 3D anatomical models and MBBS revision workflows in our{' '}
                <strong className="text-teal-600 dark:text-teal-400 font-semibold">Doctor Platform</strong>, or prepare for JEE Main &amp; Advanced in{' '}
                <strong className="text-amber-600 dark:text-amber-400 font-semibold">IIT JEE Prep</strong>.
              </p>
            </StaggerItem>

            {/* Primary Platform Buttons */}
            <StaggerItem>
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <SpringButton>
                  <Link
                    href="/engineering"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors shadow-apple-sm"
                  >
                    <Cpu className="w-4 h-4" />
                    <span>Engineering Platform</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </SpringButton>

                <SpringButton>
                  <Link
                    href="/doctor"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-semibold text-sm transition-colors shadow-apple-sm"
                  >
                    <Stethoscope className="w-4 h-4" />
                    <span>Doctor Platform</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </SpringButton>

                <SpringButton>
                  <Link
                    href="/iit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-semibold text-sm transition-colors shadow-apple-sm"
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span>IIT JEE Prep ({IIT_CURRICULUM_STATS.totalChapters} Ch)</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </SpringButton>
              </div>
            </StaggerItem>
          </Stagger>

          {/* Concise Verified Snapshot */}
          <Stagger staggerDelay={0.05} className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-7 border-t border-hairline">
            <StaggerItem>
              <div className="rounded-2xl bg-surface-base border border-hairline p-4 shadow-apple-xs h-full">
                <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Engineering Platform
                </p>
                <p className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-1">
                  {engineeringStats.totalModules} Modules
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {engineeringStats.totalLessons}+ lessons (AI/ML, DSA, Python, Java)
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="rounded-2xl bg-surface-base border border-hairline p-4 shadow-apple-xs h-full">
                <p className="text-[11px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                  Doctor Platform
                </p>
                <p className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-1">
                  7 Real 3D Organs
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {totalGlbStructures} selectable GLB structures
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="rounded-2xl bg-surface-base border border-hairline p-4 shadow-apple-xs h-full">
                <p className="text-[11px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  Interactive Mechanisms
                </p>
                <p className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-1">
                  {SCIENTIFIC_ANIMATIONS.length} Timelines
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Play/scrub/step sync + X-Ray &amp; Pins
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="rounded-2xl bg-surface-base border border-hairline p-4 shadow-apple-xs h-full">
                <p className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                  MBBS Coverage Status
                </p>
                <p className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-1">
                  {MBBS_CURRICULUM_STATS.subjectsCount} NMC Subjects
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {MBBS_CURRICULUM_STATS.publishedTopicsCount} published interactive topics active
                </p>
              </div>
            </StaggerItem>
          </Stagger>
        </section>

        {/* 2. ENGINEERING, DOCTOR & IIT JEE PLATFORMS OVERVIEW */}
        <Stagger staggerDelay={0.07} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <StaggerItem className="h-full">
            <HoverCard className="h-full rounded-3xl border border-hairline hover:border-indigo-300 dark:hover:border-indigo-700/80 bg-surface-base p-6 sm:p-8 shadow-apple-sm hover:shadow-apple-md transition-colors flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    /engineering
                  </span>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    Engineering Platform
                  </h2>
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Full curriculum and interactive engineering workbench covering Machine Learning, Deep Learning, Transformers, RAG, AI Agents, DSA, Python, and Java.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>In-browser Python Pyodide execution &amp; Java code runner</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>ML Playground, Algorithm Visualizers &amp; Mock Interviews</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>SM-2 Daily Flashcards, Formulas, Projects &amp; Certificates</span>
                </li>
              </ul>
            </div>

            <div>
              <SpringButton>
                <Link
                  href="/engineering"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors shadow-apple-xs"
                >
                  <span>Engineering Platform</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </SpringButton>
            </div>
          </HoverCard>
          </StaggerItem>

          <StaggerItem className="h-full">
          <HoverCard className="h-full rounded-3xl border border-hairline hover:border-teal-300 dark:hover:border-teal-700/80 bg-surface-base p-6 sm:p-8 shadow-apple-sm hover:shadow-apple-md transition-colors flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-teal-600 text-white flex items-center justify-center">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold text-teal-600 dark:text-teal-400">
                    /doctor
                  </span>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    Doctor Platform
                  </h2>
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Dedicated MBBS workstation powered by MedVerse 3D with real Three.js anatomical GLB models, timeline physiology animations, and clinical revision tools.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
                  <span>7 BodyParts3D GLBs (Heart, Skeleton, Brain, Lungs, Kidneys, Liver, Eye)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
                  <span>X-Ray Mode, 3D Pins, Drawing/PNG, Pathology Overlays &amp; Latin/FMA</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
                  <span>60s/2m MBBS Notes, Clinical Vignettes, MCQs &amp; SM-2 Flashcards</span>
                </li>
              </ul>
            </div>

            <div>
              <SpringButton>
                <Link
                  href="/doctor"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold transition-colors shadow-apple-xs"
                >
                  <span>Doctor Platform</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </SpringButton>
            </div>
          </HoverCard>
          </StaggerItem>

          <StaggerItem className="h-full">
          <HoverCard className="h-full rounded-3xl border border-hairline hover:border-amber-300 dark:hover:border-amber-700/80 bg-surface-base p-6 sm:p-8 shadow-apple-sm hover:shadow-apple-md transition-colors flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-amber-600 text-white flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400">
                    /iit
                  </span>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    IIT JEE Prep Platform
                  </h2>
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Complete Class 11 &amp; 12 Physics, Chemistry, and Mathematics mapped to JEE Main &amp; JEE Advanced with KaTeX derivations, PYQs, CBT mocks &amp; IIT AI Tutor.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>{IIT_CURRICULUM_STATS.totalChapters} Chapters mapped separately for Main &amp; Advanced</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>KaTeX Formula Vault, NTA CBT Mock Tests &amp; SM-2 Revision</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>IIT AI Tutor for step-by-step Physics, Chemistry &amp; Maths doubts</span>
                </li>
              </ul>
            </div>

            <div>
              <SpringButton>
                <Link
                  href="/iit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold transition-colors shadow-apple-xs"
                >
                  <span>IIT JEE Platform</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </SpringButton>
            </div>
          </HoverCard>
          </StaggerItem>
        </Stagger>

        {/* 3. IMPLEMENTED HIGHLIGHTS FROM BOTH PLATFORMS */}
        <section id="platform-tools" className="space-y-6 scroll-mt-20">
          <div data-gsap-reveal className="space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              Implemented Capabilities
            </span>
            <h2 className="type-h2 text-slate-900 dark:text-white">
              Key Implemented Features Across All Wings
            </h2>
          </div>

          <Stagger staggerDelay={0.05} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredImplementedTools.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title} className="h-full">
                  <HoverCard className="h-full">
                    <Link
                      href={item.href}
                      className="group h-full rounded-2xl border border-hairline bg-surface-base p-5 hover:border-hairline-strong transition-colors shadow-apple-xs hover:shadow-apple-md flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${item.accent}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-surface-subtle border border-hairline text-slate-600 dark:text-slate-300">
                            {item.wing}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400 type-body">
                          {item.description}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-teal-400">
                        Open Feature <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </Link>
                  </HoverCard>
                </StaggerItem>
              );
            })}
          </Stagger>
        </section>
      </div>

      <PlatformFooter />
    </SectionTransition>
  );
};
