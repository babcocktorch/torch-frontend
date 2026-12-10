import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export const BASE_URL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : "https://www.babcocktorch.com";

export const BACKEND_BASE_URL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:3002"
    : "https://api.babcocktorch.com";

export const THEME_KEY = "the-babcock-torch-theme";

const logo = (src: string, width = 100, height = 100) => ({ src, width, height });

export const IMAGES = {
  logos: {
    osgard_white: logo("/logos/torch_logotype_osgard_stencil_white_horizontal.svg"),
    osgard_gold: logo("/logos/torch_logotype_osgard_stencil_gold_horizontal.svg"),
    logo_white: logo("/logos/torch_white.svg"),
    logo_gold: logo("/logos/torch_gold.svg"),
    logo: logo("/logos/logo.png", 3290, 3290),
  },
  /** The gold torch mark used on section banners and the subscribe box. */
  torch_motif: logo("/images/torch-motif.svg", 772, 836),
  contributor_cta: logo("/images/contributor_cta.webp", 3264, 2448),
  contributor_cta_opinions: logo("/images/contributor_cta_2.webp", 4032, 3024),
  bimun_logo: logo("/images/bimun_logo.jpg", 600, 480),
};

export const OPINION_TYPE_PATHS = {
  editorial: "editorials",
  "op-ed": "op-eds",
  letter: "letters",
} as const;

export const PAGES = {
  home: "/",
  news: "/news",
  opinions: "/opinions",
  opinionType: (type: keyof typeof OPINION_TYPE_PATHS) =>
    `/opinions/${OPINION_TYPE_PATHS[type]}`,
  opinionsAbout: "/opinions/about",
  arts: "/arts",
  communities: "/communities",
  community: (slug: string) => `/communities/${encodeURIComponent(slug)}`,
  blogs: "/blogs",
  multimedia: "/multimedia",
  streaming: "/streaming",
  masthead: "/masthead",
  sponsored: "/sponsored",
  subscribe: "/subscribe",
  policy: "/policy",
  top_stories: "/top-stories",
  ask_the_torch_ai: "/ask-the-torch-ai",
  vendors: "/vendors",
  donate: "/donate",
  archive: "/archive",
  archiveYear: (year: string | number) => `/archive/${year}`,
  /** day is "2026-01-02". */
  archiveDay: (day: string) => `/archive/${day.slice(0, 4)}/${day.slice(5)}`,
  search: (query?: string) =>
    "/search" + (query ? `?q=${encodeURIComponent(query)}` : ""),
  tag: (slug: string) => `/tags/${slug}`,
  post: (slug: string) => `/p/${slug}`,
  sponsoredPost: (slug: string) => `/sponsored/${slug}`,
  video: (slug: string) => `/video/${slug}`,
  image: (slug: string) => `/image/${slug}`,
  author: (slug: string) => `/author/${slug}`,
};

/** The Business Board's own site, a separate project. /business redirects there. */
export const BUSINESS_URL = "https://business.babcocktorch.com";
export const ADVERTISE_URL = `${BUSINESS_URL}/advertise`;

/**
 * The Paystack Payment Page for donations. Created in the Paystack
 * dashboard; until it exists the donate page offers email instead.
 */
export const DONATE_URL = process.env.NEXT_PUBLIC_DONATE_URL || "";

export const CREDENTIALS = {
  sanity_project_id: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "",
  sanity_dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "",

  clickup_api_token: process.env.CLICKUP_API_TOKEN || "",
  clickup_list_id: process.env.CLICKUP_LIST_ID || "",

  weather_api_key: process.env.WEATHER_API_KEY || "",

  resend_api_key: process.env.RESEND_API_KEY || "",

  qstash_url: process.env.QSTASH_URL || "",
  qstash_token: process.env.QSTASH_TOKEN || "",
  qstash_current_signing_key: process.env.QSTASH_CURRENT_SIGNING_KEY!,
  qstash_next_signing_key: process.env.QSTASH_NEXT_SIGNING_KEY!,
};

/** The navigation bar, in order. Arts sits directly after Opinions. */
export const NAV_BAR = [
  { name: "News", href: PAGES.news },
  { name: "Opinions", href: PAGES.opinions },
  { name: "Arts", href: PAGES.arts },
  { name: "Communities", href: PAGES.communities },
  { name: "Blogs", href: PAGES.blogs },
  { name: "Multimedia", href: PAGES.multimedia },
  { name: "Masthead", href: PAGES.masthead },
];

/**
 * Sections reached from the nav menu only. Streaming is idle most of the
 * time; move it into NAV_BAR while a broadcast period is running.
 */
export const NAV_MENU_SECTIONS = [
  { name: "Streaming", href: PAGES.streaming },
  { name: "Sponsored", href: PAGES.sponsored },
];

export const API_ROUTES = {
  submit_idea: "/api/submit-idea",
  weather: "/api/weather",
  torch_ai: "/api/torch-ai",
};

export const ADMIN_PAGES = {
  login: "/admin/login",
  setup: "/admin/setup",
  dashboard: "/admin",
  articles: "/admin/articles",
  communities: "/admin/communities",
  submissions: "/admin/submissions",
};

export const BACKEND_API_ROUTES = {
  // Auth endpoints
  auth: {
    setup: "/api/v2/admin/auth/setup",
    login: "/api/v2/admin/auth/login",
    me: "/api/v2/admin/auth/me",
    logout: "/api/v2/admin/auth/logout",
  },
  admin: {
    syncArticles: "/api/v2/admin/articles/sync",
    articles: "/api/v2/admin/articles",
    articleVisibility: (id: string) =>
      `/api/v2/admin/articles/${id}/visibility`,
    // Community management
    communities: "/api/v2/admin/communities",
    community: (id: string) => `/api/v2/admin/communities/${id}`,
    // Submission management
    submissions: "/api/v2/admin/submissions",
    submission: (id: string) => `/api/v2/admin/submissions/${id}`,
    submissionStatus: (id: string) => `/api/v2/admin/submissions/${id}/status`,
  },
  // Public article endpoints
  public: {
    articles: "/api/v2/articles",
    articlesSort: "/api/v2/articles/sort",
    article: (slug: string) => `/api/v2/articles/${slug}`,
    trackRead: (slug: string) => `/api/v2/reads/${slug}/read`,
    // Public community endpoints
    communities: "/api/v2/communities",
    community: (slug: string) => `/api/v2/communities/${slug}`,
  },
  // Public submission endpoint
  submissions: {
    community: "/api/v2/submissions/community",
  },
};

export const SOCIAL_MEDIA = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61583489604023",
    icon: FaFacebook,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/babcocktorch",
    icon: FaInstagram,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/company/the-babcock-torch",
    icon: FaLinkedin,
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@babcocktorch",
    icon: FaTiktok,
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@babcocktorch",
    icon: FaYoutube,
  },
  {
    name: "X",
    url: "https://x.com/babcocktorch",
    icon: FaXTwitter,
  },
];

// Torch AI Chat Configuration
export const TORCH_AI = {
  endpoint: "https://santacl-bkg.hf.space/chat",
  default_profile: {
    name: "Torch AI User",
    level: "Guest",
    program: "General",
    hall: "N/A",
  },
  default_persona: "default" as const,
};
