/**
 * The provider-independent contract between the UI, the API route, and
 * the AI service layer. Nothing in this file may reference a specific
 * AI provider — it is safe to import from client and server code alike.
 */

export const TONES = ["Professional", "Friendly", "Formal", "Casual"] as const;
export const LENGTHS = ["Short", "Medium", "Long"] as const;

export type Tone = (typeof TONES)[number];
export type Length = (typeof LENGTHS)[number];

export interface EmailRequest {
  recipient: string;
  subject: string;
  purpose: string;
  tone: Tone;
  length: Length;
}

export function isEmailRequest(value: unknown): value is EmailRequest {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.recipient === "string" &&
    v.recipient.trim() !== "" &&
    typeof v.subject === "string" &&
    typeof v.purpose === "string" &&
    v.purpose.trim() !== "" &&
    TONES.includes(v.tone as Tone) &&
    LENGTHS.includes(v.length as Length)
  );
}
