import {
  Copy,
  Palette,
  PenLine,
  ShieldCheck,
  Sparkles,
  Zap,
  type LucideIcon,
} from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    icon: PenLine,
    title: "Professional Writing",
    description:
      "Every email is polished, clear, and free of awkward phrasing — like having an editor on your team.",
  },
  {
    icon: Palette,
    title: "Multiple Tones",
    description:
      "Switch between professional, friendly, formal, and casual to match any audience or occasion.",
  },
  {
    icon: Copy,
    title: "One-Click Copy",
    description:
      "Copy your generated email straight to the clipboard and paste it anywhere in seconds.",
  },
  {
    icon: Zap,
    title: "Fast AI Responses",
    description:
      "Emails are generated in seconds, so you spend less time writing and more time doing.",
  },
  {
    icon: Sparkles,
    title: "Modern UI",
    description:
      "A clean, distraction-free interface designed to keep you focused on what matters.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy First",
    description:
      "Your drafts stay yours. We never store or share the content of your emails.",
  },
];

export function Features() {
  return (
    <section id="features">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Everything you need to write great emails
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Thoughtful features that make email effortless.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-border/70 bg-card p-7 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="mb-5 flex size-10 items-center justify-center rounded-xl bg-primary/5 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="size-5" />
              </span>
              <h3 className="text-base font-semibold tracking-tight">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
