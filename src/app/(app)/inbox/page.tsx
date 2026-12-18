"use client";

import { useMemo, useState } from "react";
import { CHANNEL_LABELS, PLATFORM_LABELS, formatDateTime } from "@/lib/platforms";
import { useStore } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export default function InboxPage() {
  const { brandInbox, markInboxRead, replyInbox } = useStore();
  const [selectedId, setSelectedId] = useState<string | null>(
    brandInbox[0]?.id ?? null,
  );
  const [reply, setReply] = useState("");
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const items = useMemo(() => {
    const list =
      filter === "unread"
        ? brandInbox.filter((i) => i.unread)
        : [...brandInbox];
    return list.sort(
      (a, b) =>
        new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime(),
    );
  }, [brandInbox, filter]);

  const selected =
    items.find((i) => i.id === selectedId) ??
    brandInbox.find((i) => i.id === selectedId) ??
    items[0] ??
    null;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-teal-800">Inbox</p>
          <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--ink)]">
            Unified inbox
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">
            Comments, DMs, mentions, and reviews across networks.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={filter === "all" ? "default" : "outline"}
            className={filter === "all" ? "bg-[var(--brand)]" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </Button>
          <Button
            size="sm"
            variant={filter === "unread" ? "default" : "outline"}
            className={filter === "unread" ? "bg-[var(--brand)]" : ""}
            onClick={() => setFilter("unread")}
          >
            Unread
          </Button>
        </div>
      </div>

      {brandInbox.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-teal-900/20 bg-white/60 p-10 text-center text-sm text-[var(--ink-muted)]">
          Inbox is empty for this brand.
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
          <ul className="max-h-[70vh] space-y-2 overflow-auto rounded-2xl border border-teal-900/10 bg-white/75 p-2 shadow-sm">
            {items.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(item.id);
                    setReply("");
                    if (item.unread) markInboxRead(item.id);
                  }}
                  className={cn(
                    "w-full rounded-xl border px-3 py-3 text-left transition",
                    selected?.id === item.id
                      ? "border-teal-600/40 bg-teal-50"
                      : "border-transparent hover:bg-teal-50/60",
                  )}
                >
                  <div className="flex items-center gap-2">
                    {item.unread ? (
                      <span className="size-2 rounded-full bg-teal-600" />
                    ) : (
                      <span className="size-2 rounded-full bg-transparent" />
                    )}
                    <span className="truncate text-sm font-medium text-[var(--ink)]">
                      {item.author}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 pl-4 text-xs text-[var(--ink-muted)]">
                    {item.preview}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1 pl-4">
                    <Badge variant="secondary" className="text-[10px]">
                      {PLATFORM_LABELS[item.platform]}
                    </Badge>
                    <Badge variant="outline" className="text-[10px]">
                      {CHANNEL_LABELS[item.channel]}
                    </Badge>
                  </div>
                </button>
              </li>
            ))}
            {items.length === 0 ? (
              <li className="p-6 text-center text-sm text-[var(--ink-muted)]">
                No unread messages.
              </li>
            ) : null}
          </ul>

          {selected ? (
            <div className="rounded-2xl border border-teal-900/10 bg-white/80 p-5 shadow-sm backdrop-blur-sm">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--ink)]">
                  {selected.author}
                </h2>
                <Badge variant="secondary">
                  {PLATFORM_LABELS[selected.platform]}
                </Badge>
                <Badge variant="outline">
                  {CHANNEL_LABELS[selected.channel]}
                </Badge>
                {selected.replied ? (
                  <Badge className="bg-sky-100 text-sky-950">Replied</Badge>
                ) : null}
              </div>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                {formatDateTime(selected.receivedAt)}
              </p>
              <p className="mt-4 rounded-xl bg-[var(--surface)] p-4 text-sm leading-relaxed text-[var(--ink)]">
                {selected.preview}
              </p>

              <div className="mt-6">
                <label
                  htmlFor="reply"
                  className="mb-2 block text-sm font-medium text-[var(--ink)]"
                >
                  Reply
                </label>
                <Textarea
                  id="reply"
                  rows={4}
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder="Write a reply…"
                  className="bg-white"
                  disabled={selected.replied}
                />
                <div className="mt-3 flex gap-2">
                  <Button
                    className="bg-[var(--brand)] hover:bg-[var(--brand-strong)]"
                    disabled={selected.replied || !reply.trim()}
                    onClick={() => {
                      replyInbox(selected.id, reply.trim());
                      setReply("");
                    }}
                  >
                    {selected.replied ? "Already replied" : "Send reply"}
                  </Button>
                  {!selected.replied ? (
                    <Button
                      variant="outline"
                      onClick={() => markInboxRead(selected.id)}
                    >
                      Mark read
                    </Button>
                  ) : null}
                </div>
                <p className="mt-2 text-xs text-[var(--ink-muted)]">
                  Sample mode stores replies locally. Live sending needs network
                  API credentials.
                </p>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
