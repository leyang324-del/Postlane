"use client";

import { useMemo, useState } from "react";
import { StatCard } from "@/components/stat-card";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { formatCompact } from "@/lib/platforms";

export default function AnalyticsPage() {
  const { activeBrand, brandPosts, state } = useStore();
  const [range, setRange] = useState<7 | 14>(14);
  const points = state.analyticsByBrand[activeBrand.id] ?? [];
  const sliced = points.slice(-range);

  const totals = useMemo(() => {
    if (sliced.length === 0) {
      return { reach: 0, engagement: 0, followers: activeBrand.followers };
    }
    const reach = sliced.reduce((a, p) => a + p.reach, 0);
    const engagement = sliced.reduce((a, p) => a + p.engagement, 0);
    const followers = sliced[sliced.length - 1]!.followers;
    return { reach, engagement, followers };
  }, [sliced, activeBrand.followers]);

  const maxReach = Math.max(...sliced.map((p) => p.reach), 1);
  const topPosts = brandPosts
    .flatMap((p) =>
      p.variants
        .filter((v) => v.status === "published")
        .map((v) => ({ id: `${p.id}-${v.platform}`, caption: v.caption })),
    )
    .slice(0, 3);

  function downloadReport() {
    const lines = [
      `Postlane analytics — ${activeBrand.name}`,
      `Range: last ${range} days`,
      `Reach: ${totals.reach}`,
      `Engagement: ${totals.engagement}`,
      `Followers: ${totals.followers}`,
      "",
      "Date,Reach,Engagement,Followers",
      ...sliced.map(
        (p) => `${p.date},${p.reach},${p.engagement},${p.followers}`,
      ),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeBrand.handle.replace("@", "")}-analytics.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-teal-800">Analytics</p>
          <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--ink)]">
            Performance
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">
            Reach, engagement, and follower trend for {activeBrand.name}.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={range === 7 ? "default" : "outline"}
            className={range === 7 ? "bg-[var(--brand)]" : ""}
            onClick={() => setRange(7)}
          >
            7 days
          </Button>
          <Button
            size="sm"
            variant={range === 14 ? "default" : "outline"}
            className={range === 14 ? "bg-[var(--brand)]" : ""}
            onClick={() => setRange(14)}
          >
            14 days
          </Button>
          <Button size="sm" variant="outline" onClick={downloadReport}>
            Export CSV
          </Button>
        </div>
      </div>

      <section className="grid gap-3 sm:grid-cols-3">
        <StatCard label="Total reach" value={formatCompact(totals.reach)} />
        <StatCard
          label="Engagement"
          value={formatCompact(totals.engagement)}
        />
        <StatCard
          label="Followers"
          value={formatCompact(totals.followers)}
          hint="End of selected range"
        />
      </section>

      <section className="rounded-2xl border border-teal-900/10 bg-white/80 p-5 shadow-sm backdrop-blur-sm">
        <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
          Reach trend
        </h2>
        <div className="mt-6 flex h-48 items-end gap-1.5 sm:gap-2">
          {sliced.map((p) => (
            <div
              key={p.date}
              className="group relative flex flex-1 flex-col items-center justify-end"
            >
              <div
                className="w-full max-w-10 rounded-t-md bg-gradient-to-t from-teal-800 to-teal-400 transition group-hover:from-teal-900 group-hover:to-sky-400"
                style={{ height: `${(p.reach / maxReach) * 100}%`, minHeight: 8 }}
                title={`${p.date}: ${p.reach.toLocaleString()} reach`}
              />
              <span className="mt-2 hidden text-[9px] text-[var(--ink-muted)] sm:block">
                {p.date.slice(5)}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-teal-900/10 bg-white/80 p-5 shadow-sm">
          <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
            Engagement by day
          </h2>
          <ul className="mt-4 space-y-2">
            {[...sliced].reverse().slice(0, 7).map((p) => (
              <li
                key={p.date}
                className="flex items-center justify-between rounded-xl bg-[var(--surface)] px-3 py-2 text-sm"
              >
                <span className="text-[var(--ink-muted)]">{p.date}</span>
                <span className="font-medium text-[var(--ink)]">
                  {p.engagement.toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-teal-900/10 bg-white/80 p-5 shadow-sm">
          <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
            Recent published
          </h2>
          {topPosts.length === 0 ? (
            <p className="mt-4 text-sm text-[var(--ink-muted)]">
              No published posts yet — mark scheduled items as published in the
              calendar.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {topPosts.map((p) => (
                <li
                  key={p.id}
                  className="rounded-xl border border-teal-900/8 bg-[var(--surface)]/80 p-3 text-sm text-[var(--ink)]"
                >
                  {p.caption}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
