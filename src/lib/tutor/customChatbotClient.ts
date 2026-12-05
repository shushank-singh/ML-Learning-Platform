import { TUTOR_LIMITS, TutorTrack } from './constants';
import { ConversationTurn, LessonContext } from './promptBuilder';

export interface GenerateTutorResponseParams {
  message: string;
  context?: LessonContext;
  history?: ConversationTurn[];
}

export interface TutorResponseResult {
  success: boolean;
  reply?: string;
  error?: string;
  statusCode: number;
  modelUsed?: string;
}

const DEFAULT_CHATBOT_URL = 'https://documind-ops.onrender.com/api/ask';
const CUSTOM_CHATBOT_TIMEOUT_MS = 50000;
const TRANSIENT_STATUS_CODES = new Set([500, 502, 503, 504]);

const TRACK_LABELS: Record<TutorTrack, string> = {
  ml: 'Machine Learning & AI',
  dsa: 'Data Structures & Algorithms',
  python: 'Python Programming',
  java: 'Java & OOP',
  general: 'Computer Science & Engineering',
  medical: 'MBBS Medical Education',
  'mbbs-preclinical': 'MBBS Pre-Clinical (Anatomy, Physiology, Biochemistry)',
  'mbbs-paraclinical': 'MBBS Para-Clinical (Pathology, Pharmacology, Microbiology)',
  'mbbs-clinical': 'MBBS Clinical Medicine & Surgery',
  iit: 'IIT JEE (Physics, Chemistry, Mathematics)',
  'iit-physics': 'IIT JEE Physics',
  'iit-chemistry': 'IIT JEE Chemistry',
  'iit-maths': 'IIT JEE Mathematics',
};

/**
 * Formats the student's question, optional lesson context, code/notes snippet,
 * and recent conversation history into a single `question` string for the
 * DocuMind Ops `/api/ask` endpoint (which expects `{ question: string }`).
 */
export function buildCustomChatbotQuestion(
  message: string,
  context?: LessonContext,
  history?: ConversationTurn[]
): string {
  const trimmedMessage = message.trim();
  const sections: string[] = [];

  const hasSpecificContext =
    context &&
    (context.lessonTitle ||
      context.moduleId ||
      context.language ||
      (context.track && context.track !== 'general'));

  if (hasSpecificContext && context) {
    const contextParts: string[] = [];
    if (context.track) {
      contextParts.push(`Subject: ${TRACK_LABELS[context.track] || context.track}`);
    }
    if (context.lessonTitle) {
      contextParts.push(`Topic: ${context.lessonTitle}`);
    } else if (context.moduleId) {
      contextParts.push(`Module: ${context.moduleId}`);
    }
    if (context.language) {
      contextParts.push(`Language: ${context.language}`);
    }
    sections.push(`[Context: ${contextParts.join(' | ')}]`);
  }

  if (context?.codeSnippet && context.codeSnippet.trim().length > 0) {
    const truncatedCode = context.codeSnippet.trim().slice(0, TUTOR_LIMITS.MAX_CODE_LENGTH);
    sections.push(`[Attached Notes / Code]\n${truncatedCode}`);
  }

  if (history && history.length > 0) {
    const recentTurns = history.slice(-TUTOR_LIMITS.MAX_HISTORY_TURNS);
    const formattedHistory = recentTurns
      .map((turn) => `${turn.role === 'model' ? 'Tutor' : 'Student'}: ${turn.content.slice(0, 600)}`)
      .join('\n');
    sections.push(`[Recent Conversation]\n${formattedHistory}`);
  }

  if (sections.length === 0) {
    return trimmedMessage;
  }

  sections.push(`Student Question: ${trimmedMessage}`);
  return sections.join('\n\n');
}

/**
 * Invokes the custom DocuMind Ops AI chatbot endpoint (`POST /api/ask`).
 * Sends `{ question: string }` and expects `{ reply: string }`.
 */
export async function generateCustomChatbotResponse(
  params: GenerateTutorResponseParams
): Promise<TutorResponseResult> {
  const endpointUrl = process.env.CUSTOM_CHATBOT_URL?.trim() || DEFAULT_CHATBOT_URL;
  const question = buildCustomChatbotQuestion(
    params.message,
    params.context,
    params.history
  );

  const abortController = new AbortController();
  const timeoutHandle = setTimeout(() => {
    abortController.abort();
  }, CUSTOM_CHATBOT_TIMEOUT_MS);

  try {
    const plainQuestion = params.message.trim();
    let response: Response | null = null;
    let rawText = '';

    for (let attempt = 0; attempt < 3; attempt++) {
      const payloadQuestion = attempt === 0 ? question : plainQuestion;
      response = await fetch(endpointUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ question: payloadQuestion }),
        cache: 'no-store',
        signal: abortController.signal,
      });

      rawText = await response.text();
      if (response.ok || !TRANSIENT_STATUS_CODES.has(response.status) || attempt === 2) {
        break;
      }

      // Brief pause before retrying transient 500/502/503/504
      await new Promise((resolve) => setTimeout(resolve, 1000 * (attempt + 1)));
    }

    if (!response) {
      return {
        success: false,
        error: 'The AI Tutor service did not respond. Please try again.',
        statusCode: 502,
        modelUsed: 'documind-ops',
      };
    }

    let data: Record<string, unknown> | null = null;
    try {
      data = rawText ? (JSON.parse(rawText) as Record<string, unknown>) : null;
    } catch {
      data = null;
    }

    if (!response.ok) {
      const upstreamError =
        (typeof data?.error === 'string' && data.error) ||
        (typeof data?.message === 'string' && data.message) ||
        `Upstream chatbot returned HTTP ${response.status}`;
      console.error('[AI Tutor] Custom chatbot error:', response.status, upstreamError);
      return {
        success: false,
        error: `AI Tutor service error (${response.status}). Please try again in a moment.`,
        statusCode: response.status >= 500 ? 502 : response.status,
        modelUsed: 'documind-ops',
      };
    }

    const replyText =
      (typeof data?.reply === 'string' && data.reply) ||
      (typeof data?.answer === 'string' && data.answer) ||
      (typeof data?.response === 'string' && data.response) ||
      (typeof data?.message === 'string' && data.message) ||
      '';

    if (!replyText || replyText.trim() === '') {
      return {
        success: false,
        error: 'The AI Tutor did not return a response. Please try rephrasing your question.',
        statusCode: 502,
        modelUsed: 'documind-ops',
      };
    }

    return {
      success: true,
      reply: replyText.trim(),
      statusCode: 200,
      modelUsed: 'documind-ops',
    };
  } catch (err: any) {
    const errMessage = String(err?.message || err);

    if (err?.name === 'AbortError' || errMessage.includes('abort') || errMessage.includes('timeout')) {
      return {
        success: false,
        error: 'The request to the AI Tutor timed out. Please try again.',
        statusCode: 504,
        modelUsed: 'documind-ops',
      };
    }

    console.error('[AI Tutor] Network error reaching custom chatbot:', errMessage);
    return {
      success: false,
      error: 'Could not connect to the AI Tutor service. Please try again in a few moments.',
      statusCode: 502,
      modelUsed: 'documind-ops',
    };
  } finally {
    clearTimeout(timeoutHandle);
  }
}
