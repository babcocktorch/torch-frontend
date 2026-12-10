import { PortableTextBlock } from "next-sanity";
import type {
  MultimediaType,
  OpinionType,
  Section,
} from "../../sanity/schemas/taxonomy";

export type { MultimediaType, OpinionType, Section };

export type AuthorType = {
  _id: string;
  name: string;
  slug: string;
  image?: any;
  bio?: PortableTextBlock[];
  role?: string;
};

export type ImageCredit = {
  name: string;
  slug?: string;
};

/** A Sanity image with its caption and credit resolved. */
export type CreditedImage = {
  asset?: { _ref: string };
  alt?: string;
  caption?: string;
  credit?: ImageCredit | null;
  creditName?: string;
  wide?: boolean;
  [key: string]: unknown;
};

export type PostAuthor = {
  _id?: string;
  name: string;
  slug?: string;
  image?: any;
  role?: string;
};

export type PhotoEssayBlock =
  | { _type: "photoBlock"; _key: string; layout: string; image: CreditedImage }
  | {
      _type: "photoPair";
      _key: string;
      alignment: string;
      first: CreditedImage;
      second: CreditedImage;
    }
  | PortableTextBlock;

export type PostType = {
  _id: string;
  title: string;
  slug: string;
  mainImage?: CreditedImage;
  description: string;
  date: string;
  /** Last edit in the studio; the sitemap's lastmod and dateModified. */
  updatedAt?: string;
  isPublished: boolean;
  /** In the featured column beside articles. */
  featuredColumn: boolean;
  /** The lead opinion on the Opinions page. */
  featuredOpinion: boolean;
  /** Kept off the homepage by one of its tags. */
  offHomepage?: boolean;
  /** One to three sentences identifying an outside writer, under the byline. */
  contributorNote?: PortableTextBlock[] | null;
  section: Section;
  opinionType?: OpinionType;
  multimediaType?: MultimediaType;
  headerStyle?: "standard" | "overlay";
  /** Banner header with centred headline and drop cap. */
  featureHeader?: boolean | null;
  /** Arts review credits under the headline. */
  dek?: string | null;
  videoUrl?: string;
  sponsor?: string;
  sponsorUrl?: string;
  communitySlug?: string;
  communityName?: string;
  isSimulation?: boolean;
  authors: PostAuthor[];
  roleOverrides?: { authorId: string; role: string }[] | null;
  categories?: {
    title: string;
    slug?: string;
  }[] | null;
  body?: PortableTextBlock[];
  photoEssay?: PhotoEssayBlock[];
  readCount?: number;
};

export type PostProps = {
  post: PostType;
};

export type SharePostProps = {
  title: string;
  url: string;
  description?: string;
  isSimulation?: boolean;
  /** Prefix for shared text, e.g. "From Our Advertiser:" on sponsored posts. */
  prefix?: string;
};

export type ComingSoonProps = {
  title?: string;
  description?: string;
  showReturnButton?: boolean;
};

export type OpinionAuthor = {
  name: string;
  slug: string | null;
  opinionCount: number;
};

// Admin types
export type AdminUser = {
  id: string;
  email: string;
  name: string;
};

export type AdminArticle = {
  id: string;
  sanityId: string;
  title: string;
  slug: string;
  author: string;
  type: string;
  visibility: "public" | "private";
  lastSyncedAt: string;
  createdAt?: string;
};

export type AuthResponse = {
  success: boolean;
  data: {
    token: string;
    admin: AdminUser;
  };
};

export type ApiResponse<T> = {
  success: boolean;
  data: T;
};

export type SyncResult = {
  message: string;
  created: number;
  updated: number;
  total: number;
};

// Community types
export type Community = {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  logoUrl?: string | null;
  bannerURL?: string | null;
  contactEmail?: string | null;
  category?: string | null;
  memberCount: number;
  openToJoin: boolean;
  createdAt: string;
  updatedAt?: string;
  _count?: {
    submissions: number;
  };
};

export type SubmissionType = "news" | "event" | "announcement";
export type SubmissionStatus = "pending" | "reviewed" | "rejected";

export type CommunitySubmission = {
  id: string;
  communityId: string;
  authorName: string;
  authorContact: string;
  submissionType: SubmissionType;
  title: string;
  content: string;
  eventDate?: string | null;
  mediaUrls: string[] | string; // Can be array or JSON string from API
  status: SubmissionStatus;
  reviewedAt?: string | null;
  reviewedBy?: string | null;
  createdAt: string;
  community?: {
    id: string;
    name: string;
    slug: string;
    logoUrl?: string | null;
  };
};

// Request types for creating/updating
export type CreateCommunityRequest = {
  name: string;
  slug?: string;
  description?: string;
  logoUrl?: string;
  contactEmail?: string;
  category?: string;
  openToJoin?: boolean;
  bannerURL?: string;
  memberCount?: number;
};

export type UpdateCommunityRequest = {
  name?: string;
  slug?: string;
  description?: string | null;
  logoUrl?: string | null;
  contactEmail?: string | null;
  category?: string | null;
  openToJoin?: boolean;
  bannerURL?: string | null;
  memberCount?: number;
};

export type CreateSubmissionRequest = {
  communityId: string;
  authorName: string;
  authorContact: string;
  submissionType: SubmissionType;
  title: string;
  content: string;
  eventDate?: string;
  mediaUrls?: string[];
};

// Masthead types
export type MastheadGuard = {
  _id: string;
  title: string;
  slug: string;
  label: string;
  administration: string;
  tenure: string;
  editorNote?: string;
  editorImage?: any;
  order: number;
};

export type MastheadMember = {
  _id: string;
  name: string;
  position: string;
  image?: any;
  board: string;
  guard: string; // guard slug
  order: number;
  graduationYear?: string;
  quote?: string;
  xUrl?: string;
  linkedinUrl?: string;
};
