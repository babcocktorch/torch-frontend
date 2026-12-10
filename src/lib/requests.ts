import { groq } from "next-sanity";
import {
  API_ROUTES,
  BACKEND_API_ROUTES,
  BACKEND_BASE_URL,
  BASE_URL,
} from "./constants";
import { POLICY_MARKDOWN } from "./policy-content";
import { sanityClient } from "./sanity.client";
import {
  AuthorType,
  Community,
  CommunitySubmission,
  CreateSubmissionRequest,
  MastheadGuard,
  MastheadMember,
  OpinionAuthor,
  OpinionType,
  PostType,
  Section,
} from "./types";
import type { PromoPlacement, RailModuleId } from "../../sanity/schemas/taxonomy";

export const submitIdea = async (details: FormData) => {
  try {
    const response = await fetch(BASE_URL + API_ROUTES.submit_idea, {
      method: "POST",
      body: details,
    });

    if (!response.ok) {
      throw new Error("Failed to submit idea. Please try again.");
    }

    return { data: await response.json() };
  } catch (error) {
    console.error(error);
    return { error: "Failed to submit idea. Please try again." };
  }
};

// ============================================
// Posts
// ============================================

/**
 * Section for a post. Posts created before the section field existed fall
 * back to their legacy article type or Blogs tag until they are migrated.
 */
const SECTION_EXPR = `coalesce(section, select(
  articleType == "Opinion" => "opinions",
  articleType == "Impact Story" => "communities",
  "blogs" in categories[]->slug.current => "blogs",
  "news"
))`;

const CREDIT = `"credit": credit->{ "name": coalesce(displayName, name), "slug": slug.current }`;

const POST_FIELDS = `
  _id,
  title,
  "slug": slug.current,
  description,
  date,
  "updatedAt": _updatedAt,
  isPublished,
  // Two flags that used to be one "featured" box. Posts not yet migrated
  // fall back to it: an opinion's box meant the Opinions lead, any other
  // post's meant the featured column.
  "featuredColumn": coalesce(featuredColumn, featured == true && ${SECTION_EXPR} != "opinions"),
  "featuredOpinion": coalesce(featuredOpinion, featured == true && ${SECTION_EXPR} == "opinions"),
  // A tag marked "Keep off the homepage" drops the post from it, unless
  // the post says "Show on homepage anyway".
  "offHomepage": showOnHomepageAnyway != true && count(categories[@->keepOffHomepage == true]) > 0,
  contributorNote,
  "section": ${SECTION_EXPR},
  "opinionType": coalesce(opinionType, select(articleType == "Opinion" => "op-ed")),
  multimediaType,
  headerStyle,
  featureHeader,
  dek,
  videoUrl,
  sponsor,
  sponsorUrl,
  communitySlug,
  communityName,
  "isSimulation": coalesce(isSimulation, "bimun26-ipc" in categories[]->slug.current),
  mainImage{ ..., ${CREDIT} },
  "categories": categories[]->{ title, "slug": slug.current },
  "authors": authors[]->{ _id, "name": coalesce(displayName, name), "slug": slug.current, image, role },
  "roleOverrides": authorRoles[]{ "authorId": author._ref, role }
`;

const FULL_POST_FIELDS = `
  ${POST_FIELDS},
  body[]{ ..., _type == "image" => { ..., ${CREDIT} } },
  photoEssay[]{
    ...,
    _type == "photoBlock" => { ..., image{ ..., ${CREDIT} } },
    _type == "photoPair" => {
      ...,
      first{ ..., ${CREDIT} },
      second{ ..., ${CREDIT} }
    }
  }
`;

type BackendInfo = {
  /** False when the backend could not be reached. */
  ok: boolean;
  publicSlugs: Set<string>;
  /** Reads per slug over the trailing seven days. */
  readCounts: Map<string, number>;
};

const EMPTY_BACKEND_INFO: BackendInfo = {
  ok: false,
  publicSlugs: new Set(),
  readCounts: new Map(),
};

/**
 * Visibility and read counts from the backend. Editorial picks live in the
 * studio (featured, Editors' Choice), not here. Cached for
 * a couple of minutes so Most Read is not recomputed on every request.
 */
const getBackendInfo = async (): Promise<BackendInfo> => {
  try {
    const response = await fetch(
      BACKEND_BASE_URL + BACKEND_API_ROUTES.public.articlesSort,
      { next: { revalidate: 120 } },
    );

    if (!response.ok) {
      console.error("Failed to fetch backend articles");
      return EMPTY_BACKEND_INFO;
    }

    const data = await response.json();
    const articles = (data.data?.articles as any[]) || [];

    return {
      ok: true,
      publicSlugs: new Set(articles.map((a) => a.slug as string)),
      readCounts: new Map(
        articles.map((a) => [a.slug as string, (a.readCount as number) || 0]),
      ),
    };
  } catch (error) {
    console.error("Failed to fetch backend articles:", error);
    return EMPTY_BACKEND_INFO;
  }
};

/**
 * Published posts matching a GROQ filter that are also public in the
 * backend, newest first.
 */
const fetchPublicPosts = async (
  filter: string,
  params: Record<string, unknown> = {},
): Promise<{ posts: PostType[]; info: BackendInfo }> => {
  const query = groq`*[_type == "Post" && isPublished == true && ${filter}] | order(date desc) { ${POST_FIELDS} }`;

  try {
    const [posts, info] = await Promise.all([
      sanityClient.fetch<PostType[]>(query, params),
      getBackendInfo(),
    ]);

    return {
      posts: posts.filter((post) => info.publicSlugs.has(post.slug)),
      info,
    };
  } catch (error) {
    console.error("Failed to fetch posts:", error);
    return { posts: [], info: EMPTY_BACKEND_INFO };
  }
};

const NOT_SPONSORED = `${SECTION_EXPR} != "sponsored"`;

/**
 * The five most-read posts over the last week. Empty when the counter is
 * unavailable or nothing has been read, so callers hide the module rather
 * than show a stale or empty list.
 */
const mostRead = (posts: PostType[], info: BackendInfo, limit = 5) => {
  if (!info.ok) return [];

  return posts
    .filter((post) => post.section !== "sponsored")
    .map((post) => ({ ...post, readCount: info.readCounts.get(post.slug) ?? 0 }))
    .filter((post) => post.readCount > 0)
    .sort((a, b) => b.readCount - a.readCount)
    .slice(0, limit);
};

export const isArticlePublic = async (slug: string): Promise<boolean> => {
  try {
    const response = await fetch(
      BACKEND_BASE_URL + BACKEND_API_ROUTES.public.article(slug),
      { next: { revalidate: 60 } },
    );
    return response.ok;
  } catch (error) {
    console.error("Failed to check article visibility:", error);
    return false;
  }
};

/** The homepage rail's modules in studio order, or the default order. */
const DEFAULT_RAIL: RailModuleId[] = ["opinions", "mostRead", "blog", "haveAnOpinion"];

const getRailOrder = async (): Promise<RailModuleId[]> => {
  const modules = await sanityClient
    .fetch<RailModuleId[] | null>(groq`*[_id == "railModules"][0].modules`)
    .catch(() => null);
  return modules?.length ? modules : DEFAULT_RAIL;
};

/** The newest sponsored posts, for the homepage block. Six at most. */
const getLatestSponsored = async (limit = 6) =>
  (await fetchPublicPosts(`${SECTION_EXPR} == "sponsored"`)).posts.slice(0, limit);

/**
 * Everything the homepage needs: sections, sponsored, rail, Most Read and
 * the promos for the slots between rows. Posts kept off the homepage by
 * their tag are left out of every block here; they stay live everywhere
 * else. Most Read is a measurement, so it counts them.
 */
export const getHomepage = async () => {
  const [{ posts, info }, sponsored, rail, promos] = await Promise.all([
    fetchPublicPosts(NOT_SPONSORED),
    getLatestSponsored(),
    getRailOrder(),
    getPromos("homepage"),
  ]);
  const feed = posts.filter((post) => !post.offHomepage);
  const inSection = (section: Section) => feed.filter((post) => post.section === section);

  return {
    news: inSection("news"),
    opinions: inSection("opinions"),
    arts: inSection("arts"),
    blogs: inSection("blogs"),
    // No Sports section yet: the block reads the "sports" tag and stays
    // hidden until something carries it.
    sports: feed.filter((post) => post.categories?.some((c) => c.slug === "sports")),
    sponsored: sponsored.filter((post) => !post.offHomepage),
    rail,
    mostRead: mostRead(posts, info),
    // The first homepage promo runs in the top slot; the rest go between rows.
    promos: promos.slice(1),
  };
};

/** The site-wide MOST READ ARTICLES list, for section and tag pages. */
export const getMostRead = async () => {
  const { posts, info } = await fetchPublicPosts(NOT_SPONSORED);
  return mostRead(posts, info);
};

/**
 * The block after an article: more from its section (not the article
 * itself) and the site-wide Most Read.
 */
export const getArticleEnd = async (post: Pick<PostType, "slug" | "section">) => {
  const { posts, info } = await fetchPublicPosts(NOT_SPONSORED);
  return {
    more: posts
      .filter((p) => p.section === post.section && p.slug !== post.slug)
      .slice(0, 6),
    mostRead: mostRead(posts, info),
  };
};

/** Posts in one section, optionally narrowed to a tag. */
export const getSectionPosts = async (
  section: Section,
  tagSlug?: string,
): Promise<PostType[]> => {
  const tagFilter = tagSlug ? ` && $tagSlug in categories[]->slug.current` : "";
  const { posts } = await fetchPublicPosts(
    `${SECTION_EXPR} == $section${tagFilter}`,
    { section, tagSlug },
  );
  return posts;
};

export const getOpinionsPage = async () => {
  const [{ posts: opinions }, editorsChoiceSlugs] = await Promise.all([
    fetchPublicPosts(`${SECTION_EXPR} == "opinions"`),
    sanityClient
      .fetch<string[] | null>(
        groq`*[_id == "editorsChoice"][0].picks[]->slug.current`,
      )
      .catch(() => null),
  ]);

  const bySlug = new Map(opinions.map((o) => [o.slug, o]));
  const editorsChoice = (editorsChoiceSlugs ?? [])
    .map((slug) => bySlug.get(slug))
    .filter((o): o is PostType => !!o)
    .slice(0, 5);

  return {
    opinions,
    // "Feature on the Opinions page" picks the lead; otherwise the newest.
    featured: opinions.find((o) => o.featuredOpinion) ?? opinions[0] ?? null,
    editorsChoice,
    authors: getOpinionAuthors(opinions),
  };
};

export const getOpinionsByType = async (type: OpinionType) => {
  const { posts } = await fetchPublicPosts(`${SECTION_EXPR} == "opinions"`);
  return posts.filter((post) => (post.opinionType ?? "op-ed") === type);
};

/** Featured posts for the article sidebar. Never includes sponsored work. */
export const getFeaturedPosts = async (excludeSlug: string) => {
  const { posts } = await fetchPublicPosts(
    `coalesce(featuredColumn, featured == true && ${SECTION_EXPR} != "opinions") == true && slug.current != $excludeSlug && ${NOT_SPONSORED}`,
    { excludeSlug },
  );
  return posts;
};

/** Posts in the Communities section. */
export const getCommunityPosts = async () => getSectionPosts("communities");

/** Everything written about one community, whatever its section. */
export const getPostsAboutCommunity = async (communitySlug: string) => {
  const { posts } = await fetchPublicPosts(
    `communitySlug == $communitySlug && ${NOT_SPONSORED}`,
    { communitySlug },
  );
  return posts;
};

/** Every public post, sponsored included, for the sitemap. */
export const getAllPublicPosts = async () =>
  (await fetchPublicPosts("true")).posts;

export const searchPosts = async (searchTerm: string): Promise<PostType[]> => {
  if (!searchTerm.trim()) return [];

  const { posts } = await fetchPublicPosts(
    `(title match $searchTerm || description match $searchTerm)`,
    { searchTerm: `*${searchTerm}*` },
  );
  return posts;
};

export const getPostsByTag = async (tagSlug: string): Promise<PostType[]> => {
  const { posts } = await fetchPublicPosts(
    `$tagSlug in categories[]->slug.current && ${NOT_SPONSORED}`,
    { tagSlug },
  );
  return posts;
};

export const getTag = async (tagSlug: string) =>
  sanityClient
    .fetch<{ title: string; description?: string } | null>(
      groq`*[_type == "Category" && slug.current == $tagSlug][0]{ title, description }`,
      { tagSlug },
    )
    .catch(() => null);

/** A single published post with its full body. */
export const getPost = async (slug: string): Promise<PostType | null> => {
  try {
    return await sanityClient.fetch<PostType | null>(
      groq`*[_type == "Post" && isPublished == true && slug.current == $slug][0] { ${FULL_POST_FIELDS} }`,
      { slug },
    );
  } catch (error) {
    console.error(`Failed to fetch post ${slug}:`, error);
    return null;
  }
};

export const getAuthor = async (slug: string) => {
  try {
    return await sanityClient.fetch<AuthorType | null>(
      groq`*[_type == "Author" && slug.current == $slug][0] {
        _id, "name": coalesce(displayName, name), "slug": slug.current, image, bio, role
      }`,
      { slug },
    );
  } catch (error) {
    console.error("Failed to fetch author:", error);
    return null;
  }
};

/** An author's posts. Sponsored work carries no newsroom byline. */
export const getAuthorPosts = async (authorSlug: string) => {
  const { posts } = await fetchPublicPosts(
    `$authorSlug in authors[]->slug.current && ${NOT_SPONSORED}`,
    { authorSlug },
  );
  return posts;
};

/** Posts whose main photograph is credited to this author. */
export const getAuthorMedia = async (authorId: string) => {
  const { posts } = await fetchPublicPosts(
    `mainImage.credit._ref == $authorId && ${NOT_SPONSORED}`,
    { authorId },
  );
  return posts;
};

/** The tags given their own block on the Arts page, two at most. */
/** Every tag slug in the studio, for links that should appear only once their tag exists. */
export const getTagSlugs = async () =>
  sanityClient
    .fetch<string[]>(
      groq`*[_type == "Category" && defined(slug.current)].slug.current`,
      {},
      { next: { revalidate: 300 } },
    )
    .catch(() => [] as string[]);

export const getArtsBlockTags = async () =>
  (
    await sanityClient
      .fetch<{ title: string; slug: string }[]>(
        groq`*[_type == "Category" && artsBlock == true] | order(title asc) { title, "slug": slug.current }`,
      )
      .catch(() => [])
  ).slice(0, 2);

/** The active promo for a placement, inside its dates, or null. */
export type Promo = {
  name: string;
  alt: string;
  url: string;
  image: { asset?: { _ref: string } };
};

/** Running promos for a placement, most recently edited first. */
export const getPromos = async (placement: PromoPlacement) =>
  sanityClient
    .fetch<Promo[]>(
      groq`*[_type == "promo" && active == true && placement == $placement
        && (!defined(startDate) || startDate <= now())
        && (!defined(endDate) || endDate >= now())
      ] | order(_updatedAt desc){ name, alt, url, image }`,
      { placement },
      { next: { revalidate: 300 } },
    )
    .catch(() => [] as Promo[]);

export const getPromo = async (placement: PromoPlacement) =>
  (await getPromos(placement))[0] ?? null;

// ============================================
// Archive
// ============================================

const ARCHIVE_TIME_ZONE = "Africa/Lagos";

/** "2026-01-02" in Lagos time, the day a piece counts as published. */
export const archiveDay = (date: string) =>
  new Date(date).toLocaleDateString("en-CA", { timeZone: ARCHIVE_TIME_ZONE });

/** Every public newsroom post, grouped by publication day, newest first. */
export const getArchive = async () => {
  const { posts } = await fetchPublicPosts(NOT_SPONSORED);
  const days = new Map<string, PostType[]>();
  for (const post of posts) {
    const day = archiveDay(post.date);
    days.set(day, [...(days.get(day) ?? []), post]);
  }
  return days;
};

/** Opinion writers ranked by how many pieces they have published. */
const getOpinionAuthors = (opinions: PostType[]): OpinionAuthor[] => {
  const authorMap = new Map<string, OpinionAuthor>();

  for (const opinion of opinions) {
    for (const author of opinion.authors ?? []) {
      const existing = authorMap.get(author.name);
      if (existing) {
        existing.opinionCount += 1;
      } else {
        authorMap.set(author.name, {
          name: author.name,
          slug: author.slug || null,
          opinionCount: 1,
        });
      }
    }
  }

  return Array.from(authorMap.values()).sort(
    (a, b) => b.opinionCount - a.opinionCount,
  );
};

/** The policy page text from Sanity, or the original text until it exists. */
export const getPolicyMarkdown = async () => {
  try {
    const body = await sanityClient.fetch<string | null>(
      groq`*[_id == "policyPage"][0].body`,
    );
    return body || POLICY_MARKDOWN;
  } catch {
    return POLICY_MARKDOWN;
  }
};

export const getWeather = async () => {
  try {
    const response = await fetch(BASE_URL + API_ROUTES.weather);

    if (!response.ok) {
      return { temp: 0, condition: "" };
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Failed to fetch weather:", error);

    return { temp: 0, condition: "" };
  }
};

// Torch AI Chat (legacy JSON body from older deployments)
export interface TorchAIAPIResponse {
  response: string;
  tool_used: string;
  vibe: string;
}

export type TorchAIPersona = "default" | "authoritative";

export type TorchAISseEvent =
  | { type: "thinking"; text: string }
  | { type: "thought_end" }
  | { type: "content"; text: string };

export interface StreamTorchAIMessageParams {
  message: string;
  webSearch: boolean;
  /** Skips extended reasoning for speed; less precise answers. Sent as `fast_mode`. */
  fastMode: boolean;
  persona: TorchAIPersona;
  signal?: AbortSignal;
  onEvent: (event: TorchAISseEvent) => void;
}

async function parseTorchAISseStream(
  response: Response,
  onEvent: (event: TorchAISseEvent) => void,
): Promise<void> {
  const reader = response.body?.getReader();
  if (!reader) return;

  const decoder = new TextDecoder();
  let buffer = "";

  const handleLine = (raw: string) => {
    const line = raw.replace(/\r$/, "");
    if (!line.startsWith("data: ")) return;
    const payload = line.slice(6).trim();
    if (!payload || payload === "[DONE]") return;
    try {
      const data = JSON.parse(payload) as { type?: string; text?: string };
      const t = data.type;
      if (t === "thinking") {
        onEvent({ type: "thinking", text: data.text ?? "" });
      } else if (t === "thought_end") {
        onEvent({ type: "thought_end" });
      } else if (t === "content") {
        onEvent({ type: "content", text: data.text ?? "" });
      }
    } catch {
      // ignore malformed SSE payloads
    }
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      handleLine(line);
    }
  }

  if (buffer.trim()) {
    for (const line of buffer.split("\n")) {
      handleLine(line);
    }
  }
}

async function readTorchAiError(response: Response): Promise<string> {
  try {
    const text = await response.text();
    const parsed = JSON.parse(text) as {
      detail?: Array<{ msg?: string }>;
      message?: string;
    };
    if (Array.isArray(parsed.detail) && parsed.detail[0]?.msg) {
      return parsed.detail[0].msg;
    }
    if (parsed.message) return parsed.message;
    return text || "Request failed.";
  } catch {
    return "Failed to get response. Please try again.";
  }
}

/**
 * Streams Torch AI chat via the local `/api/torch-ai` proxy, which derives
 * a stable user_id from the caller's IP. Handles SSE (`text/event-stream`)
 * or falls back to a single JSON body for legacy backends.
 */
export async function streamTorchAIMessage(
  params: StreamTorchAIMessageParams,
): Promise<{ error?: string }> {
  const { message, webSearch, fastMode, persona, signal, onEvent } = params;

  try {
    const response = await fetch(API_ROUTES.torch_ai, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        web_search: webSearch,
        fast_mode: fastMode,
        persona,
      }),
      signal,
    });

    if (!response.ok) {
      if (response.status === 422) {
        const err = await readTorchAiError(response);
        return { error: err };
      }
      return { error: "Failed to get response. Please try again." };
    }

    const contentType = response.headers.get("content-type") ?? "";

    if (contentType.includes("application/json")) {
      const text = await response.text();
      const data = JSON.parse(text) as TorchAIAPIResponse;
      if (data.response) {
        onEvent({ type: "content", text: data.response });
      }
      return {};
    }

    await parseTorchAISseStream(response, onEvent);
    return {};
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      return {};
    }
    console.error("Torch AI chat error:", error);
    return { error: "Failed to connect to Torch AI. Please try again." };
  }
}

// ============================================
// Community Public Functions
// ============================================

/**
 * Get all communities (public - for dropdown selection)
 */
export const getCommunities = async (): Promise<{
  data?: Community[];
  error?: string;
}> => {
  try {
    const response = await fetch(
      BACKEND_BASE_URL + BACKEND_API_ROUTES.public.communities,
      { next: { revalidate: 60 } },
    );

    if (!response.ok) {
      return { error: "Failed to fetch communities" };
    }

    const result = await response.json();
    return { data: result.data?.communities || [] };
  } catch (error) {
    console.error("Failed to fetch communities:", error);
    return { error: "Network error. Please try again." };
  }
};

/**
 * Get a single community by slug (public)
 */
export const getCommunityBySlug = async (
  slug: string,
): Promise<{ data?: Community; error?: string }> => {
  try {
    const response = await fetch(
      BACKEND_BASE_URL + BACKEND_API_ROUTES.public.community(slug),
      { next: { revalidate: 60 } },
    );

    if (!response.ok) {
      if (response.status === 404) {
        return { error: "Community not found" };
      }
      return { error: "Failed to fetch community" };
    }

    const result = await response.json();
    return { data: result.data?.community };
  } catch (error) {
    console.error("Failed to fetch community:", error);
    return { error: "Network error. Please try again." };
  }
};

/**
 * Submit community content (public - no auth required)
 */
export const submitCommunityContent = async (
  submission: CreateSubmissionRequest,
): Promise<{ data?: CommunitySubmission; error?: string }> => {
  try {
    const response = await fetch(
      BACKEND_BASE_URL + BACKEND_API_ROUTES.submissions.community,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submission),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        error: result.message || "Failed to submit content. Please try again.",
      };
    }

    return { data: result.data?.submission };
  } catch (error) {
    console.error("Failed to submit community content:", error);
    return { error: "Network error. Please try again." };
  }
};

// ============================================
// Article Read Tracking
// ============================================

/**
 * Track an article read (fire-and-forget, silent)
 */
export const trackArticleRead = async (slug: string): Promise<void> => {
  try {
    await fetch(BACKEND_BASE_URL + BACKEND_API_ROUTES.public.trackRead(slug), {
      method: "POST",
    });
  } catch {
    // Silently fail — read tracking should never impact UX
  }
};

// ============================================
// Masthead Functions
// ============================================

/**
 * Get all masthead guards (eras/terms) from Sanity
 */
export const getMastheadGuards = async (): Promise<MastheadGuard[]> => {
  const guardsQuery = groq`
  *[_type == "mastheadGuard"] | order(order asc) {
    _id,
    title,
    "slug": slug.current,
    label,
    administration,
    tenure,
    editorNote,
    editorImage,
    order
  }
`;

  try {
    const guards = await sanityClient.fetch(guardsQuery);
    return guards as MastheadGuard[];
  } catch (error) {
    console.error("Failed to fetch masthead guards:", error);
    return [];
  }
};

/**
 * Get all masthead members from Sanity
 */
export const getMastheadMembers = async (): Promise<MastheadMember[]> => {
  const mastheadQuery = groq`
  *[_type == "Masthead"] | order(order asc) {
    _id,
    name,
    position,
    image,
    board,
    "guard": guard->slug.current,
    order,
    graduationYear,
    quote,
    xUrl,
    linkedinUrl
  }
`;

  try {
    const members = await sanityClient.fetch(mastheadQuery);
    return members as MastheadMember[];
  } catch (error) {
    console.error("Failed to fetch masthead members:", error);
    return [];
  }
};
