import { NextRequest, NextResponse } from 'next/server';
import { getServerUserContext } from '@/lib/entitlements/server';
import { getSupabaseServerClient } from '@/lib/supabase/server';
import { PYQAttemptSaveSchema } from '@/lib/pyq/validation';
import { PYQ_PAPERS_BY_ID, PYQ_QUESTIONS_BY_ID } from '@/data/pyq';
import { scorePYQAttempt } from '@/lib/pyq/scoring';
import { PYQQuestion } from '@/types/pyq';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const ctx = await getServerUserContext();
    if (!ctx.isAuthenticated || !ctx.userId) {
      return NextResponse.json({ success: false, error: 'Authentication required.' }, { status: 401 });
    }

    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from('pyq_test_attempts')
      .select('*')
      .eq('user_id', ctx.userId)
      .order('started_at', { ascending: false })
      .limit(50);

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, attempts: data || [] }, { status: 200 });
  } catch (err) {
    console.error('[/api/pyq/attempts GET] Error:', err);
    return NextResponse.json({ success: false, error: 'Unexpected error.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const ctx = await getServerUserContext();
    if (!ctx.isAuthenticated || !ctx.userId) {
      return NextResponse.json({ success: false, error: 'Authentication required.' }, { status: 401 });
    }

    const body = await req.json();
    const parsed = PYQAttemptSaveSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid attempt payload.', issues: parsed.error.issues },
        { status: 400 }
      );
    }

    const payload = parsed.data;
    const supabase = getSupabaseServerClient();

    // Prevent duplicate submission of an already-completed attempt
    const { data: existing } = await supabase
      .from('pyq_test_attempts')
      .select('id, status')
      .eq('id', payload.attemptId)
      .eq('user_id', ctx.userId)
      .maybeSingle();

    if (existing?.status === 'completed' && payload.action === 'submit') {
      return NextResponse.json(
        { success: false, error: 'This attempt has already been submitted and finalized.' },
        { status: 409 }
      );
    }

    const paper = payload.paperId ? PYQ_PAPERS_BY_ID[payload.paperId] : undefined;
    const questions: PYQQuestion[] = payload.questionIds
      .map((qid) => PYQ_QUESTIONS_BY_ID[qid])
      .filter((q): q is PYQQuestion => Boolean(q));

    const scored = scorePYQAttempt(questions, payload.answers, paper);
    const nextStatus =
      payload.action === 'submit'
        ? 'completed'
        : payload.action === 'abandon'
        ? 'abandoned'
        : 'in_progress';

    const nowIso = new Date().toISOString();
    const { error: upsertErr } = await supabase.from('pyq_test_attempts').upsert({
      id: payload.attemptId,
      user_id: ctx.userId,
      paper_id: payload.paperId || null,
      mode: payload.mode,
      timed_mode: payload.timedMode,
      title: payload.title,
      exam: payload.exam,
      status: nextStatus,
      duration_seconds: payload.durationSeconds,
      submitted_at: nextStatus === 'completed' ? nowIso : null,
      total_questions: questions.length,
      attempted_count: scored.attemptedCount,
      correct_count: scored.correctCount,
      incorrect_count: scored.incorrectCount,
      unanswered_count: scored.unansweredCount,
      score: scored.score,
      max_score: scored.maxScore,
      accuracy_pct: scored.accuracyPct,
      time_spent_seconds: payload.timeSpentSeconds,
      subject_breakdown: scored.subjectBreakdown,
      updated_at: nowIso,
    });

    if (upsertErr) {
      return NextResponse.json({ success: false, error: upsertErr.message }, { status: 500 });
    }

    return NextResponse.json(
      {
        success: true,
        status: nextStatus,
        scoring: {
          score: scored.score,
          maxScore: scored.maxScore,
          correctCount: scored.correctCount,
          incorrectCount: scored.incorrectCount,
          unansweredCount: scored.unansweredCount,
          accuracyPct: scored.accuracyPct,
          subjectBreakdown: scored.subjectBreakdown,
        },
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('[/api/pyq/attempts POST] Error:', err);
    return NextResponse.json({ success: false, error: 'Unexpected error.' }, { status: 500 });
  }
}
