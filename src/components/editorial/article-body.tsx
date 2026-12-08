import { PortableText } from "@portabletext/react";
import type { PortableTextBlock } from "next-sanity";
import { ptComponents } from "@/components/general/portable-text-components";
import { getPromo } from "@/lib/requests";
import AdSlot from "./ad-slot";
import SubscribeBox from "./subscribe-box";
import { cn } from "@/lib/utils";

/** Paragraphs a reader gets through before the inline subscribe box. */
const SUBSCRIBE_AFTER = 6;
/** Pieces shorter than this get no inline box. */
const MIN_BLOCKS_FOR_INLINE = 10;

/**
 * Index after which to drop the inline subscribe box: past the sixth
 * paragraph, never in the middle of a list.
 */
const inlineBreakIndex = (body: PortableTextBlock[]) => {
  if (body.length < MIN_BLOCKS_FOR_INLINE) return -1;

  let paragraphs = 0;
  for (let i = 0; i < body.length - 3; i++) {
    const block = body[i] as PortableTextBlock & { listItem?: string };
    const next = body[i + 1] as PortableTextBlock & { listItem?: string };
    if (block._type === "block" && !block.listItem) paragraphs++;
    if (paragraphs >= SUBSCRIBE_AFTER && !block.listItem && !next?.listItem) {
      return i + 1;
    }
  }
  return -1;
};

/**
 * Article body with an inline slot several screens in: the active
 * in-article promo, or the subscribe box, where a committed reader is most
 * likely to sign up. Place it inside a column with the article-measure
 * class.
 */
const ArticleBody = async ({
  body,
  dropCap,
  className,
}: {
  body?: PortableTextBlock[];
  dropCap?: boolean;
  className?: string;
}) => {
  if (!body?.length) return null;

  const split = inlineBreakIndex(body);
  const before = split === -1 ? body : body.slice(0, split);
  const after = split === -1 ? [] : body.slice(split);
  const promo = after.length > 0 ? await getPromo("in-article") : null;

  return (
    <div className={className}>
      <div className={cn(dropCap && "drop-cap")}>
        <PortableText value={before} components={ptComponents} />
      </div>
      {after.length > 0 && (
        <>
          {promo ? (
            <AdSlot promo={promo} className="my-10" />
          ) : (
            <SubscribeBox className="my-10" />
          )}
          <PortableText value={after} components={ptComponents} />
        </>
      )}
    </div>
  );
};

export default ArticleBody;
