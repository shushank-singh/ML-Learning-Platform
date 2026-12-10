'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  CheckCircle2,
  Bookmark,
  CheckSquare,
  Zap,
  AlertTriangle,
  Save,
  Network,
  Target,
  Trophy,
  Info,
  Lightbulb,
  ExternalLink,
} from 'lucide-react';
import {
  getChapterById,
  getFormulasForChapter,
  getLessonsForChapter,
  getQuestionsForChapter,
  getRevisionNotesForChapter,
  IIT_MOCK_TESTS,
} from '@/data/iit';
import { ALL_PYQ_QUESTIONS } from '@/data/pyq';
import { getMindMapForChapter } from '@/lib/iit/jeemasterStore';
import {
  getIITProgress,
  recordIITLastVisited,
  recordIITStudySession,
  saveIITChapterNote,
  toggleIITChapterBookmark,
  toggleIITChapterCompletion,
  toggleIITLessonCompletion,
} from '@/lib/iit/progress';
import { IITMarkdownMath } from '@/components/iit/IITMarkdownMath';
import { MathBlock } from '@/components/math/Math';
import { IITQuestionCard } from '@/components/iit/IITQuestionCard';
import { IITTopicTutorWidget } from '@/components/iit/IITTopicTutorWidget';
import { useAuth } from '@/context/AuthContext';
import { isFreeIITNoteChapter } from '@/lib/entitlements/academyFreeTier';
import { AcademyPaywallGuard } from '@/components/payments/AcademyPaywallGuard';
import { IITCallout } from '@/components/iit/visuals/IITCallout';
import {
  IITScientificDiagram,
  pickDiagramForChapter,
} from '@/components/iit/visuals/IITScientificDiagram';
import {
  IITInteractiveVisualizer,
  pickAnimationForChapter,
} from '@/components/iit/visuals/IITInteractiveVisualizer';
import { MindMapViewer } from '@/components/iit/visuals/MindMapViewer';
import { IITUserProgress } from '@/types/iit';
import { JEEMindMap } from '@/types/jeemaster';

type ChapterTab =
  | 'overview'
  | 'notes'
  | 'formulas'
  | 'concepts'
  | 'examples'
  | 'practice'
  | 'pyqs'
  | 'mindmap'
  | 'dpp'
  | 'mocks';

const PHYSICS_CHAPTER_NOTES_MAP: Record<string, string> = {
  'phy-units-measurements': '01-units-and-measurements.html',
  'phy-vectors-calculus': '02-vectors-and-basic-maths.html',
  'phy-motion-straight-line': '03-kinematics.html',
  'phy-motion-plane': '03-kinematics.html',
  'phy-laws-of-motion': '04-laws-of-motion.html',
  'phy-work-energy-power': '05-work-energy-power.html',
  'phy-centre-of-mass': '06-centre-of-mass-collisions.html',
  'phy-rotational-motion': '07-rotational-motion.html',
  'phy-gravitation': '08-gravitation.html',
  'phy-mechanical-solids': '09-properties-of-solids.html',
  'phy-mechanical-fluids': '10-fluid-mechanics.html',
  'phy-thermal-properties': '11-thermal-properties.html',
  'phy-ktg': '12-kinetic-theory-of-gases.html',
  'phy-thermodynamics': '13-thermodynamics.html',
  'phy-oscillations': '14-simple-harmonic-motion.html',
  'phy-waves': '15-waves-and-sound.html',
  'phy-electrostatics-fields': '16-electrostatics.html',
  'phy-potential-capacitance': '17-capacitors-and-dielectrics.html',
  'phy-current-electricity': '18-current-electricity.html',
  'phy-moving-charges-magnetism': '19-moving-charges-magnetism.html',
  'phy-magnetism-matter': '20-magnetism-and-matter.html',
  'phy-emi': '21-electromagnetic-induction.html',
  'phy-alternating-current': '22-alternating-current.html',
  'phy-em-waves': '23-electromagnetic-waves.html',
  'phy-ray-optics': '24-ray-optics.html',
  'phy-wave-optics': '25-wave-optics.html',
  'phy-dual-nature': '26-dual-nature.html',
  'phy-atoms': '27-atoms-and-nuclei.html',
  'phy-nuclei': '27-atoms-and-nuclei.html',
  'phy-semiconductors': '28-semiconductors.html',
  'phy-experimental-skills': '30-experimental-physics.html',
};

const CHEMISTRY_CHAPTER_NOTES_MAP: Record<string, string> = {
  'chem-basic-concepts': '01-some-basic-concepts.html',
  'chem-atomic-structure': '02-atomic-structure.html',
  'chem-chemical-bonding': '03-chemical-bonding.html',
  'chem-states-of-matter': '04-states-of-matter.html',
  'chem-thermodynamics': '05-chemical-thermodynamics.html',
  'chem-equilibrium': '06-chemical-equilibrium.html',
  'chem-redox': '08-redox-electrochemistry.html',
  'chem-electrochemistry': '08-redox-electrochemistry.html',
  'chem-kinetics': '09-chemical-kinetics.html',
  'chem-solutions': '10-solutions-colligative.html',
  'chem-solid-state': '11-solid-state.html',
  'chem-surface-chemistry': '12-surface-chemistry.html',
  'chem-periodicity': '13-periodic-table.html',
  'chem-hydrogen-s-block': '14-hydrogen-s-block.html',
  'chem-p-block-11': '15-p-block-13-14.html',
  'chem-p-block-12': '16-p-block-15-18.html',
  'chem-d-f-block': '17-d-f-block.html',
  'chem-coordination': '18-coordination-compounds.html',
  'chem-metallurgy': '19-metallurgy.html',
  'chem-practical-chemistry': '20-qualitative-salt-analysis.html',
  'chem-environmental': '21-environmental-chemistry.html',
  'chem-goc': '22-goc.html',
  'chem-hydrocarbons': '24-hydrocarbons.html',
  'chem-haloalkanes': '26-haloalkanes-haloarenes.html',
  'chem-alcohols-phenols-ethers': '27-alcohols-phenols-ethers.html',
  'chem-carbonyls': '28-aldehydes-ketones-acids.html',
  'chem-amines': '29-amines-diazonium.html',
  'chem-biomolecules': '30-biomolecules-polymers.html',
  'chem-polymers-everyday': '31-chemistry-everyday-life.html',
};

export default function IITChapterWorkspacePage() {
  const params = useParams<{ chapterId: string }>();
  const chapterId = params?.chapterId || '';
  const chapter = getChapterById(chapterId);
  const { isOwner, isAdmin, canAccessTrack } = useAuth();
  const hasFullIITAccess = isOwner || isAdmin || canAccessTrack('iit');

  const lessons = useMemo(() => (chapter ? getLessonsForChapter(chapter.id) : []), [chapter]);
  const revisionNotes = useMemo(
    () => (chapter ? getRevisionNotesForChapter(chapter.id) : null),
    [chapter]
  );
  const formulas = useMemo(() => (chapter ? getFormulasForChapter(chapter.id) : []), [chapter]);
  const questions = useMemo(() => (chapter ? getQuestionsForChapter(chapter.id) : []), [chapter]);
  const chapterPyqs = useMemo(
    () => ALL_PYQ_QUESTIONS.filter((q) => q.chapterId === chapter?.id),
    [chapter]
  );
  const relatedMocks = useMemo(
    () =>
      IIT_MOCK_TESTS.filter(
        (m) => m.scope === 'full_syllabus' || m.subjectFilter === chapter?.subject || m.chapterId === chapter?.id
      ),
    [chapter]
  );

  const [activeTab, setActiveTab] = useState<ChapterTab>('overview');
  const [selectedLessonIdx, setSelectedLessonIdx] = useState(0);
  const [noteQuery, setNoteQuery] = useState('');
  const [progress, setProgress] = useState<IITUserProgress | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSavedMsg, setNoteSavedMsg] = useState(false);
  const [mindMap, setMindMap] = useState<JEEMindMap | undefined>(undefined);
  const [notesViewMode, setNotesViewMode] = useState<'full' | 'topics'>('full');
  const physicsNotesFile = chapter?.subject === 'physics' ? PHYSICS_CHAPTER_NOTES_MAP[chapter.id] : undefined;
  const chemistryNotesFile = chapter?.subject === 'chemistry' ? CHEMISTRY_CHAPTER_NOTES_MAP[chapter.id] : undefined;
  const fullNotesSrc = physicsNotesFile
    ? `/iit/physics-notes/chapters/${physicsNotesFile}`
    : chemistryNotesFile
      ? `/iit/chemistry-notes/chapters/${chemistryNotesFile}`
      : undefined;
  const fullNotesIndexHref =
    chapter?.subject === 'physics'
      ? '/iit/physics-notes/index.html'
      : chapter?.subject === 'chemistry'
        ? '/iit/chemistry-notes/index.html'
        : undefined;
  const fullNotesIndexLabel =
    chapter?.subject === 'physics'
      ? 'All 30 Physics Notes'
      : chapter?.subject === 'chemistry'
        ? 'All 33 Chemistry Notes'
        : undefined;

  useEffect(() => {
    if (!chapter) return;
    const sync = () => {
      const p = getIITProgress();
      setProgress(p);
      setNoteDraft(p.personalNotes[chapter.id] || '');
      setMindMap(getMindMapForChapter(chapter.id));
    };
    sync();
    recordIITLastVisited(chapter.id, lessons[0]?.id);
    window.addEventListener('iit_progress_updated', sync);
    window.addEventListener('jeemaster_cms_updated', sync);

    const startedAt = Date.now();
    return () => {
      window.removeEventListener('iit_progress_updated', sync);
      window.removeEventListener('jeemaster_cms_updated', sync);
      const sec = Math.round((Date.now() - startedAt) / 1000);
      if (sec >= 3) {
        recordIITStudySession(chapter.id, chapter.subject, 'lesson', sec);
      }
    };
  }, [chapter, lessons]);

  if (!hasFullIITAccess && !isFreeIITNoteChapter(chapterId)) {
    return <AcademyPaywallGuard academy="iit">{null}</AcademyPaywallGuard>;
  }

  if (!chapter) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto" />
        <h1 className="text-xl font-extrabold">Chapter Not Found</h1>
        <Link href="/iit/syllabus" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#4F8CFF] text-white text-xs font-bold">
          <ArrowLeft className="w-4 h-4" /> Back to JEE Hub
        </Link>
      </div>
    );
  }

  const activeLesson = lessons[selectedLessonIdx] || lessons[0];
  const isChapterDone = Boolean(progress?.completedChapters?.[chapter.id]);
  const isBookmarked = Boolean(progress?.bookmarkedChapterIds?.includes(chapter.id));
  const completedLessonsCount = lessons.filter((l) => progress?.completedLessons?.[l.id]).length;
  const allSolvedExamples = Array.from(
    new Map(lessons.flatMap((l) => l.solvedExamples).map((ex) => [ex.id, ex])).values()
  );

  const tabs: { id: ChapterTab; label: string; count?: number; icon: any }[] = [
    { id: 'overview', label: 'Overview', icon: Info },
    { id: 'notes', label: 'Complete Notes', count: lessons.length, icon: BookOpen },
    { id: 'formulas', label: 'Formula Sheet', count: formulas.length, icon: Calculator },
    { id: 'concepts', label: 'Important Concepts', icon: Lightbulb },
    { id: 'examples', label: 'Solved Examples', count: allSolvedExamples.length, icon: Zap },
    { id: 'practice', label: 'Practice Questions', count: questions.length, icon: CheckSquare },
    { id: 'pyqs', label: 'PYQs', count: chapterPyqs.length, icon: Target },
    { id: 'mindmap', label: 'Mind Map', icon: Network },
    { id: 'dpp', label: 'DPP', icon: Zap },
    { id: 'mocks', label: 'Related Mocks', count: relatedMocks.length, icon: Trophy },
  ];

  const filteredTheory = activeLesson
    ? activeLesson.detailedTheory.filter(
        (t) => !noteQuery.trim() || t.toLowerCase().includes(noteQuery.trim().toLowerCase())
      )
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Chapter Header */}
      <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/iit/syllabus" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-[#9AA6BF] hover:text-[#4F8CFF]">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to JEE Hub
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => toggleIITChapterBookmark(chapter.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold ${
                isBookmarked
                  ? 'bg-[#4F8CFF]/15 border-[#4F8CFF] text-[#4F8CFF]'
                  : 'border-slate-200 dark:border-white/10 text-slate-600 dark:text-[#9AA6BF]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleIITChapterCompletion(chapter.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold ${
                isChapterDone
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gradient-to-r from-[#4F8CFF] to-[#A66BFF] text-white'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{isChapterDone ? 'Completed' : 'Mark Chapter Complete'}</span>
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex flex-wrap gap-2 text-[11px]">
            <span className="px-2.5 py-0.5 rounded-full bg-[#4F8CFF]/15 text-[#4F8CFF] font-bold capitalize">
              {chapter.subject} · Class {chapter.classLevel}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#A66BFF]/15 text-[#A66BFF] font-mono">
              {chapter.examApplicability.replace(/_/g, ' ').toUpperCase()}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-[#171A2A] text-slate-600 dark:text-[#9AA6BF]">
              {chapter.weightage} Weightage · ~{chapter.estimatedHours}h · {completedLessonsCount}/{lessons.length} topics done
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-[#F5F7FF]">
            {chapter.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9AA6BF]">
            <IITMarkdownMath content={chapter.subtitle} />
          </p>
        </div>
      </div>

      {/* 10-Tab Navigation Strip */}
      <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-[#10121F] border border-slate-200 dark:border-white/10">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                active
                  ? 'bg-gradient-to-r from-[#4F8CFF] to-[#A66BFF] text-white'
                  : 'text-slate-600 dark:text-[#9AA6BF] hover:bg-slate-100 dark:hover:bg-[#171A2A]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
              {t.count !== undefined && (
                <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${active ? 'bg-white/20' : 'bg-slate-100 dark:bg-[#171A2A]'}`}>
                  {t.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 space-y-5">
            <h2 className="text-base font-extrabold">Syllabus Topics &amp; Chapter Checklist</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#4F8CFF]/10 border border-[#4F8CFF]/25">
                <strong className="text-[#4F8CFF] block mb-1">JEE Main Scope</strong>
                <IITMarkdownMath content={chapter.jeeMainNotes} />
              </div>
              <div className="p-3.5 rounded-xl bg-[#A66BFF]/10 border border-[#A66BFF]/25">
                <strong className="text-[#A66BFF] block mb-1">JEE Advanced Scope</strong>
                <IITMarkdownMath content={chapter.jeeAdvancedNotes} />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#9AA6BF]">
                Syllabus Topic Breakdown ({chapter.topics.length})
              </span>
              {chapter.topics.map((tp, i) => (
                <div key={tp.id} className="p-3 rounded-xl bg-slate-50 dark:bg-[#171A2A] border border-slate-200 dark:border-white/5 flex items-center justify-between text-xs">
                  <span className="font-semibold">{i + 1}. {tp.title}</span>
                  <span className="text-[10px] font-mono text-[#4F8CFF]">{tp.examScope.replace(/_/g, ' ')}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 space-y-4">
            <h3 className="text-sm font-extrabold">Quick Resume &amp; Notes</h3>
            <button
              type="button"
              onClick={() => setActiveTab('notes')}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#A66BFF] text-white text-xs font-bold"
            >
              Open Complete Notes ({lessons.length} Topics)
            </button>
            <textarea
              rows={5}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Personal notes & shortcuts..."
              className="w-full rounded-xl bg-slate-50 dark:bg-[#070910] border border-slate-200 dark:border-white/10 p-2.5 text-xs"
            />
            <button
              type="button"
              onClick={() => {
                saveIITChapterNote(chapter.id, noteDraft);
                setNoteSavedMsg(true);
                setTimeout(() => setNoteSavedMsg(false), 1500);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#171A2A] text-white text-xs font-bold"
            >
              <Save className="w-3.5 h-3.5" /> {noteSavedMsg ? 'Saved!' : 'Save Personal Note'}
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: COMPLETE NOTES */}
      {activeTab === 'notes' && fullNotesSrc && notesViewMode === 'full' && (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#171A2A]">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-[#F5F7FF]">
              <BookOpen className="w-4 h-4 text-[#4F8CFF]" />
              <span>Complete Chapter Notes, Derivations &amp; Interactive Simulations</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {activeLesson && (
                <button
                  type="button"
                  onClick={() => setNotesViewMode('topics')}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] text-xs font-semibold text-slate-700 dark:text-[#9AA6BF] hover:border-[#4F8CFF]"
                >
                  Topic Summary Cards ({lessons.length})
                </button>
              )}
              {fullNotesIndexHref && fullNotesIndexLabel && (
                <a
                  href={fullNotesIndexHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] text-xs font-semibold text-slate-700 dark:text-[#9AA6BF] hover:border-[#4F8CFF]"
                >
                  <span>{fullNotesIndexLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <a
                href={fullNotesSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#A66BFF] text-white text-xs font-bold"
              >
                <span>Open Fullscreen / Print PDF</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
          <iframe
            src={fullNotesSrc}
            title={`${chapter.title} Complete Notes`}
            className="w-full h-[82vh] min-h-[680px] border-0 bg-white dark:bg-[#070910]"
          />
        </div>
      )}

      {activeTab === 'notes' && activeLesson && (!fullNotesSrc || notesViewMode === 'topics') && (
        <div className="space-y-4">
          {fullNotesSrc && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#4F8CFF]/30 bg-[#4F8CFF]/10 px-4 py-2.5 text-xs">
              <span className="font-semibold text-[#4F8CFF]">Viewing Topic Summary Cards</span>
              <div className="flex flex-wrap items-center gap-2">
                {fullNotesIndexHref && fullNotesIndexLabel && (
                  <a
                    href={fullNotesIndexHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-lg border border-[#4F8CFF]/40 text-[#4F8CFF] font-bold hover:bg-[#4F8CFF]/10"
                  >
                    <span>{fullNotesIndexLabel}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setNotesViewMode('full')}
                  className="px-3 py-1 rounded-lg bg-[#4F8CFF] text-white font-bold"
                >
                  ← Back to Full Chapter Notes &amp; Simulations
                </button>
              </div>
            </div>
          )}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-4 space-y-3">
            <input
              type="text"
              value={noteQuery}
              onChange={(e) => setNoteQuery(e.target.value)}
              placeholder="Search inside notes..."
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070910] border border-slate-200 dark:border-white/10 text-xs"
            />
            <div className="space-y-1.5">
              {lessons.map((les, idx) => (
                <button
                  key={les.id}
                  type="button"
                  onClick={() => setSelectedLessonIdx(idx)}
                  className={`w-full text-left p-3 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                    idx === selectedLessonIdx
                      ? 'bg-[#4F8CFF]/15 border-[#4F8CFF] font-bold'
                      : 'bg-slate-50 dark:bg-[#171A2A] border-slate-200 dark:border-white/5'
                  }`}
                >
                  <span className="truncate">{idx + 1}. {les.title}</span>
                  {progress?.completedLessons?.[les.id] && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-3">
              <h2 className="text-lg font-extrabold">{activeLesson.title}</h2>
              <button
                type="button"
                onClick={() => toggleIITLessonCompletion(activeLesson.id, chapter.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                  progress?.completedLessons?.[activeLesson.id]
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#171A2A] text-white'
                }`}
              >
                {progress?.completedLessons?.[activeLesson.id] ? 'Topic Completed' : 'Mark Topic Done'}
              </button>
            </div>

            <IITCallout variant="intuition" title="Concept Intuition" content={activeLesson.coreConcept} />
            <IITScientificDiagram kind={pickDiagramForChapter(chapter.id, chapter.subject)} />
            <IITCallout variant="definition" title="Detailed Theory &amp; Key Rules">
              <ul className="space-y-2 pt-1">
                {filteredTheory.map((pt, i) => (
                  <li key={i} className="text-xs sm:text-sm leading-relaxed">
                    <IITMarkdownMath content={pt} />
                  </li>
                ))}
              </ul>
            </IITCallout>

            {activeLesson.derivations.length > 0 && (
              <div className="space-y-3">
                {activeLesson.derivations.map((der, i) => (
                  <IITCallout key={i} variant="derivation" title={der.title}>
                    <p className="text-xs sm:text-sm"><IITMarkdownMath content={der.explanation} /></p>
                    {der.latex && <MathBlock math={der.latex} />}
                  </IITCallout>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <IITCallout variant="mistake" title="Common JEE Traps">
                <ul className="space-y-1.5 text-xs">
                  {activeLesson.commonMistakes.map((m, i) => (
                    <li key={i}>• <IITMarkdownMath content={m} /></li>
                  ))}
                </ul>
              </IITCallout>
              <IITCallout variant="practice" title="Quick Concept Checkpoint">
                <p className="text-xs font-semibold"><IITMarkdownMath content={activeLesson.checkpointQuestion.prompt} /></p>
                <details className="text-xs text-emerald-500 cursor-pointer pt-1">
                  <summary className="font-bold hover:underline">Reveal Verified Answer</summary>
                  <p className="mt-1.5"><IITMarkdownMath content={activeLesson.checkpointQuestion.answer} /></p>
                </details>
              </IITCallout>
            </div>
          </div>
        </div>
        </div>
      )}

      {/* TAB 3: FORMULA SHEET */}
      {activeTab === 'formulas' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {formulas.length === 0 ? (
            <div className="md:col-span-2 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-8 text-center text-xs text-slate-500">
              No standalone formula cards mapped yet. Check <Link href="/iit/formulas" className="text-[#4F8CFF] underline">Formula Vault</Link>.
            </div>
          ) : (
            formulas.map((f) => (
              <div key={f.id} className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-5 space-y-2">
                <h3 className="text-sm font-extrabold">{f.title}</h3>
                <MathBlock math={f.latex} />
                <p className="text-xs text-slate-600 dark:text-[#9AA6BF]">
                  <IITMarkdownMath content={f.variables} />
                </p>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 4: IMPORTANT CONCEPTS & VISUALIZER */}
      {activeTab === 'concepts' && revisionNotes && (
        <div className="space-y-5">
          <IITInteractiveVisualizer kind={pickAnimationForChapter(chapter.id, chapter.subject)} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <IITCallout variant="takeaway" title="High-Yield Summary">
              <ul className="space-y-1.5 text-xs">
                {revisionNotes.sixtySecondSummary.map((s, i) => (
                  <li key={i}>• <IITMarkdownMath content={s} /></li>
                ))}
              </ul>
            </IITCallout>
            <IITCallout variant="mistake" title="Common JEE Traps">
              <ul className="space-y-1.5 text-xs">
                {revisionNotes.twoMinuteHighYield.examTraps.map((t, i) => (
                  <li key={i}>• <IITMarkdownMath content={t} /></li>
                ))}
              </ul>
            </IITCallout>
          </div>
        </div>
      )}

      {/* TAB 5: SOLVED EXAMPLES & DERIVATIONS */}
      {activeTab === 'examples' && activeLesson && (
        <div className="space-y-4">
          {activeLesson.derivations.map((der, i) => (
            <IITCallout key={i} variant="derivation" title={der.title}>
              <p className="text-xs sm:text-sm"><IITMarkdownMath content={der.explanation} /></p>
              {der.latex && <MathBlock math={der.latex} />}
            </IITCallout>
          ))}
          {allSolvedExamples.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-8 text-center text-xs text-slate-500">
              No worked examples authored on this topic yet — ask the IIT AI Tutor below for step-by-step solved examples.
            </div>
          ) : (
            allSolvedExamples.map((ex) => (
              <div key={ex.id} className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold">{ex.title}</h3>
                  <span className="px-2 py-0.5 rounded bg-[#4F8CFF]/15 text-[#4F8CFF] text-[10px] font-bold">{ex.level}</span>
                </div>
                <p className="text-xs sm:text-sm"><IITMarkdownMath content={ex.problem} /></p>
                <ol className="list-decimal list-inside space-y-1 text-xs text-slate-600 dark:text-[#9AA6BF]">
                  {ex.steps.map((s, si) => <li key={si}><IITMarkdownMath content={s} /></li>)}
                </ol>
                <div className="text-xs font-bold text-emerald-500">Answer: <IITMarkdownMath content={ex.finalAnswer} /></div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 6: PRACTICE QUESTIONS */}
      {activeTab === 'practice' && (
        <div className="space-y-4">
          {questions.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-8 text-center text-xs text-slate-500">
              No chapter-specific practice problems yet. Visit <Link href="/iit/practice" className="text-[#4F8CFF] underline">Full Question Bank</Link>.
            </div>
          ) : (
            questions.map((q, i) => (
              <IITQuestionCard
                key={q.id}
                question={q}
                index={i}
                isBookmarked={progress?.bookmarkedQuestionIds?.includes(q.id)}
              />
            ))
          )}
        </div>
      )}

      {/* TAB 7: PYQS */}
      {activeTab === 'pyqs' && (
        <div className="space-y-4">
          {chapterPyqs.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-8 text-center text-xs space-y-3">
              <p className="text-slate-500 dark:text-[#9AA6BF]">No verified PYQs tagged directly to this chapter yet.</p>
              <Link href="/pyq" className="inline-block px-4 py-2 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#A66BFF] text-white font-bold">
                Explore Full /pyq Portal
              </Link>
            </div>
          ) : (
            chapterPyqs.map((q) => (
              <div key={q.id} className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-5 space-y-2">
                <span className="text-[11px] font-mono text-[#4F8CFF] font-bold">
                  {q.exam} | {q.examYear} | {q.shiftLabel} | Q.{q.originalQuestionNumber}
                </span>
                <div className="text-sm"><IITMarkdownMath content={q.stem} /></div>
                <div className="text-xs font-bold text-emerald-500">
                  Verified Answer: <IITMarkdownMath content={q.finalAnswerLabel} />
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 8: MIND MAP */}
      {activeTab === 'mindmap' && (
        <MindMapViewer mindMap={mindMap} chapterTitle={chapter.title} />
      )}

      {/* TAB 9: DPP */}
      {activeTab === 'dpp' && (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-extrabold">Daily Practice Problems (DPP) for {chapter.title}</h2>
            <p className="text-xs text-slate-600 dark:text-[#9AA6BF]">
              Practice timed or untimed DPP sets, track your daily streak, and retry missed questions.
            </p>
          </div>
          <Link href="/iit/dpp" className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#A66BFF] text-white text-xs font-bold">
            Open DPP Module →
          </Link>
        </div>
      )}

      {/* TAB 10: RELATED MOCK TESTS */}
      {activeTab === 'mocks' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {relatedMocks.map((mt) => (
            <Link
              key={mt.id}
              href="/iit/mock-tests"
              className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] hover:border-[#4F8CFF] p-5 space-y-1.5"
            >
              <span className="text-[10px] font-bold text-[#A66BFF] uppercase">{mt.examPattern}</span>
              <h3 className="text-sm font-extrabold">{mt.title}</h3>
              <p className="text-xs text-slate-500 dark:text-[#9AA6BF]">{mt.subtitle}</p>
            </Link>
          ))}
        </div>
      )}

      <IITTopicTutorWidget
        subject={chapter.subject}
        chapterId={chapter.id}
        chapterTitle={chapter.title}
        lessonTitle={activeLesson?.title}
      />
    </div>
  );
}
