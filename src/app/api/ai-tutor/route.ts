import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseServerClient } from '@/lib/supabase/server';
import {
  TUTOR_LIMITS,
  TUTOR_MESSAGES,
  VALID_TRACKS,
  TutorTrack,
} from '@/lib/tutor/constants';
import { checkUserRateLimit } from '@/lib/tutor/rateLimiter';
import { generateCustomChatbotResponse } from '@/lib/tutor/customChatbotClient';
import { checkTrackAccessServer } from '@/lib/entitlements/server';
import { FREE_DOCTOR_AI_DAILY_LIMIT } from '@/lib/entitlements/academyFreeTier';
import { LessonContext, ConversationTurn } from '@/lib/tutor/promptBuilder';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    // 1. Resolve optional authenticated user via Supabase Server Client
    // Guests are allowed to chat with the custom AI Tutor; authenticated users also get DB history persistence.
    let supabase: ReturnType<typeof getSupabaseServerClient> | null = null;
    let currentUser: { id: string } | null = null;

    try {
      supabase = getSupabaseServerClient();
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();
      if (!authError && user) {
        currentUser = user;
      }
    } catch {
      currentUser = null;
    }

    // 2. Validate Request Body
    let body: any;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, error: 'Invalid JSON request body.' },
        { status: 400 }
      );
    }

    const {
      message,
      track = 'general',
      moduleId,
      lessonId,
      lessonTitle,
      language,
      codeSnippet,
      history,
      conversationId: clientConversationId,
    } = body;

    // Validate Message
    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'A question or message is required.' },
        { status: 400 }
      );
    }

    if (message.length > TUTOR_LIMITS.MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        {
          success: false,
          error: `Message is too long. Please limit your question to ${TUTOR_LIMITS.MAX_MESSAGE_LENGTH} characters.`,
        },
        { status: 400 }
      );
    }

    // Validate Track
    if (!VALID_TRACKS.includes(track as TutorTrack)) {
      return NextResponse.json(
        { success: false, error: TUTOR_MESSAGES.INVALID_TRACK },
        { status: 400 }
      );
    }

    // Validate Code Snippet Length
    if (codeSnippet && typeof codeSnippet === 'string' && codeSnippet.length > TUTOR_LIMITS.MAX_CODE_LENGTH) {
      return NextResponse.json(
        {
          success: false,
          error: `Attached code is too long. Please limit code to ${TUTOR_LIMITS.MAX_CODE_LENGTH} characters.`,
        },
        { status: 400 }
      );
    }

    // Validate History Format
    const sanitizedHistory: ConversationTurn[] = [];
    if (Array.isArray(history)) {
      for (const item of history.slice(-TUTOR_LIMITS.MAX_HISTORY_TURNS)) {
        if (
          item &&
          (item.role === 'user' || item.role === 'model') &&
          typeof item.content === 'string'
        ) {
          sanitizedHistory.push({
            role: item.role,
            content: item.content.slice(0, 1000),
          });
        }
      }
    }

    // 3. Application-Level Rate Limiting (per authenticated user or client IP)
    const baseKey =
      currentUser?.id ||
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      'guest';

    const isDoctorTrack =
      track === 'doctor' ||
      track === 'medical' ||
      (typeof moduleId === 'string' && moduleId.startsWith('med'));

    let customDailyLimit: number | undefined;
    let rateLimitKey = baseKey;

    if (isDoctorTrack) {
      const doctorAccess = await checkTrackAccessServer('doctor');
      if (!doctorAccess.allowed) {
        customDailyLimit = FREE_DOCTOR_AI_DAILY_LIMIT;
        rateLimitKey = `${baseKey}:doctor-free`;
      }
    }

    const rateLimit = checkUserRateLimit(rateLimitKey, customDailyLimit);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          requiresUpgrade: Boolean(customDailyLimit && rateLimit.reason === 'rpd_exceeded'),
          error:
            rateLimit.reason === 'rpd_exceeded'
              ? customDailyLimit
                ? `Free tier is limited to ${FREE_DOCTOR_AI_DAILY_LIMIT} Medical AI Assistant questions per day. Upgrade to Doctor Pass (₹79/mo or ₹399/yr) for unlimited access.`
                : 'You have reached your daily AI Tutor questions allowance. Quotas reset tomorrow.'
              : TUTOR_MESSAGES.RATE_LIMITED,
          retryAfterSeconds: rateLimit.retryAfterSeconds,
        },
        {
          status: 429,
          headers: {
            'Retry-After': String(rateLimit.retryAfterSeconds || 60),
          },
        }
      );
    }

    // 4. Assemble Context (all tracks use the custom DocuMind Ops chatbot directly)
    const lessonContext: LessonContext = {
      track: track as TutorTrack,
      moduleId: typeof moduleId === 'string' ? moduleId.slice(0, 100) : undefined,
      lessonId: typeof lessonId === 'string' ? lessonId.slice(0, 100) : undefined,
      lessonTitle: typeof lessonTitle === 'string' ? lessonTitle.slice(0, 200) : undefined,
      language: typeof language === 'string' ? language.slice(0, 50) : undefined,
      codeSnippet: typeof codeSnippet === 'string' ? codeSnippet : undefined,
    };

    // 6. Generate Tutor Response via Custom AI Chatbot (DocuMind Ops)
    const result = await generateCustomChatbotResponse({
      message: message.trim(),
      context: lessonContext,
      history: sanitizedHistory,
    });

    if (!result.success || !result.reply) {
      return NextResponse.json(
        { success: false, error: result.error, modelUsed: result.modelUsed },
        { status: result.statusCode }
      );
    }

    // 6. Persist Conversation & Messages in Supabase (when user is signed in and DB is configured)
    let activeConversationId = clientConversationId;

    if (currentUser && supabase) {
      try {
        if (activeConversationId) {
          // Verify user owns conversation
          const { data: existingConv } = await supabase
            .from('tutor_conversations')
            .select('id')
            .eq('id', activeConversationId)
            .eq('user_id', currentUser.id)
            .single();

          if (!existingConv) {
            activeConversationId = undefined; // Create a fresh one below
          }
        }

        if (!activeConversationId) {
          // Generate short conversational title
          const titleSnippet = message.trim().slice(0, 45);
          const title = titleSnippet.length === 45 ? `${titleSnippet}...` : titleSnippet;

          const { data: newConv } = await supabase
            .from('tutor_conversations')
            .insert({
              user_id: currentUser.id,
              title: title || 'Tutor Session',
              track,
              module_id: lessonContext.moduleId || null,
              lesson_id: lessonContext.lessonId || null,
            })
            .select('id')
            .single();

          if (newConv) {
            activeConversationId = newConv.id;
          }
        }

        if (activeConversationId) {
          // Insert user turn
          await supabase.from('tutor_messages').insert({
            conversation_id: activeConversationId,
            user_id: currentUser.id,
            role: 'user',
            content: message.trim(),
          });

          // Insert model turn
          await supabase.from('tutor_messages').insert({
            conversation_id: activeConversationId,
            user_id: currentUser.id,
            role: 'model',
            content: result.reply,
          });

          // Update conversation timestamp
          await supabase
            .from('tutor_conversations')
            .update({ updated_at: new Date().toISOString() })
            .eq('id', activeConversationId);
        }
      } catch (dbErr) {
        // Non-fatal: if Supabase tables haven't been migrated yet, do not block tutor response
        console.warn('[AI Tutor] Notice: Could not save conversation history:', (dbErr as any)?.message);
      }
    } else {
      activeConversationId = undefined;
    }

    return NextResponse.json({
      success: true,
      reply: result.reply,
      conversationId: activeConversationId,
      modelUsed: result.modelUsed,
      remainingDaily: rateLimit.remainingDaily,
    });
  } catch (err: any) {
    console.error('[AI Tutor Handler Error]:', err?.message || err);
    return NextResponse.json(
      {
        success: false,
        error: 'An internal error occurred while processing your question.',
      },
      { status: 500 }
    );
  }
}

