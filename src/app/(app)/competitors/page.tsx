"use client";

import { useMemo } from "react";
import { StatCard } from "@/components/stat-card";
import { Badge } from "@/components/ui/badge";
import { useStore } from "@/lib/store";
import { PLATFORM_LABELS, formatCompact } from "@/lib/platforms";

export default function CompetitorsPage() {
  const { activeBrand, state } = useStore();
  const competitors = useMemo(
    () => state.competitors.filter((c) => c.brandId === activeBrand.id),
    [state.competitors, activeBrand.id],
  );

  const avgEngagement =
    competitors.length === 0
      ? 0
      : competitors.reduce((a, c) => a + c.engagementRate, 0) /
        competitors.length;

  const yourEngagement = 3.6;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <p className="text-sm font-medium text-teal-800">Competitors</p>
        <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--ink)]">
          Competitor tracking
        </h1>
        <p className="mt-1 text-sm text-[var(--ink-muted)]">
          Sample competitor set for {activeBrand.name}. Compare posting pace
          and engagement.
        </p>
      </div>

      <section className="grid gap-3 sm:grid-cols-3">
        <StatCard
          label="Tracked accounts"
          value={String(competitors.length)}
        />
        <StatCard
          label="Your eng. rate"
          value={`${yourEngagement.toFixed(1)}%`}
          hint="Sample estimate"
        />
        <StatCard
          label="Competitor avg eng."
          value={`${avgEngagement.toFixed(1)}%`}
        />
      </section>

      {competitors.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-teal-900/20 bg-white/60 p-10 text-center text-sm text-[var(--ink-muted)]">
          No competitors tracked for this brand yet.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-teal-900/10 bg-white/80 shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-teal-900/10 bg-teal-50/60 text-xs uppercase tracking-wide text-[var(--ink-muted)]">
              <tr>
                <th className="px-4 py-3 font-semibold">Account</th>
                <th className="px-4 py-3 font-semibold">Network</th>
                <th className="px-4 py-3 font-semibold">Followers</th>
                <th className="px-4 py-3 font-semibold">Eng. rate</th>
                <th className="px-4 py-3 font-semibold">Posts / week</th>
                <th className="px-4 py-3 font-semibold">vs you</th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((c) => {
                const delta = c.engagementRate - yourEngagement;
                return (
                  <tr
                    key={c.id}
                    className="border-b border-teal-900/5 last:border-0"
                  >
                    <td className="px-4 py-3">
                      <p className="font-medium text-[var(--ink)]">{c.name}</p>
                      <p className="text-xs text-[var(--ink-muted)]">
                        {c.handle}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="secondary">
                        {PLATFORM_LABELS[c.platform]}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-[var(--ink)]">
                      {formatCompact(c.followers)}
                    </td>
                    <td className="px-4 py-3 text-[var(--ink)]">
                      {c.engagementRate.toFixed(1)}%
                    </td>
                    <td className="px-4 py-3 text-[var(--ink)]">
                      {c.postsPerWeek}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          delta > 0
                            ? "font-medium text-amber-800"
                            : "font-medium text-teal-800"
                        }
                      >
                        {delta > 0 ? "+" : ""}
                        {delta.toFixed(1)} pts
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
