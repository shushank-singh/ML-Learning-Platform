import { IIT_CHAPTERS_BY_ID } from '@/data/iit';
import { PYQ_PAPERS_BY_ID } from '@/data/pyq';
import { PYQImportBatchSchema } from './validation';
import { PYQQuestion } from '@/types/pyq';

export interface PYQImportValidationResult {
  valid: boolean;
  importedQuestions: PYQQuestion[];
  skippedDuplicates: number;
  errors: string[];
}

export function hasBalancedLatex(text: string): boolean {
  // Count unescaped $ signs
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '$' && text[i - 1] !== '\\') {
      count += 1;
    }
  }
  return count % 2 === 0;
}

export function validatePYQImportBatch(
  rawBatch: unknown,
  existingQuestions: PYQQuestion[] = []
): PYQImportValidationResult {
  const parsed = PYQImportBatchSchema.safeParse(rawBatch);
  if (!parsed.success) {
    return {
      valid: false,
      importedQuestions: [],
      skippedDuplicates: 0,
      errors: parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`),
    };
  }

  const batch = parsed.data;
  const paper = PYQ_PAPERS_BY_ID[batch.paperId];
  if (!paper) {
    return {
      valid: false,
      importedQuestions: [],
      skippedDuplicates: 0,
      errors: [`Unknown paperId: ${batch.paperId}`],
    };
  }

  const existingKeys = new Set(
    existingQuestions.map((q) => `${q.paperId}::${q.originalQuestionNumber}`)
  );
  const existingHashes = new Set(
    existingQuestions.map((q) => q.sourceHash).filter(Boolean) as string[]
  );

  const importedQuestions: PYQQuestion[] = [];
  const errors: string[] = [];
  let skippedDuplicates = 0;

  for (const item of batch.questions) {
    const dupKey = `${item.paperId}::${item.originalQuestionNumber}`;
    const srcHash = `${item.paperId}-q${item.originalQuestionNumber}`;

    if (existingKeys.has(dupKey) || existingHashes.has(srcHash)) {
      skippedDuplicates += 1;
      continue;
    }

    if (!IIT_CHAPTERS_BY_ID[item.chapterId]) {
      errors.push(`Q#${item.originalQuestionNumber}: Invalid chapterId "${item.chapterId}".`);
      continue;
    }

    if (!hasBalancedLatex(item.stem)) {
      errors.push(`Q#${item.originalQuestionNumber}: Unbalanced KaTeX $ delimiters in question stem.`);
      continue;
    }

    if (item.questionFormat === 'numerical' && item.numericalAnswer === undefined) {
      errors.push(`Q#${item.originalQuestionNumber}: Numerical question missing numericalAnswer.`);
      continue;
    }

    if (
      item.questionFormat !== 'numerical' &&
      (!item.options || item.options.length < 4 || !item.correctIndices?.length)
    ) {
      errors.push(`Q#${item.originalQuestionNumber}: MCQ must provide 4 options and correctIndices.`);
      continue;
    }

    existingKeys.add(dupKey);
    existingHashes.add(srcHash);

    importedQuestions.push({
      id: `pyq-imp-${item.paperId}-q${item.originalQuestionNumber}`,
      paperId: item.paperId,
      exam: paper.exam,
      examYear: paper.examYear,
      examDate: paper.examDate,
      shiftLabel: paper.shiftLabel,
      originalQuestionNumber: item.originalQuestionNumber,
      subject: item.subject,
      chapterId: item.chapterId,
      topicId: item.topicId,
      subtopic: item.subtopic,
      topicTags: [
        {
          chapterId: item.chapterId,
          topicId: item.topicId,
          subtopic: item.subtopic,
          isPrimary: true,
          tagStatus: 'approved',
        },
      ],
      questionFormat: item.questionFormat,
      difficulty: item.difficulty,
      stem: item.stem,
      options: item.options,
      correctIndices: item.correctIndices,
      numericalAnswer: item.numericalAnswer,
      numericalTolerance: item.numericalTolerance ?? 0.01,
      marksCorrect: item.marksCorrect,
      marksIncorrect: item.marksIncorrect,
      solutionSteps: item.solutionSteps,
      finalAnswerLabel: item.finalAnswerLabel,
      sourceReference: item.sourceReference,
      sourceHash: srcHash,
      verificationStatus: 'imported',
    });
  }

  return {
    valid: errors.length === 0,
    importedQuestions,
    skippedDuplicates,
    errors,
  };
}
