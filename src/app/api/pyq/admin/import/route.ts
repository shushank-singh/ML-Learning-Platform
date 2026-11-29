import { NextRequest, NextResponse } from 'next/server';
import { getServerUserContext } from '@/lib/entitlements/server';
import { isOwnerIdentity } from '@/lib/entitlements/policy';
import { validatePYQImportBatch } from '@/lib/pyq/importer';
import { ALL_PYQ_QUESTIONS, getPYQCatalogStats } from '@/data/pyq';
import { getSupabaseServerClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

function isAuthorizedAdmin(ctx: Awaited<ReturnType<typeof getServerUserContext>>): boolean {
  if (!ctx.isAuthenticated || !ctx.userId) return false;
  if (isOwnerIdentity({ userId: ctx.userId, email: ctx.email })) return true;
  return ctx.role === 'admin' || ctx.role === 'owner';
}

export async function GET() {
  try {
    const ctx = await getServerUserContext();
    if (!ctx.isAuthenticated) {
      return NextResponse.json({ success: false, error: 'Authentication required.' }, { status: 401 });
    }
    if (!isAuthorizedAdmin(ctx)) {
      return NextResponse.json(
        { success: false, error: 'Forbidden: Admin or Owner role required for PYQ Content Import.' },
        { status: 403 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        stats: getPYQCatalogStats(),
        admin: { userId: ctx.userId, email: ctx.email, role: ctx.role || 'owner' },
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('[/api/pyq/admin/import GET] Error:', err);
    return NextResponse.json({ success: false, error: 'Unexpected error.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const ctx = await getServerUserContext();
    if (!ctx.isAuthenticated || !ctx.userId) {
      return NextResponse.json({ success: false, error: 'Authentication required.' }, { status: 401 });
    }
    if (!isAuthorizedAdmin(ctx)) {
      return NextResponse.json(
        { success: false, error: 'Forbidden: Admin or Owner role required.' },
        { status: 403 }
      );
    }

    const body = await req.json();
    const validation = validatePYQImportBatch(body, ALL_PYQ_QUESTIONS);
    if (!validation.valid && validation.importedQuestions.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Import validation failed.',
          errors: validation.errors,
          skippedDuplicates: validation.skippedDuplicates,
        },
        { status: 400 }
      );
    }

    const supabase = getSupabaseServerClient();
    await supabase.from('pyq_content_import_jobs').insert({
      created_by: ctx.userId,
      paper_id: body?.paperId || null,
      source_name: body?.sourceName || 'Admin Batch Import',
      format: body?.format === 'csv' ? 'csv' : 'json',
      status: validation.errors.length > 0 ? 'partial' : 'completed',
      total_records: Array.isArray(body?.questions) ? body.questions.length : 0,
      imported_records: validation.importedQuestions.length,
      skipped_duplicates: validation.skippedDuplicates,
      errors: validation.errors,
    });

    return NextResponse.json(
      {
        success: true,
        importedCount: validation.importedQuestions.length,
        skippedDuplicates: validation.skippedDuplicates,
        errors: validation.errors,
        importedQuestions: validation.importedQuestions,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('[/api/pyq/admin/import POST] Error:', err);
    return NextResponse.json({ success: false, error: 'Unexpected error.' }, { status: 500 });
  }
}
