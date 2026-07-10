import { Archive, Reply, Star, Trash2 } from "lucide-react";

export function EmailPreviewCard() {
  return (
    <div className="w-full max-w-md rounded-2xl border border-border/70 bg-card shadow-xl shadow-black/[0.06]">
      {/* Window chrome */}
      <div className="flex items-center gap-1.5 border-b border-border/60 px-5 py-3.5">
        <span className="size-2.5 rounded-full bg-red-400" />
        <span className="size-2.5 rounded-full bg-amber-400" />
        <span className="size-2.5 rounded-full bg-green-400" />
        <span className="ml-3 text-xs text-muted-foreground">Inbox</span>
      </div>

      {/* Sender row */}
      <div className="flex items-start justify-between px-5 pt-5">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
            SA
          </span>
          <div>
            <p className="text-sm font-medium">Sarah from Acme Inc.</p>
            <p className="text-xs text-muted-foreground">to me</p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-muted-foreground">
          <span className="text-xs">9:41 AM</span>
          <Star className="ml-2 size-3.5" />
        </div>
      </div>

      {/* Email body */}
      <div className="space-y-3 px-5 py-5">
        <p className="text-sm font-semibold tracking-tight">
          Following up on our partnership proposal
        </p>
        <div className="space-y-2.5 text-sm leading-relaxed text-muted-foreground">
          <p>Hi James,</p>
          <p>
            I hope this email finds you well. I wanted to follow up on the
            proposal we discussed last week and see if you had any questions.
          </p>
          <p>
            We&apos;d love to schedule a quick call this week to walk you
            through the next steps.
          </p>
          <p>
            Best regards,
            <br />
            Sarah
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-2 border-t border-border/60 px-5 py-3.5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-medium text-primary-foreground">
          <Reply className="size-3" />
          Reply
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-1.5 text-xs font-medium text-muted-foreground">
          <Archive className="size-3" />
          Archive
        </span>
        <Trash2 className="ml-auto size-4 text-muted-foreground/60" />
      </div>
    </div>
  );
}
