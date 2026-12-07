import Link from "next/link";
import { Fragment } from "react";
import { PAGES } from "@/lib/constants";
import { bylineParts, formatCardDate, formatLongDate } from "@/lib/posts";
import type { PostAuthor, PostType } from "@/lib/types";
import { cn } from "@/lib/utils";

const AuthorName = ({
  author,
  className,
}: {
  author: PostAuthor;
  className?: string;
}) =>
  author.slug ? (
    <Link
      href={PAGES.author(author.slug)}
      className={cn("hover:underline underline-offset-2", className)}
    >
      {author.name}
    </Link>
  ) : (
    <span className={className}>{author.name}</span>
  );

/** "A", "A and B", "A, B and C" with each name linked. */
const AuthorList = ({
  authors,
  nameClassName,
  roleFor,
}: {
  authors: PostAuthor[];
  nameClassName?: string;
  roleFor?: (author: PostAuthor) => string | undefined;
}) => (
  <>
    {authors.map((author, i) => {
      const role = roleFor?.(author);
      const separator =
        i === 0 ? "" : i === authors.length - 1 ? " and " : ", ";
      return (
        <Fragment key={author._id ?? author.name}>
          {separator}
          <AuthorName author={author} className={nameClassName} />
          {role && `, ${role}`}
        </Fragment>
      );
    })}
  </>
);

/**
 * Compact byline for cards and lists:
 * BY NAME AND NAME • AN HOUR AGO, names in the accent colour.
 */
export const CardByline = ({
  post,
  showDate = true,
  className,
}: {
  post: PostType;
  showDate?: boolean;
  className?: string;
}) => {
  const authors = post.authors ?? [];
  if (authors.length === 0 && !showDate) return null;

  return (
    <p
      className={cn(
        "text-[11px] uppercase tracking-wider text-muted-foreground",
        className,
      )}
    >
      {authors.length > 0 && (
        <>
          By <AuthorList authors={authors} nameClassName="text-gold font-semibold" />
        </>
      )}
      {authors.length > 0 && showDate && " • "}
      {showDate && <time dateTime={post.date}>{formatCardDate(post.date)}</time>}
    </p>
  );
};

/**
 * Full byline for article pages: "By Name, Role", "By A and B, Staff
 * Writers", or each author with their own role when they differ.
 */
export const ArticleByline = ({
  post,
  className,
}: {
  post: PostType;
  className?: string;
}) => {
  const { authors, sharedRole } = bylineParts(post);
  if (authors.length === 0) return null;

  return (
    <p className={cn("text-sm sm:text-base", className)}>
      By{" "}
      <AuthorList
        authors={authors}
        nameClassName="font-semibold text-gold"
        roleFor={sharedRole ? undefined : (author) => author.role}
      />
      {sharedRole && `, ${sharedRole}`}
    </p>
  );
};

export const LongDate = ({
  date,
  className,
}: {
  date: string;
  className?: string;
}) => (
  <time dateTime={date} className={cn("text-sm text-muted-foreground", className)}>
    {formatLongDate(date)}
  </time>
);
