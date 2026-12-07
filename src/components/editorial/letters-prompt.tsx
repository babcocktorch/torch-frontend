"use client";

import OpinionSubmission from "@/components/general/opinion-submission";

/**
 * Sits where the comment box used to be at the foot of opinion pieces:
 * tells a reader who disagrees that The Torch prints letters, and opens
 * the submission form with Letter preselected.
 */
const LettersPrompt = ({ title, url }: { title: string; url: string }) => (
  <section className="mt-10 border border-border bg-muted/30 p-5 sm:p-6">
    <h2 className="font-miller text-xl sm:text-2xl mb-2">Disagree? Write to us.</h2>
    <p className="text-muted-foreground text-sm sm:text-base mb-4">
      The Torch publishes signed letters from readers who disagree with
      something we have published. Keep it under 250 words.
    </p>
    <OpinionSubmission
      defaultType="letter"
      respondsTo={`${title} (${url})`}
      trigger={
        <button className="inline-flex items-center rounded-full bg-gold px-5 py-2 text-sm font-semibold text-white hover:bg-gold/90 cursor-pointer">
          Write a letter to the editor
        </button>
      }
    />
  </section>
);

export default LettersPrompt;
