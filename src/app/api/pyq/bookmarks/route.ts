import { NextRequest, NextResponse } from 'next/server';
import { getServerUserContext } from '@/lib/entitlements/server';
import { getSupabaseServerClient } from '@/lib/supabase/server';
import { PYQBookmarkSchema } from '@/lib/pyq/validation';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const ctx = await getServerUserContext();
    if (!ctx.isAuthenticated || !ctx.userId) {
      return NextResponse.json({ success: false, error: 'Authentication required.' }, { status: 401 });
    }

    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from('pyq_bookmarks')
      .select('*')
      .eq('user_id', ctx.userId)
      .order('updated_at', { ascending: false });

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, bookmarks: data || [] }, { status: 200 });
  } catch (err) {
    console.error('[/api/pyq/bookmarks GET] Error:', err);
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
    const parsed = PYQBookmarkSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ success: false, error: 'Invalid bookmark payload.' }, { status: 400 });
    }

    const supabase = getSupabaseServerClient();
    const { error } = await supabase.from('pyq_bookmarks').upsert(
      {
        user_id: ctx.userId,
        question_id: parsed.data.questionId,
        chapter_id: parsed.data.chapterId,
        topic_id: parsed.data.topicId,
        subject: parsed.data.subject,
        personal_note: parsed.data.personalNote,
        in_retry_queue: parsed.data.inRetryQueue,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,question_id' }
    );

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error('[/api/pyq/bookmarks POST] Error:', err);
    return NextResponse.json({ success: false, error: 'Unexpected error.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const ctx = await getServerUserContext();
    if (!ctx.isAuthenticated || !ctx.userId) {
      return NextResponse.json({ success: false, error: 'Authentication required.' }, { status: 401 });
    }

    const questionId = req.nextUrl.searchParams.get('questionId');
    if (!questionId) {
      return NextResponse.json({ success: false, error: 'Missing questionId.' }, { status: 400 });
    }

    const supabase = getSupabaseServerClient();
    const { error } = await supabase
      .from('pyq_bookmarks')
      .delete()
      .eq('user_id', ctx.userId)
      .eq('question_id', questionId);

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error('[/api/pyq/bookmarks DELETE] Error:', err);
    return NextResponse.json({ success: false, error: 'Unexpected error.' }, { status: 500 });
  }
}
