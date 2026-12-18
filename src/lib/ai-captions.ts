import type { Platform } from "@/lib/types";
import { PLATFORM_LABELS } from "@/lib/platforms";

const HOOKS = [
  "Quick tip",
  "Behind the scenes",
  "This week’s pick",
  "Customer favorite",
  "Worth knowing",
];

const CTAS = [
  "Save this for later.",
  "Tell us what you think in the comments.",
  "Link in bio for the full story.",
  "Share with someone who’d love this.",
  "Drop a 🔥 if you’re trying this too.",
];

function pick<T>(items: T[], seed: number): T {
  return items[Math.abs(seed) % items.length]!;
}

/** Local caption drafts — no API key required. */
export function generateCaptions(
  topic: string,
  platform: Platform,
  tone: "friendly" | "professional" | "bold" = "friendly",
): string[] {
  const clean = topic.trim() || "your next post";
  const label = PLATFORM_LABELS[platform];
  const seed = [...clean].reduce((a, c) => a + c.charCodeAt(0), 0);

  const toneLine =
    tone === "professional"
      ? "Clear, useful, and ready to ship."
      : tone === "bold"
        ? "Say it louder — this one deserves attention."
        : "Keep it human, keep it useful.";

  return [
    `${pick(HOOKS, seed)}: ${clean}. Built for ${label}. ${toneLine} ${pick(CTAS, seed)}`,
    `${clean} — here’s why it matters today. ${toneLine} Perfect for ${label}. ${pick(CTAS, seed + 1)}`,
    `New from the desk: ${clean}. ${pick(HOOKS, seed + 2)} for your ${label} audience. ${pick(CTAS, seed + 2)}`,
  ];
}
