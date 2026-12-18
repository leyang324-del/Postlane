import type { PlatformVariant, PostStatus, ScheduledPost } from "@/lib/types";

export function postPrimaryCaption(post: ScheduledPost): string {
  return post.variants[0]?.caption ?? "";
}

export function postPlatforms(post: ScheduledPost) {
  return post.variants.map((v) => v.platform);
}

export function postEarliestSchedule(post: ScheduledPost): string {
  const times = post.variants.map((v) => new Date(v.scheduledAt).getTime());
  return new Date(Math.min(...times)).toISOString();
}

export function postOverallStatus(post: ScheduledPost): PostStatus {
  const statuses = post.variants.map((v) => v.status);
  if (statuses.every((s) => s === "published")) return "published";
  if (statuses.every((s) => s === "draft")) return "draft";
  if (statuses.some((s) => s === "failed")) return "failed";
  if (statuses.some((s) => s === "scheduled" || s === "published"))
    return "scheduled";
  return "draft";
}

export function flattenVariants(
  posts: ScheduledPost[],
): Array<PlatformVariant & { postId: string; mediaLabel?: string }> {
  return posts.flatMap((post) =>
    post.variants.map((v) => ({
      ...v,
      postId: post.id,
      mediaLabel: post.mediaLabel,
    })),
  );
}
