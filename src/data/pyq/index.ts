import { JEE_MAIN_PAPERS } from './jeeMainPapers';
import { JEE_ADVANCED_PAPERS } from './jeeAdvancedPapers';
import { VERIFIED_PYQ_QUESTIONS } from './verifiedQuestions';
import { PYQCompletenessStatus, PYQPaper, PYQQuestion } from '@/types/pyq';

export interface PYQPaperWithStats extends PYQPaper {
  importedQuestionsCount: number;
  computedStatus: PYQCompletenessStatus;
}

const RAW_ALL_PAPERS: PYQPaper[] = [...JEE_MAIN_PAPERS, ...JEE_ADVANCED_PAPERS];

export function getQuestionsForPaper(
  paperId: string,
  extraQuestions: PYQQuestion[] = []
): PYQQuestion[] {
  const combined = [...VERIFIED_PYQ_QUESTIONS, ...extraQuestions];
  return combined
    .filter((q) => q.paperId === paperId)
    .sort((a, b) => a.originalQuestionNumber - b.originalQuestionNumber);
}

export function enrichPaperWithCounts(
  paper: PYQPaper,
  extraQuestions: PYQQuestion[] = []
): PYQPaperWithStats {
  const importedQuestionsCount = getQuestionsForPaper(paper.id, extraQuestions).length;
  let computedStatus: PYQCompletenessStatus = paper.completenessStatus;
  if (importedQuestionsCount >= paper.expectedQuestions) {
    computedStatus = 'complete_verified';
  } else if (importedQuestionsCount > 0) {
    computedStatus = 'partially_imported';
  }
  return {
    ...paper,
    importedQuestionsCount,
    computedStatus,
  };
}

export const ALL_PYQ_PAPERS: PYQPaperWithStats[] = RAW_ALL_PAPERS.map((p) =>
  enrichPaperWithCounts(p)
);

export const PYQ_PAPERS_BY_ID: Record<string, PYQPaperWithStats> = Object.fromEntries(
  ALL_PYQ_PAPERS.map((p) => [p.id, p])
);

export const ALL_PYQ_QUESTIONS: PYQQuestion[] = VERIFIED_PYQ_QUESTIONS;

export const PYQ_QUESTIONS_BY_ID: Record<string, PYQQuestion> = Object.fromEntries(
  ALL_PYQ_QUESTIONS.map((q) => [q.id, q])
);

export function getJeeMainYears(): number[] {
  return Array.from(
    new Set(JEE_MAIN_PAPERS.map((p) => p.examYear))
  ).sort((a, b) => b - a);
}

export function getJeeAdvancedYears(): number[] {
  return Array.from(
    new Set(JEE_ADVANCED_PAPERS.map((p) => p.examYear))
  ).sort((a, b) => b - a);
}

export function getPYQCatalogStats(extraQuestions: PYQQuestion[] = []) {
  const enrichedMain = JEE_MAIN_PAPERS.map((p) => enrichPaperWithCounts(p, extraQuestions));
  const enrichedAdv = JEE_ADVANCED_PAPERS.map((p) => enrichPaperWithCounts(p, extraQuestions));
  return {
    jeeMainCatalogCount: enrichedMain.length,
    jeeMainCompleteVerifiedCount: enrichedMain.filter((p) => p.computedStatus === 'complete_verified').length,
    jeeMainPartialCount: enrichedMain.filter((p) => p.computedStatus === 'partially_imported').length,
    jeeAdvCatalogCount: enrichedAdv.length,
    jeeAdvCompleteVerifiedCount: enrichedAdv.filter((p) => p.computedStatus === 'complete_verified').length,
    jeeAdvPartialCount: enrichedAdv.filter((p) => p.computedStatus === 'partially_imported').length,
    verifiedQuestionsCount: VERIFIED_PYQ_QUESTIONS.length + extraQuestions.length,
  };
}

export { JEE_MAIN_PAPERS, JEE_ADVANCED_PAPERS, VERIFIED_PYQ_QUESTIONS };
