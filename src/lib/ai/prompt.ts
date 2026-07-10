import type { EmailRequest, Length } from "@/lib/ai/types";

const LENGTH_GUIDANCE: Record<Length, string> = {
  Short: "Keep it to 2-3 sentences plus a greeting and sign-off.",
  Medium: "Aim for 2 short paragraphs plus a greeting and sign-off.",
  Long: "Write 3-4 paragraphs with a clear structure, greeting, and sign-off.",
};

/**
 * Builds the instruction prompt for any text-generation provider.
 * Provider-independent on purpose: prompt wording is product logic,
 * not provider plumbing, so it must survive a provider swap untouched.
 */
export function buildEmailPrompt(request: EmailRequest): string {
  const { recipient, subject, purpose, tone, length } = request;

  return [
    "You are an expert email writer. Write a complete, ready-to-send email.",
    "",
    `Recipient: ${recipient}`,
    subject.trim() ? `Subject line to write toward: ${subject}` : null,
    `Purpose of the email: ${purpose}`,
    `Tone: ${tone.toLowerCase()}`,
    `Length: ${LENGTH_GUIDANCE[length]}`,
    "",
    "Rules:",
    "- Address the recipient by name if one can be inferred, otherwise use a natural greeting.",
    '- Sign off with the placeholder "[Your Name]".',
    "- Return ONLY the email body text. No subject line, no preamble, no markdown, no commentary.",
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}
