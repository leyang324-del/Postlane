"use client";

import { useEffect, useMemo, useState } from "react";
import { downloadCampaignPdf } from "@/lib/campaign-report";
import {
  ALL_PLATFORMS,
  CAMPAIGN_STATUS_LABELS,
  PLATFORM_LABELS,
  formatDateTime,
} from "@/lib/platforms";
import type { CampaignPost, Platform, PostStatus } from "@/lib/types";
import { useStore } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function toLocalInput(isoOrEmpty: string): string {
  if (!isoOrEmpty) return "";
  const d = new Date(isoOrEmpty);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function defaultWindow(): { start: string; end: string } {
  const start = new Date();
  start.setMinutes(0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 7);
  const pad = (n: number) => String(n).padStart(2, "0");
  const fmt = (d: Date) =>
    `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  return { start: fmt(start), end: fmt(end) };
}

interface DraftCampaignPost {
  platform: Platform;
  caption: string;
  scheduledAt: string;
  status: PostStatus;
}

export default function CampaignsPage() {
  const {
    activeBrand,
    brandCampaigns,
    addCampaign,
    setCampaignStatus,
    completeCampaign,
  } = useStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [startAt, setStartAt] = useState("");
  const [endAt, setEndAt] = useState("");
  const [posts, setPosts] = useState<DraftCampaignPost[]>([]);
  const [error, setError] = useState("");
  const [formReady, setFormReady] = useState(false);

  useEffect(() => {
    const win = defaultWindow();
    setStartAt(win.start);
    setEndAt(win.end);
    const starter = activeBrand.platforms.slice(0, 3);
    setPlatforms(starter);
    setPosts(
      starter.map((platform, i) => ({
        platform,
        caption: "",
        scheduledAt: toLocalInput(
          new Date(Date.now() + (i + 1) * 36e5 * 6).toISOString(),
        ),
        status: "draft" as const,
      })),
    );
    setFormReady(true);
  }, [activeBrand.id, activeBrand.platforms]);

  const selected =
    brandCampaigns.find((c) => c.id === selectedId) ?? brandCampaigns[0] ?? null;

  useEffect(() => {
    if (selected && !selectedId) setSelectedId(selected.id);
  }, [selected, selectedId]);

  const selectedStats = useMemo(() => {
    if (!selected) return null;
    return {
      total: selected.posts.length,
      published: selected.posts.filter((p) => p.status === "published").length,
      scheduled: selected.posts.filter((p) => p.status === "scheduled").length,
      draft: selected.posts.filter((p) => p.status === "draft").length,
    };
  }, [selected]);

  function togglePlatform(p: Platform) {
    setPlatforms((prev) => {
      const next = prev.includes(p)
        ? prev.filter((x) => x !== p)
        : [...prev, p];
      setPosts((rows) => {
        const kept = rows.filter((r) => next.includes(r.platform));
        const missing = next.filter(
          (platform) => !kept.some((r) => r.platform === platform),
        );
        return [
          ...kept,
          ...missing.map((platform) => ({
            platform,
            caption: "",
            scheduledAt: toLocalInput(
              new Date(Date.now() + 48 * 36e5).toISOString(),
            ),
            status: "draft" as const,
          })),
        ];
      });
      return next;
    });
  }

  function createCampaign() {
    setError("");
    if (!name.trim() || !goal.trim()) {
      setError("Campaign name and goal are required.");
      return;
    }
    if (platforms.length === 0 || posts.length === 0) {
      setError("Add at least one platform draft.");
      return;
    }
    for (const p of posts) {
      if (!p.caption.trim()) {
        setError(`Add a draft for ${PLATFORM_LABELS[p.platform]}.`);
        return;
      }
    }
    addCampaign({
      name: name.trim(),
      goal: goal.trim(),
      platforms,
      startAt,
      endAt,
      posts: posts.map((p) => ({
        platform: p.platform,
        caption: p.caption.trim(),
        scheduledAt: p.scheduledAt,
        status: "draft" as const,
      })),
    });
    setName("");
    setGoal("");
  }

  if (!formReady) {
    return (
      <div className="rounded-2xl border border-teal-900/10 bg-white/70 p-8 text-sm text-[var(--ink-muted)]">
        Loading campaigns…
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <p className="text-sm font-medium text-teal-800">Campaigns</p>
        <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--ink)]">
          Plan, run, report
        </h1>
        <p className="mt-1 text-sm text-[var(--ink-muted)]">
          Build a campaign with per-platform drafts (including tweet-style X
          posts), run it, then export a PDF report.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="space-y-2 rounded-2xl border border-teal-900/10 bg-white/80 p-3 shadow-sm">
          {brandCampaigns.length === 0 ? (
            <p className="p-4 text-sm text-[var(--ink-muted)]">
              No campaigns yet. Create one below.
            </p>
          ) : (
            brandCampaigns.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedId(c.id)}
                className={`w-full rounded-xl border px-3 py-3 text-left transition ${
                  selected?.id === c.id
                    ? "border-teal-600/40 bg-teal-50"
                    : "border-transparent hover:bg-teal-50/60"
                }`}
              >
                <p className="font-medium text-[var(--ink)]">{c.name}</p>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">
                  {CAMPAIGN_STATUS_LABELS[c.status]} · {c.posts.length} posts
                </p>
              </button>
            ))
          )}
        </div>

        {selected ? (
          <div className="rounded-2xl border border-teal-900/10 bg-white/80 p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--ink)]">
                  {selected.name}
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">
                  {selected.goal}
                </p>
                <p className="mt-2 text-xs text-[var(--ink-muted)]">
                  {formatDateTime(selected.startAt)} →{" "}
                  {formatDateTime(selected.endAt)}
                </p>
              </div>
              <Badge
                variant="secondary"
                className={
                  selected.status === "completed"
                    ? "bg-sky-100 text-sky-950"
                    : selected.status === "running"
                      ? "bg-teal-100 text-teal-950"
                      : "bg-amber-100 text-amber-950"
                }
              >
                {CAMPAIGN_STATUS_LABELS[selected.status]}
              </Badge>
            </div>

            {selectedStats ? (
              <div className="mt-4 grid gap-2 sm:grid-cols-4">
                {(
                  [
                    ["Posts", selectedStats.total],
                    ["Published", selectedStats.published],
                    ["Scheduled", selectedStats.scheduled],
                    ["Drafts", selectedStats.draft],
                  ] as const
                ).map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl bg-[var(--surface)] px-3 py-2"
                  >
                    <p className="text-[11px] uppercase tracking-wide text-[var(--ink-muted)]">
                      {label}
                    </p>
                    <p className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}

            {selected.metrics ? (
              <div className="mt-4 rounded-xl border border-teal-900/10 bg-teal-50/60 p-4 text-sm">
                <p className="font-medium text-[var(--ink)]">Report metrics</p>
                <p className="mt-1 text-[var(--ink-muted)]">
                  {selected.metrics.impressions.toLocaleString()} impressions ·{" "}
                  {selected.metrics.engagements.toLocaleString()} engagements ·{" "}
                  {selected.metrics.clicks.toLocaleString()} clicks
                </p>
              </div>
            ) : null}

            <ul className="mt-4 space-y-2">
              {selected.posts.map((p: CampaignPost) => (
                <li
                  key={p.id}
                  className="rounded-xl border border-teal-900/8 bg-[var(--surface)]/80 p-3"
                >
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">
                      {PLATFORM_LABELS[p.platform]}
                    </Badge>
                    <Badge variant="outline">{p.status}</Badge>
                    <span className="text-xs text-[var(--ink-muted)]">
                      {formatDateTime(p.scheduledAt)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[var(--ink)]">{p.caption}</p>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {selected.status === "draft" || selected.status === "paused" ? (
                <Button
                  className="bg-[var(--brand)] hover:bg-[var(--brand-strong)]"
                  onClick={() => setCampaignStatus(selected.id, "running")}
                >
                  Run campaign
                </Button>
              ) : null}
              {selected.status === "running" ? (
                <>
                  <Button
                    variant="outline"
                    onClick={() => setCampaignStatus(selected.id, "paused")}
                  >
                    Pause
                  </Button>
                  <Button
                    className="bg-[var(--brand)] hover:bg-[var(--brand-strong)]"
                    onClick={() => completeCampaign(selected.id)}
                  >
                    Complete & generate metrics
                  </Button>
                </>
              ) : null}
              <Button
                variant="outline"
                onClick={() => downloadCampaignPdf(selected, activeBrand)}
              >
                Download PDF report
              </Button>
            </div>
            <p className="mt-3 text-xs text-[var(--ink-muted)]">
              Running promotes drafts to scheduled. The publisher auto-posts due
              items in sample mode. Complete locks results for the PDF.
            </p>
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-teal-900/20 bg-white/60 p-8 text-sm text-[var(--ink-muted)]">
            Create your first campaign to see the runner and PDF report.
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-teal-900/10 bg-white/80 p-5 shadow-sm">
        <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
          New campaign
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="cname" className="mb-2 block">
              Campaign name
            </Label>
            <Input
              id="cname"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Spring launch week"
              className="bg-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="cstart" className="mb-2 block">
                Start
              </Label>
              <Input
                id="cstart"
                type="datetime-local"
                value={startAt}
                onChange={(e) => setStartAt(e.target.value)}
                className="bg-white"
              />
            </div>
            <div>
              <Label htmlFor="cend" className="mb-2 block">
                End
              </Label>
              <Input
                id="cend"
                type="datetime-local"
                value={endAt}
                onChange={(e) => setEndAt(e.target.value)}
                className="bg-white"
              />
            </div>
          </div>
        </div>
        <div className="mt-4">
          <Label htmlFor="cgoal" className="mb-2 block">
            Goal
          </Label>
          <Textarea
            id="cgoal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            rows={2}
            placeholder="Grow awareness and drive product clicks"
            className="bg-white"
          />
        </div>
        <div className="mt-4">
          <Label className="mb-2 block">Platforms</Label>
          <div className="flex flex-wrap gap-2">
            {ALL_PLATFORMS.map((p) => {
              const connected = activeBrand.platforms.includes(p);
              const selectedPlat = platforms.includes(p);
              return (
                <button
                  key={p}
                  type="button"
                  disabled={!connected}
                  onClick={() => togglePlatform(p)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium ring-1 transition ${
                    selectedPlat
                      ? "bg-teal-700 text-white ring-teal-800"
                      : connected
                        ? "bg-white text-[var(--ink)] ring-teal-900/15 hover:bg-teal-50"
                        : "cursor-not-allowed bg-slate-100 text-slate-400 ring-transparent"
                  }`}
                >
                  {PLATFORM_LABELS[p]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {posts.map((p) => (
            <div
              key={p.platform}
              className="rounded-xl border border-teal-900/10 bg-[var(--surface)]/70 p-3"
            >
              <p className="mb-2 text-sm font-medium text-[var(--ink)]">
                {PLATFORM_LABELS[p.platform]} draft
                {p.platform === "x" ? " (tweet)" : ""}
              </p>
              <Textarea
                value={p.caption}
                onChange={(e) =>
                  setPosts((rows) =>
                    rows.map((r) =>
                      r.platform === p.platform
                        ? { ...r, caption: e.target.value }
                        : r,
                    ),
                  )
                }
                rows={3}
                className="bg-white"
                placeholder={
                  p.platform === "x"
                    ? "Draft your tweet…"
                    : `Draft for ${PLATFORM_LABELS[p.platform]}…`
                }
              />
              <Input
                type="datetime-local"
                className="mt-2 max-w-xs bg-white"
                value={p.scheduledAt}
                onChange={(e) =>
                  setPosts((rows) =>
                    rows.map((r) =>
                      r.platform === p.platform
                        ? { ...r, scheduledAt: e.target.value }
                        : r,
                    ),
                  )
                }
              />
            </div>
          ))}
        </div>

        {error ? (
          <p className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800">
            {error}
          </p>
        ) : null}

        <Button
          className="mt-4 bg-[var(--brand)] hover:bg-[var(--brand-strong)]"
          onClick={createCampaign}
        >
          Create campaign
        </Button>
      </div>
    </div>
  );
}
