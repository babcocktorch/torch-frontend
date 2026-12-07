import { PortableText } from "@portabletext/react";
import type { PortableTextBlock } from "next-sanity";
import { ptComponents } from "@/components/general/portable-text-components";
import { urlFor } from "@/lib/sanity.client";
import type { CreditedImage, PhotoEssayBlock } from "@/lib/types";
import { cn } from "@/lib/utils";
import ImageCredit from "./image-credit";

const Frame = ({
  image,
  width,
  className,
}: {
  image: CreditedImage;
  width: number;
  className?: string;
}) => {
  if (!image?.asset?._ref) return null;

  return (
    <figure className={className}>
      <img
        src={urlFor(image).width(width).quality(90).fit("max").auto("format").url()}
        alt={image.alt || image.caption || ""}
        loading="lazy"
        className="w-full h-auto"
      />
      <figcaption>
        <ImageCredit image={image} align="center" />
      </figcaption>
    </figure>
  );
};

type PhotoBlock = Extract<PhotoEssayBlock, { _type: "photoBlock" }>;
type PhotoPair = Extract<PhotoEssayBlock, { _type: "photoPair" }>;

const SINGLE_LAYOUT: Record<string, string> = {
  "full-width": "w-full",
  centred: "w-full max-w-3xl mx-auto",
  left: "w-full md:w-3/4 md:mr-auto",
  right: "w-full md:w-3/4 md:ml-auto",
};

type Group =
  | { kind: "text"; blocks: PortableTextBlock[]; key: string }
  | { kind: "media"; block: PhotoEssayBlock; key: string };

/** Consecutive text blocks render together so lists and spacing hold. */
const groupBlocks = (blocks: PhotoEssayBlock[]): Group[] => {
  const groups: Group[] = [];
  for (const block of blocks) {
    const key = (block as { _key?: string })._key ?? String(groups.length);
    if (block._type === "block") {
      const last = groups[groups.length - 1];
      if (last?.kind === "text") last.blocks.push(block as PortableTextBlock);
      else groups.push({ kind: "text", blocks: [block as PortableTextBlock], key });
    } else {
      groups.push({ kind: "media", block, key });
    }
  }
  return groups;
};

/**
 * A photo essay body assembled in the Studio: full-width frames, centred
 * and offset singles, side-by-side and overlapping pairs, with short text
 * passages between. Captions stay centred throughout; the first passage
 * opens on a drop cap.
 */
const PhotoEssay = ({ blocks }: { blocks?: PhotoEssayBlock[] }) => {
  if (!blocks?.length) return null;

  const groups = groupBlocks(blocks);
  const firstTextIndex = groups.findIndex((group) => group.kind === "text");

  return (
    <div className="flex flex-col gap-12 md:gap-16">
      {groups.map((group, index) => {
        if (group.kind === "text") {
          const dropCap = index === firstTextIndex;
          return (
            <div
              key={group.key}
              className={cn("article-measure mx-auto px-6 text-base lg:text-lg w-full", dropCap && "drop-cap")}
            >
              <PortableText value={group.blocks} components={ptComponents} />
            </div>
          );
        }

        if (group.block._type === "photoBlock") {
          const block = group.block as PhotoBlock;
          return (
            <Frame
              key={group.key}
              image={block.image}
              width={block.layout === "full-width" ? 2000 : 1400}
              className={cn(
                "px-0 md:px-6",
                SINGLE_LAYOUT[block.layout] ?? SINGLE_LAYOUT["full-width"],
              )}
            />
          );
        }

        if (group.block._type === "photoPair") {
          const block = group.block as PhotoPair;
          if (block.alignment === "offset-overlap") {
            return (
              <div key={group.key} className="w-full max-w-5xl mx-auto px-6">
                <Frame image={block.first} width={1200} className="w-full md:w-3/5" />
                <Frame
                  image={block.second}
                  width={1200}
                  className="relative z-10 mt-8 w-full md:w-1/2 md:ml-auto md:-mt-32 md:border-8 md:border-background"
                />
              </div>
            );
          }

          return (
            <div
              key={group.key}
              className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-start"
            >
              <Frame image={block.first} width={1000} />
              <Frame image={block.second} width={1000} />
            </div>
          );
        }

        return null;
      })}
    </div>
  );
};

export default PhotoEssay;
