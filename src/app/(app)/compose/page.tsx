"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { generateCaptions } from "@/lib/ai-captions";
import { ALL_PLATFORMS, PLATFORM_LABELS } from "@/lib/platforms";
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

function defaultSchedule(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  d.setMinutes(0, 0, 0);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function ComposePage() {
  const { activeBrand, addPost } = useStore();
  const router = useRouter();
  const [caption, setCaption] = useState("");
  const [firstComment, setFirstComment] = useState("");
  const [mediaLabel, setMediaLabel] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");

  useEffect(() => {
    setScheduledAt(defaultSchedule());
  }, []);
  const [platforms, setPlatforms] = useState<Platform[]>(
    activeBrand.platforms.slice(0, 2),
  );
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState<"friendly" | "professional" | "bold">(
    "friendly",
  );
  const [aiPlatform, setAiPlatform] = useState<Platform>(
    activeBrand.platforms[0] ?? "instagram",
  );
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [error, setError] = useState("");

  const charHint = useMemo(() => {
    if (platforms.includes("x")) return `${caption.length}/280 for X`;
    return `${caption.length} characters`;
  }, [caption, platforms]);

  function togglePlatform(p: Platform) {
    setPlatforms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p],
    );
  }

  function save(status: PostStatus) {
    setError("");
    if (!caption.trim()) {
      setError("Add a caption before saving.");
      return;
    }
    if (platforms.length === 0) {
      setError("Pick at least one network.");
      return;
    }
    addPost({
      caption: caption.trim(),
      platforms,
      scheduledAt: new Date(scheduledAt).toISOString(),
      status,
      mediaLabel: mediaLabel.trim() || undefined,
      firstComment: firstComment.trim() || undefined,
    });
    router.push("/calendar");
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 animate-in fade-in duration-500">
      <div>
        <p className="text-sm font-medium text-teal-800">Compose</p>
        <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--ink)]">
          Create a post
        </h1>
        <p className="mt-1 text-sm text-[var(--ink-muted)]">
          Schedule across networks for {activeBrand.name}. AI drafts run
          locally — no API key needed.
        </p>
      </div>

      <div className="rounded-2xl border border-teal-900/10 bg-white/80 p-5 shadow-sm backdrop-blur-sm">
        <div className="space-y-4">
          <div>
            <Label className="mb-2 block">Networks</Label>
            <div className="flex flex-wrap gap-2">
              {ALL_PLATFORMS.map((p) => {
                const connected = activeBrand.platforms.includes(p);
                const selected = platforms.includes(p);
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
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <Label htmlFor="caption">Caption</Label>
              <span className="text-xs text-[var(--ink-muted)]">{charHint}</span>
            </div>
            <Textarea
              id="caption"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              rows={5}
              placeholder="Write your post copy…"
              className="bg-white"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="when" className="mb-2 block">
                Schedule time
              </Label>
              <Input
                id="when"
                type="datetime-local"
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="bg-white"
              />
            </div>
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
              Schedule post
            </Button>
            <Button variant="outline" onClick={() => save("draft")}>
              Save draft
            </Button>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-teal-900/10 bg-gradient-to-br from-sky-50 to-teal-50 p-5 shadow-sm">
        <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
          AI caption assistant
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-muted)]">
          Local drafts from your topic — edit before you schedule.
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
                setTone((v as "friendly" | "professional" | "bold") ?? "friendly")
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
            <Label className="mb-2 block">For network</Label>
            <Select
              value={aiPlatform}
              onValueChange={(v) => setAiPlatform((v as Platform) ?? "instagram")}
            >
              <SelectTrigger className="w-full bg-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {activeBrand.platforms.map((p) => (
                  <SelectItem key={p} value={p}>
                    {PLATFORM_LABELS[p]}
                  </SelectItem>
                ))}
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
                <Button size="sm" variant="outline" onClick={() => setCaption(s)}>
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
