import {
  IITChapter,
  IITFormula,
  IITLesson,
  IITQuestion,
  IITSolvedExample,
} from '@/types/iit';
import { JEEMindMap, MindMapNodeItem } from '@/types/jeemaster';

/**
 * Ensures every topic in a chapter has rich, point-by-point long notes,
 * derivations from the chapter's verified formulas, and worked solved examples.
 */
export function buildDeepLessonsForChapter(
  chapter: IITChapter,
  authoredLessons: IITLesson[],
  formulas: IITFormula[],
  questions: IITQuestion[]
): IITLesson[] {
  // Build solved examples from authored lessons + verified chapter questions
  const authoredExamples = authoredLessons.flatMap((l) => l.solvedExamples);
  const questionExamples: IITSolvedExample[] = questions.slice(0, 3).map((q, idx) => ({
    id: `ex-from-${q.id}`,
    title: `Worked Problem ${idx + 1}: ${q.difficulty} (${q.exam})`,
    level: q.exam,
    problem: q.stem,
    steps: q.solutionSteps,
    finalAnswer: q.finalAnswerLabel,
    keyTakeaway: `Always verify units, sign conventions, and ${q.exam} boundary conditions.`,
  }));

  const combinedExamples: IITSolvedExample[] =
    authoredExamples.length >= 2
      ? authoredExamples
      : [...authoredExamples, ...questionExamples].slice(0, 4);

  const formulaDerivations = formulas.slice(0, 3).map((f) => ({
    title: `Key Equation: ${f.title}`,
    explanation: `${f.variables}${f.conditions ? ` Condition: ${f.conditions}` : ''}`,
    latex: f.latex,
  }));

  return chapter.topics.map((topic, idx) => {
    const matchingAuthored =
      authoredLessons.find((l) => l.topicId === topic.id) || authoredLessons[idx];

    const baseTheory = matchingAuthored?.detailedTheory || [];
    const enrichedTheory: string[] = [
      ...baseTheory,
      `📘 **Syllabus Scope (${topic.title}):** ${
        topic.examScope === 'jee_advanced_only'
          ? 'Targeted specifically for JEE Advanced.'
          : topic.examScope === 'jee_main_only'
          ? 'Targeted specifically for JEE Main.'
          : 'Core topic tested in both JEE Main and JEE Advanced.'
      }`,
      `🎯 **JEE Main Requirement:** ${chapter.jeeMainNotes}`,
      `🔥 **JEE Advanced Depth:** ${chapter.jeeAdvancedNotes}`,
      ...formulas.map(
        (f) =>
          `⚡ **${f.title}:** $${f.latex}$ — ${f.variables}${
            f.conditions ? ` (${f.conditions})` : ''
          }`
      ),
      ...(chapter.excludedFromJeeMain?.length
        ? [`⚠️ **Official Syllabus Distinction:** ${chapter.excludedFromJeeMain.join(' · ')}`]
        : []),
    ];

    // Deduplicate identical theory lines while preserving order
    const uniqueTheory = Array.from(new Set(enrichedTheory));

    return {
      id: matchingAuthored?.id || topic.lessonIds[0] || `${chapter.id}-topic-${idx + 1}`,
      chapterId: chapter.id,
      topicId: topic.id,
      order: idx + 1,
      title: topic.title,
      estimatedMinutes: matchingAuthored?.estimatedMinutes || 25,
      examTags:
        topic.examScope === 'jee_main_only'
          ? ['JEE Main']
          : topic.examScope === 'jee_advanced_only'
          ? ['JEE Advanced']
          : ['JEE Main', 'JEE Advanced'],
      coreConcept:
        matchingAuthored?.coreConcept ||
        `${topic.title} is a foundational pillar of ${chapter.title} (${chapter.subject.toUpperCase()} Class ${chapter.classLevel}). ${chapter.subtitle}`,
      detailedTheory: uniqueTheory,
      derivations:
        matchingAuthored && matchingAuthored.derivations.length > 0
          ? matchingAuthored.derivations
          : formulaDerivations,
      solvedExamples:
        matchingAuthored && matchingAuthored.solvedExamples.length > 0
          ? matchingAuthored.solvedExamples
          : combinedExamples,
      commonMistakes:
        matchingAuthored?.commonMistakes?.length
          ? matchingAuthored.commonMistakes
          : [
              ...(chapter.excludedFromJeeMain || []),
              'Check units, sign conventions, and limiting cases before finalizing any numerical answer.',
              'Do not apply formulas outside their stated assumptions (e.g., constant acceleration, ideal gas, dilute solution).',
            ],
      checkpointQuestion: matchingAuthored?.checkpointQuestion || {
        prompt: `What is the key conceptual distinction in "${topic.title}" between JEE Main and JEE Advanced?`,
        answer: `JEE Main: ${chapter.jeeMainNotes} | JEE Advanced: ${chapter.jeeAdvancedNotes}`,
      },
    };
  });
}

/**
 * Generates an accurate, syllabus-grounded Mind Map for any chapter not already in INITIAL_MIND_MAPS.
 */
export function buildAllChapterMindMaps(
  chapters: IITChapter[],
  existingMaps: JEEMindMap[],
  formulasByChapter: Record<string, IITFormula[]>
): JEEMindMap[] {
  const byChapter = new Map(existingMaps.map((m) => [m.chapterId, m]));

  return chapters.map((ch) => {
    const existing = byChapter.get(ch.id);
    if (existing) return existing;

    const chFormulas = formulasByChapter[ch.id] || [];
    const nodes: MindMapNodeItem[] = [
      {
        id: 'root',
        label: ch.title,
        summary: ch.subtitle,
        tag: 'concept',
        href: `/iit/chapters/${ch.id}`,
      },
      ...ch.topics.map((tp, idx) => ({
        id: `tp-${idx + 1}`,
        parentId: 'root',
        label: tp.title,
        summary: `Scope: ${tp.examScope.replace(/_/g, ' ')} · Class ${ch.classLevel}`,
        tag: 'concept' as const,
        href: `/iit/chapters/${ch.id}`,
      })),
      ...chFormulas.slice(0, 2).map((f, idx) => ({
        id: `fm-${idx + 1}`,
        parentId: 'root',
        label: f.title,
        summary: f.variables,
        tag: 'formula' as const,
        href: '/iit/formulas',
      })),
      {
        id: 'trap',
        parentId: 'root',
        label: 'JEE Main vs Advanced Scope',
        summary: `Main: ${ch.jeeMainNotes} | Adv: ${ch.jeeAdvancedNotes}`,
        tag: 'trap',
      },
    ];

    return {
      id: `mm-auto-${ch.id}`,
      chapterId: ch.id,
      subject: ch.subject,
      title: ch.title,
      nodes,
      isPublished: true,
    };
  });
}
