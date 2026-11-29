import { PYQPaper, PYQPaperSection } from '@/types/pyq';

interface MainShiftSeed {
  year: number;
  date: string;
  sessionLabel: string;
  shiftLabel: string;
  slug: string;
}

const JEE_MAIN_SHIFT_SEEDS: MainShiftSeed[] = [
  // 2025 January Session (75Q: 20 SCQ + 5 mandatory Numerical per subject, 300 Marks)
  { year: 2025, date: '2025-01-22', sessionLabel: 'January Session', shiftLabel: 'Shift 1', slug: '2025-01-22-shift-1' },
  { year: 2025, date: '2025-01-22', sessionLabel: 'January Session', shiftLabel: 'Shift 2', slug: '2025-01-22-shift-2' },
  { year: 2025, date: '2025-01-23', sessionLabel: 'January Session', shiftLabel: 'Shift 1', slug: '2025-01-23-shift-1' },
  { year: 2025, date: '2025-01-23', sessionLabel: 'January Session', shiftLabel: 'Shift 2', slug: '2025-01-23-shift-2' },
  { year: 2025, date: '2025-01-24', sessionLabel: 'January Session', shiftLabel: 'Shift 1', slug: '2025-01-24-shift-1' },
  { year: 2025, date: '2025-01-24', sessionLabel: 'January Session', shiftLabel: 'Shift 2', slug: '2025-01-24-shift-2' },
  { year: 2025, date: '2025-01-28', sessionLabel: 'January Session', shiftLabel: 'Shift 1', slug: '2025-01-28-shift-1' },
  { year: 2025, date: '2025-01-28', sessionLabel: 'January Session', shiftLabel: 'Shift 2', slug: '2025-01-28-shift-2' },
  { year: 2025, date: '2025-01-29', sessionLabel: 'January Session', shiftLabel: 'Shift 1', slug: '2025-01-29-shift-1' },
  { year: 2025, date: '2025-01-29', sessionLabel: 'January Session', shiftLabel: 'Shift 2', slug: '2025-01-29-shift-2' },

  // 2024 January & April Sessions (90Q: 20 SCQ + 10 Numerical attempt 5, 300 Marks)
  { year: 2024, date: '2024-01-27', sessionLabel: 'Session 1 (Jan)', shiftLabel: 'Shift 1', slug: '2024-01-27-shift-1' },
  { year: 2024, date: '2024-01-27', sessionLabel: 'Session 1 (Jan)', shiftLabel: 'Shift 2', slug: '2024-01-27-shift-2' },
  { year: 2024, date: '2024-01-29', sessionLabel: 'Session 1 (Jan)', shiftLabel: 'Shift 1', slug: '2024-01-29-shift-1' },
  { year: 2024, date: '2024-01-29', sessionLabel: 'Session 1 (Jan)', shiftLabel: 'Shift 2', slug: '2024-01-29-shift-2' },
  { year: 2024, date: '2024-01-30', sessionLabel: 'Session 1 (Jan)', shiftLabel: 'Shift 1', slug: '2024-01-30-shift-1' },
  { year: 2024, date: '2024-01-30', sessionLabel: 'Session 1 (Jan)', shiftLabel: 'Shift 2', slug: '2024-01-30-shift-2' },
  { year: 2024, date: '2024-01-31', sessionLabel: 'Session 1 (Jan)', shiftLabel: 'Shift 1', slug: '2024-01-31-shift-1' },
  { year: 2024, date: '2024-01-31', sessionLabel: 'Session 1 (Jan)', shiftLabel: 'Shift 2', slug: '2024-01-31-shift-2' },
  { year: 2024, date: '2024-02-01', sessionLabel: 'Session 1 (Jan)', shiftLabel: 'Shift 1', slug: '2024-02-01-shift-1' },
  { year: 2024, date: '2024-02-01', sessionLabel: 'Session 1 (Jan)', shiftLabel: 'Shift 2', slug: '2024-02-01-shift-2' },
  { year: 2024, date: '2024-04-04', sessionLabel: 'Session 2 (Apr)', shiftLabel: 'Shift 1', slug: '2024-04-04-shift-1' },
  { year: 2024, date: '2024-04-04', sessionLabel: 'Session 2 (Apr)', shiftLabel: 'Shift 2', slug: '2024-04-04-shift-2' },
  { year: 2024, date: '2024-04-05', sessionLabel: 'Session 2 (Apr)', shiftLabel: 'Shift 1', slug: '2024-04-05-shift-1' },
  { year: 2024, date: '2024-04-05', sessionLabel: 'Session 2 (Apr)', shiftLabel: 'Shift 2', slug: '2024-04-05-shift-2' },
  { year: 2024, date: '2024-04-06', sessionLabel: 'Session 2 (Apr)', shiftLabel: 'Shift 1', slug: '2024-04-06-shift-1' },
  { year: 2024, date: '2024-04-06', sessionLabel: 'Session 2 (Apr)', shiftLabel: 'Shift 2', slug: '2024-04-06-shift-2' },
  { year: 2024, date: '2024-04-08', sessionLabel: 'Session 2 (Apr)', shiftLabel: 'Shift 1', slug: '2024-04-08-shift-1' },
  { year: 2024, date: '2024-04-08', sessionLabel: 'Session 2 (Apr)', shiftLabel: 'Shift 2', slug: '2024-04-08-shift-2' },
  { year: 2024, date: '2024-04-09', sessionLabel: 'Session 2 (Apr)', shiftLabel: 'Shift 1', slug: '2024-04-09-shift-1' },
  { year: 2024, date: '2024-04-09', sessionLabel: 'Session 2 (Apr)', shiftLabel: 'Shift 2', slug: '2024-04-09-shift-2' },

  // 2023 January & April Sessions (90Q, 300 Marks)
  { year: 2023, date: '2023-01-24', sessionLabel: 'Session 1 (Jan)', shiftLabel: 'Shift 1', slug: '2023-01-24-shift-1' },
  { year: 2023, date: '2023-01-24', sessionLabel: 'Session 1 (Jan)', shiftLabel: 'Shift 2', slug: '2023-01-24-shift-2' },
  { year: 2023, date: '2023-01-25', sessionLabel: 'Session 1 (Jan)', shiftLabel: 'Shift 1', slug: '2023-01-25-shift-1' },
  { year: 2023, date: '2023-01-29', sessionLabel: 'Session 1 (Jan)', shiftLabel: 'Shift 1', slug: '2023-01-29-shift-1' },
  { year: 2023, date: '2023-01-30', sessionLabel: 'Session 1 (Jan)', shiftLabel: 'Shift 2', slug: '2023-01-30-shift-2' },
  { year: 2023, date: '2023-04-06', sessionLabel: 'Session 2 (Apr)', shiftLabel: 'Shift 1', slug: '2023-04-06-shift-1' },
  { year: 2023, date: '2023-04-08', sessionLabel: 'Session 2 (Apr)', shiftLabel: 'Shift 2', slug: '2023-04-08-shift-2' },
  { year: 2023, date: '2023-04-10', sessionLabel: 'Session 2 (Apr)', shiftLabel: 'Shift 1', slug: '2023-04-10-shift-1' },
  { year: 2023, date: '2023-04-11', sessionLabel: 'Session 2 (Apr)', shiftLabel: 'Shift 2', slug: '2023-04-11-shift-2' },
  { year: 2023, date: '2023-04-13', sessionLabel: 'Session 2 (Apr)', shiftLabel: 'Shift 1', slug: '2023-04-13-shift-1' },

  // 2022 June & July Sessions (90Q, 300 Marks)
  { year: 2022, date: '2022-06-24', sessionLabel: 'Session 1 (June)', shiftLabel: 'Shift 1', slug: '2022-06-24-shift-1' },
  { year: 2022, date: '2022-06-25', sessionLabel: 'Session 1 (June)', shiftLabel: 'Shift 2', slug: '2022-06-25-shift-2' },
  { year: 2022, date: '2022-06-27', sessionLabel: 'Session 1 (June)', shiftLabel: 'Shift 1', slug: '2022-06-27-shift-1' },
  { year: 2022, date: '2022-07-25', sessionLabel: 'Session 2 (July)', shiftLabel: 'Shift 1', slug: '2022-07-25-shift-1' },
  { year: 2022, date: '2022-07-26', sessionLabel: 'Session 2 (July)', shiftLabel: 'Shift 2', slug: '2022-07-26-shift-2' },
  { year: 2022, date: '2022-07-29', sessionLabel: 'Session 2 (July)', shiftLabel: 'Shift 1', slug: '2022-07-29-shift-1' },

  // 2021 Feb / March / Aug (90Q, 300 Marks; numerical had no negative marking in 2021)
  { year: 2021, date: '2021-02-24', sessionLabel: 'February Session', shiftLabel: 'Shift 1', slug: '2021-02-24-shift-1' },
  { year: 2021, date: '2021-03-16', sessionLabel: 'March Session', shiftLabel: 'Shift 1', slug: '2021-03-16-shift-1' },
  { year: 2021, date: '2021-08-26', sessionLabel: 'August Session', shiftLabel: 'Shift 1', slug: '2021-08-26-shift-1' },
  { year: 2021, date: '2021-08-27', sessionLabel: 'August Session', shiftLabel: 'Shift 2', slug: '2021-08-27-shift-2' },

  // 2020 Jan & Sept (75Q, 300 Marks, numerical had 0 negative marking)
  { year: 2020, date: '2020-01-07', sessionLabel: 'January Session', shiftLabel: 'Shift 1', slug: '2020-01-07-shift-1' },
  { year: 2020, date: '2020-09-02', sessionLabel: 'September Session', shiftLabel: 'Shift 1', slug: '2020-09-02-shift-1' },

  // 2019 Jan & April (90Q SCQ only, 360 Marks)
  { year: 2019, date: '2019-01-09', sessionLabel: 'January Session', shiftLabel: 'Shift 1', slug: '2019-01-09-shift-1' },
  { year: 2019, date: '2019-01-10', sessionLabel: 'January Session', shiftLabel: 'Shift 1', slug: '2019-01-10-shift-1' },
  { year: 2019, date: '2019-01-11', sessionLabel: 'January Session', shiftLabel: 'Shift 1', slug: '2019-01-11-shift-1' },
  { year: 2019, date: '2019-04-08', sessionLabel: 'April Session', shiftLabel: 'Shift 1', slug: '2019-04-08-shift-1' },

  // 2002–2018 Single Paper Archives (JEE Main Offline 2013–2018 & AIEEE 2002–2012)
  ...Array.from({ length: 17 }, (_, i) => {
    const yr = 2018 - i;
    return {
      year: yr,
      date: `${yr}-04-08`,
      sessionLabel: yr >= 2013 ? 'Single Offline Paper' : 'AIEEE Single Paper',
      shiftLabel: 'Single Paper',
      slug: `${yr}-single-paper`,
    };
  }),
];

function buildMainSections(paperId: string, year: number): {
  sections: PYQPaperSection[];
  expectedQuestions: number;
  subjectAllocation: { physics: number; chemistry: number; mathematics: number };
  maxMarks: number;
  patternSummary: string;
  numericalIncorrect: number;
  sectionBAttemptLimit?: number;
} {
  const subjects: ('physics' | 'chemistry' | 'mathematics')[] = ['physics', 'chemistry', 'mathematics'];

  if (year <= 2019) {
    return {
      expectedQuestions: 90,
      subjectAllocation: { physics: 30, chemistry: 30, mathematics: 30 },
      maxMarks: 360,
      patternSummary: '90 SCQs (30 per subject) · +4 / -1 · 360 Marks',
      numericalIncorrect: 0,
      sections: subjects.map((subj) => ({
        id: `${paperId}-${subj}-scq`,
        subject: subj,
        sectionName: `${subj.toUpperCase()} — Single Choice`,
        questionType: 'scq',
        totalQuestions: 30,
        marksCorrect: 4,
        marksIncorrect: -1,
      })),
    };
  }

  if (year === 2020) {
    return {
      expectedQuestions: 75,
      subjectAllocation: { physics: 25, chemistry: 25, mathematics: 25 },
      maxMarks: 300,
      patternSummary: '75Q (20 SCQ + 5 Numerical per subject) · Numerical +4 / 0 · 300 Marks',
      numericalIncorrect: 0,
      sections: subjects.flatMap((subj) => [
        {
          id: `${paperId}-${subj}-a`,
          subject: subj,
          sectionName: `${subj.toUpperCase()} — Section A (SCQ)`,
          questionType: 'scq' as const,
          totalQuestions: 20,
          marksCorrect: 4,
          marksIncorrect: -1,
        },
        {
          id: `${paperId}-${subj}-b`,
          subject: subj,
          sectionName: `${subj.toUpperCase()} — Section B (Numerical)`,
          questionType: 'numerical' as const,
          totalQuestions: 5,
          marksCorrect: 4,
          marksIncorrect: 0,
        },
      ]),
    };
  }

  if (year >= 2021 && year <= 2024) {
    const numNeg = year === 2021 ? 0 : -1;
    return {
      expectedQuestions: 90,
      subjectAllocation: { physics: 30, chemistry: 30, mathematics: 30 },
      maxMarks: 300,
      patternSummary: `90Q (20 SCQ + 10 Numerical, attempt any 5 in Sec B) · Numerical +4 / ${numNeg} · 300 Marks`,
      numericalIncorrect: numNeg,
      sectionBAttemptLimit: 5,
      sections: subjects.flatMap((subj) => [
        {
          id: `${paperId}-${subj}-a`,
          subject: subj,
          sectionName: `${subj.toUpperCase()} — Section A (20 SCQ)`,
          questionType: 'scq' as const,
          totalQuestions: 20,
          marksCorrect: 4,
          marksIncorrect: -1,
        },
        {
          id: `${paperId}-${subj}-b`,
          subject: subj,
          sectionName: `${subj.toUpperCase()} — Section B (Attempt 5 of 10)`,
          questionType: 'numerical' as const,
          totalQuestions: 10,
          attemptLimit: 5,
          marksCorrect: 4,
          marksIncorrect: numNeg,
        },
      ]),
    };
  }

  // 2025 pattern: 75 mandatory questions (20 SCQ + 5 Numerical), -1 on numerical
  return {
    expectedQuestions: 75,
    subjectAllocation: { physics: 25, chemistry: 25, mathematics: 25 },
    maxMarks: 300,
    patternSummary: '75 Mandatory Q (20 SCQ + 5 Numerical per subject) · +4 / -1 · 300 Marks',
    numericalIncorrect: -1,
    sections: subjects.flatMap((subj) => [
      {
        id: `${paperId}-${subj}-a`,
        subject: subj,
        sectionName: `${subj.toUpperCase()} — Section A (20 SCQ)`,
        questionType: 'scq' as const,
        totalQuestions: 20,
        marksCorrect: 4,
        marksIncorrect: -1,
      },
      {
        id: `${paperId}-${subj}-b`,
        subject: subj,
        sectionName: `${subj.toUpperCase()} — Section B (5 Numerical)`,
        questionType: 'numerical' as const,
        totalQuestions: 5,
        marksCorrect: 4,
        marksIncorrect: -1,
      },
    ]),
  };
}

export const JEE_MAIN_PAPERS: PYQPaper[] = JEE_MAIN_SHIFT_SEEDS.map((seed) => {
  const id = `jee-main-${seed.slug}`;
  const built = buildMainSections(id, seed.year);
  return {
    id,
    exam: 'JEE Main',
    examYear: seed.year,
    examDate: seed.date,
    sessionLabel: seed.sessionLabel,
    shiftLabel: seed.shiftLabel,
    paperSlug: seed.slug,
    paperType: 'B.E. / B.Tech (Paper 1)',
    patternSummary: built.patternSummary,
    durationMinutes: 180,
    expectedQuestions: built.expectedQuestions,
    subjectAllocation: built.subjectAllocation,
    maxMarks: built.maxMarks,
    markingRules: {
      scqCorrect: 4,
      scqIncorrect: -1,
      numericalCorrect: 4,
      numericalIncorrect: built.numericalIncorrect,
      sectionBAttemptLimit: built.sectionBAttemptLimit,
    },
    sections: built.sections,
    officialSourceUrl: 'https://nta.ac.in/Downloads',
    officialSourceRef: `NTA JEE Main ${seed.year} (${seed.date} ${seed.shiftLabel}) Official Question Paper & Final Answer Key`,
    completenessStatus: 'awaiting_verification',
  };
});
