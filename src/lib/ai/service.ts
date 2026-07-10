import "server-only";

import { GoogleGenAI } from "@google/genai";

import { generateEmailFromTemplate } from "@/lib/ai/fallback";
import { buildEmailPrompt } from "@/lib/ai/prompt";
import type { EmailRequest } from "@/lib/ai/types";

/**
 * ─── AI SERVICE LAYER ────────────────────────────────────────────────
 *
 * This is the ONLY file in the project that knows which AI provider we
 * use. To switch providers (Claude, OpenAI, DeepSeek, ...), rewrite the
 * `callProvider` function below and nothing else: the rest of the app
 * depends solely on `generateEmail(request) => Promise<string>`.
 *
 * Current provider: Google Gemini via the official @google/genai SDK.
 * ─────────────────────────────────────────────────────────────────────
 */

// Defaults verified empirically on 2026-07-10 by calling generateContent on
// every candidate (models.list alone is not proof — it includes models a new
// key cannot call, e.g. gemini-2.5-flash → 404). gemini-3.5-flash is newer
// but currently overloaded (15-70s responses, intermittent 503); the lite
// models answer in under 3s. Override via env when that changes.
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";
const GEMINI_FALLBACK_MODEL =
  process.env.GEMINI_FALLBACK_MODEL || "gemini-flash-lite-latest";

export class AIServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AIServiceError";
  }
}

/** The provider-independent entry point the rest of the app calls. */
export async function generateEmail(request: EmailRequest): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.warn(
      "[ai/service] GEMINI_API_KEY is not set — using the offline template fallback.",
    );
    return generateEmailFromTemplate(request);
  }

  return callProvider(buildEmailPrompt(request), apiKey);
}

/** Everything Gemini-specific lives below this line. */

async function callProvider(prompt: string, apiKey: string): Promise<string> {
  const ai = new GoogleGenAI({ apiKey });

  try {
    return await generateWithModel(ai, GEMINI_MODEL, prompt);
  } catch (error) {
    if (isOverloadedError(error) && GEMINI_FALLBACK_MODEL !== GEMINI_MODEL) {
      console.warn(
        `[ai/service] ${GEMINI_MODEL} is overloaded — falling back to ${GEMINI_FALLBACK_MODEL}.`,
      );
      return generateWithModel(ai, GEMINI_FALLBACK_MODEL, prompt);
    }
    throw error;
  }
}

async function generateWithModel(
  ai: GoogleGenAI,
  model: string,
  prompt: string,
): Promise<string> {
  let text: string | undefined;
  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { temperature: 0.7 },
    });
    text = response.text?.trim();
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new AIServiceError(`The AI provider returned an error: ${detail}`);
  }

  if (!text) {
    throw new AIServiceError("The AI provider returned an empty response.");
  }

  return text;
}

/** True for Gemini's "model overloaded / high demand" (HTTP 503) errors. */
function isOverloadedError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error);
  return message.includes('"code":503') || message.includes("UNAVAILABLE");
}
