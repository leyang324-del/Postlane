# Postlane

Metricool-style social media command center with **per-platform drafts**, **timed publishing**, **campaigns**, and **PDF reports**.

## What it does

1. **Compose** — different caption + schedule time for each network (Instagram, Facebook, LinkedIn, TikTok, YouTube, X/Twitter, Threads, Pinterest, WhatsApp, Telegram, Google Business).
2. **Calendar** — see every platform slot; due scheduled items auto-publish in sample mode.
3. **Campaigns** — plan a multi-platform campaign, draft posts (including tweets), run it, complete it, download a **PDF report**.
4. **Inbox / Analytics / Competitors / Brands** — supporting Metricool-like workflows on sample data.

Publishing is **sample mode** until live social API credentials are connected. The UI and scheduling engine are ready for that next step.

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
