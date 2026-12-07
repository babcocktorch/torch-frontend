"use client";

import { LockKeyhole, Mail } from "lucide-react";
import IdeaSubmission from "@/components/general/idea-submission";
import { cn } from "@/lib/utils";

/**
 * Submit a Tip card. Opens the anonymous tip form until a dedicated tips
 * page exists.
 */
const TipCard = ({ className }: { className?: string }) => (
  <IdeaSubmission
    defaultType="News Tip"
    trigger={
      <button
        className={cn(
          "w-full flex items-center gap-4 border border-border p-4 text-left hover:border-gold transition-colors cursor-pointer",
          className,
        )}
      >
        <span className="relative shrink-0 text-gold" aria-hidden>
          <Mail className="w-9 h-9" strokeWidth={1.5} />
          <LockKeyhole className="w-4 h-4 absolute -bottom-1 -right-1 bg-background" />
        </span>
        <span className="flex flex-col gap-0.5">
          <span className="font-miller text-lg text-gold">Submit a Tip ›</span>
          <span className="text-sm text-muted-foreground">
            Send us information using a secure channel here.
          </span>
        </span>
      </button>
    }
  />
);

export default TipCard;
