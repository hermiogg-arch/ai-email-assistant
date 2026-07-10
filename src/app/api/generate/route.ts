import { NextResponse } from "next/server";

import { AIServiceError, generateEmail } from "@/lib/ai/service";
import { isEmailRequest } from "@/lib/ai/types";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!isEmailRequest(body)) {
    return NextResponse.json(
      { error: "Invalid request. Recipient and purpose are required." },
      { status: 400 },
    );
  }

  try {
    const email = await generateEmail(body);
    return NextResponse.json({ email });
  } catch (error) {
    console.error("[api/generate]", error);
    const message =
      error instanceof AIServiceError
        ? error.message
        : "Something went wrong while generating your email. Please try again.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
