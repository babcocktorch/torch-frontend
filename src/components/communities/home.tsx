"use client";

import type { Community, PostType } from "@/lib/types";
import { miller } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import { IMAGES, PAGES } from "@/lib/constants";
import { Users, Mail, Search, RotateCcw } from "lucide-react";
import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ContributorCTA from "@/components/general/contributor-cta";
import { LatestStories, StoriesFeed } from "@/components/communities/stories-feed";
import SectionBanner, { SubNav } from "@/components/editorial/section-banner";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const tabHref = (tab: string) =>
  tab === "home" ? PAGES.communities : `${PAGES.communities}?tab=${tab}`;

const COMMUNITIES_NAV_TABS = [
  { id: "home", label: "Home" },
  { id: "premier-council", label: "Premier Council" },
  { id: "featured-communities", label: "Featured Communities" },
  { id: "discover-communities", label: "Discover Communities" },
  { id: "stories", label: "Stories" },
];

const CommunitiesHome = ({
  communities,
  stories,
}: {
  communities: Community[];
  stories: PostType[];
}) => {
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || "home";
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Derive unique categories from the communities data
  const categories = useMemo(() => {
    const cats = communities.flatMap((c) =>
      c.category
        ? c.category
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : [],
    );
    return [...new Set(cats)].sort();
  }, [communities]);

  // Filter communities by search + category
  const filteredCommunities = useMemo(() => {
    return communities.filter((community) => {
      const matchesSearch =
        searchQuery === "" ||
        community.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        community.description
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase());

      const communityTags = community.category
        ? community.category.split(",").map((t) => t.trim())
        : [];
      const matchesCategory =
        categoryFilter === "all" || communityTags.includes(categoryFilter);

      return matchesSearch && matchesCategory;
    });
  }, [communities, searchQuery, categoryFilter]);

  const premierCouncilCommunities = useMemo(() => {
    return filteredCommunities.filter(
      (c) => c.category && c.category.includes("Premier Council"),
    );
  }, [filteredCommunities]);

  const featuredCommunities = useMemo(() => {
    return filteredCommunities.filter(
      (c) => !c.category || !c.category.includes("Premier Council"),
    );
  }, [filteredCommunities]);

  const hasActiveFilters = searchQuery !== "" || categoryFilter !== "all";

  const resetFilters = () => {
    setSearchQuery("");
    setCategoryFilter("all");
  };

  return (
    <main className="w-full mb-8">
      <SubNav
        items={COMMUNITIES_NAV_TABS.map((tab) => ({
          label: tab.label,
          href: tabHref(tab.id),
          active: activeTab === tab.id,
        }))}
      />

      <SectionBanner
        title="Communities"
        action={
          <p className="text-white/90 text-lg max-w-2xl text-center md:text-left">
            Discover campus organizations, clubs, and groups. Stay updated with
            their latest news, events, and announcements.
          </p>
        }
      />

      {/* Tab Content */}
      {activeTab === "stories" ? (
        <div className="max-w-7xl mx-auto">
          <StoriesFeed stories={stories} />
        </div>
      ) : (
        <div className="px-6 max-w-7xl mx-auto">
          {activeTab === "home" && (
            <LatestStories stories={stories} href={tabHref("stories")} />
          )}
          {/* Search & Filter Bar */}
          {communities.length > 0 && (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center bg-muted/30 border border-border rounded-lg p-1 mb-8">
              {/* Category filter */}
              {categories.length > 0 && (
                <div className="shrink-0 sm:w-48">
                  <Select
                    value={categoryFilter}
                    onValueChange={setCategoryFilter}
                  >
                    <SelectTrigger className="w-full border-0 bg-transparent shadow-none focus:ring-0 h-10">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {categories.length > 0 && (
                <div className="hidden sm:block w-px h-6 bg-border/60 mx-1" />
              )}

              {/* Search */}
              <div className="relative flex-1 flex items-center">
                <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or keyword"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-0 bg-transparent shadow-none focus-visible:ring-0 h-10"
                />
              </div>

              {/* Reset filters */}
              {hasActiveFilters && (
                <>
                  <div className="hidden sm:block w-px h-6 bg-border/60 mx-1" />
                  <Button
                    variant="ghost"
                    onClick={resetFilters}
                    className="shrink-0 h-10 px-4 hover:bg-muted/60"
                  >
                    Reset Filters
                    <RotateCcw className="w-4 h-4 ml-2" />
                  </Button>
                </>
              )}
            </div>
          )}

          {/* Communities Grid */}
          {communities.length === 0 ? (
            <div className="text-center py-16">
              <Users className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
              <p className="text-muted-foreground text-lg">
                No communities available at the moment.
              </p>
              <p className="text-muted-foreground text-sm mt-2">
                Check back later for campus organizations and groups.
              </p>
            </div>
          ) : filteredCommunities.length === 0 ? (
            <div className="text-center py-16">
              <Search className="w-12 h-12 mx-auto text-muted-foreground/50 mb-4" />
              <p className="text-muted-foreground text-lg">
                No communities match your search.
              </p>
              <Button
                variant="link"
                onClick={resetFilters}
                className="mt-2 text-gold"
              >
                Clear filters
              </Button>
            </div>
          ) : (
            <div className="space-y-12">
              {(activeTab === "home" || activeTab === "premier-council") &&
                premierCouncilCommunities.length > 0 && (
                  <div id="premier-council">
                    <h2 className="text-2xl font-bold font-miller mb-6 text-gold">
                      Premier Council
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {premierCouncilCommunities.map((community) => (
                        <CommunityCard
                          key={community.id}
                          community={community}
                        />
                      ))}
                    </div>
                  </div>
                )}

              {(activeTab === "home" ||
                activeTab === "featured-communities" ||
                activeTab === "discover-communities") &&
                featuredCommunities.length > 0 && (
                  <div id="featured-communities">
                    {premierCouncilCommunities.length > 0 && (
                      <h2 className="text-2xl font-bold font-miller mb-6">
                        Featured Communities
                      </h2>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {featuredCommunities.map((community) => (
                        <CommunityCard
                          key={community.id}
                          community={community}
                        />
                      ))}
                    </div>
                  </div>
                )}
            </div>
          )}

          {/* CTA Section */}
          <ContributorCTA
            className="mt-16"
            lineOne="Is Your Community"
            lineTwo="Missing?"
            description="Submit an existing group to be added to the platform, or share your idea for a new community Babcock needs."
            buttonText="Submit Community"
            bgImage={IMAGES.contributor_cta.src}
            href="mailto:babcocktorch@gmail.com?subject=Community Feature Request"
          />
        </div>
      )}
    </main>
  );
};

// ——— Community Card ———

const CommunityCard = ({ community }: { community: Community }) => {
  return (
    <article className="border rounded-xl overflow-hidden flex flex-col h-full bg-card hover:shadow-lg transition-shadow duration-200">
      {/* Cover image — ~60% of card */}
      <Link
        href={PAGES.community(community.slug)}
        className="relative w-full aspect-4/3 bg-muted block"
      >
        {community.bannerURL ? (
          <Image
            src={community.bannerURL}
            alt={community.name}
            fill
            className="object-cover"
          />
        ) : community.logoUrl ? (
          <Image
            src={community.logoUrl}
            alt={community.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-linear-to-br from-gold/20 to-gold/5 flex items-center justify-center">
            <Users className="w-12 h-12 text-gold/40" />
          </div>
        )}

        {/* Logo overlay badge */}
        {community.logoUrl && (
          <div className="absolute top-3 left-3 w-11 h-11 rounded-lg overflow-hidden border-2 border-white shadow-md bg-white">
            <Image
              src={community.logoUrl}
              alt=""
              width={44}
              height={44}
              className="object-cover w-full h-full"
            />
          </div>
        )}
      </Link>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5 gap-2.5">
        {/* Name */}
        <Link href={PAGES.community(community.slug)} className="group">
          <h2
            className={cn(
              miller.className,
              "text-lg font-semibold group-hover:text-gold transition-colors leading-tight",
            )}
          >
            {community.name}
          </h2>
        </Link>

        {/* Tagline / Description */}
        {community.description && (
          <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
            {community.description}
          </p>
        )}

        {/* Category + Member count row */}
        <div className="flex items-center justify-between mt-auto pt-2">
          {community.category && (
            <div className="flex flex-wrap gap-1">
              {community.category
                .split(",")
                .slice(0, 2)
                .map((tag) => (
                  <Badge
                    key={tag.trim()}
                    variant="secondary"
                    className="text-xs font-medium rounded-full px-3"
                  >
                    {tag.trim()}
                  </Badge>
                ))}
              {community.category.split(",").length > 2 && (
                <Badge
                  variant="secondary"
                  className="text-xs font-medium rounded-full px-2"
                >
                  +{community.category.split(",").length - 2}
                </Badge>
              )}
            </div>
          )}

          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Users className="w-4 h-4" />
            <span className="font-medium">
              {community.memberCount != null
                ? community.memberCount.toLocaleString()
                : "—"}
            </span>
          </div>
        </div>
      </div>

      {/* Footer: Contact button */}
      <div className="border-t px-5 py-3">
        {community.contactEmail ? (
          <a
            href={`mailto:${community.contactEmail}?subject=Inquiry about ${community.name}`}
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-center gap-2 w-full text-sm font-medium text-foreground hover:text-gold transition-colors py-1"
          >
            <Mail className="w-3.5 h-3.5" />
            Contact
            <svg
              className="w-3 h-3"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 5L6 8L9 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        ) : (
          <Link
            href={PAGES.community(community.slug)}
            className="flex items-center justify-center gap-2 w-full text-sm font-medium text-foreground hover:text-gold transition-colors py-1"
          >
            <Mail className="w-3.5 h-3.5" />
            Contact
            <svg
              className="w-3 h-3"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 5L6 8L9 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        )}
      </div>
    </article>
  );
};

export default CommunitiesHome;
