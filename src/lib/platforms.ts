import type { Platform, PostStatus, InboxChannel, CampaignStatus } from "@/lib/types";

export const PLATFORM_LABELS: Record<Platform, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  tiktok: "TikTok",
  youtube: "YouTube",
  x: "X / Twitter",
  threads: "Threads",
  pinterest: "Pinterest",
  whatsapp: "WhatsApp",
  telegram: "Telegram",
  google_business: "Google Business",
};

export const PLATFORM_COLORS: Record<Platform, string> = {
  instagram: "#E1306C",
  facebook: "#1877F2",
  linkedin: "#0A66C2",
  tiktok: "#111111",
  youtube: "#FF0000",
  x: "#0F1419",
  threads: "#101010",
  pinterest: "#E60023",
  whatsapp: "#25D366",
  telegram: "#229ED9",
  google_business: "#34A853",
};

export const STATUS_LABELS: Record<PostStatus, string> = {
  draft: "Draft",
  scheduled: "Scheduled",
  published: "Published",
  failed: "Failed",
};

export const CAMPAIGN_STATUS_LABELS: Record<CampaignStatus, string> = {
  draft: "Draft",
  running: "Running",
  completed: "Completed",
  paused: "Paused",
};

export const CHANNEL_LABELS: Record<InboxChannel, string> = {
  comment: "Comment",
  dm: "DM",
  mention: "Mention",
  review: "Review",
};

export const ALL_PLATFORMS: Platform[] = [
  "instagram",
  "facebook",
  "linkedin",
  "tiktok",
  "youtube",
  "x",
  "threads",
  "pinterest",
  "whatsapp",
  "telegram",
  "google_business",
];

export function formatCompact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

export function formatDateTime(iso: string): string {
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function formatDay(iso: string): string {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(new Date(iso));
}

export function platformCharLimit(platform: Platform): number | null {
  switch (platform) {
    case "x":
      return 280;
    case "threads":
      return 500;
    case "linkedin":
      return 3000;
    case "whatsapp":
    case "telegram":
      return 4096;
    default:
      return null;
  }
}
