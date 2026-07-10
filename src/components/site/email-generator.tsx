import { EmailGeneratorPanel } from "@/components/site/email-generator-panel";

export function EmailGenerator() {
  return (
    <section id="how-it-works" className="border-t border-border/60 bg-muted/30">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Craft your email in seconds
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Describe what you need, pick a tone, and let AI handle the writing.
          </p>
        </div>

        <EmailGeneratorPanel />
      </div>
    </section>
  );
}
