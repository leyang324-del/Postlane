import type { AppState, AnalyticsPoint, PlatformVariant } from "@/lib/types";

/** Fixed demo epoch so prerender stays deterministic. */
const DEMO_NOW = Date.UTC(2026, 11, 18, 12, 0, 0);

function atOffset(dayOffset: number, hour = 10, minute = 0): string {
  const d = new Date(DEMO_NOW);
  d.setUTCDate(d.getUTCDate() + dayOffset);
  d.setUTCHours(hour, minute, 0, 0);
  return d.toISOString();
}

function buildAnalytics(baseFollowers: number): AnalyticsPoint[] {
  const points: AnalyticsPoint[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date(DEMO_NOW);
    d.setUTCDate(d.getUTCDate() - i);
    const wave = Math.sin(i / 2) * 120;
    points.push({
      date: d.toISOString().slice(0, 10),
      reach: Math.round(4200 + wave * 8 + i * 40),
      engagement: Math.round(310 + wave + i * 6),
      followers: Math.round(baseFollowers - i * 18 + wave),
    });
  }
  return points;
}

function variant(
  platform: PlatformVariant["platform"],
  caption: string,
  dayOffset: number,
  hour: number,
  status: PlatformVariant["status"] = "scheduled",
): PlatformVariant {
  return {
    platform,
    caption,
    scheduledAt: atOffset(dayOffset, hour),
    status,
    publishedAt: status === "published" ? atOffset(dayOffset, hour) : undefined,
    publishMode: status === "published" ? "sample" : undefined,
  };
}

export const SEED_STATE: AppState = {
  activeBrandId: "brand-aurora",
  brands: [
    {
      id: "brand-aurora",
      name: "Aurora Goods",
      handle: "@auroragoods",
      color: "#0F766E",
      platforms: [
        "instagram",
        "facebook",
        "tiktok",
        "linkedin",
        "x",
        "threads",
        "pinterest",
      ],
      followers: 28450,
    },
    {
      id: "brand-northline",
      name: "Northline Coffee",
      handle: "@northlinecoffee",
      color: "#B45309",
      platforms: [
        "instagram",
        "facebook",
        "google_business",
        "x",
        "whatsapp",
        "telegram",
      ],
      followers: 12120,
    },
    {
      id: "brand-pixelcraft",
      name: "Pixelcraft Studio",
      handle: "@pixelcraft",
      color: "#1D4ED8",
      platforms: [
        "instagram",
        "linkedin",
        "youtube",
        "tiktok",
        "threads",
        "x",
      ],
      followers: 19880,
    },
  ],
  posts: [
    {
      id: "post-1",
      brandId: "brand-aurora",
      mediaLabel: "linen-drop.jpg",
      firstComment: "Shop the drop → link in bio",
      createdAt: atOffset(-1, 9),
      variants: [
        variant(
          "instagram",
          "Morning light, better materials. Our spring linen drop is live — soft, durable, made to last.",
          0,
          9,
        ),
        variant(
          "facebook",
          "Spring linen is live. Soft, durable pieces made to last — shop the Aurora drop today.",
          0,
          10,
        ),
        variant(
          "threads",
          "Linen drop is up. Built for everyday, not just photos.",
          0,
          11,
        ),
      ],
    },
    {
      id: "post-2",
      brandId: "brand-aurora",
      mediaLabel: "tote-styles.mp4",
      createdAt: atOffset(-1, 12),
      variants: [
        variant(
          "tiktok",
          "3 ways to style one tote for the whole week ✨ #AuroraGoods",
          1,
          18,
        ),
        variant(
          "pinterest",
          "Week-of tote outfits — pin this for packing light.",
          1,
          19,
        ),
      ],
    },
    {
      id: "post-3",
      brandId: "brand-aurora",
      createdAt: atOffset(0, 8),
      variants: [
        variant(
          "linkedin",
          "Behind the numbers: how we cut packaging waste 38% without raising prices.",
          2,
          12,
          "draft",
        ),
        variant(
          "x",
          "We cut packaging waste 38% without raising prices. Here's what changed.",
          2,
          13,
          "draft",
        ),
      ],
    },
    {
      id: "post-4",
      brandId: "brand-aurora",
      mediaLabel: "restock-carousel.jpg",
      createdAt: atOffset(-3, 10),
      variants: [
        variant(
          "instagram",
          "Sold out once. Restocked with care. Thank you for waiting.",
          -2,
          14,
          "published",
        ),
      ],
    },
    {
      id: "post-5",
      brandId: "brand-northline",
      createdAt: atOffset(-1, 7),
      variants: [
        variant(
          "instagram",
          "Single-origin Ethiopia on pour-over this week. Bright citrus, soft finish.",
          0,
          8,
        ),
        variant(
          "whatsapp",
          "This week’s pour-over: Ethiopia. Bright citrus, soft finish. Reply YES for the tasting notes.",
          0,
          9,
        ),
        variant(
          "telegram",
          "Channel update: Ethiopia pour-over is on. Tasting notes inside.",
          0,
          10,
        ),
      ],
    },
    {
      id: "post-6",
      brandId: "brand-northline",
      createdAt: atOffset(0, 6),
      variants: [
        variant(
          "google_business",
          "Weekend hours: Sat–Sun 8am–4pm. Walk-ins welcome.",
          3,
          7,
        ),
      ],
    },
    {
      id: "post-7",
      brandId: "brand-pixelcraft",
      createdAt: atOffset(-1, 9),
      variants: [
        variant(
          "youtube",
          "Case study: redesigning a checkout flow that lifted conversion 19%.",
          1,
          10,
        ),
        variant(
          "linkedin",
          "New case study: +19% conversion after a checkout redesign. Process notes inside.",
          1,
          11,
        ),
      ],
    },
    {
      id: "post-8",
      brandId: "brand-pixelcraft",
      mediaLabel: "ui-tip.mp4",
      createdAt: atOffset(0, 10),
      variants: [
        variant(
          "tiktok",
          "UI tip in 20 seconds: hierarchy before color.",
          4,
          16,
          "draft",
        ),
        variant(
          "instagram",
          "Hierarchy before color — a 20-second UI tip.",
          4,
          17,
          "draft",
        ),
      ],
    },
  ],
  inbox: [
    {
      id: "in-1",
      brandId: "brand-aurora",
      platform: "instagram",
      channel: "comment",
      author: "@maya.travels",
      preview: "Is the tote water-resistant? Taking it on a weekend trip!",
      receivedAt: atOffset(0, 11),
      unread: true,
      replied: false,
    },
    {
      id: "in-2",
      brandId: "brand-aurora",
      platform: "facebook",
      channel: "dm",
      author: "Jordan Lee",
      preview: "Can I exchange a medium for a large on order #48219?",
      receivedAt: atOffset(0, 9),
      unread: true,
      replied: false,
    },
    {
      id: "in-3",
      brandId: "brand-aurora",
      platform: "tiktok",
      channel: "mention",
      author: "@stylewithsam",
      preview:
        "Loving this tote from @auroragoods — packing light finally works.",
      receivedAt: atOffset(-1, 16),
      unread: false,
      replied: true,
    },
    {
      id: "in-4",
      brandId: "brand-northline",
      platform: "google_business",
      channel: "review",
      author: "Priya N.",
      preview: "Best flat white in the neighborhood. Quiet upstairs seating too.",
      receivedAt: atOffset(0, 15),
      unread: true,
      replied: false,
    },
    {
      id: "in-5",
      brandId: "brand-pixelcraft",
      platform: "linkedin",
      channel: "comment",
      author: "Alex Rivera",
      preview:
        "Would love to see the before/after wireframes from that case study.",
      receivedAt: atOffset(-1, 12),
      unread: true,
      replied: false,
    },
  ],
  competitors: [
    {
      id: "c-1",
      brandId: "brand-aurora",
      name: "Harbor & Co",
      handle: "@harborco",
      platform: "instagram",
      followers: 41200,
      engagementRate: 3.4,
      postsPerWeek: 5,
    },
    {
      id: "c-2",
      brandId: "brand-aurora",
      name: "Fieldform",
      handle: "@fieldform",
      platform: "instagram",
      followers: 22800,
      engagementRate: 4.1,
      postsPerWeek: 4,
    },
    {
      id: "c-3",
      brandId: "brand-aurora",
      name: "Softline Supply",
      handle: "@softlinesupply",
      platform: "tiktok",
      followers: 89000,
      engagementRate: 5.8,
      postsPerWeek: 7,
    },
    {
      id: "c-4",
      brandId: "brand-northline",
      name: "Brew District",
      handle: "@brewdistrict",
      platform: "instagram",
      followers: 18500,
      engagementRate: 2.9,
      postsPerWeek: 6,
    },
    {
      id: "c-5",
      brandId: "brand-pixelcraft",
      name: "Form & Frame",
      handle: "@formandframe",
      platform: "linkedin",
      followers: 33400,
      engagementRate: 2.2,
      postsPerWeek: 3,
    },
  ],
  campaigns: [
    {
      id: "camp-1",
      brandId: "brand-aurora",
      name: "Spring Linen Launch",
      goal: "Drive awareness and product page visits for the linen drop.",
      platforms: ["instagram", "facebook", "x", "threads", "pinterest"],
      status: "running",
      startAt: atOffset(-1, 8),
      endAt: atOffset(7, 20),
      posts: [
        {
          id: "cp-1",
          platform: "instagram",
          caption: "Linen that works harder than your feed. Drop is live.",
          scheduledAt: atOffset(0, 9),
          status: "scheduled",
        },
        {
          id: "cp-2",
          platform: "x",
          caption: "Spring linen drop is live. Soft goods, serious durability.",
          scheduledAt: atOffset(0, 12),
          status: "scheduled",
        },
        {
          id: "cp-3",
          platform: "threads",
          caption: "One tote. Whole week. Linen drop notes.",
          scheduledAt: atOffset(1, 10),
          status: "draft",
        },
        {
          id: "cp-4",
          platform: "pinterest",
          caption: "Spring linen moodboard — pin & shop.",
          scheduledAt: atOffset(2, 15),
          status: "draft",
        },
        {
          id: "cp-5",
          platform: "facebook",
          caption: "Meet the spring linen collection — limited restock.",
          scheduledAt: atOffset(-1, 16),
          status: "published",
          publishedAt: atOffset(-1, 16),
        },
      ],
    },
  ],
  analyticsByBrand: {
    "brand-aurora": buildAnalytics(28450),
    "brand-northline": buildAnalytics(12120),
    "brand-pixelcraft": buildAnalytics(19880),
  },
};
