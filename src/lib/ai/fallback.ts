import type { EmailRequest, Length, Tone } from "@/lib/ai/types";

/**
 * Local template generator, kept from Step 2. Used by the AI service
 * only when no provider API key is configured, so the app remains
 * demoable offline. Not a provider — never call this from outside
 * the service layer.
 */

function firstNameFrom(recipient: string): string {
  const beforeAt = recipient.split("@")[0];
  const firstWord = beforeAt.split(/[.\s_-]+/)[0] || "there";
  return firstWord.charAt(0).toUpperCase() + firstWord.slice(1).toLowerCase();
}

const GREETINGS: Record<Tone, (name: string) => string> = {
  Professional: (name) => `Hi ${name},`,
  Friendly: (name) => `Hey ${name}!`,
  Formal: (name) => `Dear ${name},`,
  Casual: (name) => `Hi ${name},`,
};

const OPENERS: Record<Tone, string> = {
  Professional: "I hope this email finds you well.",
  Friendly: "Hope you're having a great week!",
  Formal: "I trust this message finds you well.",
  Casual: "Hope all's good on your end.",
};

const CLOSINGS: Record<Tone, string> = {
  Professional: "Best regards,",
  Friendly: "Cheers,",
  Formal: "Sincerely,",
  Casual: "Thanks,",
};

const FOLLOW_UPS: Record<Tone, string> = {
  Professional:
    "Please let me know if you have any questions or if there's anything else you need from my side.",
  Friendly:
    "Let me know what you think — happy to chat whenever works for you!",
  Formal:
    "Should you require any further information, please do not hesitate to contact me.",
  Casual: "Just give me a shout if anything's unclear.",
};

const SCHEDULING: Record<Tone, string> = {
  Professional:
    "Would you be available for a brief call this week to discuss the details? I'm happy to work around your schedule.",
  Friendly:
    "Want to hop on a quick call this week? I'll bring the coffee (virtually).",
  Formal:
    "I would welcome the opportunity to discuss this further at a time convenient for you.",
  Casual: "If it's easier to talk it through, I'm around most of this week.",
};

const PURPOSE_VERBS = [
  "follow",
  "propose",
  "ask",
  "request",
  "schedule",
  "discuss",
  "introduce",
  "confirm",
  "share",
  "invite",
  "thank",
  "remind",
  "apologize",
  "check",
  "get",
  "set",
];

function lowercaseFirst(text: string): string {
  if (!text) return text;
  const secondChar = text.charAt(1);
  if (
    secondChar &&
    secondChar === secondChar.toUpperCase() &&
    /\w/.test(secondChar)
  ) {
    return text;
  }
  return text.charAt(0).toLowerCase() + text.slice(1);
}

function purposeClause(purpose: string): string {
  const text = lowercaseFirst(purpose);
  const firstWord = text.split(/\s+/)[0]?.toLowerCase() ?? "";
  return PURPOSE_VERBS.includes(firstWord)
    ? `to ${text}`
    : `regarding ${text}`;
}

export function generateEmailFromTemplate(request: EmailRequest): string {
  const { recipient, purpose, tone, length } = request;
  const name = firstNameFrom(recipient.trim());
  const cleanPurpose = purpose.trim().replace(/[.!?]+$/, "");

  const intro = `${GREETINGS[tone](name)}\n\n${OPENERS[tone]} I'm reaching out ${purposeClause(cleanPurpose)}.`;

  const bodyByLength: Record<Length, string[]> = {
    Short: [],
    Medium: [FOLLOW_UPS[tone]],
    Long: [SCHEDULING[tone], FOLLOW_UPS[tone]],
  };

  const outro = `${CLOSINGS[tone]}\n[Your Name]`;

  return [intro, ...bodyByLength[length], outro].join("\n\n");
}
