"use client";

import { Input } from "@/components/ui/input";
import { FeedItem } from "@/components/editorial/section-page";
import { PAGES } from "@/lib/constants";
import { searchPosts } from "@/lib/requests";
import type { PostType } from "@/lib/types";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { IoSearchOutline } from "react-icons/io5";

const SearchContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryTerm = searchParams.get("q") || "";

  const [inputValue, setInputValue] = useState(queryTerm);
  const [results, setResults] = useState<PostType[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const hasSearched = queryTerm.trim().length > 0;

  const performSearch = async (term: string) => {
    setIsSearching(true);
    try {
      const searchResults = await searchPosts(term);
      setResults(searchResults);
    } catch (error) {
      console.error("Search failed:", error);
      setResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    setInputValue(queryTerm);
  }, [queryTerm]);

  useEffect(() => {
    if (queryTerm.trim()) {
      performSearch(queryTerm);
    } else {
      setResults([]);
    }
  }, [queryTerm]);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      if (inputValue !== queryTerm) {
        if (inputValue.trim()) {
          router.push(PAGES.search(inputValue));
        } else {
          router.push(PAGES.search(""));
        }
      }
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [inputValue, queryTerm, router]);

  return (
    <main className="max-w-4xl mx-auto px-6 my-8 w-full min-h-screen">
      <h1 className="sr-only">Search The Babcock Torch</h1>
      <div className="relative mb-12">
        <Input
          aria-label="Search articles and opinions"
          placeholder="Search for articles and opinions..."
          className="h-auto p-4 rounded-none pr-12"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <IoSearchOutline className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground text-xl" />
      </div>

      {!hasSearched && (
        <p className="font-miller text-2xl md:text-3xl lg:text-4xl font-medium w-full text-center text-muted-foreground">
          Enter a search term to get started
        </p>
      )}

      {isSearching && (
        <p className="font-miller text-xl md:text-2xl font-medium w-full text-center text-muted-foreground">
          Searching...
        </p>
      )}

      {hasSearched && !isSearching && results.length === 0 && (
        <p className="font-miller text-xl md:text-2xl font-medium w-full text-center text-muted-foreground">
          No results found for &ldquo;{queryTerm}&rdquo;
        </p>
      )}

      {hasSearched && !isSearching && results.length > 0 && (
        <div className="flex flex-col gap-8">
          <p className="text-muted-foreground">
            Found {results.length} result{results.length !== 1 ? "s" : ""} for
            &ldquo;{queryTerm}&rdquo;
          </p>

          <div className="border-t border-border">
            {results.map((post) => (
              <FeedItem key={post._id} post={post} showSection />
            ))}
          </div>
        </div>
      )}
    </main>
  );
};

const SearchPage = () => {
  return (
    <Suspense
      fallback={
        <main className="max-w-4xl mx-auto px-6 my-8 w-full min-h-screen">
          <div className="relative mb-12">
            <Input
              placeholder="Search for articles and opinions..."
              className="h-auto p-4 rounded-none pr-12"
              disabled
            />
            <IoSearchOutline className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground text-xl" />
          </div>
          <p className="font-miller text-2xl md:text-3xl lg:text-4xl font-medium w-full text-center text-muted-foreground">
            Enter a search term to get started
          </p>
        </main>
      }
    >
      <SearchContent />
    </Suspense>
  );
};

export default SearchPage;
