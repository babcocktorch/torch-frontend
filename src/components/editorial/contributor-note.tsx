import { PortableText } from "@portabletext/react";
import type { PostType } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * One to three sentences identifying an outside writer, in italics under
 * the byline: "Lauren Chua is the president of United Electrical Local
 * 256." Staff pieces leave it blank and render nothing.
 */
const ContributorNote = ({ post, className }: { post: PostType; className?: string }) =>
  post.contributorNote?.length ? (
    <div className={cn("italic text-sm text-muted-foreground mt-2 [&_a]:text-gold", className)}>
      <PortableText value={post.contributorNote} />
    </div>
  ) : null;

export default ContributorNote;
