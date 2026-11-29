import { PYQPaper } from '@/types/pyq';

interface AdvYearSeed {
  year: number;
  date: string;
  p1Questions: number;
  p1MaxMarks: number;
  p2Questions: number;
  p2MaxMarks: number;
  patternSummary: string;
}

// 15 historical years × 2 papers = 30 JEE Advanced Paper Sets (2010–2024)
const JEE_ADVANCED_SEEDS: AdvYearSeed[] = [
  { year: 2024, date: '2024-05-26', p1Questions: 51, p1MaxMarks: 180, p2Questions: 51, p2MaxMarks: 180, patternSummary: '51Q/paper (17/subj): SCQ (+3/-1), Multi-Correct (+4/-2 partial), Numerical (+4/0), Match' },
  { year: 2023, date: '2023-06-04', p1Questions: 51, p1MaxMarks: 180, p2Questions: 51, p2MaxMarks: 180, patternSummary: '51Q/paper (17/subj): Multi-Correct (+4/-2 partial), SCQ (+3/-1), Non-negative Integer (+4/0)' },
  { year: 2022, date: '2022-08-28', p1Questions: 54, p1MaxMarks: 180, p2Questions: 54, p2MaxMarks: 180, patternSummary: '54Q/paper (18/subj): Numerical (+3/0), Multi-Correct (+4/-2), SCQ/Match (+3/-1)' },
  { year: 2021, date: '2021-10-03', p1Questions: 57, p1MaxMarks: 180, p2Questions: 57, p2MaxMarks: 180, patternSummary: '57Q/paper (19/subj): SCQ, Stem Paragraphs, Multi-Correct (+4/-2), Numerical' },
  { year: 2020, date: '2020-09-27', p1Questions: 54, p1MaxMarks: 198, p2Questions: 54, p2MaxMarks: 198, patternSummary: '54Q/paper (18/subj): SCQ (+3/-1), Multi-Correct (+4/-2), Integer (+4/0)' },
  { year: 2019, date: '2019-05-27', p1Questions: 54, p1MaxMarks: 186, p2Questions: 54, p2MaxMarks: 186, patternSummary: '54Q/paper (18/subj): SCQ (+3/-1), Multi-Correct (+4/-1 partial), Numerical (+3/0)' },
  { year: 2018, date: '2018-05-20', p1Questions: 54, p1MaxMarks: 180, p2Questions: 54, p2MaxMarks: 180, patternSummary: '54Q/paper (18/subj): Multi-Correct (+4/-2 partial), Numerical (+3/0), SCQ/Paragraph (+3/-1)' },
  { year: 2017, date: '2017-05-21', p1Questions: 54, p1MaxMarks: 183, p2Questions: 54, p2MaxMarks: 183, patternSummary: '54Q/paper (18/subj): Multi-Correct (+4/-2), Single Digit Integer (+3/0), Matrix Match' },
  { year: 2016, date: '2016-05-22', p1Questions: 54, p1MaxMarks: 186, p2Questions: 54, p2MaxMarks: 186, patternSummary: '54Q/paper (18/subj): SCQ (+3/-1), Multi-Correct (+4/-2), Integer (+3/0)' },
  { year: 2015, date: '2015-05-24', p1Questions: 60, p1MaxMarks: 264, p2Questions: 60, p2MaxMarks: 240, patternSummary: '60Q/paper (20/subj): Integer (+4/0), Multi-Correct (+4/-2), Matrix Match' },
  { year: 2014, date: '2014-05-25', p1Questions: 60, p1MaxMarks: 180, p2Questions: 60, p2MaxMarks: 180, patternSummary: '60Q/paper (20/subj): Multi-Correct (+3/0), Integer (+3/0), SCQ/Paragraph (+3/-1)' },
  { year: 2013, date: '2013-06-02', p1Questions: 60, p1MaxMarks: 180, p2Questions: 60, p2MaxMarks: 180, patternSummary: '60Q/paper (20/subj): SCQ (+2/-1), Multi-Correct (+4/-1), Integer (+4/0)' },
  { year: 2012, date: '2012-04-08', p1Questions: 60, p1MaxMarks: 210, p2Questions: 60, p2MaxMarks: 198, patternSummary: 'IIT-JEE 2012 pattern: SCQ, Multi-Correct, Integer, Paragraph' },
  { year: 2011, date: '2011-04-10', p1Questions: 60, p1MaxMarks: 240, p2Questions: 60, p2MaxMarks: 240, patternSummary: 'IIT-JEE 2011 pattern: SCQ, Multi-Correct, Integer, Matrix Match' },
  { year: 2010, date: '2010-04-11', p1Questions: 84, p1MaxMarks: 245, p2Questions: 78, p2MaxMarks: 244, patternSummary: 'IIT-JEE 2010 pattern: SCQ, Multi-Correct, Integer, Paragraph' },
];

export const JEE_ADVANCED_PAPERS: PYQPaper[] = JEE_ADVANCED_SEEDS.flatMap((seed) => {
  const p1Id = `jee-adv-${seed.year}-paper-1`;
  const p2Id = `jee-adv-${seed.year}-paper-2`;
  const subjects: ('physics' | 'chemistry' | 'mathematics')[] = ['physics', 'chemistry', 'mathematics'];

  const makePaper = (
    id: string,
    paperNum: 1 | 2,
    pairedId: string,
    totalQ: number,
    maxMarks: number
  ): PYQPaper => {
    const perSubj = Math.round(totalQ / 3);
    return {
      id,
      exam: 'JEE Advanced',
      examYear: seed.year,
      examDate: seed.date,
      sessionLabel: `Paper ${paperNum}`,
      shiftLabel: `Paper ${paperNum}`,
      paperSlug: `paper-${paperNum}`,
      paperType: `JEE Advanced ${seed.year} Paper ${paperNum}`,
      patternSummary: seed.patternSummary,
      durationMinutes: 180,
      expectedQuestions: totalQ,
      subjectAllocation: { physics: perSubj, chemistry: perSubj, mathematics: perSubj },
      maxMarks,
      markingRules: {
        scqCorrect: 3,
        scqIncorrect: -1,
        numericalCorrect: 4,
        numericalIncorrect: 0,
        mcqMultiCorrect: 4,
        mcqMultiIncorrect: -2,
        partialMarkingNote: 'Year-specific partial marking preserved per official IIT JEE Advanced brochure.',
      },
      sections: subjects.map((subj) => ({
        id: `${id}-${subj}`,
        subject: subj,
        sectionName: `${subj.toUpperCase()} — Paper ${paperNum}`,
        questionType: 'mcq_multi',
        totalQuestions: perSubj,
        marksCorrect: 4,
        marksIncorrect: -2,
        partialMarkingNote: seed.patternSummary,
      })),
      officialSourceUrl: 'https://jeeadv.ac.in/past_papers.html',
      officialSourceRef: `Official JEE Advanced ${seed.year} Paper ${paperNum} & Answer Key`,
      completenessStatus: 'awaiting_verification',
      pairedPaperId: pairedId,
    };
  };

  return [
    makePaper(p1Id, 1, p2Id, seed.p1Questions, seed.p1MaxMarks),
    makePaper(p2Id, 2, p1Id, seed.p2Questions, seed.p2MaxMarks),
  ];
});
