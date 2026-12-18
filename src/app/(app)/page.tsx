"use client";

import Link from "next/link";
import { StatCard } from "@/components/stat-card";
import { PlatformPills } from "@/components/platform-pills";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import {
  postEarliestSchedule,
  postOverallStatus,
  postPlatforms,
  postPrimaryCaption,
  flattenVariants,
} from "@/lib/post-helpers";
import {
  STATUS_LABELS,
  formatCompact,
  formatDateTime,
} from "@/lib/platforms";

export default function OverviewPage() {
  const { activeBrand, brandPosts, brandInbox, brandCampaigns, state } =
    useStore();
  const analytics = state.analyticsByBrand[activeBrand.id] ?? [];
  const latest = analytics[analytics.length - 1];
  const prev = analytics[analytics.length - 8] ?? analytics[0];
  const variants = flattenVariants(brandPosts);
  const scheduled = variants.filter((p) => p.status === "scheduled").length;
  const drafts = variants.filter((p) => p.status === "draft").length;
  const unread = brandInbox.filter((i) => i.unread).length;
  const runningCampaigns = brandCampaigns.filter(
    (c) => c.status === "running",
  ).length;

  const upcoming = [...brandPosts]
    .filter((p) => {
      const status = postOverallStatus(p);
      return status === "scheduled" || status === "draft";
    })
    .sort(
      (a, b) =>
        new Date(postEarliestSchedule(a)).getTime() -
        new Date(postEarliestSchedule(b)).getTime(),
    )
    .slice(0, 5);

  const reachDelta =
    latest && prev
      ? Math.round(((latest.reach - prev.reach) / Math.max(prev.reach, 1)) * 100)
      : 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <section className="max-w-3xl">
        <p className="text-sm font-medium text-teal-800">Overview</p>
        <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--ink)] md:text-4xl">
          Draft per platform. Run campaigns. Export PDF.
        </h1>
        <p className="mt-2 text-[var(--ink-muted)]">
          Postlane schedules different captions per network, auto-publishes due
          posts in sample mode, and turns finished campaigns into PDF reports.
        </p>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          label="Followers"
          value={formatCompact(activeBrand.followers)}
          hint={`${activeBrand.platforms.length} networks`}
        />
        <StatCard
          label="Reach (14d)"
          value={formatCompact(latest?.reach ?? 0)}
          hint={`${reachDelta >= 0 ? "+" : ""}${reachDelta}% vs prior week`}
        />
        <StatCard
          label="Scheduled slots"
          value={String(scheduled)}
          hint={`${drafts} drafts waiting`}
        />
        <StatCard
          label="Unread inbox"
          value={String(unread)}
          hint="Comments, DMs, reviews"
        />
        <StatCard
          label="Running campaigns"
          value={String(runningCampaigns)}
          hint={`${brandCampaigns.length} total`}
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border border-teal-900/10 bg-white/75 p-5 shadow-sm backdrop-blur-sm">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
              Upcoming posts
            </h2>
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href="/calendar" />}
            >
              Open calendar
            </Button>
          </div>
          <ul className="space-y-3">
            {upcoming.length === 0 ? (
              <li className="rounded-xl border border-dashed border-teal-900/15 p-6 text-sm text-[var(--ink-muted)]">
                No upcoming posts.{" "}
                <Link href="/compose" className="text-teal-800 underline">
                  Compose one
                </Link>
                .
              </li>
            ) : (
              upcoming.map((post) => {
                const status = postOverallStatus(post);
                return (
                  <li
                    key={post.id}
                    className="rounded-xl border border-teal-900/8 bg-[var(--surface)]/80 p-3"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant="secondary"
                        className={
                          status === "draft"
                            ? "bg-amber-100 text-amber-950"
                            : "bg-teal-100 text-teal-950"
                        }
                      >
                        {STATUS_LABELS[status]}
                      </Badge>
                      <span className="text-xs text-[var(--ink-muted)]">
                        {formatDateTime(postEarliestSchedule(post))}
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm text-[var(--ink)]">
                      {postPrimaryCaption(post)}
                    </p>
                    <PlatformPills
                      platforms={postPlatforms(post)}
                      className="mt-2"
                    />
                  </li>
                );
              })
            )}
          </ul>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-teal-900/10 bg-white/75 p-5 shadow-sm backdrop-blur-sm">
            <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
              Quick actions
            </h2>
            <div className="mt-4 grid gap-2">
              <Button
                className="justify-start bg-[var(--brand)] hover:bg-[var(--brand-strong)]"
                nativeButton={false}
                render={<Link href="/compose" />}
              >
                Compose per platform
              </Button>
              <Button
                variant="outline"
                className="justify-start"
                nativeButton={false}
                render={<Link href="/campaigns" />}
              >
                Plan a campaign
              </Button>
              <Button
                variant="outline"
                className="justify-start"
                nativeButton={false}
                render={<Link href="/inbox" />}
              >
                Reply to inbox ({unread})
              </Button>
              <Button
                variant="outline"
                className="justify-start"
                nativeButton={false}
                render={<Link href="/analytics" />}
              >
                Review analytics
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-teal-900/10 bg-gradient-to-br from-teal-50 to-sky-50 p-5 shadow-sm">
            <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
              Connected networks
            </h2>
            <PlatformPills
              platforms={activeBrand.platforms}
              className="mt-3"
            />
            <p className="mt-3 text-xs leading-relaxed text-[var(--ink-muted)]">
              Includes X, Threads, Pinterest, WhatsApp, Telegram, and more.
              Publishing is sample-mode until live API credentials are added.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
