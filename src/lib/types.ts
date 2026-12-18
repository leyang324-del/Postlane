export type Platform =
  | "instagram"
  | "facebook"
  | "linkedin"
  | "tiktok"
  | "youtube"
  | "x"
  | "google_business";

export type PostStatus = "draft" | "scheduled" | "published" | "failed";

export type InboxChannel = "comment" | "dm" | "mention" | "review";

export interface Brand {
  id: string;
  name: string;
  handle: string;
  color: string;
  platforms: Platform[];
  followers: number;
}

export interface ScheduledPost {
  id: string;
  brandId: string;
  platforms: Platform[];
  caption: string;
  mediaLabel?: string;
  scheduledAt: string;
  status: PostStatus;
  firstComment?: string;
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

export interface AppState {
  brands: Brand[];
  activeBrandId: string;
  posts: ScheduledPost[];
  inbox: InboxItem[];
  competitors: Competitor[];
  analyticsByBrand: Record<string, AnalyticsPoint[]>;
}
