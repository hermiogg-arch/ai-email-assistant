"use client";

import * as React from "react";
import { Eraser, Loader2, Wand2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { LENGTHS, TONES, type Length, type Tone } from "@/lib/ai/types";

export interface EmailFormValues {
  recipient: string;
  subject: string;
  purpose: string;
  tone: Tone;
  length: Length;
}

interface EmailFormProps {
  values: EmailFormValues;
  onChange: (values: EmailFormValues) => void;
  onGenerate: () => void;
  onClear: () => void;
  canGenerate: boolean;
  loading: boolean;
}

export function EmailForm({
  values,
  onChange,
  onGenerate,
  onClear,
  canGenerate,
  loading,
}: EmailFormProps) {
  const [touched, setTouched] = React.useState({
    recipient: false,
    purpose: false,
  });

  const recipientError =
    touched.recipient && values.recipient.trim() === ""
      ? "Add a recipient so we know who to address."
      : null;
  const purposeError =
    touched.purpose && values.purpose.trim() === ""
      ? "Describe what the email should accomplish."
      : null;

  function setField<K extends keyof EmailFormValues>(
    field: K,
    value: EmailFormValues[K],
  ) {
    onChange({ ...values, [field]: value });
  }

  function handleClear() {
    setTouched({ recipient: false, purpose: false });
    onClear();
  }

  return (
    <Card className="rounded-2xl border-border/70 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">Email details</CardTitle>
        <CardDescription>
          Tell us about the email you want to write.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* preventDefault keeps Enter inside an input from submitting the form */}
        <form
          className="flex flex-col gap-5"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="grid gap-2">
            <Label htmlFor="recipient">Recipient</Label>
            <Input
              id="recipient"
              placeholder="e.g. jane@company.com"
              autoComplete="off"
              value={values.recipient}
              onChange={(event) => setField("recipient", event.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, recipient: true }))}
              aria-invalid={recipientError !== null}
              aria-describedby={recipientError ? "recipient-error" : undefined}
            />
            {recipientError && (
              <p id="recipient-error" className="text-sm text-destructive">
                {recipientError}
              </p>
            )}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="subject">
              Subject{" "}
              <span className="font-normal text-muted-foreground">
                (optional)
              </span>
            </Label>
            <Input
              id="subject"
              placeholder="e.g. Follow-up on our call"
              autoComplete="off"
              value={values.subject}
              onChange={(event) => setField("subject", event.target.value)}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="purpose">Purpose</Label>
            <Textarea
              id="purpose"
              placeholder="What should this email accomplish?"
              className="min-h-24 resize-none"
              value={values.purpose}
              onChange={(event) => setField("purpose", event.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, purpose: true }))}
              aria-invalid={purposeError !== null}
              aria-describedby={purposeError ? "purpose-error" : undefined}
            />
            {purposeError && (
              <p id="purpose-error" className="text-sm text-destructive">
                {purposeError}
              </p>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="tone">Tone</Label>
              <Select
                value={values.tone}
                onValueChange={(tone) => setField("tone", tone as Tone)}
              >
                <SelectTrigger id="tone" className="w-full">
                  <SelectValue placeholder="Select tone" />
                </SelectTrigger>
                <SelectContent>
                  {TONES.map((tone) => (
                    <SelectItem key={tone} value={tone}>
                      {tone}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="length">Length</Label>
              <Select
                value={values.length}
                onValueChange={(length) => setField("length", length as Length)}
              >
                <SelectTrigger id="length" className="w-full">
                  <SelectValue placeholder="Select length" />
                </SelectTrigger>
                <SelectContent>
                  {LENGTHS.map((length) => (
                    <SelectItem key={length} value={length}>
                      {length}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-1 flex gap-3">
            <Button
              type="button"
              size="lg"
              className="flex-1 rounded-full"
              disabled={!canGenerate || loading}
              onClick={onGenerate}
            >
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Generating…
                </>
              ) : (
                <>
                  <Wand2 className="size-4" />
                  Generate Email
                </>
              )}
            </Button>
            <Button
              type="button"
              size="lg"
              variant="ghost"
              className="rounded-full px-5"
              onClick={handleClear}
            >
              <Eraser className="size-4" />
              Clear
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
