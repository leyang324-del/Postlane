import Link from "next/link";
import {
  CalendarDays,
  FileText,
  Megaphone,
  PenSquare,
  Share2,
  Smartphone,
} from "lucide-react";

const FEATURES = [
  {
    icon: PenSquare,
    title: "Per-platform drafts",
    body: "Write a different caption and schedule time for Instagram, Facebook, LinkedIn, TikTok, YouTube, X, Threads, Pinterest, WhatsApp, Telegram, and more.",
  },
  {
    icon: CalendarDays,
    title: "Timed publishing",
    body: "See every network on one calendar. Due posts publish automatically in sample mode — ready for live APIs later.",
  },
  {
    icon: Megaphone,
    title: "Campaign planner",
    body: "Plan a campaign, draft tweets and posts per platform, run the campaign, then lock results.",
  },
  {
    icon: FileText,
    title: "PDF reports",
    body: "Export a campaign report in PDF after the run — impressions, engagements, and post-by-platform detail.",
  },
];

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--panel)] text-[var(--ink)]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-0 h-[28rem] w-[28rem] rounded-full bg-teal-200/50 blur-3xl" />
        <div className="absolute right-0 top-24 h-[32rem] w-[32rem] rounded-full bg-sky-200/40 blur-3xl" />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(15, 118, 110, 0.14) 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      <header className="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-5 md:px-6">
        <div className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-xl bg-[var(--brand)] text-sm font-bold text-white">
            P
          </span>
          <span className="font-[family-name:var(--font-display)] text-xl tracking-tight">
            Postlane
          </span>
        </div>
        <Link
          href="/dashboard"
          className="rounded-xl bg-[var(--brand)] px-4 py-2 text-sm font-medium text-white transition hover:bg-[var(--brand-strong)]"
        >
          Open workspace
        </Link>
      </header>

      <main className="relative">
        <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-8 md:grid-cols-[1.1fr_0.9fr] md:items-center md:px-6 md:pb-24 md:pt-14">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-800">
              Website version
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl leading-[1.05] tracking-tight text-[var(--ink)] md:text-6xl">
              Postlane
            </h1>
            <p className="mt-4 max-w-xl text-lg text-[var(--ink-muted)] md:text-xl">
              Schedule different posts across every major network, run
              campaigns, and download PDF reports — in your browser first.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="rounded-xl bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-teal-900/15 transition hover:bg-[var(--brand-strong)]"
              >
                Start on the website
              </Link>
              <Link
                href="/campaigns"
                className="rounded-xl border border-teal-900/15 bg-white/70 px-5 py-3 text-sm font-semibold text-[var(--ink)] transition hover:bg-white"
              >
                View campaigns
              </Link>
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-[var(--ink-muted)]">
              <Smartphone className="size-4 shrink-0" />
              Native app comes later — after this website proves the workflow.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[1.75rem] border border-teal-900/10 bg-gradient-to-br from-teal-800 via-teal-700 to-sky-800 p-6 text-white shadow-xl shadow-teal-900/20 md:p-8">
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
            <Share2 className="relative size-8 opacity-90" />
            <p className="relative mt-6 font-[family-name:var(--font-display)] text-3xl leading-tight">
              One browser workspace for every channel.
            </p>
            <ul className="relative mt-6 space-y-3 text-sm text-teal-50/95">
              <li>Draft once per platform — not one generic caption</li>
              <li>Auto-publish when the clock hits (sample mode today)</li>
              <li>Campaign run → complete → PDF report</li>
              <li>Inbox, analytics, competitors, multi-brand switch</li>
            </ul>
          </div>
        </section>

        <section className="border-y border-teal-900/10 bg-white/55 backdrop-blur-sm">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 md:grid-cols-2 md:px-6 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, body }) => (
              <article key={title} className="rounded-2xl p-1">
                <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-teal-100 text-teal-900">
                  <Icon className="size-5" />
                </div>
                <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
                  {title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <div className="rounded-[1.75rem] border border-teal-900/10 bg-white/75 p-8 text-center shadow-sm md:p-12">
            <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--ink)] md:text-4xl">
              Use the website. Ship the app later.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[var(--ink-muted)]">
              All requested features live in this web product first. When the
              workflow feels right, we can package the same product as a mobile
              app.
            </p>
            <Link
              href="/dashboard"
              className="mt-8 inline-flex rounded-xl bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-strong)]"
            >
              Enter Postlane workspace
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
