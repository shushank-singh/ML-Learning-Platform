'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import {
  BarChart3,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Target,
  AlertTriangle,
} from 'lucide-react';
import { computePYQAnalytics, PYQ_MIN_EVIDENCE_COUNT } from '@/lib/pyq/analytics';
import { getLocalPYQAttempts } from '@/lib/pyq/storage';
import { IITSubjectId } from '@/types/iit';
import { PYQTestAttempt, PYQWeaknessStatus } from '@/types/pyq';

const STATUS_BADGE: Record<PYQWeaknessStatus, string> = {
  Strong: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
  Improving: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300',
  'Needs Practice': 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
  Weak: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300',
  'Insufficient Data': 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
};

export default function PYQAnalyticsPage() {
  const [attempts, setAttempts] = useState<PYQTestAttempt[]>([]);
  const [activeSubject, setActiveSubject] = useState<'all' | IITSubjectId>('all');
  const [expandedChapter, setExpandedChapter] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setAttempts(getLocalPYQAttempts());
    sync();
    window.addEventListener('pyq_data_updated', sync);
    return () => window.removeEventListener('pyq_data_updated', sync);
  }, []);

  const analytics = useMemo(() => computePYQAnalytics(attempts), [attempts]);

  const filteredChapters = useMemo(() => {
    if (activeSubject === 'all') return analytics.chapterAnalytics;
    return analytics.chapterAnalytics.filter((c) => c.subject === activeSubject);
  }, [analytics.chapterAnalytics, activeSubject]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-3">
        <Link
          href="/pyq"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to PYQ Portal
        </Link>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-bold ml-3">
          <BarChart3 className="w-3.5 h-3.5" />
          <span>100% Real Attempt Data</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          PYQ Performance, Chapter &amp; Topic Analytics
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Chapters with fewer than {PYQ_MIN_EVIDENCE_COUNT} unique attempted questions are automatically marked{' '}
          <strong>Insufficient Data</strong> so single-question luck never distorts your weakness diagnosis.
        </p>
      </div>

      {/* Overall KPI Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-6 gap-3">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <span className="text-[10px] font-bold uppercase text-slate-500">Tests</span>
          <div className="text-xl font-mono font-extrabold text-slate-900 dark:text-white">
            {analytics.completedTestsCount}
          </div>
          <p className="text-[10px] text-slate-500">
            {analytics.abandonedTestsCount} abandoned · {analytics.inProgressTestsCount} active
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <span className="text-[10px] font-bold uppercase text-slate-500">Unique PYQs</span>
          <div className="text-xl font-mono font-extrabold text-amber-600">
            {analytics.uniqueQuestionsAttempted}
          </div>
          <p className="text-[10px] text-slate-500">{analytics.totalQuestionAttempts} total attempts</p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <span className="text-[10px] font-bold uppercase text-slate-500">Accuracy</span>
          <div className="text-xl font-mono font-extrabold text-emerald-600">
            {analytics.overallAccuracyPct !== null ? `${analytics.overallAccuracyPct}%` : '—'}
          </div>
          <p className="text-[10px] text-slate-500">
            {analytics.correctCount}✓ · {analytics.incorrectCount}✗ · {analytics.unansweredCount} skip
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <span className="text-[10px] font-bold uppercase text-slate-500">Marks Earned</span>
          <div className="text-xl font-mono font-extrabold text-indigo-600">
            {analytics.totalMarksObtained}
          </div>
          <p className="text-[10px] text-slate-500">Across completed tests</p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <span className="text-[10px] font-bold uppercase text-slate-500">Avg Time / Q</span>
          <div className="text-xl font-mono font-extrabold text-violet-600">
            {analytics.avgTimePerQuestionSec}s
          </div>
          <p className="text-[10px] text-slate-500">Per attempted PYQ</p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <span className="text-[10px] font-bold uppercase text-slate-500">Wrong Queue</span>
          <div className="text-xl font-mono font-extrabold text-rose-600">
            {analytics.wrongQuestionIds.length}
          </div>
          <Link href="/pyq/wrong-questions" className="text-[10px] font-bold text-rose-600 underline">
            Retry missed Qs
          </Link>
        </div>
      </section>

      {/* Subject-Wise Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {analytics.subjectAnalytics.map((s) => (
          <div
            key={s.subject}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">{s.label}</h2>
              <span className="font-mono text-sm font-bold text-amber-600">
                {s.accuracyPct !== null ? `${s.accuracyPct}%` : '—'}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {s.uniqueQuestions} unique Qs · {s.correct} correct · {s.incorrect} incorrect · {s.avgTimeSec}s/Q
            </p>
          </div>
        ))}
      </section>

      {/* Charts */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Performance Over Time (% Score &amp; Accuracy)
          </h2>
          {analytics.performanceOverTime.length === 0 ? (
            <div className="h-56 flex items-center justify-center text-xs text-slate-500">
              Complete a PYQ paper or practice session to plot your real score trend.
            </div>
          ) : (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={analytics.performanceOverTime}>
                  <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="scorePct" stroke="#d97706" strokeWidth={2.5} name="Score %" />
                  <Line type="monotone" dataKey="accuracyPct" stroke="#10b981" strokeWidth={2.5} name="Accuracy %" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Subject Correct vs Incorrect Breakdown
          </h2>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.subjectAnalytics}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="correct" fill="#10b981" radius={[5, 5, 0, 0]} name="Correct" />
                <Bar dataKey="incorrect" fill="#e11d48" radius={[5, 5, 0, 0]} name="Incorrect" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Personalized Recommendations */}
      {analytics.recommendations.length > 0 && (
        <section className="rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/40 dark:bg-amber-950/15 p-5 space-y-3">
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Target className="w-4 h-4 text-amber-600" />
            <span>Personalized Data-Backed Recommendations</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {analytics.recommendations.map((rec) => (
              <div
                key={rec.id}
                className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{rec.title}</span>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                    {rec.priority}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">{rec.reason}</p>
                <Link href={rec.actionHref} className="inline-block text-xs font-bold text-indigo-600 hover:underline">
                  {rec.actionLabel} →
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Chapter -> Topic Expandable Weakness Table & Heatmap */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Chapter &amp; Topic Weakness Drill-Down
          </h2>
          <div className="flex gap-1.5">
            {(['all', 'physics', 'chemistry', 'mathematics'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setActiveSubject(s)}
                className={`px-3 py-1 rounded-lg text-xs font-bold capitalize ${
                  activeSubject === s
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {filteredChapters.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500 space-y-2">
            <AlertTriangle className="w-6 h-6 text-slate-400 mx-auto" />
            <p>No chapter-level PYQ attempts recorded yet.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredChapters.map((ch) => {
              const isOpen = expandedChapter === ch.chapterId;
              const childTopics = analytics.topicAnalytics.filter(
                (t) => t.chapterId === ch.chapterId
              );
              return (
                <div
                  key={ch.chapterId}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedChapter(isOpen ? null : ch.chapterId)}
                    className="w-full p-3.5 bg-slate-50 dark:bg-slate-950/70 flex flex-wrap items-center justify-between gap-2 text-left text-xs"
                  >
                    <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                      {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      <span>{ch.chapterTitle}</span>
                      <span className="text-[10px] font-mono uppercase text-slate-500">({ch.subject})</span>
                    </div>
                    <div className="flex items-center gap-3 font-mono">
                      <span>
                        {ch.uniqueQuestionsAttempted} Qs · {ch.correctAttempts}/{ch.totalAttempts}
                      </span>
                      <span>{ch.avgTimeSeconds}s/Q</span>
                      <span className="font-bold">
                        {ch.accuracyPct !== null ? `${ch.accuracyPct}%` : '—'}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-sans font-bold ${STATUS_BADGE[ch.status]}`}>
                        {ch.status}
                      </span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="p-3.5 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 space-y-2">
                      {childTopics.map((tp) => (
                        <div
                          key={tp.topicId}
                          className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 text-xs"
                        >
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            ↳ {tp.topicTitle}
                          </span>
                          <div className="flex items-center gap-3 font-mono text-[11px]">
                            <span>{tp.correctAttempts}/{tp.totalAttempts}</span>
                            <span>{tp.avgTimeSeconds}s</span>
                            <span>{tp.accuracyPct !== null ? `${tp.accuracyPct}%` : '—'}</span>
                            <span className={`px-2 py-0.5 rounded-full font-sans font-bold ${STATUS_BADGE[tp.status]}`}>
                              {tp.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
