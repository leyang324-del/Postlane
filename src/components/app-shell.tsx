"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CalendarDays,
  Inbox,
  LayoutDashboard,
  Megaphone,
  Menu,
  PenSquare,
  Radar,
  Sparkles,
  Tags,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const NAV = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/compose", label: "Compose", icon: PenSquare },
  { href: "/campaigns", label: "Campaigns", icon: Megaphone },
  { href: "/inbox", label: "Inbox", icon: Inbox },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/competitors", label: "Competitors", icon: Radar },
  { href: "/brands", label: "Brands", icon: Tags },
];

function NavLinks({
  onNavigate,
  unread,
}: {
  onNavigate?: () => void;
  unread: number;
}) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1">
      {NAV.map(({ href, label, icon: Icon }) => {
        const active =
          href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-[var(--brand)] text-white shadow-sm"
                : "text-[var(--ink-muted)] hover:bg-white/70 hover:text-[var(--ink)]",
            )}
          >
            <Icon className="size-4 shrink-0" />
            <span className="flex-1">{label}</span>
            {href === "/inbox" && unread > 0 ? (
              <Badge
                variant="secondary"
                className={cn(
                  "h-5 min-w-5 justify-center px-1.5 text-[10px]",
                  active
                    ? "bg-white/20 text-white"
                    : "bg-teal-100 text-teal-900",
                )}
              >
                {unread}
              </Badge>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { state, activeBrand, setActiveBrandId, brandInbox, ready } =
    useStore();
  const [open, setOpen] = useState(false);
  const unread = brandInbox.filter((i) => i.unread).length;

  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-teal-200/40 blur-3xl" />
        <div className="absolute right-0 top-40 h-96 w-96 rounded-full bg-sky-200/35 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-amber-100/40 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(15, 118, 110, 0.12) 1px, transparent 0)",
            backgroundSize: "22px 22px",
          }}
        />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-[1400px]">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-teal-900/10 bg-[var(--panel)]/80 p-4 backdrop-blur-md md:flex">
          <div className="mb-6 flex items-center gap-2 px-2">
            <div className="flex size-9 items-center justify-center rounded-xl bg-[var(--brand)] text-white shadow-md shadow-teal-900/20">
              <Sparkles className="size-4" />
            </div>
            <div>
              <p className="font-[family-name:var(--font-display)] text-lg leading-none tracking-tight text-[var(--ink)]">
                Postlane
              </p>
              <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
                Social command center
              </p>
            </div>
          </div>

          <div className="mb-4 px-1">
            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Active brand
            </p>
            <Select
              value={activeBrand.id}
              onValueChange={(v) => v && setActiveBrandId(v)}
            >
              <SelectTrigger className="w-full bg-white/80">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {state.brands.map((b) => (
                  <SelectItem key={b.id} value={b.id}>
                    <span className="flex items-center gap-2">
                      <span
                        className="size-2.5 rounded-full"
                        style={{ background: b.color }}
                      />
                      {b.name}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <NavLinks unread={unread} />

          <div className="mt-auto rounded-2xl border border-teal-900/10 bg-white/60 p-3 text-xs text-[var(--ink-muted)]">
            <p className="font-medium text-[var(--ink)]">Sample data mode</p>
            <p className="mt-1 leading-relaxed">
              Demo brands and metrics. Connect real networks later when you
              share API requirements.
            </p>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-teal-900/10 bg-[var(--panel)]/75 px-4 py-3 backdrop-blur-md md:px-6">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    className="md:hidden"
                  />
                }
              >
                <Menu className="size-4" />
              </SheetTrigger>
              <SheetContent side="left" className="w-72 bg-[var(--panel)] p-4">
                <SheetHeader className="mb-4 p-0">
                  <SheetTitle className="font-[family-name:var(--font-display)] text-left text-xl">
                    Postlane
                  </SheetTitle>
                </SheetHeader>
                <NavLinks
                  unread={unread}
                  onNavigate={() => setOpen(false)}
                />
              </SheetContent>
            </Sheet>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-[var(--ink)]">
                {ready ? activeBrand.name : "Loading…"}
              </p>
              <p className="truncate text-xs text-[var(--ink-muted)]">
                {activeBrand.handle} · {activeBrand.platforms.length} networks
              </p>
            </div>

            <Badge
              variant="secondary"
              className="hidden bg-amber-100 text-amber-950 sm:inline-flex"
            >
              Sample data
            </Badge>
            <Button
              size="sm"
              nativeButton={false}
              className="bg-[var(--brand)] hover:bg-[var(--brand-strong)]"
              render={<Link href="/compose" />}
            >
              New post
            </Button>
          </header>

          <main className="flex-1 px-4 py-6 md:px-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
