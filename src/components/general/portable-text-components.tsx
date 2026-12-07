import React from "react";
import { urlFor } from "@/lib/sanity.client";
import ImageCredit from "@/components/editorial/image-credit";
import type { CreditedImage } from "@/lib/types";
import { cn } from "@/lib/utils";

export const ptComponents = {
  types: {
    image: ({ value }: { value: CreditedImage }) => {
      if (!value?.asset?._ref) {
        return null;
      }

      return (
        <figure className={cn("my-8", value.wide && "lg:-mx-24")}>
          <img
            src={urlFor(value)
              .width(value.wide ? 1600 : 1200)
              .quality(90)
              .fit("max")
              .auto("format")
              .url()}
            alt={value.alt || value.caption || ""}
            loading="lazy"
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
      <h2 className="text-2xl font-semibold mb-4 mt-6 leading-tight text-foreground">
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
          className="text-primary underline underline-offset-2 hover:text-primary/80 transition-colors"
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
