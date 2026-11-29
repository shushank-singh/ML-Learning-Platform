'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Zap, Flame, Clock, RotateCcw, CheckCircle2 } from 'lucide-react';
import { ALL_IIT_QUESTIONS, IIT_QUESTIONS_BY_ID } from '@/data/iit';
import {
  getJEEDPPAttempts,
  getJEEDPPSets,
  saveJEEDPPAttempt,
} from '@/lib/iit/jeemasterStore';
import { IITMarkdownMath } from '@/components/iit/IITMarkdownMath';
import { JEEDPPAttempt, JEEDPPSet } from '@/types/jeemaster';
import { IITDifficulty, IITSubjectId } from '@/types/iit';

export default function IITDPPPage() {
  const [sets, setSets] = useState<JEEDPPSet[]>([]);
  const [attempts, setAttempts] = useState<JEEDPPAttempt[]>([]);
  const [subjectFilter, setSubjectFilter] = useState<'all' | IITSubjectId>('all');
  const [diffFilter, setDiffFilter] = useState<'all' | IITDifficulty | 'Mixed'>('all');
  const [activeSet, setActiveSet] = useState<JEEDPPSet | null>(null);
  const [timedMode, setTimedMode] = useState(true);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const sync = () => {
      setSets(getJEEDPPSets());
      setAttempts(getJEEDPPAttempts());
    };
    sync();
    window.addEventListener('jeemaster_cms_updated', sync);
    return () => window.removeEventListener('jeemaster_cms_updated', sync);
  }, []);

  const filteredSets = useMemo(
    () =>
      sets.filter((s) => {
        if (subjectFilter !== 'all' && s.subject !== subjectFilter) return false;
        if (diffFilter !== 'all' && s.difficulty !== diffFilter) return false;
        return true;
      }),
    [sets, subjectFilter, diffFilter]
  );

  // Explicit DPP Streak Rule: consecutive unique UTC days with >= 1 completed DPP
  const dppStreakDays = useMemo(() => {
    if (attempts.length === 0) return 0;
    const days = Array.from(new Set(attempts.map((a) => a.completedAt.slice(0, 10)))).sort().reverse();
    let streak = 1;
    for (let i = 1; i < days.length; i++) {
      const prev = new Date(`${days[i - 1]}T00:00:00Z`).getTime();
      const curr = new Date(`${days[i]}T00:00:00Z`).getTime();
      if (Math.round((prev - curr) / 86_400_000) === 1) streak += 1;
      else break;
    }
    return streak;
  }, [attempts]);

  const activeQuestions = useMemo(() => {
    if (!activeSet) return [];
    const byId = Object.fromEntries(ALL_IIT_QUESTIONS.map((q) => [q.id, q]));
    return activeSet.questionIds.map((id) => byId[id] || IIT_QUESTIONS_BY_ID[id]).filter(Boolean);
  }, [activeSet]);

  const submitDPP = () => {
    if (!activeSet) return;
    let correct = 0;
    const wrongIds: string[] = [];
    for (const q of activeQuestions) {
      const sel = answers[q.id];
      const isOk = sel !== undefined && (q.correctIndices?.includes(sel) || false);
      if (isOk) correct += 1;
      else wrongIds.push(q.id);
    }
    saveJEEDPPAttempt({
      id: `dpp-att-${Date.now()}`,
      dppId: activeSet.id,
      title: activeSet.title,
      correctCount: correct,
      incorrectCount: activeQuestions.length - correct,
      totalQuestions: activeQuestions.length,
      timedMode,
      completedAt: new Date().toISOString(),
      wrongQuestionIds: wrongIds,
    });
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
            <Zap className="w-3.5 h-3.5" />
            <span>Daily Practice Problems (DPP)</span>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold inline-flex items-center gap-1.5" title="Consecutive days with >= 1 completed DPP">
            <Flame className="w-4 h-4" />
            <span>DPP Streak: {dppStreakDays} day(s)</span>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold">Daily Practice Sets &amp; Streak Tracker</h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9AA6BF]">
          Built-in sets are transparently labeled as <strong>Sample Demo Sets</strong> from our verified problem bank; administrators can schedule new DPPs in <a href="/iit/admin" className="text-[#4F8CFF] underline">CMS Admin</a>.
        </p>

        <div className="flex flex-wrap gap-2">
          <select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value as 'all' | IITSubjectId)} aria-label="Filter DPP by subject" className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070910] border border-slate-200 dark:border-white/10 text-xs">
            <option value="all">All Subjects</option>
            <option value="physics">Physics</option>
            <option value="chemistry">Chemistry</option>
            <option value="mathematics">Mathematics</option>
          </select>
          <select value={diffFilter} onChange={(e) => setDiffFilter(e.target.value as 'all' | IITDifficulty | 'Mixed')} aria-label="Filter DPP by difficulty" className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070910] border border-slate-200 dark:border-white/10 text-xs">
            <option value="all">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Moderate">Moderate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </div>

      {!activeSet ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredSets.map((s) => {
            const done = attempts.some((a) => a.dppId === s.id);
            return (
              <div key={s.id} className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="px-2 py-0.5 rounded bg-[#4F8CFF]/15 text-[#4F8CFF] font-bold">
                      {s.isSampleDemo ? 'Sample Demo Set' : s.publicationLabel}
                    </span>
                    {done && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                  </div>
                  <h2 className="text-base font-extrabold">{s.title}</h2>
                  <p className="text-xs text-slate-500 dark:text-[#9AA6BF]">
                    {s.subject.toUpperCase()} · {s.questionIds.length} Qs · ~{s.estimatedMinutes} min · {s.difficulty}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveSet(s);
                    setAnswers({});
                    setSubmitted(false);
                  }}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#A66BFF] text-white text-xs font-bold"
                >
                  {done ? 'Practice Again' : 'Start DPP'}
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-3">
            <div>
              <h2 className="text-lg font-extrabold">{activeSet.title}</h2>
              <span className="text-xs text-slate-500">{activeSet.publicationLabel}</span>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setTimedMode((t) => !t)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#171A2A] text-xs font-semibold">
                <Clock className="w-3.5 h-3.5" /> {timedMode ? 'Timed Mode' : 'Untimed'}
              </button>
              <button type="button" onClick={() => setActiveSet(null)} className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#171A2A] text-xs font-bold">
                All DPPs
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {activeQuestions.map((q, idx) => (
              <div key={q.id} className="p-4 rounded-xl bg-slate-50 dark:bg-[#171A2A] border border-slate-200 dark:border-white/10 space-y-3">
                <div className="text-xs font-mono text-[#4F8CFF]">Q.{idx + 1} · {q.difficulty}</div>
                <div className="text-sm"><IITMarkdownMath content={q.stem} /></div>
                {q.options && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oi) => {
                      const sel = answers[q.id] === oi;
                      const isCorrect = q.correctIndices?.includes(oi);
                      return (
                        <button
                          key={oi}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((p) => ({ ...p, [q.id]: oi }))}
                          className={`p-2.5 rounded-lg border text-left text-xs ${
                            submitted
                              ? isCorrect
                                ? 'bg-emerald-500/20 border-emerald-500'
                                : sel
                                ? 'bg-rose-500/20 border-rose-500'
                                : 'border-white/10'
                              : sel
                              ? 'bg-[#4F8CFF]/20 border-[#4F8CFF]'
                              : 'border-slate-200 dark:border-white/10'
                          }`}
                        >
                          <IITMarkdownMath content={opt} />
                        </button>
                      );
                    })}
                  </div>
                )}
                {submitted && (
                  <div className="text-xs text-emerald-500 pt-1">
                    <strong>Verified Answer:</strong> <IITMarkdownMath content={q.finalAnswerLabel} />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            {!submitted ? (
              <button type="button" onClick={submitDPP} className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold">
                Submit DPP &amp; Reveal Solutions
              </button>
            ) : (
              <button type="button" onClick={() => { setSubmitted(false); setAnswers({}); }} className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#4F8CFF] text-white text-xs font-bold">
                <RotateCcw className="w-3.5 h-3.5" /> Retry Set
              </button>
            )}
          </div>
        </div>
      )}

      {attempts.length > 0 && (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-5 space-y-3">
          <h3 className="text-sm font-extrabold">Practice History ({attempts.length})</h3>
          <div className="space-y-2 text-xs">
            {attempts.map((a) => (
              <div key={a.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-[#171A2A]">
                <span className="font-semibold">{a.title}</span>
                <span className="font-mono">{a.correctCount}/{a.totalQuestions} correct · {a.completedAt.slice(0, 10)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
