export type Platform =
  | "instagram"
  | "facebook"
  | "linkedin"
  | "tiktok"
  | "youtube"
  | "x"
  | "threads"
  | "pinterest"
  | "whatsapp"
  | "telegram"
  | "google_business";

export type PostStatus = "draft" | "scheduled" | "published" | "failed";

export type CampaignStatus = "draft" | "running" | "completed" | "paused";

export type InboxChannel = "comment" | "dm" | "mention" | "review";

export interface Brand {
  id: string;
  name: string;
  handle: string;
  color: string;
  platforms: Platform[];
  followers: number;
}

/** One scheduled/published unit for a single network. */
export interface PlatformVariant {
  platform: Platform;
  caption: string;
  scheduledAt: string;
  status: PostStatus;
  publishedAt?: string;
  publishMode?: "sample" | "live";
}

export interface ScheduledPost {
  id: string;
  brandId: string;
  mediaLabel?: string;
  firstComment?: string;
  variants: PlatformVariant[];
  createdAt: string;
}

export interface InboxItem {
  id: string;
  brandId: string;
  platform: Platform;
  channel: InboxChannel;
  author: string;
  preview: string;
  receivedAt: string;
  unread: boolean;
  replied: boolean;
}

export interface Competitor {
  id: string;
  brandId: string;
  name: string;
  handle: string;
  platform: Platform;
  followers: number;
  engagementRate: number;
  postsPerWeek: number;
}

export interface AnalyticsPoint {
  date: string;
  reach: number;
  engagement: number;
  followers: number;
}

export interface CampaignPost {
  id: string;
  platform: Platform;
  caption: string;
  scheduledAt: string;
  status: PostStatus;
  publishedAt?: string;
}

export interface CampaignReportMetrics {
  impressions: number;
  engagements: number;
  clicks: number;
  postsPublished: number;
  postsFailed: number;
}

export interface Campaign {
  id: string;
  brandId: string;
  name: string;
  goal: string;
  platforms: Platform[];
  status: CampaignStatus;
  startAt: string;
  endAt: string;
  posts: CampaignPost[];
  metrics?: CampaignReportMetrics;
  completedAt?: string;
}

export interface AppState {
  brands: Brand[];
  activeBrandId: string;
  posts: ScheduledPost[];
  inbox: InboxItem[];
  competitors: Competitor[];
  campaigns: Campaign[];
  analyticsByBrand: Record<string, AnalyticsPoint[]>;
}
