import { z } from 'zod';

export const PYQPaletteStateSchema = z.enum([
  'not_visited',
  'not_answered',
  'answered',
  'marked_for_review',
  'answered_and_marked',
]);

export const PYQAttemptAnswerSchema = z.object({
  questionId: z.string().min(1),
  chapterId: z.string().min(1),
  topicId: z.string().min(1),
  subject: z.enum(['physics', 'chemistry', 'mathematics']),
  paletteState: PYQPaletteStateSchema,
  selectedIndices: z.array(z.number().int().nonnegative()).optional(),
  numericalValue: z.number().finite().optional(),
  timeSpentSeconds: z.number().int().nonnegative().max(7200).default(0),
});

export const PYQAttemptSaveSchema = z.object({
  attemptId: z.string().min(1),
  paperId: z.string().optional(),
  mode: z.enum(['full_paper', 'subject', 'chapter', 'topic', 'wrong_retry']),
  timedMode: z.boolean(),
  title: z.string().min(1).max(200),
  exam: z.enum(['JEE Main', 'JEE Advanced']),
  action: z.enum(['autosave', 'submit', 'abandon']),
  durationSeconds: z.number().int().positive(),
  timeSpentSeconds: z.number().int().nonnegative(),
  questionIds: z.array(z.string().min(1)).min(1),
  answers: z.record(z.string(), PYQAttemptAnswerSchema),
});

export const PYQBookmarkSchema = z.object({
  questionId: z.string().min(1),
  chapterId: z.string().min(1),
  topicId: z.string().min(1),
  subject: z.enum(['physics', 'chemistry', 'mathematics']),
  personalNote: z.string().max(2000).default(''),
  inRetryQueue: z.boolean().default(false),
});

export const PYQImportQuestionSchema = z.object({
  paperId: z.string().min(1),
  originalQuestionNumber: z.number().int().positive(),
  subject: z.enum(['physics', 'chemistry', 'mathematics']),
  chapterId: z.string().min(1),
  topicId: z.string().min(1),
  subtopic: z.string().optional(),
  questionFormat: z.enum(['scq', 'mcq_multi', 'numerical']),
  difficulty: z.enum(['Easy', 'Moderate', 'Advanced']).default('Moderate'),
  stem: z.string().min(10),
  options: z.array(z.string()).optional(),
  correctIndices: z.array(z.number().int().nonnegative()).optional(),
  numericalAnswer: z.number().finite().optional(),
  numericalTolerance: z.number().nonnegative().optional(),
  marksCorrect: z.number().default(4),
  marksIncorrect: z.number().default(-1),
  solutionSteps: z.array(z.string()).min(1),
  finalAnswerLabel: z.string().min(1),
  sourceReference: z.string().min(3),
});

export const PYQImportBatchSchema = z.object({
  paperId: z.string().min(1),
  sourceName: z.string().min(2).max(200),
  format: z.enum(['json', 'csv']),
  questions: z.array(PYQImportQuestionSchema).min(1).max(150),
});

export const PYQReviewActionSchema = z.object({
  entityType: z.enum(['paper', 'question', 'tag']),
  entityId: z.string().min(1),
  toStatus: z.string().min(1),
  chapterId: z.string().optional(),
  topicId: z.string().optional(),
  notes: z.string().max(1000).optional(),
});
