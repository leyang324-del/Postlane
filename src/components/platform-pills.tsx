import type { Platform } from "@/lib/types";
import { PLATFORM_COLORS, PLATFORM_LABELS } from "@/lib/platforms";
import { cn } from "@/lib/utils";

export function PlatformPills({
  platforms,
  className,
}: {
  platforms: Platform[];
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {platforms.map((p) => (
        <span
          key={p}
          className="inline-flex items-center gap-1.5 rounded-md bg-white/80 px-2 py-0.5 text-[11px] font-medium text-[var(--ink)] ring-1 ring-teal-900/10"
        >
          <span
            className="size-1.5 rounded-full"
            style={{ background: PLATFORM_COLORS[p] }}
          />
          {PLATFORM_LABELS[p]}
        </span>
      ))}
    </div>
  );
}
