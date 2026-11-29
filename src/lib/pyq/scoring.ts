import { IITSubjectId } from '@/types/iit';
import {
  PYQAttemptAnswerRecord,
  PYQPaper,
  PYQQuestion,
  PYQSubjectBreakdown,
} from '@/types/pyq';

export interface EvaluatedQuestionResult {
  isAttempted: boolean;
  isCorrect: boolean;
  marksObtained: number;
}

export function evaluatePYQQuestionAnswer(
  question: PYQQuestion,
  answer?: Partial<PYQAttemptAnswerRecord>
): EvaluatedQuestionResult {
  if (!answer) {
    return { isAttempted: false, isCorrect: false, marksObtained: 0 };
  }

  if (question.questionFormat === 'numerical') {
    if (
      answer.numericalValue === undefined ||
      answer.numericalValue === null ||
      Number.isNaN(answer.numericalValue)
    ) {
      return { isAttempted: false, isCorrect: false, marksObtained: 0 };
    }
    const target = question.numericalAnswer ?? 0;
    const tol = question.numericalTolerance ?? 0.01;
    const isCorrect = Math.abs(answer.numericalValue - target) <= tol;
    return {
      isAttempted: true,
      isCorrect,
      marksObtained: isCorrect ? question.marksCorrect : question.marksIncorrect,
    };
  }

  const selected = [...(answer.selectedIndices || [])].sort((a, b) => a - b);
  if (selected.length === 0) {
    return { isAttempted: false, isCorrect: false, marksObtained: 0 };
  }

  const expected = [...(question.correctIndices || [])].sort((a, b) => a - b);
  const exactMatch =
    selected.length === expected.length &&
    selected.every((v, idx) => v === expected[idx]);

  if (question.questionFormat === 'mcq_multi' && !exactMatch) {
    const anyWrong = selected.some((v) => !expected.includes(v));
    if (!anyWrong && expected.length > 0 && selected.length > 0) {
      // Standard JEE Advanced partial marking (+1 per correct option if no wrong option chosen)
      return {
        isAttempted: true,
        isCorrect: false,
        marksObtained: Math.min(question.marksCorrect - 1, selected.length),
      };
    }
    return {
      isAttempted: true,
      isCorrect: false,
      marksObtained: question.marksIncorrect,
    };
  }

  return {
    isAttempted: true,
    isCorrect: exactMatch,
    marksObtained: exactMatch ? question.marksCorrect : question.marksIncorrect,
  };
}

export function scorePYQAttempt(
  questions: PYQQuestion[],
  rawAnswers: Record<string, Partial<PYQAttemptAnswerRecord>>,
  paper?: PYQPaper
): {
  scoredAnswers: Record<string, PYQAttemptAnswerRecord>;
  attemptedCount: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  score: number;
  maxScore: number;
  accuracyPct: number;
  subjectBreakdown: PYQSubjectBreakdown[];
} {
  const scoredAnswers: Record<string, PYQAttemptAnswerRecord> = {};
  const sectionBAttemptLimit = paper?.markingRules.sectionBAttemptLimit;
  const numericalCountBySubject: Record<IITSubjectId, number> = {
    physics: 0,
    chemistry: 0,
    mathematics: 0,
  };

  let attemptedCount = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let score = 0;
  let maxScore = 0;

  const subjectBuckets: Record<
    IITSubjectId,
    { attempted: number; correct: number; incorrect: number; unanswered: number; score: number; maxScore: number; timeSum: number; count: number }
  > = {
    physics: { attempted: 0, correct: 0, incorrect: 0, unanswered: 0, score: 0, maxScore: 0, timeSum: 0, count: 0 },
    chemistry: { attempted: 0, correct: 0, incorrect: 0, unanswered: 0, score: 0, maxScore: 0, timeSum: 0, count: 0 },
    mathematics: { attempted: 0, correct: 0, incorrect: 0, unanswered: 0, score: 0, maxScore: 0, timeSum: 0, count: 0 },
  };

  for (const q of questions) {
    const raw = rawAnswers[q.id];
    const bucket = subjectBuckets[q.subject];
    bucket.maxScore += q.marksCorrect;
    bucket.count += 1;
    maxScore += q.marksCorrect;

    let res = evaluatePYQQuestionAnswer(q, raw);

    // Enforce Section B attempt limit (e.g. max 5 numericals per subject in JEE Main 2021-2024)
    if (res.isAttempted && q.questionFormat === 'numerical' && sectionBAttemptLimit) {
      numericalCountBySubject[q.subject] += 1;
      if (numericalCountBySubject[q.subject] > sectionBAttemptLimit) {
        res = { isAttempted: false, isCorrect: false, marksObtained: 0 };
      }
    }

    const timeSpent = raw?.timeSpentSeconds || 0;
    bucket.timeSum += timeSpent;

    if (res.isAttempted) {
      attemptedCount += 1;
      bucket.attempted += 1;
      if (res.isCorrect) {
        correctCount += 1;
        bucket.correct += 1;
      } else {
        incorrectCount += 1;
        bucket.incorrect += 1;
      }
    } else {
      bucket.unanswered += 1;
    }

    score += res.marksObtained;
    bucket.score += res.marksObtained;

    scoredAnswers[q.id] = {
      questionId: q.id,
      chapterId: q.chapterId,
      topicId: q.topicId,
      subject: q.subject,
      paletteState: raw?.paletteState || (res.isAttempted ? 'answered' : 'not_visited'),
      selectedIndices: raw?.selectedIndices,
      numericalValue: raw?.numericalValue,
      isCorrect: res.isAttempted ? res.isCorrect : undefined,
      marksObtained: res.marksObtained,
      timeSpentSeconds: timeSpent,
      answeredAt: raw?.answeredAt || new Date().toISOString(),
    };
  }

  const unansweredCount = Math.max(0, questions.length - attemptedCount);
  const accuracyPct = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

  const subjectBreakdown: PYQSubjectBreakdown[] = (
    ['physics', 'chemistry', 'mathematics'] as IITSubjectId[]
  )
    .filter((s) => subjectBuckets[s].count > 0)
    .map((s) => {
      const b = subjectBuckets[s];
      return {
        subject: s,
        attempted: b.attempted,
        correct: b.correct,
        incorrect: b.incorrect,
        unanswered: b.unanswered,
        score: b.score,
        maxScore: b.maxScore,
        avgTimeSeconds: b.count > 0 ? Math.round(b.timeSum / b.count) : 0,
      };
    });

  return {
    scoredAnswers,
    attemptedCount,
    correctCount,
    incorrectCount,
    unansweredCount,
    score,
    maxScore,
    accuracyPct,
    subjectBreakdown,
  };
}
