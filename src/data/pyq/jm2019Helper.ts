import { IITDifficulty, IITSubjectId } from '@/types/iit';
import { PYQQuestion } from '@/types/pyq';

export interface CompactJM2019Seed {
  q: number;
  subject: IITSubjectId;
  chapterId: string;
  topicId: string;
  stem: string;
  options: [string, string, string, string];
  ans: 1 | 2 | 3 | 4; // 1-based official key (converted to 0-based)
  solution: string[];
  difficulty?: IITDifficulty;
}

export function buildJM2019Questions(
  paperId: string,
  examDate: string,
  shiftLabel: string,
  sourceRef: string,
  seeds: CompactJM2019Seed[]
): PYQQuestion[] {
  return seeds.map((s) => ({
    id: `pyq-${paperId}-q${s.q}`,
    paperId,
    exam: 'JEE Main',
    examYear: 2019,
    examDate,
    shiftLabel,
    originalQuestionNumber: s.q,
    subject: s.subject,
    chapterId: s.chapterId,
    topicId: s.topicId,
    topicTags: [
      {
        chapterId: s.chapterId,
        topicId: s.topicId,
        isPrimary: true,
        tagStatus: 'approved',
      },
    ],
    questionFormat: 'scq',
    difficulty: s.difficulty || 'Moderate',
    stem: s.stem,
    options: s.options,
    correctIndices: [s.ans - 1],
    marksCorrect: 4,
    marksIncorrect: -1,
    solutionSteps: s.solution,
    finalAnswerLabel: `Option (${s.ans}): ${s.options[s.ans - 1]}`,
    sourceReference: sourceRef,
    sourceHash: `${paperId}-q${s.q}`,
    verificationStatus: 'published',
  }));
}
