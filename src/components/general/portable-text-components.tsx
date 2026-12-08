import React from "react";
import SanityImage from "@/components/general/sanity-image";
import { SIZES } from "@/lib/image-sizes";
import { urlFor } from "@/lib/sanity.client";
import ImageCredit from "@/components/editorial/image-credit";
import type { CreditedImage } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Width and height from a Sanity asset ref: image-<id>-1200x800-jpg. */
const refDimensions = (ref: string) => {
  const match = ref.match(/-(\d+)x(\d+)-[a-z]+$/);
  return match ? { width: Number(match[1]), height: Number(match[2]) } : null;
};

export const ptComponents = {
  types: {
    image: ({ value }: { value: CreditedImage }) => {
      if (!value?.asset?._ref) {
        return null;
      }

      const slot = value.wide ? 840 : 648;
      const dims = refDimensions(value.asset._ref) ?? { width: 3, height: 2 };

      return (
        <figure className={cn("my-8", value.wide && "lg:-mx-24")}>
          <SanityImage
            src={urlFor(value).width(slot * 2).quality(90).fit("max").auto("format").url()}
            width={slot}
            height={Math.round((slot * dims.height) / dims.width)}
            sizes={value.wide ? "(max-width: 1024px) 100vw, 840px" : SIZES.body}
            alt={value.alt || value.caption || ""}
            className="w-full h-auto"
          />
          <figcaption>
            <ImageCredit image={value} />
          </figcaption>
        </figure>
      );
    },
  },
  block: {
    h1: ({ children }: { children?: React.ReactNode }) => (
      <h1 className="text-3xl font-bold mb-6 mt-8 leading-tight text-foreground">
        {children}
      </h1>
    ),
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="text-2xl font-normal mb-4 mt-8 leading-snug text-gold-deep dark:text-gold">
        {children}
      </h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="text-xl font-semibold mb-3 mt-5 leading-tight text-foreground">
        {children}
      </h3>
    ),
    h4: ({ children }: { children?: React.ReactNode }) => (
      <h4 className="text-lg font-semibold mb-3 mt-4 leading-tight text-foreground">
        {children}
      </h4>
    ),
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="border-l-4 border-primary/60 pl-4 italic my-6 text-muted-foreground bg-muted/30 py-2 pr-2 rounded-r">
        {children}
      </blockquote>
    ),
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="mb-4 leading-7 text-foreground">{children}</p>
    ),
  },
  list: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <ul className="list-disc pl-6 mb-4 space-y-1 text-foreground">
        {children}
      </ul>
    ),
    number: ({ children }: { children?: React.ReactNode }) => (
      <ol className="list-decimal pl-6 mb-4 space-y-1 text-foreground">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <li className="leading-7">{children}</li>
    ),
    number: ({ children }: { children?: React.ReactNode }) => (
      <li className="leading-7">{children}</li>
    ),
  },
  marks: {
    link: ({
      children,
      value,
    }: {
      children?: React.ReactNode;
      value?: { href?: string };
    }) => {
      const href = value?.href || "#";
      const isExternal = href.startsWith("http") || href.startsWith("mailto:");
      return (
        <a
          href={href}
          className="text-gold no-underline hover:underline underline-offset-2"
          {...(isExternal && !href.startsWith("mailto:")
            ? { target: "_blank", rel: "noreferrer noopener" }
            : {})}
        >
          {children}
        </a>
      );
    },
  },
};
