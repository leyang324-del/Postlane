"use client";

import { useState } from "react";
import { PlatformPills } from "@/components/platform-pills";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStore } from "@/lib/store";
import { ALL_PLATFORMS, PLATFORM_LABELS, formatCompact } from "@/lib/platforms";
import type { Platform } from "@/lib/types";

export default function BrandsPage() {
  const { state, activeBrand, setActiveBrandId, addBrand, resetSampleData } =
    useStore();
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [color, setColor] = useState("#0F766E");
  const [platforms, setPlatforms] = useState<Platform[]>([
    "instagram",
    "facebook",
  ]);
  const [error, setError] = useState("");

  function toggle(p: Platform) {
    setPlatforms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p],
    );
  }

  function onCreate() {
    setError("");
    if (!name.trim() || !handle.trim()) {
      setError("Name and handle are required.");
      return;
    }
    if (platforms.length === 0) {
      setError("Select at least one network.");
      return;
    }
    addBrand({
      name: name.trim(),
      handle: handle.trim().startsWith("@")
        ? handle.trim()
        : `@${handle.trim()}`,
      color,
      platforms,
    });
    setName("");
    setHandle("");
    setPlatforms(["instagram", "facebook"]);
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-teal-800">Brands</p>
          <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--ink)]">
            Multi-brand workspace
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">
            Switch brands from the sidebar. Add new ones for client work.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={resetSampleData}>
          Reset sample data
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {state.brands.map((brand) => (
          <button
            key={brand.id}
            type="button"
            onClick={() => setActiveBrandId(brand.id)}
            className={`rounded-2xl border p-4 text-left shadow-sm transition hover:-translate-y-0.5 ${
              brand.id === activeBrand.id
                ? "border-teal-600/50 bg-teal-50/80 ring-2 ring-teal-500/20"
                : "border-teal-900/10 bg-white/80"
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className="flex size-10 items-center justify-center rounded-xl text-sm font-bold text-white"
                style={{ background: brand.color }}
              >
                {brand.name.slice(0, 1)}
              </span>
              <div>
                <p className="font-medium text-[var(--ink)]">{brand.name}</p>
                <p className="text-xs text-[var(--ink-muted)]">{brand.handle}</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-[var(--ink-muted)]">
              {formatCompact(brand.followers)} followers
            </p>
            <PlatformPills platforms={brand.platforms} className="mt-3" />
            {brand.id === activeBrand.id ? (
              <p className="mt-3 text-xs font-medium text-teal-800">
                Active brand
              </p>
            ) : null}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-teal-900/10 bg-white/80 p-5 shadow-sm backdrop-blur-sm">
        <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
          Add a brand
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="name" className="mb-2 block">
              Brand name
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="River House"
              className="bg-white"
            />
          </div>
          <div>
            <Label htmlFor="handle" className="mb-2 block">
              Handle
            </Label>
            <Input
              id="handle"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="@riverhouse"
              className="bg-white"
            />
          </div>
          <div>
            <Label htmlFor="color" className="mb-2 block">
              Accent color
            </Label>
            <Input
              id="color"
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="h-10 w-24 bg-white p-1"
            />
          </div>
        </div>
        <div className="mt-4">
          <Label className="mb-2 block">Networks</Label>
          <div className="flex flex-wrap gap-2">
            {ALL_PLATFORMS.map((p) => {
              const selected = platforms.includes(p);
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => toggle(p)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium ring-1 transition ${
                    selected
                      ? "bg-teal-700 text-white ring-teal-800"
                      : "bg-white text-[var(--ink)] ring-teal-900/15 hover:bg-teal-50"
                  }`}
                >
                  {PLATFORM_LABELS[p]}
                </button>
              );
            })}
          </div>
        </div>
        {error ? (
          <p className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800">
            {error}
          </p>
        ) : null}
        <Button
          className="mt-4 bg-[var(--brand)] hover:bg-[var(--brand-strong)]"
          onClick={onCreate}
        >
          Create brand
        </Button>
      </div>
    </div>
  );
}
