"use client";

import { PostType } from "@/lib/types";
import { TopStoryCard } from "@/components/general/top-story-card";
import { useState, useEffect, useRef, useCallback } from "react";
import { Loader2 } from "lucide-react";
import SectionBanner from "@/components/editorial/section-banner";

const BATCH_SIZE = 12;

const TopStoriesContent = ({ posts }: { posts: PostType[] }) => {
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const loaderRef = useRef<HTMLDivElement>(null);

  const hasMore = visibleCount < posts.length;

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(prev + BATCH_SIZE, posts.length));
  }, [posts.length]);

  // IntersectionObserver for infinite scroll
  useEffect(() => {
    const el = loaderRef.current;
    if (!el || !hasMore) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadMore();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, loadMore]);

  const visiblePosts = posts.slice(0, visibleCount);

  return (
    <main className="w-full mb-8">
      <SectionBanner
        title="Top Stories"
        action={
          <p className="text-white/90 text-lg max-w-2xl text-center md:text-left">
            Every story ever published on The Babcock Torch.
          </p>
        }
      />

      <div className="px-6 max-w-7xl mx-auto">
        {/* Stories count */}
        <p className="text-sm text-muted-foreground mb-6">
          Showing {visiblePosts.length} of {posts.length} stories
        </p>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-10">
          {visiblePosts.map((post) => (
            <TopStoryCard key={post._id} post={post} />
          ))}
        </div>

        {/* Infinite scroll loader */}
        {hasMore && (
          <div
            ref={loaderRef}
            className="flex items-center justify-center py-12"
          >
            <Loader2 className="w-6 h-6 animate-spin text-gold" />
          </div>
        )}

        {/* End indicator */}
        {!hasMore && posts.length > 0 && (
          <div className="flex items-center justify-center gap-4 py-12">
            <div className="h-px w-12 bg-border" />
            <span className="text-xs text-muted-foreground uppercase tracking-widest">
              You&apos;ve reached the end
            </span>
            <div className="h-px w-12 bg-border" />
          </div>
        )}
      </div>
    </main>
  );
};

export default TopStoriesContent;
