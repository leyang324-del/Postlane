"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { generateCaptions } from "@/lib/ai-captions";
import {
  ALL_PLATFORMS,
  PLATFORM_LABELS,
  platformCharLimit,
} from "@/lib/platforms";
import type { Platform, PostStatus } from "@/lib/types";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function defaultSchedule(offsetHours = 24): string {
  const d = new Date();
  d.setHours(d.getHours() + offsetHours, 0, 0, 0);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

interface DraftRow {
  platform: Platform;
  caption: string;
  scheduledAt: string;
}

export default function ComposePage() {
  const { activeBrand, addPost } = useStore();
  const router = useRouter();
  const [firstComment, setFirstComment] = useState("");
  const [mediaLabel, setMediaLabel] = useState("");
  const [rows, setRows] = useState<DraftRow[]>([]);
  const [ready, setReady] = useState(false);
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState<"friendly" | "professional" | "bold">(
    "friendly",
  );
  const [aiPlatform, setAiPlatform] = useState<Platform>(
    activeBrand.platforms[0] ?? "instagram",
  );
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const base = activeBrand.platforms.slice(0, 2);
    setRows(
      base.map((platform, i) => ({
        platform,
        caption: "",
        scheduledAt: defaultSchedule(24 + i),
      })),
    );
    setAiPlatform(base[0] ?? "instagram");
    setReady(true);
  }, [activeBrand.id, activeBrand.platforms]);

  function togglePlatform(p: Platform) {
    setRows((prev) => {
      if (prev.some((r) => r.platform === p)) {
        return prev.filter((r) => r.platform !== p);
      }
      return [
        ...prev,
        {
          platform: p,
          caption: prev[0]?.caption ?? "",
          scheduledAt: defaultSchedule(24 + prev.length),
        },
      ];
    });
  }

  function updateRow(platform: Platform, patch: Partial<DraftRow>) {
    setRows((prev) =>
      prev.map((r) => (r.platform === platform ? { ...r, ...patch } : r)),
    );
  }

  function save(status: PostStatus) {
    setError("");
    if (rows.length === 0) {
      setError("Pick at least one network.");
      return;
    }
    for (const row of rows) {
      if (!row.caption.trim()) {
        setError(`Add a caption for ${PLATFORM_LABELS[row.platform]}.`);
        return;
      }
      if (!row.scheduledAt) {
        setError(`Set a schedule time for ${PLATFORM_LABELS[row.platform]}.`);
        return;
      }
      const limit = platformCharLimit(row.platform);
      if (limit && row.caption.trim().length > limit) {
        setError(
          `${PLATFORM_LABELS[row.platform]} caption exceeds ${limit} characters.`,
        );
        return;
      }
    }

    addPost({
      mediaLabel: mediaLabel.trim() || undefined,
      firstComment: firstComment.trim() || undefined,
      variants: rows.map((r) => ({
        platform: r.platform,
        caption: r.caption.trim(),
        scheduledAt: new Date(r.scheduledAt).toISOString(),
        status,
      })),
    });
    router.push("/calendar");
  }

  if (!ready) {
    return (
      <div className="rounded-2xl border border-teal-900/10 bg-white/70 p-8 text-sm text-[var(--ink-muted)]">
        Loading composer…
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 animate-in fade-in duration-500">
      <div>
        <p className="text-sm font-medium text-teal-800">Compose</p>
        <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--ink)]">
          Per-platform drafts
        </h1>
        <p className="mt-1 text-sm text-[var(--ink-muted)]">
          Write a different caption and schedule time for each network. Due
          posts publish automatically in sample mode (live APIs come later).
        </p>
      </div>

      <div className="rounded-2xl border border-teal-900/10 bg-white/80 p-5 shadow-sm backdrop-blur-sm">
        <div className="space-y-4">
          <div>
            <Label className="mb-2 block">Networks for {activeBrand.name}</Label>
            <div className="flex flex-wrap gap-2">
              {ALL_PLATFORMS.map((p) => {
                const connected = activeBrand.platforms.includes(p);
                const selected = rows.some((r) => r.platform === p);
                return (
                  <button
                    key={p}
                    type="button"
                    disabled={!connected}
                    onClick={() => togglePlatform(p)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium ring-1 transition ${
                      selected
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
            <p className="mt-2 text-xs text-[var(--ink-muted)]">
              Enable more networks under Brands. Sample publish covers all
              listed platforms until credentials are connected.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="media" className="mb-2 block">
                Media label (optional)
              </Label>
              <Input
                id="media"
                value={mediaLabel}
                onChange={(e) => setMediaLabel(e.target.value)}
                placeholder="spring-drop.jpg"
                className="bg-white"
              />
            </div>
            <div>
              <Label htmlFor="first" className="mb-2 block">
                First comment (optional)
              </Label>
              <Input
                id="first"
                value={firstComment}
                onChange={(e) => setFirstComment(e.target.value)}
                placeholder="Link in bio / CTA"
                className="bg-white"
              />
            </div>
          </div>

          <div className="space-y-4">
            {rows.length === 0 ? (
              <p className="rounded-xl border border-dashed border-teal-900/20 p-6 text-sm text-[var(--ink-muted)]">
                Select at least one network to draft.
              </p>
            ) : (
              rows.map((row) => {
                const limit = platformCharLimit(row.platform);
                return (
                  <div
                    key={row.platform}
                    className="rounded-xl border border-teal-900/10 bg-[var(--surface)]/70 p-4"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <p className="font-medium text-[var(--ink)]">
                        {PLATFORM_LABELS[row.platform]}
                      </p>
                      <span className="text-xs text-[var(--ink-muted)]">
                        {row.caption.length}
                        {limit ? ` / ${limit}` : ""} characters
                      </span>
                    </div>
                    <Textarea
                      value={row.caption}
                      onChange={(e) =>
                        updateRow(row.platform, { caption: e.target.value })
                      }
                      rows={4}
                      placeholder={`Caption for ${PLATFORM_LABELS[row.platform]}…`}
                      className="bg-white"
                    />
                    <div className="mt-3">
                      <Label className="mb-2 block text-xs">
                        Publish time
                      </Label>
                      <Input
                        type="datetime-local"
                        value={row.scheduledAt}
                        onChange={(e) =>
                          updateRow(row.platform, {
                            scheduledAt: e.target.value,
                          })
                        }
                        className="max-w-xs bg-white"
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {error ? (
            <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800">
              {error}
            </p>
          ) : null}

          <div className="flex flex-wrap gap-2">
            <Button
              className="bg-[var(--brand)] hover:bg-[var(--brand-strong)]"
              onClick={() => save("scheduled")}
            >
              Schedule all platforms
            </Button>
            <Button variant="outline" onClick={() => save("draft")}>
              Save as drafts
            </Button>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-teal-900/10 bg-gradient-to-br from-sky-50 to-teal-50 p-5 shadow-sm">
        <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
          AI caption assistant
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-muted)]">
          Generate a draft, then apply it to one platform row.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <Label htmlFor="topic" className="mb-2 block">
              Topic
            </Label>
            <Input
              id="topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="linen tote restock"
              className="bg-white"
            />
          </div>
          <div>
            <Label className="mb-2 block">Tone</Label>
            <Select
              value={tone}
              onValueChange={(v) =>
                setTone(
                  (v as "friendly" | "professional" | "bold") ?? "friendly",
                )
              }
            >
              <SelectTrigger className="w-full bg-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="friendly">Friendly</SelectItem>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="bold">Bold</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-end gap-3">
          <div className="min-w-40 flex-1">
            <Label className="mb-2 block">Apply to</Label>
            <Select
              value={aiPlatform}
              onValueChange={(v) =>
                setAiPlatform((v as Platform) ?? "instagram")
              }
            >
              <SelectTrigger className="w-full bg-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(rows.length ? rows.map((r) => r.platform) : activeBrand.platforms).map(
                  (p) => (
                    <SelectItem key={p} value={p}>
                      {PLATFORM_LABELS[p]}
                    </SelectItem>
                  ),
                )}
              </SelectContent>
            </Select>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              setSuggestions(generateCaptions(topic, aiPlatform, tone))
            }
          >
            Generate drafts
          </Button>
        </div>
        {suggestions.length > 0 ? (
          <ul className="mt-4 space-y-2">
            {suggestions.map((s) => (
              <li
                key={s}
                className="flex flex-col gap-2 rounded-xl border border-teal-900/10 bg-white/80 p-3 sm:flex-row sm:items-start"
              >
                <p className="flex-1 text-sm text-[var(--ink)]">{s}</p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setRows((prev) => {
                      const exists = prev.some(
                        (r) => r.platform === aiPlatform,
                      );
                      if (exists) {
                        return prev.map((r) =>
                          r.platform === aiPlatform
                            ? { ...r, caption: s }
                            : r,
                        );
                      }
                      return [
                        ...prev,
                        {
                          platform: aiPlatform,
                          caption: s,
                          scheduledAt: defaultSchedule(24 + prev.length),
                        },
                      ];
                    });
                  }}
                >
                  Use
                </Button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
