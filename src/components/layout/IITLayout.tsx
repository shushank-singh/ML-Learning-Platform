'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Atom,
  Trophy,
  FileText,
  Network,
  Zap,
  Target,
  BookOpen,
  GraduationCap,
  Gift,
  Info,
  Search,
  Menu,
  X,
  ExternalLink,
  SlidersHorizontal,
  Rocket,
  BarChart2,
  Sparkles,
} from 'lucide-react';
import { UserMenu } from '@/components/auth/UserMenu';
import { AuthGuard } from '@/components/auth/AuthGuard';
import { AcademyPaywallGuard } from '@/components/payments/AcademyPaywallGuard';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { JEEMasterSearchModal } from '@/components/iit/JEEMasterSearchModal';
import { getJEEAnnouncement } from '@/lib/iit/jeemasterStore';
import { getIITProgress, syncIITProgressFromCloud } from '@/lib/iit/progress';
import { useAuth } from '@/context/AuthContext';
import { JEEAnnouncement } from '@/types/jeemaster';
import { DEFAULT_JEE_ANNOUNCEMENT } from '@/data/iit/jeemasterCatalog';

const TOP_NAV_ITEMS = [
  { name: 'Home', href: '/iit', icon: Home, exact: true },
  { name: 'JEE Hub', href: '/iit/syllabus', icon: Atom },
  { name: 'Mock Hub', href: '/iit/mock-tests', icon: Trophy },
  { name: 'Notes', href: '/iit/notes', icon: FileText },
  { name: 'Mind Maps', href: '/iit/mind-maps', icon: Network },
  { name: 'DPP', href: '/iit/dpp', icon: Zap },
  { name: 'PYQ', href: '/pyq', icon: Target },
  { name: 'Books', href: '/iit/books', icon: BookOpen },
  { name: 'Coaching Material', href: '/iit/coaching', icon: GraduationCap },
  { name: 'Giveaways', href: '/iit/giveaways', icon: Gift },
  { name: 'About Us', href: '/iit/about', icon: Info },
];

export const IITLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname() || '/iit';
  const isPublicIITDashboard = pathname === '/iit';
  const isFreeTierEligibleRoute =
    pathname === '/iit/notes' ||
    pathname === '/iit/mind-maps' ||
    pathname === '/iit/syllabus' ||
    pathname === '/iit/about' ||
    pathname === '/iit/giveaways' ||
    pathname.startsWith('/iit/chapters/') ||
    pathname === '/pyq' ||
    pathname === '/pyq/jee-main' ||
    pathname.startsWith('/pyq/jee-main/');
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [announcement, setAnnouncement] = useState<JEEAnnouncement>(DEFAULT_JEE_ANNOUNCEMENT);

  useEffect(() => {
    const syncAnn = () => setAnnouncement(getJEEAnnouncement());
    syncAnn();
    window.addEventListener('jeemaster_cms_updated', syncAnn);
    if (user) void syncIITProgressFromCloud();
    else void getIITProgress();
    return () => window.removeEventListener('jeemaster_cms_updated', syncAnn);
  }, [user]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div
      data-wing="iit"
      className="min-h-screen jee-cosmic-bg flex flex-col overflow-x-hidden transition-colors duration-200"
    >
      {/* A. Top Announcement Bar */}
      {announcement.isActive && (
        <div className="w-full bg-gradient-to-r from-amber-500/15 via-orange-500/15 to-amber-500/15 border-b border-hairline px-4 py-1.5 text-center text-[11px] sm:text-xs font-medium">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5">
              <Rocket className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>{announcement.message}</span>
            </span>
            {announcement.linkUrl && announcement.linkLabel && (
              announcement.linkUrl.startsWith('http') ? (
                <a
                  href={announcement.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#4F8CFF] dark:text-[#93B8FF] hover:underline"
                >
                  <span>{announcement.linkLabel}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <Link
                  href={announcement.linkUrl}
                  className="font-bold text-[#4F8CFF] dark:text-[#93B8FF] hover:underline"
                >
                  {announcement.linkLabel}
                </Link>
              )
            )}
          </div>
        </div>
      )}

      {/* Global Horizontal Header */}
      <header className="sticky top-0 z-30 border-b border-hairline bg-surface-base/95 shadow-apple-xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
          {/* Mobile menu + Brand */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              className="xl:hidden p-2 rounded-xl text-slate-600 dark:text-[#9AA6BF] hover:bg-slate-100 dark:hover:bg-[#171A2A]"
              aria-label="Toggle JEE MASTER Navigation"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link href="/iit" className="flex items-center gap-2 shrink-0 group">
              <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#4F8CFF] to-[#A66BFF] text-white font-black text-xs flex items-center justify-center shadow-sm">
                JM
              </span>
              <span className="font-extrabold text-sm tracking-tight text-slate-900 dark:text-[#F5F7FF] hidden sm:inline">
                JEE MASTER
              </span>
            </Link>
          </div>

          {/* Desktop Horizontal Navigation */}
          <nav
            aria-label="Primary JEE Navigation"
            className="hidden xl:flex items-center gap-0.5 overflow-x-auto py-1"
          >
            {TOP_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = item.exact
                ? pathname === item.href
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-[#171A2A] dark:bg-gradient-to-r dark:from-[#4F8CFF]/25 dark:to-[#A66BFF]/25 text-white dark:text-[#F5F7FF] border border-[#4F8CFF]/40 shadow-xs'
                      : 'text-slate-600 dark:text-[#9AA6BF] hover:text-slate-900 dark:hover:text-[#F5F7FF] hover:bg-slate-100 dark:hover:bg-[#171A2A]/70'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-[#10121F] border border-slate-200 dark:border-white/10 text-xs text-slate-600 dark:text-[#9AA6BF] hover:border-[#4F8CFF]/50"
              aria-label="Search JEE MASTER"
              title="Search (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden md:inline text-[11px]">Search</span>
            </button>

            <Link
              href="/iit/admin"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-[#10121F] border border-slate-200 dark:border-white/10 text-[11px] font-semibold text-slate-600 dark:text-[#9AA6BF] hover:border-[#A66BFF]/50"
              title="Admin CMS & Imports"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#A66BFF]" />
              <span className="hidden lg:inline">CMS</span>
            </Link>

            <ThemeToggle showLabel={false} className="p-2 rounded-xl" />
            <UserMenu />
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/55 xl:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <nav
            className="w-72 max-w-[85vw] h-full bg-surface-base border-r border-hairline p-4 space-y-1.5 overflow-y-auto shadow-apple-lg"
            onClick={(e) => e.stopPropagation()}
            aria-label="Mobile JEE Navigation"
          >
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-200 dark:border-white/10">
              <span className="font-extrabold text-sm">JEE MASTER Navigation</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-lg text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {TOP_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = item.exact
                ? pathname === item.href
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold ${
                    isActive
                      ? 'bg-gradient-to-r from-[#4F8CFF] to-[#A66BFF] text-white'
                      : 'text-slate-700 dark:text-[#9AA6BF] hover:bg-slate-100 dark:hover:bg-[#171A2A]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
            <div className="pt-3 mt-3 border-t border-slate-200 dark:border-white/10 space-y-1.5">
              <Link
                href="/iit/formulas"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-[#9AA6BF] hover:bg-slate-100 dark:hover:bg-[#171A2A]"
              >
                <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>Formula Vault</span>
              </Link>
              <Link
                href="/iit/analytics"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-[#9AA6BF] hover:bg-slate-100 dark:hover:bg-[#171A2A]"
              >
                <BarChart2 className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                <span>Student Analytics</span>
              </Link>
              <Link
                href="/iit/ai-tutor"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-[#9AA6BF] hover:bg-slate-100 dark:hover:bg-[#171A2A]"
              >
                <Sparkles className="w-3.5 h-3.5 text-pink-500 shrink-0" />
                <span>IIT AI Tutor</span>
              </Link>
              <Link
                href="/iit/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-[#9AA6BF] hover:bg-slate-100 dark:hover:bg-[#171A2A]"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#A66BFF] shrink-0" />
                <span>Admin CMS</span>
              </Link>
            </div>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 w-full">
        {isPublicIITDashboard ? (
          children
        ) : (
          <AuthGuard>
            {isFreeTierEligibleRoute ? (
              children
            ) : (
              <AcademyPaywallGuard academy="iit">{children}</AcademyPaywallGuard>
            )}
          </AuthGuard>
        )}
      </main>

      {/* H. Global Structured Footer */}
      <footer className="border-t border-hairline bg-surface-base mt-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-4 gap-8 text-xs">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#4F8CFF] to-[#A66BFF] text-white font-black text-xs flex items-center justify-center">
                JM
              </span>
              <div>
                <div className="font-extrabold text-sm text-slate-900 dark:text-[#F5F7FF]">
                  JEE MASTER
                </div>
                <div className="text-[10px] text-slate-500 dark:text-[#9AA6BF] uppercase tracking-wider">
                  Learn Concepts. Master Problems. Crack JEE.
                </div>
              </div>
            </div>
            <p className="text-slate-600 dark:text-[#9AA6BF] max-w-md leading-relaxed">
              Curated Notes, Mind Maps, DPPs, PYQs, Formula Sheets, Mock Hub, and AI Doubt Solving — all organized cleanly by the official JEE Main &amp; Advanced syllabi.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <Link
                href="/"
                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#171A2A] border border-slate-200 dark:border-white/10 font-semibold hover:border-[#4F8CFF]/50"
              >
                AzurLearn Hub
              </Link>
              <Link
                href="/iit/ai-tutor"
                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#171A2A] border border-slate-200 dark:border-white/10 font-semibold hover:border-[#A66BFF]/50"
              >
                Ask AI Tutor
              </Link>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#9AA6BF]">
              Explore
            </span>
            <ul className="space-y-1.5 text-slate-600 dark:text-[#9AA6BF]">
              <li><Link href="/iit/syllabus" className="hover:text-[#4F8CFF]">JEE Hub</Link></li>
              <li><Link href="/iit/mock-tests" className="hover:text-[#4F8CFF]">Mock Hub</Link></li>
              <li><Link href="/iit/notes" className="hover:text-[#4F8CFF]">Notes Library</Link></li>
              <li><Link href="/iit/mind-maps" className="hover:text-[#4F8CFF]">Mind Maps</Link></li>
              <li><Link href="/iit/dpp" className="hover:text-[#4F8CFF]">Daily Practice (DPP)</Link></li>
              <li><Link href="/pyq" className="hover:text-[#4F8CFF]">PYQ Portal</Link></li>
            </ul>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#9AA6BF]">
              Platform &amp; Legal
            </span>
            <ul className="space-y-1.5 text-slate-600 dark:text-[#9AA6BF]">
              <li><Link href="/iit/books" className="hover:text-[#A66BFF]">Books &amp; NCERT</Link></li>
              <li><Link href="/iit/coaching" className="hover:text-[#A66BFF]">Coaching Material</Link></li>
              <li><Link href="/iit/giveaways" className="hover:text-[#A66BFF]">Giveaways</Link></li>
              <li><Link href="/iit/about" className="hover:text-[#A66BFF]">About Us &amp; Support</Link></li>
              <li><Link href="/iit/about#privacy" className="hover:text-[#A66BFF]">Privacy &amp; Terms</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-200 dark:border-white/10 py-4 text-center text-[11px] text-slate-500 dark:text-[#9AA6BF]">
          © {new Date().getFullYear()} JEE MASTER · AzurLearn Educational Platform. All rights reserved.
        </div>
      </footer>

      <JEEMasterSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
};
