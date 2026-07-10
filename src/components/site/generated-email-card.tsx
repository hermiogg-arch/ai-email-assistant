"use client";

import * as React from "react";
import { AlertCircle, Check, Copy, Loader2, Mail, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const COPIED_FEEDBACK_MS = 2000;

/**
 * navigator.clipboard is the modern API, but it rejects when the document
 * isn't focused or the page isn't a secure context. The hidden-textarea
 * fallback covers those cases so the button never fails silently.
 */
async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      textarea.remove();
    }
  }
}

interface GeneratedEmailCardProps {
  email: string | null;
  loading: boolean;
  error: string | null;
  canRegenerate: boolean;
  onRegenerate: () => void;
}

export function GeneratedEmailCard({
  email,
  loading,
  error,
  canRegenerate,
  onRegenerate,
}: GeneratedEmailCardProps) {
  const [copied, setCopied] = React.useState(false);
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  async function handleCopy() {
    if (!email) return;
    const succeeded = await copyToClipboard(email);
    if (!succeeded) return;
    setCopied(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopied(false), COPIED_FEEDBACK_MS);
  }

  return (
    <Card className="rounded-2xl border-border/70 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">Generated email</CardTitle>
        <CardDescription>
          Your AI-written email shows up here, ready to copy.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex h-full flex-col gap-4">
        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState
            message={error}
            canRetry={canRegenerate}
            onRetry={onRegenerate}
          />
        ) : email ? (
          <>
            <div
              aria-live="polite"
              className="flex-1 rounded-xl border border-border bg-muted/40 px-6 py-5"
            >
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {email}
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                type="button"
                className="flex-1 rounded-full"
                onClick={handleCopy}
              >
                {copied ? (
                  <>
                    <Check className="size-4" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-4" />
                    Copy Email
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="rounded-full px-5"
                disabled={!canRegenerate}
                onClick={onRegenerate}
              >
                <RefreshCw className="size-4" />
                Regenerate
              </Button>
            </div>
          </>
        ) : (
          <EmptyState />
        )}
      </CardContent>
    </Card>
  );
}

function LoadingState() {
  return (
    <div
      role="status"
      aria-label="Generating email"
      className="flex flex-1 flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border bg-muted/40 px-8 py-16 text-center"
    >
      <span className="flex size-12 items-center justify-center rounded-full bg-background shadow-sm">
        <Loader2 className="size-5 animate-spin text-muted-foreground" />
      </span>
      <p className="max-w-xs text-sm text-muted-foreground">
        Writing your email…
      </p>
    </div>
  );
}

function ErrorState({
  message,
  canRetry,
  onRetry,
}: {
  message: string;
  canRetry: boolean;
  onRetry: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-1 flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-destructive/40 bg-destructive/5 px-8 py-16 text-center"
    >
      <span className="flex size-12 items-center justify-center rounded-full bg-background shadow-sm">
        <AlertCircle className="size-5 text-destructive" />
      </span>
      <p className="max-w-xs text-sm text-muted-foreground">{message}</p>
      {canRetry && (
        <Button
          type="button"
          variant="outline"
          className="rounded-full px-5"
          onClick={onRetry}
        >
          <RefreshCw className="size-4" />
          Try Again
        </Button>
      )}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border bg-muted/40 px-8 py-16 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-background shadow-sm">
        <Mail className="size-5 text-muted-foreground" />
      </span>
      <p className="max-w-xs text-sm text-muted-foreground">
        Your generated email will appear here.
      </p>
    </div>
  );
}
