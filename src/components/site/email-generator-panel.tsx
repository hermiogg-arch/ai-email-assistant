"use client";

import * as React from "react";

import { EmailForm, type EmailFormValues } from "@/components/site/email-form";
import { GeneratedEmailCard } from "@/components/site/generated-email-card";

const EMPTY_FORM: EmailFormValues = {
  recipient: "",
  subject: "",
  purpose: "",
  tone: "Professional",
  length: "Medium",
};

export function EmailGeneratorPanel() {
  const [values, setValues] = React.useState<EmailFormValues>(EMPTY_FORM);
  const [generatedEmail, setGeneratedEmail] = React.useState<string | null>(
    null,
  );
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const abortRef = React.useRef<AbortController | null>(null);

  React.useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const canGenerate =
    values.recipient.trim().length > 0 && values.purpose.trim().length > 0;

  async function handleGenerate() {
    if (!canGenerate || loading) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
        signal: controller.signal,
      });

      const data = (await response.json().catch(() => null)) as {
        email?: string;
        error?: string;
      } | null;

      if (!response.ok || !data?.email) {
        throw new Error(data?.error ?? "The email could not be generated.");
      }

      setGeneratedEmail(data.email);
    } catch (err) {
      if (controller.signal.aborted) return; // cleared or unmounted — stay quiet
      setError(
        err instanceof Error
          ? err.message
          : "The email could not be generated. Please try again.",
      );
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }

  function handleClear() {
    abortRef.current?.abort();
    setValues(EMPTY_FORM);
    setGeneratedEmail(null);
    setError(null);
    setLoading(false);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <EmailForm
        values={values}
        onChange={setValues}
        onGenerate={handleGenerate}
        onClear={handleClear}
        canGenerate={canGenerate}
        loading={loading}
      />
      <GeneratedEmailCard
        email={generatedEmail}
        loading={loading}
        error={error}
        canRegenerate={canGenerate}
        onRegenerate={handleGenerate}
      />
    </div>
  );
}
