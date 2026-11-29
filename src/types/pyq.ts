import { IITDifficulty, IITExamType, IITQuestionType, IITSubjectId } from './iit';

export type PYQCompletenessStatus =
  | 'complete_verified'
  | 'partially_imported'
  | 'awaiting_verification'
  | 'source_linked_unavailable';

export type PYQVerificationStatus =
  | 'imported'
  | 'parsed'
  | 'tagged'
  | 'answer_key_verified'
  | 'solution_reviewed'
  | 'published';

export type PYQPaletteState =
  | 'not_visited'
  | 'not_answered'
  | 'answered'
  | 'marked_for_review'
  | 'answered_and_marked';

export type PYQAttemptMode =
  | 'full_paper'
  | 'subject'
  | 'chapter'
  | 'topic'
  | 'wrong_retry';

export type PYQWeaknessStatus =
  | 'Strong'
  | 'Improving'
  | 'Needs Practice'
  | 'Weak'
  | 'Insufficient Data';

export interface PYQMarkingRules {
  scqCorrect: number;
  scqIncorrect: number;
  numericalCorrect: number;
  numericalIncorrect: number;
  mcqMultiCorrect?: number;
  mcqMultiIncorrect?: number;
  partialMarkingNote?: string;
  sectionBAttemptLimit?: number; // e.g., 5 out of 10 in JEE Main 2021-2024
}

export interface PYQPaperSection {
  id: string;
  subject: IITSubjectId;
  sectionName: string;
  questionType: IITQuestionType;
  totalQuestions: number;
  attemptLimit?: number;
  marksCorrect: number;
  marksIncorrect: number;
  partialMarkingNote?: string;
}

export interface PYQPaper {
  id: string;
  exam: IITExamType;
  examYear: number;
  examDate?: string; // YYYY-MM-DD
  sessionLabel: string; // e.g. 'January Session', 'April Session', 'Paper 1', 'Paper 2'
  shiftLabel: string; // e.g. 'Shift 1', 'Shift 2', 'Paper 1'
  paperSlug: string; // e.g. '2025-01-28-shift-1' or 'paper-1'
  paperType: string;
  patternSummary: string;
  durationMinutes: number;
  expectedQuestions: number;
  subjectAllocation: {
    physics: number;
    chemistry: number;
    mathematics: number;
  };
  maxMarks: number;
  markingRules: PYQMarkingRules;
  sections: PYQPaperSection[];
  officialSourceUrl: string;
  officialSourceRef: string;
  completenessStatus: PYQCompletenessStatus;
  pairedPaperId?: string; // Links JEE Advanced Paper 1 <-> Paper 2
}

export interface PYQTopicTag {
  chapterId: string;
  topicId: string;
  subtopic?: string;
  isPrimary: boolean;
  tagStatus: 'ai_suggested' | 'approved' | 'rejected';
}

export interface PYQQuestion {
  id: string;
  paperId: string;
  sectionId?: string;
  exam: IITExamType;
  examYear: number;
  examDate?: string;
  shiftLabel: string;
  originalQuestionNumber: number;
  subject: IITSubjectId;
  chapterId: string;
  topicId: string;
  subtopic?: string;
  topicTags: PYQTopicTag[];
  questionFormat: IITQuestionType;
  difficulty: IITDifficulty;
  stem: string;
  options?: string[];
  correctIndices?: number[];
  numericalAnswer?: number;
  numericalTolerance?: number;
  symbolicAnswer?: string;
  marksCorrect: number;
  marksIncorrect: number;
  solutionSteps: string[];
  finalAnswerLabel: string;
  sourceReference: string;
  sourceHash?: string;
  verificationStatus: PYQVerificationStatus;
}

export interface PYQAttemptAnswerRecord {
  questionId: string;
  chapterId: string;
  topicId: string;
  subject: IITSubjectId;
  paletteState: PYQPaletteState;
  selectedIndices?: number[];
  numericalValue?: number;
  isCorrect?: boolean;
  marksObtained: number;
  timeSpentSeconds: number;
  answeredAt: string;
}

export interface PYQSubjectBreakdown {
  subject: IITSubjectId;
  attempted: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  score: number;
  maxScore: number;
  avgTimeSeconds: number;
}

export interface PYQTestAttempt {
  id: string;
  paperId?: string;
  mode: PYQAttemptMode;
  timedMode: boolean;
  title: string;
  exam: IITExamType;
  status: 'in_progress' | 'completed' | 'abandoned';
  durationSeconds: number;
  startedAt: string;
  expiresAt?: string;
  submittedAt?: string;
  totalQuestions: number;
  attemptedCount: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  score: number;
  maxScore: number;
  accuracyPct: number;
  timeSpentSeconds: number;
  subjectBreakdown: PYQSubjectBreakdown[];
  answers: Record<string, PYQAttemptAnswerRecord>;
}

export interface PYQBookmarkRecord {
  questionId: string;
  chapterId: string;
  topicId: string;
  subject: IITSubjectId;
  personalNote: string;
  inRetryQueue: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PYQImportJobRecord {
  id: string;
  paperId?: string;
  sourceName: string;
  format: 'json' | 'csv';
  status: 'pending' | 'completed' | 'partial' | 'failed';
  totalRecords: number;
  importedRecords: number;
  skippedDuplicates: number;
  errors: string[];
  createdAt: string;
}

export interface PYQChapterAnalyticsItem {
  chapterId: string;
  chapterTitle: string;
  subject: IITSubjectId;
  uniqueQuestionsAttempted: number;
  totalAttempts: number;
  correctAttempts: number;
  incorrectAttempts: number;
  accuracyPct: number | null;
  avgTimeSeconds: number;
  recentAccuracyPct: number | null;
  trendDeltaPct: number | null;
  status: PYQWeaknessStatus;
}

export interface PYQTopicAnalyticsItem {
  chapterId: string;
  topicId: string;
  topicTitle: string;
  subject: IITSubjectId;
  uniqueQuestionsAttempted: number;
  totalAttempts: number;
  correctAttempts: number;
  incorrectAttempts: number;
  accuracyPct: number | null;
  avgTimeSeconds: number;
  incorrectQuestionIds: string[];
  status: PYQWeaknessStatus;
}

export interface PYQRecommendation {
  id: string;
  priority: 'high' | 'medium' | 'normal';
  type: 'revise_chapter' | 'review_formulas' | 'retry_questions' | 'timed_practice';
  chapterId: string;
  topicId?: string;
  title: string;
  reason: string;
  actionHref: string;
  actionLabel: string;
}
