# Postlane (website version)

Browser-first social media workspace (Metricool-style). A native app can follow once this website workflow is proven.

## What it does

1. **Landing (`/`)** — product website entry
2. **Workspace (`/dashboard`)** — brand overview and quick actions
3. **Compose** — different caption + schedule time per network (Instagram, Facebook, LinkedIn, TikTok, YouTube, X/Twitter, Threads, Pinterest, WhatsApp, Telegram, Google Business)
4. **Calendar** — every network slot; due items auto-publish in sample mode
5. **Campaigns** — plan, draft (including tweets), run, complete, download **PDF report**
6. **Inbox / Analytics / Competitors / Brands** — supporting workflows on sample data

Publishing is **sample mode** until live social API credentials are connected.

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3457](http://127.0.0.1:3457).

```bash
npm run build
npm start
```

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, jsPDF.
