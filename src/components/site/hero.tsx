import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmailPreviewCard } from "@/components/site/email-preview-card";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,--theme(--color-primary/8%),transparent)]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 py-20 md:py-28 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
            <Sparkles className="size-3" />
            Powered by AI
          </span>

          <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
            Write Better Emails with AI
          </h1>

          <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
            Generate professional emails in seconds using AI. Perfect for
            sales, customer support, freelancers, and businesses.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              size="lg"
              className="h-11 rounded-full px-7"
              nativeButton={false}
              render={<Link href="#how-it-works" />}
            >
              Generate Email
              <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 rounded-full px-7"
              nativeButton={false}
              render={<Link href="#features" />}
            >
              Learn More
            </Button>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <EmailPreviewCard />
        </div>
      </div>
    </section>
  );
}
