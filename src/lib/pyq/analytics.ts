import { IIT_CHAPTERS_BY_ID } from '@/data/iit';
import { IITSubjectId } from '@/types/iit';
import {
  PYQChapterAnalyticsItem,
  PYQRecommendation,
  PYQTestAttempt,
  PYQTopicAnalyticsItem,
  PYQWeaknessStatus,
} from '@/types/pyq';

export const PYQ_MIN_EVIDENCE_COUNT = 3;

export function classifyPYQStatus(
  uniqueQuestions: number,
  accuracyPct: number | null,
  trendDeltaPct: number | null
): PYQWeaknessStatus {
  if (uniqueQuestions < PYQ_MIN_EVIDENCE_COUNT || accuracyPct === null) {
    return 'Insufficient Data';
  }
  if (accuracyPct >= 75) return 'Strong';
  if (trendDeltaPct !== null && trendDeltaPct >= 10 && accuracyPct >= 50) return 'Improving';
  if (accuracyPct >= 55) return 'Needs Practice';
  return 'Weak';
}

export interface PYQAnalyticsSummary {
  totalPapersAttempted: number;
  completedTestsCount: number;
  abandonedTestsCount: number;
  inProgressTestsCount: number;
  uniqueQuestionsAttempted: number;
  totalQuestionAttempts: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  overallAccuracyPct: number | null;
  totalMarksObtained: number;
  avgTimePerQuestionSec: number;
  subjectAnalytics: {
    subject: IITSubjectId;
    label: string;
    uniqueQuestions: number;
    attempts: number;
    correct: number;
    incorrect: number;
    accuracyPct: number | null;
    avgTimeSec: number;
  }[];
  performanceOverTime: {
    label: string;
    date: string;
    scorePct: number;
    accuracyPct: number;
    exam: string;
  }[];
  chapterAnalytics: PYQChapterAnalyticsItem[];
  topicAnalytics: PYQTopicAnalyticsItem[];
  wrongQuestionIds: string[];
  recommendations: PYQRecommendation[];
}

export function computePYQAnalytics(attempts: PYQTestAttempt[]): PYQAnalyticsSummary {
  const completed = attempts.filter((a) => a.status === 'completed');
  const abandoned = attempts.filter((a) => a.status === 'abandoned');
  const inProgress = attempts.filter((a) => a.status === 'in_progress');

  const uniqueQuestionSet = new Set<string>();
  const wrongQuestionSet = new Set<string>();

  let totalQuestionAttempts = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;
  let totalTimeSec = 0;

  const subjMap: Record<
    IITSubjectId,
    { uniqueQs: Set<string>; attempts: number; correct: number; incorrect: number; timeSec: number }
  > = {
    physics: { uniqueQs: new Set(), attempts: 0, correct: 0, incorrect: 0, timeSec: 0 },
    chemistry: { uniqueQs: new Set(), attempts: 0, correct: 0, incorrect: 0, timeSec: 0 },
    mathematics: { uniqueQs: new Set(), attempts: 0, correct: 0, incorrect: 0, timeSec: 0 },
  };

  const chapterMap: Record<
    string,
    {
      subject: IITSubjectId;
      uniqueQs: Set<string>;
      attempts: number;
      correct: number;
      incorrect: number;
      timeSec: number;
      chronologicalResults: boolean[];
    }
  > = {};

  const topicMap: Record<
    string,
    {
      chapterId: string;
      topicId: string;
      subject: IITSubjectId;
      uniqueQs: Set<string>;
      attempts: number;
      correct: number;
      incorrect: number;
      timeSec: number;
      incorrectQuestionIds: Set<string>;
    }
  > = {};

  const orderedCompleted = [...completed].sort(
    (a, b) => new Date(a.submittedAt || a.startedAt).getTime() - new Date(b.submittedAt || b.startedAt).getTime()
  );

  for (const att of orderedCompleted) {
    unansweredCount += att.unansweredCount;
    for (const ans of Object.values(att.answers)) {
      if (ans.isCorrect === undefined) continue;
      totalQuestionAttempts += 1;
      uniqueQuestionSet.add(ans.questionId);
      totalTimeSec += ans.timeSpentSeconds || 0;

      const sBucket = subjMap[ans.subject];
      sBucket.uniqueQs.add(ans.questionId);
      sBucket.attempts += 1;
      sBucket.timeSec += ans.timeSpentSeconds || 0;

      if (ans.isCorrect) {
        correctCount += 1;
        sBucket.correct += 1;
      } else {
        incorrectCount += 1;
        sBucket.incorrect += 1;
        wrongQuestionSet.add(ans.questionId);
      }

      if (!chapterMap[ans.chapterId]) {
        chapterMap[ans.chapterId] = {
          subject: ans.subject,
          uniqueQs: new Set(),
          attempts: 0,
          correct: 0,
          incorrect: 0,
          timeSec: 0,
          chronologicalResults: [],
        };
      }
      const chB = chapterMap[ans.chapterId];
      chB.uniqueQs.add(ans.questionId);
      chB.attempts += 1;
      chB.timeSec += ans.timeSpentSeconds || 0;
      chB.chronologicalResults.push(ans.isCorrect);
      if (ans.isCorrect) chB.correct += 1;
      else chB.incorrect += 1;

      const tKey = `${ans.chapterId}::${ans.topicId}`;
      if (!topicMap[tKey]) {
        topicMap[tKey] = {
          chapterId: ans.chapterId,
          topicId: ans.topicId,
          subject: ans.subject,
          uniqueQs: new Set(),
          attempts: 0,
          correct: 0,
          incorrect: 0,
          timeSec: 0,
          incorrectQuestionIds: new Set(),
        };
      }
      const tB = topicMap[tKey];
      tB.uniqueQs.add(ans.questionId);
      tB.attempts += 1;
      tB.timeSec += ans.timeSpentSeconds || 0;
      if (ans.isCorrect) tB.correct += 1;
      else {
        tB.incorrect += 1;
        tB.incorrectQuestionIds.add(ans.questionId);
      }
    }
  }

  const totalMarksObtained = completed.reduce((acc, a) => acc + a.score, 0);
  const overallAccuracyPct =
    totalQuestionAttempts > 0 ? Math.round((correctCount / totalQuestionAttempts) * 100) : null;
  const avgTimePerQuestionSec =
    totalQuestionAttempts > 0 ? Math.round(totalTimeSec / totalQuestionAttempts) : 0;

  const subjectLabels: Record<IITSubjectId, string> = {
    physics: 'Physics',
    chemistry: 'Chemistry',
    mathematics: 'Mathematics',
  };

  const subjectAnalytics = (['physics', 'chemistry', 'mathematics'] as IITSubjectId[]).map((s) => {
    const b = subjMap[s];
    return {
      subject: s,
      label: subjectLabels[s],
      uniqueQuestions: b.uniqueQs.size,
      attempts: b.attempts,
      correct: b.correct,
      incorrect: b.incorrect,
      accuracyPct: b.attempts > 0 ? Math.round((b.correct / b.attempts) * 100) : null,
      avgTimeSec: b.attempts > 0 ? Math.round(b.timeSec / b.attempts) : 0,
    };
  });

  const performanceOverTime = orderedCompleted.map((a, idx) => ({
    label: `#${idx + 1}`,
    date: (a.submittedAt || a.startedAt).slice(0, 10),
    scorePct: a.maxScore > 0 ? Math.round((a.score / a.maxScore) * 100) : 0,
    accuracyPct: a.accuracyPct,
    exam: a.exam,
  }));

  const chapterAnalytics: PYQChapterAnalyticsItem[] = Object.entries(chapterMap).map(
    ([chapterId, b]) => {
      const ch = IIT_CHAPTERS_BY_ID[chapterId];
      const acc = b.attempts > 0 ? Math.round((b.correct / b.attempts) * 100) : null;
      const half = Math.floor(b.chronologicalResults.length / 2);
      let recentAcc: number | null = null;
      let trendDelta: number | null = null;
      if (half >= 2) {
        const early = b.chronologicalResults.slice(0, half);
        const recent = b.chronologicalResults.slice(half);
        const earlyPct = Math.round((early.filter(Boolean).length / early.length) * 100);
        recentAcc = Math.round((recent.filter(Boolean).length / recent.length) * 100);
        trendDelta = recentAcc - earlyPct;
      }
      return {
        chapterId,
        chapterTitle: ch?.title || chapterId,
        subject: b.subject,
        uniqueQuestionsAttempted: b.uniqueQs.size,
        totalAttempts: b.attempts,
        correctAttempts: b.correct,
        incorrectAttempts: b.incorrect,
        accuracyPct: acc,
        avgTimeSeconds: b.attempts > 0 ? Math.round(b.timeSec / b.attempts) : 0,
        recentAccuracyPct: recentAcc,
        trendDeltaPct: trendDelta,
        status: classifyPYQStatus(b.uniqueQs.size, acc, trendDelta),
      };
    }
  );

  const topicAnalytics: PYQTopicAnalyticsItem[] = Object.values(topicMap).map((b) => {
    const ch = IIT_CHAPTERS_BY_ID[b.chapterId];
    const topicObj = ch?.topics.find((t) => t.id === b.topicId);
    const acc = b.attempts > 0 ? Math.round((b.correct / b.attempts) * 100) : null;
    return {
      chapterId: b.chapterId,
      topicId: b.topicId,
      topicTitle: topicObj?.title || b.topicId,
      subject: b.subject,
      uniqueQuestionsAttempted: b.uniqueQs.size,
      totalAttempts: b.attempts,
      correctAttempts: b.correct,
      incorrectAttempts: b.incorrect,
      accuracyPct: acc,
      avgTimeSeconds: b.attempts > 0 ? Math.round(b.timeSec / b.attempts) : 0,
      incorrectQuestionIds: Array.from(b.incorrectQuestionIds),
      status: classifyPYQStatus(b.uniqueQs.size, acc, null),
    };
  });

  // Data-backed personalized recommendations
  const recommendations: PYQRecommendation[] = [];
  for (const chItem of chapterAnalytics) {
    if (chItem.status === 'Weak' || chItem.status === 'Needs Practice') {
      recommendations.push({
        id: `rec-rev-${chItem.chapterId}`,
        priority: chItem.status === 'Weak' ? 'high' : 'medium',
        type: 'revise_chapter',
        chapterId: chItem.chapterId,
        title: `Revise ${chItem.chapterTitle}`,
        reason: `Your accuracy in ${chItem.chapterTitle} is ${chItem.accuracyPct}% across ${chItem.uniqueQuestionsAttempted} unique attempted questions (${chItem.incorrectAttempts} incorrect).`,
        actionHref: `/iit/chapters/${chItem.chapterId}`,
        actionLabel: 'Open Chapter Notes & Formulas',
      });
    }
  }
  if (wrongQuestionSet.size > 0) {
    recommendations.push({
      id: 'rec-wrong-retry',
      priority: 'high',
      type: 'retry_questions',
      chapterId: chapterAnalytics[0]?.chapterId || 'phy-rotational-motion',
      title: `Retry ${wrongQuestionSet.size} Incorrect PYQ(s)`,
      reason: `You have ${wrongQuestionSet.size} previously missed PYQs recorded across your completed attempts.`,
      actionHref: '/pyq/wrong-questions',
      actionLabel: 'Launch Wrong-Question Retry',
    });
  }

  return {
    totalPapersAttempted: attempts.length,
    completedTestsCount: completed.length,
    abandonedTestsCount: abandoned.length,
    inProgressTestsCount: inProgress.length,
    uniqueQuestionsAttempted: uniqueQuestionSet.size,
    totalQuestionAttempts,
    correctCount,
    incorrectCount,
    unansweredCount,
    overallAccuracyPct,
    totalMarksObtained,
    avgTimePerQuestionSec,
    subjectAnalytics,
    performanceOverTime,
    chapterAnalytics,
    topicAnalytics,
    wrongQuestionIds: Array.from(wrongQuestionSet),
    recommendations,
  };
}
