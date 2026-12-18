# Postlane

Metricool-style social media command center: multi-brand scheduling, unified inbox, analytics, competitor tracking, and a local AI caption assistant.

## Features (v1)

- **Overview** — brand snapshot, upcoming posts, quick actions
- **Calendar** — week view, status colors, best-time hints
- **Compose** — multi-network posts, first comment, drafts / schedule
- **Inbox** — comments, DMs, mentions, reviews with local replies
- **Analytics** — reach trend, engagement, CSV export
- **Competitors** — engagement and posting-pace comparison
- **Brands** — switch and create brands; reset sample data

Data is **sample / localStorage** so the app runs without social API keys. Real publishing can be wired when you provide credentials and extra requirements.

## Run locally

```bash
npm install
npm run dev -- -H 127.0.0.1 -p 3457
```

Open [http://127.0.0.1:3457](http://127.0.0.1:3457).

```bash
npm run build
npm start -- -H 127.0.0.1 -p 3457
```

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui.
