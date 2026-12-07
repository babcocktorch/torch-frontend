import Link from "next/link";
import { PAGES } from "@/lib/constants";
import type { CreditedImage } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * "Caption | By Name" beneath an image. The caption is optional, the
 * credit is not; the photographer's name links to their author page.
 */
const ImageCredit = ({
  image,
  className,
  align = "left",
}: {
  image?: CreditedImage | null;
  className?: string;
  align?: "left" | "center";
}) => {
  if (!image) return null;

  const name = image.credit?.name ?? image.creditName;
  const caption = image.caption?.trim();
  if (!name && !caption) return null;

  return (
    <p
      className={cn(
        "mt-2 text-xs sm:text-sm text-muted-foreground leading-snug",
        align === "center" && "text-center",
        className,
      )}
    >
      {caption}
      {caption && name && " | "}
      {name && (
        <>
          By{" "}
          {image.credit?.slug ? (
            <Link
              href={PAGES.author(image.credit.slug)}
              className="text-gold hover:underline underline-offset-2"
            >
              {name}
            </Link>
          ) : (
            <span className="text-gold">{name}</span>
          )}
        </>
      )}
    </p>
  );
};

export default ImageCredit;
