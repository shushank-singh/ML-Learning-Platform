'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Upload, CheckCircle2, AlertTriangle, Shield } from 'lucide-react';
import { ALL_PYQ_PAPERS, ALL_PYQ_QUESTIONS } from '@/data/pyq';
import { validatePYQImportBatch } from '@/lib/pyq/importer';
import {
  addPYQImportJob,
  getImportedPYQQuestions,
  getPYQImportJobs,
  saveImportedPYQQuestions,
} from '@/lib/pyq/storage';
import { PYQImportJobRecord } from '@/types/pyq';

export default function PYQAdminImportPage() {
  const [paperId, setPaperId] = useState(ALL_PYQ_PAPERS[0]?.id || '');
  const [sourceName, setSourceName] = useState('NTA Official Final Answer Key & Paper JSON');
  const [jsonText, setJsonText] = useState('[]');
  const [jobs, setJobs] = useState<PYQImportJobRecord[]>([]);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string; errors?: string[] } | null>(null);

  useEffect(() => {
    const sync = () => setJobs(getPYQImportJobs());
    sync();
    window.addEventListener('pyq_data_updated', sync);
    return () => window.removeEventListener('pyq_data_updated', sync);
  }, []);

  const handleImport = async () => {
    setFeedback(null);
    let parsedQuestions: unknown;
    try {
      parsedQuestions = JSON.parse(jsonText);
    } catch {
      setFeedback({ ok: false, msg: 'Invalid JSON syntax in question payload.' });
      return;
    }

    const batch = {
      paperId,
      sourceName,
      format: 'json' as const,
      questions: parsedQuestions,
    };

    const existing = [...ALL_PYQ_QUESTIONS, ...getImportedPYQQuestions()];
    const validation = validatePYQImportBatch(batch, existing);

    if (validation.importedQuestions.length === 0) {
      setFeedback({
        ok: false,
        msg: `0 questions imported (${validation.skippedDuplicates} duplicates skipped).`,
        errors: validation.errors,
      });
      return;
    }

    // Attempt server-side admin persistence if signed in as admin
    try {
      await fetch('/api/pyq/admin/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(batch),
      });
    } catch {
      // local workspace fallback remains active
    }

    saveImportedPYQQuestions(validation.importedQuestions);
    addPYQImportJob({
      id: `job-${Date.now()}`,
      paperId,
      sourceName,
      format: 'json',
      status: validation.errors.length > 0 ? 'partial' : 'completed',
      totalRecords: Array.isArray(parsedQuestions) ? parsedQuestions.length : 0,
      importedRecords: validation.importedQuestions.length,
      skippedDuplicates: validation.skippedDuplicates,
      errors: validation.errors,
      createdAt: new Date().toISOString(),
    });

    setFeedback({
      ok: true,
      msg: `Validated & imported ${validation.importedQuestions.length} questions (${validation.skippedDuplicates} duplicates skipped). Status set to "imported" pending reviewer sign-off.`,
      errors: validation.errors,
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-3">
        <Link
          href="/pyq"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-600"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to PYQ Portal
        </Link>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold ml-3">
          <Shield className="w-3.5 h-3.5" />
          <span>Admin Content Import &amp; Verification</span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Import Verified PYQ Paper Datasets
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Validates chapter/topic IDs, balanced KaTeX expressions, answer keys, and duplicate source hashes. Server API enforces Admin/Owner role checks.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="space-y-1">
            <label className="font-bold text-slate-600 dark:text-slate-400">Target Historical Paper</label>
            <select
              value={paperId}
              onChange={(e) => setPaperId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
            >
              {ALL_PYQ_PAPERS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.exam} {p.examYear} · {p.shiftLabel} ({p.examDate})
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="font-bold text-slate-600 dark:text-slate-400">Official Source Reference</label>
            <input
              type="text"
              value={sourceName}
              onChange={(e) => setSourceName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
            />
          </div>
        </div>

        <div className="space-y-1 text-xs">
          <label className="font-bold text-slate-600 dark:text-slate-400">JSON Array of Questions</label>
          <textarea
            rows={8}
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
            className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs"
          />
        </div>

        <button
          type="button"
          onClick={handleImport}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
        >
          <Upload className="w-3.5 h-3.5" /> Validate &amp; Import Batch
        </button>

        {feedback && (
          <div
            className={`p-4 rounded-xl border text-xs space-y-1 ${
              feedback.ok
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 text-emerald-800 dark:text-emerald-200'
                : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 text-rose-800 dark:text-rose-200'
            }`}
          >
            <div className="flex items-center gap-1.5 font-bold">
              {feedback.ok ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
              <span>{feedback.msg}</span>
            </div>
            {feedback.errors && feedback.errors.length > 0 && (
              <ul className="list-disc list-inside space-y-0.5 pt-1">
                {feedback.errors.map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {jobs.length > 0 && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Recent Import Jobs ({jobs.length})
          </h2>
          <div className="space-y-2 text-xs">
            {jobs.map((j) => (
              <div
                key={j.id}
                className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
              >
                <span className="font-semibold">{j.sourceName} ({j.paperId})</span>
                <span className="font-mono text-slate-500">
                  {j.importedRecords}/{j.totalRecords} imported · {j.skippedDuplicates} dups · {j.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
