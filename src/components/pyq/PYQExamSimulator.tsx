'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Clock,
  CheckCircle2,
  Bookmark,
  Flag,
  Trash2,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import { IIT_CHAPTERS_BY_ID } from '@/data/iit';
import { IITMarkdownMath } from '@/components/iit/IITMarkdownMath';
import { scorePYQAttempt } from '@/lib/pyq/scoring';
import {
  getActiveAttemptForPaper,
  getLocalPYQBookmarks,
  removeLocalPYQBookmark,
  saveLocalPYQAttempt,
  upsertLocalPYQBookmark,
} from '@/lib/pyq/storage';
import { IITSubjectId } from '@/types/iit';
import {
  PYQAttemptAnswerRecord,
  PYQAttemptMode,
  PYQPaletteState,
  PYQPaper,
  PYQQuestion,
  PYQTestAttempt,
} from '@/types/pyq';

interface PYQExamSimulatorProps {
  paper?: PYQPaper;
  questions: PYQQuestion[];
  title: string;
  exam: 'JEE Main' | 'JEE Advanced';
  mode: PYQAttemptMode;
  durationMinutes?: number;
}

const PALETTE_CLASSES: Record<PYQPaletteState, string> = {
  not_visited: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700',
  not_answered: 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-400',
  answered: 'bg-emerald-600 text-white border-emerald-600',
  marked_for_review: 'bg-violet-600 text-white border-violet-600',
  answered_and_marked: 'bg-indigo-600 text-white border-amber-400 ring-2 ring-amber-400/70',
};

export const PYQExamSimulator: React.FC<PYQExamSimulatorProps> = ({
  paper,
  questions,
  title,
  exam,
  mode,
  durationMinutes = 60,
}) => {
  const attemptKey = paper?.id || `${mode}-${title.slice(0, 24)}`;
  const [timedMode, setTimedMode] = useState(true);
  const [subjectTab, setSubjectTab] = useState<'all' | IITSubjectId>('all');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [attemptId, setAttemptId] = useState<string>('');
  const [startedAt, setStartedAt] = useState<string>('');
  const [expiresAtMs, setExpiresAtMs] = useState<number>(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(durationMinutes * 60);
  const [answers, setAnswers] = useState<Record<string, PYQAttemptAnswerRecord>>({});
  const [submittedAttempt, setSubmittedAttempt] = useState<PYQTestAttempt | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  const lastTickRef = useRef<number>(Date.now());

  // Load or resume persistent attempt (prevents timer reset on page refresh!)
  useEffect(() => {
    setBookmarkedIds(getLocalPYQBookmarks().map((b) => b.questionId));
    const existing = paper ? getActiveAttemptForPaper(paper.id) : undefined;
    if (existing && existing.status === 'in_progress') {
      setAttemptId(existing.id);
      setStartedAt(existing.startedAt);
      setTimedMode(existing.timedMode);
      setAnswers(existing.answers || {});
      const exp = existing.expiresAt ? new Date(existing.expiresAt).getTime() : Date.now() + durationMinutes * 60_000;
      setExpiresAtMs(exp);
      setSecondsLeft(Math.max(0, Math.round((exp - Date.now()) / 1000)));
      return;
    }

    const newId = `pyq-att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const now = Date.now();
    const exp = now + durationMinutes * 60_000;
    const nowIso = new Date(now).toISOString();
    setAttemptId(newId);
    setStartedAt(nowIso);
    setExpiresAtMs(exp);
    setSecondsLeft(durationMinutes * 60);

    if (questions.length > 0) {
      saveLocalPYQAttempt({
        id: newId,
        paperId: paper?.id,
        mode,
        timedMode: true,
        title,
        exam,
        status: 'in_progress',
        durationSeconds: durationMinutes * 60,
        startedAt: nowIso,
        expiresAt: new Date(exp).toISOString(),
        totalQuestions: questions.length,
        attemptedCount: 0,
        correctCount: 0,
        incorrectCount: 0,
        unansweredCount: questions.length,
        score: 0,
        maxScore: questions.reduce((a, q) => a + q.marksCorrect, 0),
        accuracyPct: 0,
        timeSpentSeconds: 0,
        subjectBreakdown: [],
        answers: {},
      });
    }
  }, [attemptKey, durationMinutes, exam, mode, paper, questions, title]);

  const filteredQuestions = useMemo(() => {
    if (subjectTab === 'all') return questions;
    return questions.filter((q) => q.subject === subjectTab);
  }, [questions, subjectTab]);

  const activeQuestion = filteredQuestions[currentIdx] || filteredQuestions[0];

  const handleSubmit = useCallback(
    (autoSubmitted = false) => {
      if (submittedAttempt || questions.length === 0) return;
      const scored = scorePYQAttempt(questions, answers, paper);
      const totalElapsed = Math.max(
        1,
        Math.round((Date.now() - new Date(startedAt || Date.now()).getTime()) / 1000)
      );
      const finalized: PYQTestAttempt = {
        id: attemptId || `pyq-att-${Date.now()}`,
        paperId: paper?.id,
        mode,
        timedMode,
        title: autoSubmitted ? `${title} (Auto-Submitted)` : title,
        exam,
        status: 'completed',
        durationSeconds: durationMinutes * 60,
        startedAt: startedAt || new Date().toISOString(),
        expiresAt: new Date(expiresAtMs || Date.now()).toISOString(),
        submittedAt: new Date().toISOString(),
        totalQuestions: questions.length,
        attemptedCount: scored.attemptedCount,
        correctCount: scored.correctCount,
        incorrectCount: scored.incorrectCount,
        unansweredCount: scored.unansweredCount,
        score: scored.score,
        maxScore: scored.maxScore,
        accuracyPct: scored.accuracyPct,
        timeSpentSeconds: totalElapsed,
        subjectBreakdown: scored.subjectBreakdown,
        answers: scored.scoredAnswers,
      };
      saveLocalPYQAttempt(finalized);
      setSubmittedAttempt(finalized);
      setConfirmOpen(false);

      // Best-effort server sync for authenticated users
      fetch('/api/pyq/attempts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          attemptId: finalized.id,
          paperId: paper?.id,
          mode,
          timedMode,
          title: finalized.title,
          exam,
          action: 'submit',
          durationSeconds: durationMinutes * 60,
          timeSpentSeconds: totalElapsed,
          questionIds: questions.map((q) => q.id),
          answers: finalized.answers,
        }),
      }).catch(() => {});
    },
    [answers, attemptId, durationMinutes, exam, expiresAtMs, mode, paper, questions, startedAt, submittedAttempt, timedMode, title]
  );

  // Persistent Countdown Timer + Per-question time tracking
  useEffect(() => {
    if (!timedMode || submittedAttempt || !expiresAtMs || questions.length === 0) return;
    const id = window.setInterval(() => {
      const now = Date.now();
      const deltaSec = Math.max(0, Math.round((now - lastTickRef.current) / 1000));
      lastTickRef.current = now;

      if (activeQuestion && deltaSec > 0 && deltaSec <= 5) {
        setAnswers((prev) => {
          const cur = prev[activeQuestion.id];
          const updated: PYQAttemptAnswerRecord = {
            questionId: activeQuestion.id,
            chapterId: activeQuestion.chapterId,
            topicId: activeQuestion.topicId,
            subject: activeQuestion.subject,
            paletteState: cur?.paletteState || 'not_answered',
            selectedIndices: cur?.selectedIndices,
            numericalValue: cur?.numericalValue,
            marksObtained: 0,
            timeSpentSeconds: (cur?.timeSpentSeconds || 0) + deltaSec,
            answeredAt: cur?.answeredAt || new Date().toISOString(),
          };
          return { ...prev, [activeQuestion.id]: updated };
        });
      }

      const rem = Math.max(0, Math.round((expiresAtMs - now) / 1000));
      setSecondsLeft(rem);
      if (rem === 0) {
        handleSubmit(true);
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeQuestion, expiresAtMs, handleSubmit, questions.length, submittedAttempt, timedMode]);

  // Autosave progress locally
  useEffect(() => {
    if (!attemptId || submittedAttempt || questions.length === 0) return;
    saveLocalPYQAttempt({
      id: attemptId,
      paperId: paper?.id,
      mode,
      timedMode,
      title,
      exam,
      status: 'in_progress',
      durationSeconds: durationMinutes * 60,
      startedAt: startedAt || new Date().toISOString(),
      expiresAt: new Date(expiresAtMs || Date.now()).toISOString(),
      totalQuestions: questions.length,
      attemptedCount: Object.values(answers).filter((a) => a.paletteState === 'answered' || a.paletteState === 'answered_and_marked').length,
      correctCount: 0,
      incorrectCount: 0,
      unansweredCount: questions.length,
      score: 0,
      maxScore: questions.reduce((a, q) => a + q.marksCorrect, 0),
      accuracyPct: 0,
      timeSpentSeconds: 0,
      subjectBreakdown: [],
      answers,
    });
  }, [answers, attemptId, durationMinutes, exam, expiresAtMs, mode, paper?.id, questions, startedAt, submittedAttempt, timedMode, title]);

  const updateAnswer = (q: PYQQuestion, patch: Partial<PYQAttemptAnswerRecord>) => {
    setAnswers((prev) => {
      const cur = prev[q.id];
      const nextSelected = patch.selectedIndices !== undefined ? patch.selectedIndices : cur?.selectedIndices;
      const nextNum = patch.numericalValue !== undefined ? patch.numericalValue : cur?.numericalValue;
      const hasResp = Boolean((nextSelected && nextSelected.length > 0) || (nextNum !== undefined && !Number.isNaN(nextNum)));
      const nextState: PYQPaletteState =
        patch.paletteState ||
        (cur?.paletteState === 'marked_for_review' || cur?.paletteState === 'answered_and_marked'
          ? hasResp
            ? 'answered_and_marked'
            : 'marked_for_review'
          : hasResp
          ? 'answered'
          : 'not_answered');

      return {
        ...prev,
        [q.id]: {
          questionId: q.id,
          chapterId: q.chapterId,
          topicId: q.topicId,
          subject: q.subject,
          paletteState: nextState,
          selectedIndices: nextSelected,
          numericalValue: nextNum,
          marksObtained: 0,
          timeSpentSeconds: cur?.timeSpentSeconds || 0,
          answeredAt: new Date().toISOString(),
        },
      };
    });
  };

  const toggleBookmark = (q: PYQQuestion, inRetryQueue = false) => {
    const exists = bookmarkedIds.includes(q.id);
    if (exists && !inRetryQueue) {
      removeLocalPYQBookmark(q.id);
      setBookmarkedIds((p) => p.filter((x) => x !== q.id));
    } else {
      upsertLocalPYQBookmark({
        questionId: q.id,
        chapterId: q.chapterId,
        topicId: q.topicId,
        subject: q.subject,
        personalNote: noteDrafts[q.id] || '',
        inRetryQueue,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      if (!exists) setBookmarkedIds((p) => [q.id, ...p]);
    }
  };

  if (questions.length === 0) {
    return (
      <div className="rounded-3xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-slate-900 p-8 text-center space-y-4">
        <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto" />
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Verified Questions Not Yet Imported for This Shift
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          We never fabricate synthetic questions and label them as official PYQs. Use the official source reference below or import verified JSON/CSV question datasets in the Admin portal.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {paper?.officialSourceUrl && (
            <a
              href={paper.officialSourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
            >
              <span>Official Source Archive</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          <Link
            href="/pyq/admin"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold"
          >
            Import Verified Questions
          </Link>
        </div>
      </div>
    );
  }

  // POST-SUBMISSION REVIEW VIEW
  if (submittedAttempt) {
    return (
      <div className="space-y-6">
        <div className="rounded-3xl border border-emerald-200 dark:border-emerald-900/50 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Attempt Finalized &amp; Saved
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {submittedAttempt.title}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/pyq/analytics"
                className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
              >
                View PYQ Analytics
              </Link>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Re-Attempt
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
              <span className="text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">Score</span>
              <div className="text-xl font-mono font-extrabold text-amber-600 dark:text-amber-400">
                {submittedAttempt.score}/{submittedAttempt.maxScore}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
              <span className="text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">Correct</span>
              <div className="text-xl font-mono font-extrabold text-emerald-600">{submittedAttempt.correctCount}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800">
              <span className="text-[10px] font-bold uppercase text-rose-700 dark:text-rose-300">Incorrect</span>
              <div className="text-xl font-mono font-extrabold text-rose-600">{submittedAttempt.incorrectCount}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] font-bold uppercase text-slate-500">Unanswered</span>
              <div className="text-xl font-mono font-extrabold text-slate-700 dark:text-slate-300">{submittedAttempt.unansweredCount}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800">
              <span className="text-[10px] font-bold uppercase text-indigo-700 dark:text-indigo-300">Accuracy</span>
              <div className="text-xl font-mono font-extrabold text-indigo-600">{submittedAttempt.accuracyPct}%</div>
            </div>
          </div>
        </div>

        {/* Question-by-Question Review */}
        <div className="space-y-4">
          {questions.map((q) => {
            const ans = submittedAttempt.answers[q.id];
            const ch = IIT_CHAPTERS_BY_ID[q.chapterId];
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-slate-500">
                    {q.exam} | {q.examYear} | {q.shiftLabel} | {q.subject.toUpperCase()} | Q.{q.originalQuestionNumber} · {ch?.title}
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-bold ${
                        ans?.isCorrect === true
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : ans?.isCorrect === false
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {ans?.isCorrect === true
                        ? `Correct (+${ans.marksObtained})`
                        : ans?.isCorrect === false
                        ? `Incorrect (${ans.marksObtained})`
                        : 'Unanswered (0)'}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(q, true)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 text-[11px] font-bold"
                    >
                      <Bookmark className="w-3 h-3" /> Save / Retry Queue
                    </button>
                  </div>
                </div>

                <div className="text-sm text-slate-900 dark:text-slate-100">
                  <IITMarkdownMath content={q.stem} />
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
                  <div className="font-bold text-emerald-700 dark:text-emerald-400">
                    Verified Answer: <IITMarkdownMath content={q.finalAnswerLabel} />
                  </div>
                  <ol className="list-decimal list-inside space-y-1 text-slate-700 dark:text-slate-300">
                    {q.solutionSteps.map((st, sIdx) => (
                      <li key={sIdx}>
                        <IITMarkdownMath content={st} />
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={noteDrafts[q.id] || ''}
                    onChange={(e) => setNoteDrafts((p) => ({ ...p, [q.id]: e.target.value }))}
                    placeholder="Add a personal mistake note..."
                    className="flex-1 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => toggleBookmark(q, ans?.isCorrect === false)}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-amber-600 text-white text-xs font-bold"
                  >
                    Save Note
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const curAns = activeQuestion ? answers[activeQuestion.id] : undefined;
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            {exam} · {mode.replace('_', ' ').toUpperCase()}
          </span>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
            {title}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setTimedMode((t) => !t)}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold"
          >
            {timedMode ? 'Timed Mode' : 'Untimed Learning Mode'}
          </button>

          {timedMode && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 text-amber-400 font-mono text-sm font-bold">
              <Clock className="w-4 h-4" />
              <span>
                {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
          >
            Submit Test
          </button>
        </div>
      </div>

      {/* Subject Filter Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {(['all', 'physics', 'chemistry', 'mathematics'] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              setSubjectTab(s);
              setCurrentIdx(0);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize ${
              subjectTab === s
                ? 'bg-amber-600 text-white'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {s === 'all' ? `All (${questions.length})` : s}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Question Area */}
        {activeQuestion && (
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3 text-xs">
              <span className="font-mono font-bold text-slate-600 dark:text-slate-300">
                {activeQuestion.exam} | {activeQuestion.examYear} | {activeQuestion.shiftLabel} |{' '}
                {activeQuestion.subject.toUpperCase()} | Q.{activeQuestion.originalQuestionNumber}
              </span>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-mono font-bold">
                  +{activeQuestion.marksCorrect} / {activeQuestion.marksIncorrect}
                </span>
                <button
                  type="button"
                  onClick={() => toggleBookmark(activeQuestion)}
                  className={`p-1.5 rounded-lg border ${
                    bookmarkedIds.includes(activeQuestion.id)
                      ? 'bg-amber-50 border-amber-400 text-amber-600'
                      : 'border-slate-200 dark:border-slate-800 text-slate-400'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="text-sm sm:text-base text-slate-900 dark:text-slate-100 leading-relaxed">
              <IITMarkdownMath content={activeQuestion.stem} />
            </div>

            {activeQuestion.questionFormat === 'numerical' ? (
              <div className="space-y-2 max-w-xs">
                <label className="text-xs font-bold text-slate-600 dark:text-slate-400 block">
                  Numerical Answer
                </label>
                <input
                  type="number"
                  step="any"
                  value={curAns?.numericalValue ?? ''}
                  onChange={(e) =>
                    updateAnswer(activeQuestion, {
                      numericalValue: e.target.value === '' ? undefined : Number(e.target.value),
                    })
                  }
                  placeholder="Enter integer or decimal..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 font-mono text-sm"
                />
              </div>
            ) : (
              <div className="space-y-2">
                {(activeQuestion.options || []).map((opt, idx) => {
                  const selected = curAns?.selectedIndices?.includes(idx) || false;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        const cur = curAns?.selectedIndices || [];
                        const next =
                          activeQuestion.questionFormat === 'mcq_multi'
                            ? cur.includes(idx)
                              ? cur.filter((x) => x !== idx)
                              : [...cur, idx]
                            : [idx];
                        updateAnswer(activeQuestion, { selectedIndices: next });
                      }}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm flex items-start gap-3 transition-colors ${
                        selected
                          ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-500 text-slate-900 dark:text-white font-semibold'
                          : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-[11px] font-mono shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>
                        <IITMarkdownMath content={opt} />
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Action Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    updateAnswer(activeQuestion, {
                      selectedIndices: [],
                      numericalValue: undefined,
                      paletteState: 'not_answered',
                    })
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Clear Response
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const hasResp = Boolean(
                      (curAns?.selectedIndices && curAns.selectedIndices.length > 0) ||
                        curAns?.numericalValue !== undefined
                    );
                    updateAnswer(activeQuestion, {
                      paletteState: hasResp ? 'answered_and_marked' : 'marked_for_review',
                    });
                    if (currentIdx < filteredQuestions.length - 1) setCurrentIdx((i) => i + 1);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-violet-100 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 text-xs font-bold"
                >
                  <Flag className="w-3.5 h-3.5" /> Mark for Review &amp; Next
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 disabled:opacity-40 text-xs font-bold"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Prev
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!curAns) {
                      updateAnswer(activeQuestion, { paletteState: 'not_answered' });
                    }
                    if (currentIdx < filteredQuestions.length - 1) {
                      setCurrentIdx((i) => i + 1);
                    }
                  }}
                  className="inline-flex items-center gap-1 px-4 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold"
                >
                  <span>Save &amp; Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* NTA Question Palette */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Question Palette
          </h3>

          <div className="grid grid-cols-5 gap-2">
            {filteredQuestions.map((q, idx) => {
              const state: PYQPaletteState = answers[q.id]?.paletteState || 'not_visited';
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-9 rounded-lg border text-xs font-mono font-bold ${PALETTE_CLASSES[state]} ${
                    idx === currentIdx ? 'ring-2 ring-amber-500' : ''
                  }`}
                >
                  {q.originalQuestionNumber}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-1.5 text-[10px] text-slate-500 pt-2 border-t border-slate-200 dark:border-slate-800">
            <span>⬜ Not Visited</span>
            <span>🟥 Visited / Unanswered</span>
            <span>🟩 Answered</span>
            <span>🟪 Marked for Review</span>
            <span className="col-span-2">🟦 Answered &amp; Marked for Review</span>
          </div>
        </div>
      </div>

      {/* Submit Confirmation Modal */}
      {confirmOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center gap-2 text-amber-600 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5" />
              <span>Confirm Final Submission</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Answered:{' '}
              <strong>
                {
                  Object.values(answers).filter(
                    (a) => a.paletteState === 'answered' || a.paletteState === 'answered_and_marked'
                  ).length
                }
              </strong>{' '}
              of <strong>{questions.length}</strong> questions. Once submitted, this attempt is finalized for your PYQ analytics.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold"
              >
                Resume Test
              </button>
              <button
                type="button"
                onClick={() => handleSubmit(false)}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
              >
                Confirm Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
