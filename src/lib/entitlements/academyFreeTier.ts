/**
 * Free-Tier Entitlement Rules for Doctor (MedVerse 3D) & IIT JEE Academies
 *
 * Owner / Admin and active paid pass holders get unrestricted access.
 * Free-tier authenticated users receive a curated 1/4 preview:
 *
 * Doctor (MedVerse 3D):
 * - 3D Anatomy Atlas: Brain only ('brain-bp3d')
 * - Animation Studio: 1 animation only (first animation in MEDVERSE_ANIMATIONS)
 * - Topic Notes / Curriculum: first 3 published MBBS topics only
 * - Medical AI Assistant: max 5 questions per day
 * - Clinical Cases, Quizzes, Content Studio: Paid / Owner only
 *
 * IIT JEE & PYQ:
 * - Chapter Notes / Chapters: first 3 Physics, first 3 Chemistry, first 3 Math chapters
 * - Mind Maps: first 2 Physics, first 2 Chemistry, first 2 Math chapters
 * - PYQ Portal: 1 PYQ paper only (first paper in JEE_MAIN_PAPERS)
 * - Mock Tests, DPP, Books, Coaching, Formulas, Planner, Practice, Analytics, AI Tutor, Admin: Paid / Owner only
 */

import { SCIENTIFIC_ANIMATIONS } from '@/data/medverse/animations';
import { MBBS_TOPICS_CATALOG } from '@/data/medverse/curriculum';
import { IIT_CHAPTERS } from '@/data/iit/curriculum';
import { JEE_MAIN_PAPERS } from '@/data/pyq/jeeMainPapers';

export const FREE_DOCTOR_ATLAS_ASSET_ID = 'brain-bp3d';
export const FREE_DOCTOR_ANIMATION_ID = SCIENTIFIC_ANIMATIONS[0]?.id || 'anim-cardiac-blood-flow';
export const FREE_DOCTOR_AI_DAILY_LIMIT = 5;

export const FREE_DOCTOR_TOPIC_IDS: ReadonlySet<string> = new Set(
  MBBS_TOPICS_CATALOG.filter((t) => t.status === 'published')
    .slice(0, 3)
    .map((t) => t.id)
);

function getFirstChapterIdsBySubject(countPerSubject: number): Set<string> {
  const subjects: Array<'physics' | 'chemistry' | 'mathematics'> = [
    'physics',
    'chemistry',
    'mathematics',
  ];
  const ids = new Set<string>();
  for (const subj of subjects) {
    IIT_CHAPTERS.filter((c) => c.subject === subj)
      .slice(0, countPerSubject)
      .forEach((c) => ids.add(c.id));
  }
  return ids;
}

export const FREE_IIT_NOTE_CHAPTER_IDS: ReadonlySet<string> = getFirstChapterIdsBySubject(3);
export const FREE_IIT_MINDMAP_CHAPTER_IDS: ReadonlySet<string> = getFirstChapterIdsBySubject(2);
export const FREE_PYQ_PAPER_ID: string = JEE_MAIN_PAPERS[0]?.id || '';

export function isFreeDoctorAsset(assetId: string): boolean {
  return assetId === FREE_DOCTOR_ATLAS_ASSET_ID;
}

export function isFreeDoctorAnimation(animId: string): boolean {
  return animId === FREE_DOCTOR_ANIMATION_ID;
}

export function isFreeDoctorTopic(topicId: string): boolean {
  return FREE_DOCTOR_TOPIC_IDS.has(topicId);
}

export function isFreeIITNoteChapter(chapterId: string): boolean {
  return FREE_IIT_NOTE_CHAPTER_IDS.has(chapterId);
}

export function isFreeIITMindMapChapter(chapterId: string): boolean {
  return FREE_IIT_MINDMAP_CHAPTER_IDS.has(chapterId);
}

export function isFreePYQPaper(paperId: string): boolean {
  return Boolean(FREE_PYQ_PAPER_ID && paperId === FREE_PYQ_PAPER_ID);
}
