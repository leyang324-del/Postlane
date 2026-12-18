import type { AppState, AnalyticsPoint } from "@/lib/types";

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

export const SEED_STATE: AppState = {
  activeBrandId: "brand-aurora",
  brands: [
    {
      id: "brand-aurora",
      name: "Aurora Goods",
      handle: "@auroragoods",
      color: "#0F766E",
      platforms: ["instagram", "facebook", "tiktok", "linkedin"],
      followers: 28450,
    },
    {
      id: "brand-northline",
      name: "Northline Coffee",
      handle: "@northlinecoffee",
      color: "#B45309",
      platforms: ["instagram", "facebook", "google_business", "x"],
      followers: 12120,
    },
    {
      id: "brand-pixelcraft",
      name: "Pixelcraft Studio",
      handle: "@pixelcraft",
      color: "#1D4ED8",
      platforms: ["instagram", "linkedin", "youtube", "tiktok"],
      followers: 19880,
    },
  ],
  posts: [
    {
      id: "post-1",
      brandId: "brand-aurora",
      platforms: ["instagram", "facebook"],
      caption:
        "Morning light, better materials. Our spring linen drop is live — soft, durable, made to last.",
      mediaLabel: "linen-drop.jpg",
      scheduledAt: atOffset(0, 9),
      status: "scheduled",
      firstComment: "Shop the drop → link in bio",
    },
    {
      id: "post-2",
      brandId: "brand-aurora",
      platforms: ["tiktok"],
      caption: "3 ways to style one tote for the whole week ✨ #AuroraGoods",
      mediaLabel: "tote-styles.mp4",
      scheduledAt: atOffset(1, 18),
      status: "scheduled",
    },
    {
      id: "post-3",
      brandId: "brand-aurora",
      platforms: ["linkedin"],
      caption:
        "Behind the numbers: how we cut packaging waste 38% without raising prices.",
      scheduledAt: atOffset(2, 12),
      status: "draft",
    },
    {
      id: "post-4",
      brandId: "brand-aurora",
      platforms: ["instagram"],
      caption: "Sold out once. Restocked with care. Thank you for waiting.",
      mediaLabel: "restock-carousel.jpg",
      scheduledAt: atOffset(-2, 14),
      status: "published",
    },
    {
      id: "post-5",
      brandId: "brand-northline",
      platforms: ["instagram", "facebook"],
      caption:
        "Single-origin Ethiopia on pour-over this week. Bright citrus, soft finish.",
      scheduledAt: atOffset(0, 8),
      status: "scheduled",
    },
    {
      id: "post-6",
      brandId: "brand-northline",
      platforms: ["google_business"],
      caption: "Weekend hours: Sat–Sun 8am–4pm. Walk-ins welcome.",
      scheduledAt: atOffset(3, 7),
      status: "scheduled",
    },
    {
      id: "post-7",
      brandId: "brand-pixelcraft",
      platforms: ["youtube", "linkedin"],
      caption:
        "Case study: redesigning a checkout flow that lifted conversion 19%.",
      scheduledAt: atOffset(1, 10),
      status: "scheduled",
    },
    {
      id: "post-8",
      brandId: "brand-pixelcraft",
      platforms: ["tiktok", "instagram"],
      caption: "UI tip in 20 seconds: hierarchy before color.",
      mediaLabel: "ui-tip.mp4",
      scheduledAt: atOffset(4, 16),
      status: "draft",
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
  analyticsByBrand: {
    "brand-aurora": buildAnalytics(28450),
    "brand-northline": buildAnalytics(12120),
    "brand-pixelcraft": buildAnalytics(19880),
  },
};
