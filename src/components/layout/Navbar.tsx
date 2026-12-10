'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import {
  Brain,
  BookOpen,
  Briefcase,
  Compass,
  Sliders,
  Terminal,
  Zap,
  CheckSquare,
  Sparkles,
  Search,
  Menu,
  X,
  Flame,
  Clock,
  LogIn,
  UserPlus,
  ChevronDown,
  LayoutDashboard,
  TreePine,
  Code2,
  Coffee,
  Cpu,
  Bot,
  Activity,
  Server,
  Layers,
  Calculator,
  ChevronRight,
  Award,
  Timer,
  Stethoscope,
  HeartPulse,
  ClipboardCheck,
  GraduationCap,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useDivision } from '@/context/DivisionContext';
import { getProgress } from '@/lib/storage';
import { UserProgressState } from '@/lib/types';
import { UserMenu } from '@/components/auth/UserMenu';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { AzurLearnLogo } from '@/components/shared/AzurLearnLogo';

const SearchModal = dynamic(
  () => import('./SearchModal').then((mod) => mod.SearchModal),
  { ssr: false }
);

interface NavbarProps {
  isAuthPage?: boolean;
}

const AI_ML_TRACKS = [
  { title: 'Machine Learning Core', href: '/curriculum', icon: Brain, badge: 'Phase 0-4', desc: 'Regression, Classification, SVM, Clustering' },
  { title: 'Deep Learning & Neural Networks', href: '/curriculum', icon: Cpu, badge: 'Phase 5', desc: 'Backprop, CNNs, RNNs & PyTorch' },
  { title: 'Transformers & LLM Foundations', href: '/curriculum', icon: Layers, badge: 'Phase 6', desc: 'Self-Attention, BERT, GPT Architectures' },
  { title: 'Generative AI & LLM Systems', href: '/curriculum', icon: Sparkles, badge: 'Phase 7', desc: 'Fine-Tuning, LoRA, Quantization, RLHF' },
  { title: 'RAG & Vector Search', href: '/curriculum', icon: Activity, badge: 'Phase 8', desc: 'Embeddings, Hybrid Search & Pinecone' },
  { title: 'Autonomous AI Agents', href: '/curriculum', icon: Bot, badge: 'Phase 9', desc: 'ReAct, Tool Calling, Multi-Agent Swarms' },
  { title: 'MLOps & LLMOps', href: '/curriculum', icon: Sliders, badge: 'Phase 10', desc: 'Pipelines, CI/CD, MLflow & Monitoring' },
  { title: 'AI Deployment & Cloud', href: '/curriculum', icon: Server, badge: 'Phase 11', desc: 'Triton, ONNX, FastAPI & AWS/GCP' },
];

const PROGRAMMING_TRACKS = [
  { title: 'Data Structures & Algorithms', href: '/dsa', icon: TreePine, badge: '13 Topics', desc: 'Trees, Graphs, DP & Big-O Masterclass' },
  { title: 'Python Programming', href: '/python', icon: Code2, badge: '10 Modules', desc: 'CPython Internals, OOP & Pyodide In-Browser' },
  { title: 'Java Programming', href: '/java', icon: Coffee, badge: '8 Modules', desc: 'JVM Architecture, Memory Model & Concurrency' },
];

const PRACTICE_AND_TOOLS = [
  { title: 'Interactive Coding Hub', href: '/engineering#coding-hub', icon: Terminal, desc: 'Multi-language live execution for Python, Java & DSA' },
  { title: 'AI & ML Playground', href: '/playground', icon: Sliders, desc: 'Interactive hyperparameter & model simulation' },
  { title: 'Python Code Lab', href: '/code-lab', icon: Code2, desc: 'Interactive in-browser Pyodide sandbox' },
  { title: 'Capstone Projects', href: '/projects', icon: Briefcase, desc: 'Production-grade ML & Full-Stack portfolios' },
  { title: 'Quizzes & Assessments', href: '/quizzes', icon: CheckSquare, desc: 'Track-wide conceptual quizzes and knowledge checks' },
  { title: 'Daily Flashcard Review', href: '/daily-review', icon: Flame, desc: 'SM-2 spaced-repetition queue for weak & high-yield topics' },
  { title: 'Mock Interview Simulator', href: '/mock-interview', icon: Timer, desc: 'Timed concept & live Python coding rounds with auto-grading' },
  { title: 'Completion Certificates', href: '/certificates', icon: Award, desc: 'Claim verifiable credentials & public verification links' },
  { title: 'Visual Revision Notes', href: '/revision-notes', icon: Zap, desc: 'Cheat sheets, diagrams and quick concept cards' },
  { title: 'Mathematical Formulas', href: '/formulas', icon: Calculator, desc: 'Equations, derivations and proof references' },
];

export const Navbar: React.FC<NavbarProps> = React.memo(({ isAuthPage = false }) => {
  const { user } = useAuth();
  const { division, setDivision } = useDivision();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [progress, setProgress] = useState<UserProgressState | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() || '/';
  const isOverviewPage = pathname === '/';
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!user) return;
    const syncState = () => {
      setProgress(getProgress());
    };
    syncState();
    window.addEventListener('ml_progress_updated', syncState);
    return () => window.removeEventListener('ml_progress_updated', syncState);
  }, [user]);

  // Keyboard shortcut listener for Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDropdown = (name: string) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  return (
    <>
      <header
        ref={navRef}
        className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
          scrolled
            ? 'bg-surface-base/95 shadow-apple-xs border-b border-hairline'
            : 'bg-surface-base/90 border-b border-hairline'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 gap-1.5 sm:gap-3 min-w-0">
            {/* Left: AzurLearn Brand Logo + Single Tab Switcher */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <Link
                href="/"
                className="flex items-center group focus:outline-none shrink-0"
                aria-label="AzurLearn Home"
              >
                <AzurLearnLogo
                  size="md"
                  subtitle={
                    isOverviewPage
                      ? 'Multi-Academy Platform Overview'
                      : division === 'doctor'
                      ? 'MBBS Medical Academy'
                      : division === 'iit'
                      ? 'IIT JEE Prep Academy'
                      : 'Engineering & AI Academy'
                  }
                />
              </Link>

              {!isAuthPage && (
                <div
                  className="hidden md:inline-flex items-center p-0.5 rounded-xl bg-surface-subtle border border-hairline shrink-0"
                  role="group"
                  aria-label="Academy route switcher"
                >
                  <Link
                    href="/"
                    className={`inline-flex items-center gap-1 px-2 lg:px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all whitespace-nowrap ${
                      isOverviewPage
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    <Layers className="w-3 h-3 shrink-0" />
                    <span className="lg:hidden">Hub</span>
                    <span className="hidden lg:inline">Overview</span>
                  </Link>
                  <Link
                    href="/engineering"
                    onClick={() => setDivision('engineering')}
                    className={`inline-flex items-center gap-1 px-2 lg:px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all whitespace-nowrap ${
                      !isOverviewPage && division === 'engineering'
                        ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    <Cpu className="w-3 h-3 shrink-0" />
                    <span className="lg:hidden">Eng</span>
                    <span className="hidden lg:inline">Engineering</span>
                  </Link>
                  <Link
                    href="/doctor"
                    onClick={() => setDivision('doctor')}
                    className={`inline-flex items-center gap-1 px-2 lg:px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all whitespace-nowrap ${
                      !isOverviewPage && division === 'doctor'
                        ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    <Stethoscope className="w-3 h-3 shrink-0" />
                    <span>Doctor</span>
                  </Link>
                  <Link
                    href="/iit"
                    onClick={() => setDivision('iit')}
                    className={`inline-flex items-center gap-1 px-2 lg:px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all whitespace-nowrap ${
                      !isOverviewPage && division === 'iit'
                        ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 shadow-xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    <GraduationCap className="w-3 h-3 shrink-0" />
                    <span className="lg:hidden">IIT</span>
                    <span className="hidden lg:inline">IIT JEE</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Desktop Navigation Links (xl: 1280px+ only, secondary items in More dropdown) */}
            {!isAuthPage && isOverviewPage && (
              <nav className="hidden xl:flex items-center gap-1 min-w-0">
                <a
                  href="#platform-tools"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                >
                  <Sliders className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                  <span>Features</span>
                </a>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => toggleDropdown('more')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      activeDropdown === 'more'
                        ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40'
                        : 'text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span>More</span>
                    <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${activeDropdown === 'more' ? 'rotate-180' : ''}`} />
                  </button>

                  {activeDropdown === 'more' && (
                    <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-surface-elevated border border-hairline shadow-apple-lg p-2 z-50 space-y-1">
                      <Link
                        href="/ai-tutor"
                        prefetch={false}
                        onClick={() => setActiveDropdown(null)}
                        className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        <Sparkles className="w-4 h-4 text-pink-500 shrink-0" />
                        <span>AI Tutor &amp; Mentorship</span>
                      </Link>
                      <Link
                        href="/engineering#learning-journey"
                        onClick={() => setActiveDropdown(null)}
                        className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        <Compass className="w-4 h-4 text-violet-500 shrink-0" />
                        <span>Learning Journey Roadmap</span>
                      </Link>
                      <Link
                        href="/daily-review"
                        onClick={() => setActiveDropdown(null)}
                        className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        <Flame className="w-4 h-4 text-amber-500 shrink-0" />
                        <span>Daily Flashcard Review</span>
                      </Link>
                      <Link
                        href="/certificates"
                        onClick={() => setActiveDropdown(null)}
                        className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        <Award className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Certificates</span>
                      </Link>
                      <Link
                        href="/pricing"
                        onClick={() => setActiveDropdown(null)}
                        className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        <Layers className="w-4 h-4 text-indigo-500 shrink-0" />
                        <span>Pricing &amp; Plans</span>
                      </Link>
                    </div>
                  )}
                </div>
              </nav>
            )}

            {!isAuthPage && !isOverviewPage && division === 'doctor' && (
              <nav className="hidden xl:flex items-center gap-1 min-w-0">
                <Link
                  href="/doctor/anatomy"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 rounded-lg hover:bg-teal-50/70 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                >
                  <Stethoscope className="w-3.5 h-3.5 text-teal-500 shrink-0" />
                  <span>3D Anatomy</span>
                </Link>
                <Link
                  href="/doctor/curriculum"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 rounded-lg hover:bg-teal-50/70 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                >
                  <BookOpen className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>MBBS Syllabus</span>
                </Link>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => toggleDropdown('more')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      activeDropdown === 'more'
                        ? 'text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40'
                        : 'text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span>More</span>
                    <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${activeDropdown === 'more' ? 'rotate-180' : ''}`} />
                  </button>

                  {activeDropdown === 'more' && (
                    <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-surface-elevated border border-hairline shadow-apple-lg p-2 z-50 space-y-1">
                      <Link
                        href="/doctor/animations"
                        onClick={() => setActiveDropdown(null)}
                        className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-teal-50/70 dark:hover:bg-slate-800 transition-colors text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        <HeartPulse className="w-4 h-4 text-cyan-500 shrink-0" />
                        <span>Animation Studio</span>
                      </Link>
                      <Link
                        href="/doctor/cases"
                        onClick={() => setActiveDropdown(null)}
                        className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-teal-50/70 dark:hover:bg-slate-800 transition-colors text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        <ClipboardCheck className="w-4 h-4 text-violet-500 shrink-0" />
                        <span>Clinical Cases</span>
                      </Link>
                      <Link
                        href="/doctor/quizzes"
                        onClick={() => setActiveDropdown(null)}
                        className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-teal-50/70 dark:hover:bg-slate-800 transition-colors text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        <CheckSquare className="w-4 h-4 text-teal-500 shrink-0" />
                        <span>Quizzes &amp; SM-2</span>
                      </Link>
                      <Link
                        href="/doctor/ai-tutor"
                        onClick={() => setActiveDropdown(null)}
                        className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-teal-50/70 dark:hover:bg-slate-800 transition-colors text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        <Sparkles className="w-4 h-4 text-rose-500 shrink-0" />
                        <span>Medical AI Tutor</span>
                      </Link>
                    </div>
                  )}
                </div>
              </nav>
            )}

            {!isAuthPage && !isOverviewPage && division === 'engineering' && (
              <nav className="hidden xl:flex items-center gap-1 min-w-0">
                {/* 1. AI & ML Tracks Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => toggleDropdown('aiml')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      activeDropdown === 'aiml' || pathname.startsWith('/curriculum')
                        ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40'
                        : 'text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Brain className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                    <span className="2xl:hidden">AI &amp; ML</span>
                    <span className="hidden 2xl:inline">AI &amp; ML Tracks</span>
                    <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${activeDropdown === 'aiml' ? 'rotate-180' : ''}`} />
                  </button>

                  {activeDropdown === 'aiml' && (
                    <div className="absolute left-0 mt-2 w-80 sm:w-96 rounded-2xl bg-surface-elevated border border-hairline shadow-apple-lg p-2.5 z-50">
                      <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                          8 Curriculum Phases
                        </span>
                        <Link
                          href="/curriculum"
                          onClick={() => setActiveDropdown(null)}
                          className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                        >
                          View All <ChevronRight className="w-3 h-3" />
                        </Link>
                      </div>
                      <div className="max-h-[380px] overflow-y-auto py-1 space-y-0.5">
                        {AI_ML_TRACKS.map((track) => {
                          const Icon = track.icon;
                          return (
                            <Link
                              key={track.title}
                              href={track.href}
                              onClick={() => setActiveDropdown(null)}
                              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-indigo-50/70 dark:hover:bg-slate-800 transition-colors group"
                            >
                              <div className="w-7 h-7 rounded-lg bg-indigo-100/70 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                                <Icon className="w-4 h-4" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-1">
                                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 truncate">
                                    {track.title}
                                  </span>
                                  <span className="text-[10px] font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-1.5 py-0.5 rounded-md shrink-0">
                                    {track.badge}
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                  {track.desc}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. Programming & Computer Science Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => toggleDropdown('cs')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      activeDropdown === 'cs' || pathname.startsWith('/dsa') || pathname.startsWith('/python') || pathname.startsWith('/java')
                        ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40'
                        : 'text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Code2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span className="2xl:hidden">Code &amp; CS</span>
                    <span className="hidden 2xl:inline">Programming &amp; CS</span>
                    <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${activeDropdown === 'cs' ? 'rotate-180' : ''}`} />
                  </button>

                  {activeDropdown === 'cs' && (
                    <div className="absolute left-0 mt-2 w-80 rounded-2xl bg-surface-elevated border border-hairline shadow-apple-lg p-2.5 z-50">
                      <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                          Core CS Tracks
                        </span>
                      </div>
                      <div className="py-1 space-y-1">
                        {PROGRAMMING_TRACKS.map((track) => {
                          const Icon = track.icon;
                          return (
                            <Link
                              key={track.title}
                              href={track.href}
                              onClick={() => setActiveDropdown(null)}
                              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-emerald-50/70 dark:hover:bg-slate-800 transition-colors group"
                            >
                              <div className="w-8 h-8 rounded-lg bg-emerald-100/70 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                                <Icon className="w-4 h-4" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-1">
                                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 truncate">
                                    {track.title}
                                  </span>
                                  <span className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded-md shrink-0">
                                    {track.badge}
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                  {track.desc}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* 3. More Dropdown (Practice, Tools, Roadmap, AI Tutor) */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => toggleDropdown('more')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      activeDropdown === 'more' ||
                      pathname.startsWith('/playground') ||
                      pathname.startsWith('/code-lab') ||
                      pathname.startsWith('/projects') ||
                      pathname.startsWith('/quizzes') ||
                      pathname.startsWith('/revision-notes') ||
                      pathname.startsWith('/formulas') ||
                      pathname.startsWith('/ai-tutor')
                        ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40'
                        : 'text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Sliders className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                    <span>More</span>
                    <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${activeDropdown === 'more' ? 'rotate-180' : ''}`} />
                  </button>

                  {activeDropdown === 'more' && (
                    <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-surface-elevated border border-hairline shadow-apple-lg p-2.5 z-50">
                      <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                          Practice, Roadmap &amp; AI Tutor
                        </span>
                      </div>
                      <div className="py-1.5 grid grid-cols-2 gap-1 border-b border-slate-100 dark:border-slate-800 mb-1">
                        <Link
                          href="/engineering#learning-journey"
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-center gap-2 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          <Compass className="w-4 h-4 text-violet-500 shrink-0" />
                          <span>Roadmap</span>
                        </Link>
                        <Link
                          href="/ai-tutor"
                          prefetch={false}
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-center gap-2 p-2 rounded-xl hover:bg-pink-50/70 dark:hover:bg-slate-800 transition-colors text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          <Sparkles className="w-4 h-4 text-pink-500 shrink-0" />
                          <span>AI Tutor</span>
                        </Link>
                      </div>
                      <div className="max-h-[340px] overflow-y-auto py-1 space-y-0.5">
                        {PRACTICE_AND_TOOLS.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.title}
                              href={item.href}
                              onClick={() => setActiveDropdown(null)}
                              className="flex items-start gap-3 p-2 rounded-xl hover:bg-cyan-50/70 dark:hover:bg-slate-800 transition-colors group"
                            >
                              <div className="w-7 h-7 rounded-lg bg-cyan-100/70 dark:bg-cyan-950/70 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                                <Icon className="w-4 h-4" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 block truncate">
                                  {item.title}
                                </span>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                  {item.desc}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </nav>
            )}

            {/* Right: Actions, Search, Theme, Auth */}
            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0 min-w-0">
              {/* Desktop Global Search Button (xl+ only) */}
              {!isAuthPage && (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="hidden xl:flex items-center gap-2 px-3 py-1.5 text-xs text-slate-500 dark:text-slate-400 bg-surface-subtle hover:bg-surface-muted border border-hairline hover:border-hairline-strong rounded-xl transition-colors shadow-apple-xs whitespace-nowrap"
                  aria-label="Search lessons and topics"
                >
                  <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="2xl:hidden font-medium">Search...</span>
                  <span className="hidden 2xl:inline font-medium">Search curriculum...</span>
                  <kbd className="hidden 2xl:inline-block px-1.5 py-0.5 text-[10px] font-mono font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded text-slate-400">
                    Ctrl+K
                  </kbd>
                </button>
              )}

              {/* Compact search icon button (below xl) */}
              {!isAuthPage && (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="xl:hidden w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors shrink-0"
                  aria-label="Search"
                >
                  <Search className="w-4 h-4" />
                </button>
              )}

              {/* Logged-in Streak and Minutes indicator */}
              {user && (
                <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                  <div
                    className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-amber-700 dark:text-amber-400 text-xs font-semibold whitespace-nowrap"
                    title="Daily Learning Streak"
                  >
                    <Flame className="w-3.5 h-3.5 fill-current text-amber-500 shrink-0" />
                    <span>{progress?.streak?.currentStreak || 1}d</span>
                  </div>
                  <div
                    className="hidden 2xl:flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium whitespace-nowrap"
                    title="Total Study Minutes"
                  >
                    <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                    <span>{progress?.totalMinutesLearned || 45}m</span>
                  </div>
                </div>
              )}

              {/* Theme Switcher */}
              <ThemeToggle showLabel={false} className="w-8 h-8 sm:w-auto sm:h-auto p-1.5 sm:p-2.5 rounded-xl justify-center shrink-0" />

              {/* User Account or Sign In */}
              {!isAuthPage && (
                <div className="flex items-center shrink-0">
                  <UserMenu />
                </div>
              )}

              {/* Mobile / Tablet Menu Hamburger (below xl 1280px) */}
              {!isAuthPage && (
                <button
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  className="xl:hidden w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
                  aria-label="Toggle navigation menu"
                  aria-expanded={mobileMenuOpen}
                >
                  {mobileMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Responsive Mobile / Tablet Navigation Drawer (below xl 1280px) */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-hairline bg-surface-base transition-colors shadow-apple-lg">
            <div className="px-4 pt-4 pb-6 space-y-4 max-h-[85vh] overflow-y-auto">
              {/* Mobile Academy Route Switcher */}
              <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-center gap-1 py-2 rounded-lg text-[11px] font-bold transition-all ${
                    isOverviewPage
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Layers className="w-3 h-3" />
                  <span>Hub</span>
                </Link>
                <Link
                  href="/engineering"
                  onClick={() => {
                    setDivision('engineering');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-center gap-1 py-2 rounded-lg text-[11px] font-bold transition-all ${
                    !isOverviewPage && division === 'engineering'
                      ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Cpu className="w-3 h-3" />
                  <span>Eng</span>
                </Link>
                <Link
                  href="/doctor"
                  onClick={() => {
                    setDivision('doctor');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-center gap-1 py-2 rounded-lg text-[11px] font-bold transition-all ${
                    !isOverviewPage && division === 'doctor'
                      ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Stethoscope className="w-3 h-3" />
                  <span>Doctor</span>
                </Link>
                <Link
                  href="/iit"
                  onClick={() => {
                    setDivision('iit');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-center gap-1 py-2 rounded-lg text-[11px] font-bold transition-all ${
                    !isOverviewPage && division === 'iit'
                      ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <GraduationCap className="w-3 h-3" />
                  <span>IIT</span>
                </Link>
              </div>

              {/* Quick Search in Drawer */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSearchOpen(true);
                }}
                className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              >
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-indigo-500" />
                  <span className="font-medium">Search curriculum, topics, code...</span>
                </div>
                <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded">
                  Ctrl+K
                </kbd>
              </button>

              {/* Section 1: Quick Navigation */}
              {!isOverviewPage && division === 'doctor' ? (
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider px-3 block mb-1">
                    🩺 MedVerse 3D (MBBS)
                  </span>
                  <Link
                    href="/doctor/anatomy"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-teal-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <Stethoscope className="w-4 h-4 text-teal-500" />
                    <span>3D Anatomy Atlas</span>
                  </Link>
                  <Link
                    href="/doctor/animations"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-teal-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <HeartPulse className="w-4 h-4 text-cyan-500" />
                    <span>Animation Studio</span>
                  </Link>
                  <Link
                    href="/doctor/curriculum"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-teal-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <BookOpen className="w-4 h-4 text-emerald-500" />
                    <span>NMC MBBS Syllabus</span>
                  </Link>
                  <Link
                    href="/doctor/cases"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-teal-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <ClipboardCheck className="w-4 h-4 text-violet-500" />
                    <span>Synthetic Clinical Cases</span>
                  </Link>
                  <Link
                    href="/doctor/quizzes"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-teal-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <CheckSquare className="w-4 h-4 text-teal-500" />
                    <span>Quizzes &amp; SM-2 Flashcards</span>
                  </Link>
                </div>
              ) : (
                <>
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 block mb-1">
                  Home &amp; Wings
                </span>
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    pathname === '/'
                      ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Layers className="w-4 h-4 text-indigo-500" />
                  <span>Platform Overview (/)</span>
                </Link>
                <Link
                  href="/engineering"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    pathname === '/engineering'
                      ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4 text-indigo-500" />
                  <span>Engineering Platform</span>
                </Link>
                <Link
                  href="/doctor"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    pathname.startsWith('/doctor')
                      ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Stethoscope className="w-4 h-4 text-teal-500" />
                  <span>Doctor Platform</span>
                </Link>
                <Link
                  href="/curriculum"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    pathname.startsWith('/curriculum')
                      ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <BookOpen className="w-4 h-4 text-indigo-500" />
                  <span>My Learning (All Modules)</span>
                </Link>
                <Link
                  href="/engineering#learning-journey"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <Compass className="w-4 h-4 text-violet-500" />
                  <span>Learning Journey Roadmap</span>
                </Link>
              </div>

              {/* Section 2: Programming & Computer Science */}
              <div className="space-y-1 pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider px-3 block mb-1">
                  💻 Programming &amp; Computer Science
                </span>
                {PROGRAMMING_TRACKS.map((track) => {
                  const Icon = track.icon;
                  const isActive = pathname.startsWith(track.href);
                  return (
                    <Link
                      key={track.title}
                      href={track.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                        isActive
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-emerald-500" />
                        <span>{track.title}</span>
                      </div>
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded">
                        {track.badge}
                      </span>
                    </Link>
                  );
                })}
              </div>

              {/* Section 3: AI & Machine Learning Tracks */}
              <div className="space-y-1 pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider px-3 block mb-1">
                  🤖 AI &amp; Machine Learning Tracks
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                  {AI_ML_TRACKS.map((track) => {
                    const Icon = track.icon;
                    return (
                      <Link
                        key={track.title}
                        href={track.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                        <span className="truncate">{track.title}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Section 4: Practice, Projects & Tools */}
              <div className="space-y-1 pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[10px] font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider px-3 block mb-1">
                  🧪 Practice, Projects &amp; Tools
                </span>
                {PRACTICE_AND_TOOLS.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                        isActive
                          ? 'bg-cyan-50 dark:bg-cyan-950/50 text-cyan-600 dark:text-cyan-400'
                          : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-cyan-500" />
                      <span>{item.title}</span>
                    </Link>
                  );
                })}
                <Link
                  href="/ai-tutor"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    pathname.startsWith('/ai-tutor')
                      ? 'bg-pink-50 dark:bg-pink-950/50 text-pink-600 dark:text-pink-400'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-pink-500" />
                  <span>AI Tutor &amp; Mentorship</span>
                </Link>
              </div>
              </>
              )}

              {/* Auth actions if logged out */}
              {!user && (
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-xl transition-colors min-h-[44px]"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>Sign In</span>
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm transition-colors min-h-[44px]"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Sign Up</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      {searchOpen && (
        <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      )}
    </>
  );
});

Navbar.displayName = 'Navbar';
