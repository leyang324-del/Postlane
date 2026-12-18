"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { flattenVariants } from "@/lib/post-helpers";
import {
  PLATFORM_LABELS,
  STATUS_LABELS,
  formatDateTime,
} from "@/lib/platforms";
import { cn } from "@/lib/utils";

function startOfWeek(d: Date) {
  const x = new Date(d);
  const day = (x.getDay() + 6) % 7;
  x.setDate(x.getDate() - day);
  x.setHours(0, 0, 0, 0);
  return x;
}

function addDays(d: Date, n: number) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

const BEST_HOURS = [8, 9, 11, 12, 17, 18, 19];

export default function CalendarPage() {
  const { brandPosts, updateVariantStatus } = useStore();
  const [anchor, setAnchor] = useState<Date | null>(null);
  const [todayKey, setTodayKey] = useState("");

  useEffect(() => {
    const now = new Date();
    setAnchor(startOfWeek(now));
    setTodayKey(now.toDateString());
  }, []);

  const variants = useMemo(() => flattenVariants(brandPosts), [brandPosts]);

  const days = useMemo(
    () =>
      anchor ? Array.from({ length: 7 }, (_, i) => addDays(anchor, i)) : [],
    [anchor],
  );

  const byDay = useMemo(() => {
    const map = new Map<string, typeof variants>();
    for (const day of days) map.set(day.toDateString(), []);
    for (const item of variants) {
      const key = new Date(item.scheduledAt).toDateString();
      if (map.has(key)) map.get(key)!.push(item);
    }
    for (const list of map.values()) {
      list.sort(
        (a, b) =>
          new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime(),
      );
    }
    return map;
  }, [variants, days]);

  if (!anchor) {
    return (
      <div className="rounded-2xl border border-teal-900/10 bg-white/70 p-8 text-sm text-[var(--ink-muted)]">
        Loading calendar…
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-teal-800">Calendar</p>
          <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--ink)]">
            Multi-platform calendar
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">
            Each card is one network post with its own time. Due scheduled items
            auto-publish in sample mode.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setAnchor(addDays(anchor, -7))}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setAnchor(startOfWeek(new Date()))}
          >
            This week
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setAnchor(addDays(anchor, 7))}
          >
            Next
          </Button>
          <Button
            size="sm"
            nativeButton={false}
            className="bg-[var(--brand)] hover:bg-[var(--brand-strong)]"
            render={<Link href="/compose" />}
          >
            New post
          </Button>
        </div>
      </div>

      <div className="rounded-2xl border border-teal-900/10 bg-white/70 p-3 shadow-sm backdrop-blur-sm">
        <p className="mb-2 px-1 text-xs font-medium uppercase tracking-wide text-[var(--ink-muted)]">
          Best times this week
        </p>
        <div className="flex flex-wrap gap-2">
          {BEST_HOURS.map((h) => (
            <span
              key={h}
              className="rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-900 ring-1 ring-teal-900/10"
            >
              {h > 12 ? `${h - 12} PM` : h === 12 ? "12 PM" : `${h} AM`}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-7">
        {days.map((day) => {
          const items = byDay.get(day.toDateString()) ?? [];
          const isToday = todayKey !== "" && day.toDateString() === todayKey;
          return (
            <div
              key={day.toISOString()}
              className={cn(
                "min-h-48 rounded-2xl border bg-white/75 p-3 shadow-sm backdrop-blur-sm",
                isToday
                  ? "border-teal-600/40 ring-2 ring-teal-500/20"
                  : "border-teal-900/10",
              )}
            >
              <div className="mb-3 flex items-baseline justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                  {day.toLocaleDateString(undefined, { weekday: "short" })}
                </p>
                <p
                  className={cn(
                    "font-[family-name:var(--font-display)] text-lg",
                    isToday ? "text-teal-800" : "text-[var(--ink)]",
                  )}
                >
                  {day.getDate()}
                </p>
              </div>
              <div className="space-y-2">
                {items.length === 0 ? (
                  <p className="text-[11px] text-[var(--ink-muted)]">Empty</p>
                ) : (
                  items.map((item) => (
                    <div
                      key={`${item.postId}-${item.platform}-${item.scheduledAt}`}
                      className={cn(
                        "rounded-xl border p-2 text-left",
                        item.status === "draft" &&
                          "border-amber-200 bg-amber-50/80",
                        item.status === "scheduled" &&
                          "border-teal-200 bg-teal-50/70",
                        item.status === "published" &&
                          "border-sky-200 bg-sky-50/70",
                        item.status === "failed" &&
                          "border-rose-200 bg-rose-50/70",
                      )}
                    >
                      <p className="text-[10px] font-semibold text-[var(--ink)]">
                        {PLATFORM_LABELS[item.platform]}
                      </p>
                      <p className="text-[10px] text-[var(--ink-muted)]">
                        {formatDateTime(item.scheduledAt)}
                      </p>
                      <p className="mt-1 line-clamp-3 text-xs text-[var(--ink)]">
                        {item.caption}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        <Badge variant="secondary" className="text-[10px]">
                          {STATUS_LABELS[item.status]}
                        </Badge>
                        {item.status === "draft" ? (
                          <button
                            type="button"
                            className="text-[10px] font-medium text-teal-800 underline"
                            onClick={() =>
                              updateVariantStatus(
                                item.postId,
                                item.platform,
                                "scheduled",
                              )
                            }
                          >
                            Schedule
                          </button>
                        ) : null}
                        {item.status === "scheduled" ? (
                          <button
                            type="button"
                            className="text-[10px] font-medium text-sky-800 underline"
                            onClick={() =>
                              updateVariantStatus(
                                item.postId,
                                item.platform,
                                "published",
                              )
                            }
                          >
                            Publish now
                          </button>
                        ) : null}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
