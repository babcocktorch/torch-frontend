"use client";

import { MessageSquareQuote } from "lucide-react";
import OpinionSubmission from "@/components/general/opinion-submission";
import { cn } from "@/lib/utils";

/** "Have an opinion?" card at the foot of a rail, shaped like Submit a Tip. */
const OpinionBox = ({ className }: { className?: string }) => (
  <OpinionSubmission
    trigger={
      <button
        className={cn(
          "w-full flex items-center gap-4 border border-border p-4 text-left hover:border-gold transition-colors cursor-pointer",
          className,
        )}
      >
        <MessageSquareQuote className="w-9 h-9 shrink-0 text-gold" strokeWidth={1.5} aria-hidden />
        <span className="flex flex-col gap-0.5">
          <span className="font-miller text-lg text-gold">Have an opinion? ›</span>
          <span className="text-sm text-muted-foreground">
            Submit an op-ed or a letter to the editor.
          </span>
        </span>
      </button>
    }
  />
);

export default OpinionBox;
