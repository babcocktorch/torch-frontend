"use client";

import Link from "next/link";
import IdeaSubmission from "@/components/general/idea-submission";
import { ShareButtons } from "@/components/general/share-post";
import { PAGES } from "@/lib/constants";
import type { SharePostProps } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * The same three lines end every article: newsletter, confidential tip,
 * then share (WhatsApp first).
 */
const ArticleFooter = ({
  share,
  className,
}: {
  share: SharePostProps;
  className?: string;
}) => (
  <footer className={cn("mt-10 border-t pt-6 flex flex-col gap-3 text-sm sm:text-base", className)}>
    <p>
      Want to keep up with breaking news?{" "}
      <Link href={PAGES.subscribe} className="font-semibold text-gold hover:underline">
        Subscribe to our email newsletter
      </Link>
    </p>
    <p>
      Have a tip for The Torch?{" "}
      <IdeaSubmission
        defaultType="News Tip"
        trigger={
          <button className="font-semibold text-gold hover:underline cursor-pointer">
            Share it confidentially
          </button>
        }
      />
    </p>
    <div className="mt-2">
      <ShareButtons {...share} size="sm" />
    </div>
  </footer>
);

export default ArticleFooter;
