import {
  PYQBookmarkRecord,
  PYQImportJobRecord,
  PYQQuestion,
  PYQTestAttempt,
} from '@/types/pyq';

const ATTEMPTS_KEY = 'azurlearn_pyq_attempts_v1';
const BOOKMARKS_KEY = 'azurlearn_pyq_bookmarks_v1';
const IMPORTED_QS_KEY = 'azurlearn_pyq_imported_questions_v1';
const IMPORT_JOBS_KEY = 'azurlearn_pyq_import_jobs_v1';

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T, eventName: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(eventName));
  } catch {
    // ignore quota errors
  }
}

export function getLocalPYQAttempts(): PYQTestAttempt[] {
  return readJson<PYQTestAttempt[]>(ATTEMPTS_KEY, []);
}

export function saveLocalPYQAttempt(attempt: PYQTestAttempt): void {
  const existing = getLocalPYQAttempts();
  const idx = existing.findIndex((a) => a.id === attempt.id);
  const next =
    idx >= 0
      ? existing.map((a) => (a.id === attempt.id ? attempt : a))
      : [attempt, ...existing];
  writeJson(ATTEMPTS_KEY, next, 'pyq_data_updated');
}

export function getActiveAttemptForPaper(paperId: string): PYQTestAttempt | undefined {
  return getLocalPYQAttempts().find(
    (a) => a.paperId === paperId && a.status === 'in_progress'
  );
}

export function getLocalPYQBookmarks(): PYQBookmarkRecord[] {
  return readJson<PYQBookmarkRecord[]>(BOOKMARKS_KEY, []);
}

export function upsertLocalPYQBookmark(record: PYQBookmarkRecord): PYQBookmarkRecord[] {
  const existing = getLocalPYQBookmarks();
  const idx = existing.findIndex((b) => b.questionId === record.questionId);
  const next =
    idx >= 0
      ? existing.map((b) => (b.questionId === record.questionId ? record : b))
      : [record, ...existing];
  writeJson(BOOKMARKS_KEY, next, 'pyq_data_updated');
  return next;
}

export function removeLocalPYQBookmark(questionId: string): PYQBookmarkRecord[] {
  const next = getLocalPYQBookmarks().filter((b) => b.questionId !== questionId);
  writeJson(BOOKMARKS_KEY, next, 'pyq_data_updated');
  return next;
}

export function getImportedPYQQuestions(): PYQQuestion[] {
  return readJson<PYQQuestion[]>(IMPORTED_QS_KEY, []);
}

export function saveImportedPYQQuestions(questions: PYQQuestion[]): void {
  const existing = getImportedPYQQuestions();
  const byId = new Map(existing.map((q) => [q.id, q]));
  for (const q of questions) byId.set(q.id, q);
  writeJson(IMPORTED_QS_KEY, Array.from(byId.values()), 'pyq_data_updated');
}

export function getPYQImportJobs(): PYQImportJobRecord[] {
  return readJson<PYQImportJobRecord[]>(IMPORT_JOBS_KEY, []);
}

export function addPYQImportJob(job: PYQImportJobRecord): void {
  const existing = getPYQImportJobs();
  writeJson(IMPORT_JOBS_KEY, [job, ...existing].slice(0, 50), 'pyq_data_updated');
}
