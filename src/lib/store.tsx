"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { SEED_STATE } from "@/lib/seed-data";
import type {
  AppState,
  Brand,
  Campaign,
  CampaignPost,
  CampaignStatus,
  InboxItem,
  Platform,
  PlatformVariant,
  PostStatus,
  ScheduledPost,
} from "@/lib/types";

const STORAGE_KEY = "postlane-state-v2";

interface StoreValue {
  ready: boolean;
  state: AppState;
  activeBrand: Brand;
  brandPosts: ScheduledPost[];
  brandInbox: InboxItem[];
  brandCampaigns: Campaign[];
  setActiveBrandId: (id: string) => void;
  addBrand: (
    brand: Omit<Brand, "id" | "followers"> & { followers?: number },
  ) => void;
  addPost: (input: {
    variants: Omit<PlatformVariant, "publishedAt" | "publishMode">[];
    mediaLabel?: string;
    firstComment?: string;
  }) => void;
  updateVariantStatus: (
    postId: string,
    platform: Platform,
    status: PostStatus,
  ) => void;
  markInboxRead: (id: string) => void;
  replyInbox: (id: string, reply: string) => void;
  addCampaign: (input: {
    name: string;
    goal: string;
    platforms: Platform[];
    startAt: string;
    endAt: string;
    posts: Omit<CampaignPost, "id" | "publishedAt">[];
  }) => void;
  setCampaignStatus: (id: string, status: CampaignStatus) => void;
  completeCampaign: (id: string) => void;
  resetSampleData: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

function isValidState(parsed: unknown): parsed is AppState {
  if (!parsed || typeof parsed !== "object") return false;
  const s = parsed as AppState;
  return Boolean(
    s.brands?.length &&
      s.activeBrandId &&
      Array.isArray(s.posts) &&
      Array.isArray(s.campaigns) &&
      s.posts.every((p) => Array.isArray(p.variants)),
  );
}

function loadState(): AppState {
  if (typeof window === "undefined") return SEED_STATE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_STATE;
    const parsed = JSON.parse(raw) as unknown;
    if (!isValidState(parsed)) return SEED_STATE;
    return parsed;
  } catch {
    return SEED_STATE;
  }
}

function simulateMetrics(posts: CampaignPost[]) {
  const published = posts.filter((p) => p.status === "published").length;
  const failed = posts.filter((p) => p.status === "failed").length;
  return {
    impressions: 1200 + published * 1800 + Math.round(Math.random() * 900),
    engagements: 90 + published * 140 + Math.round(Math.random() * 80),
    clicks: 40 + published * 55 + Math.round(Math.random() * 40),
    postsPublished: published,
    postsFailed: failed,
  };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(SEED_STATE);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setState(loadState());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, ready]);

  /** Auto-publish due scheduled variants + campaign posts (sample mode). */
  useEffect(() => {
    if (!ready) return;

    const tick = () => {
      const now = Date.now();
      setState((s) => {
        let changed = false;

        const posts = s.posts.map((post) => {
          const variants = post.variants.map((v) => {
            if (
              v.status === "scheduled" &&
              new Date(v.scheduledAt).getTime() <= now
            ) {
              changed = true;
              return {
                ...v,
                status: "published" as const,
                publishedAt: new Date().toISOString(),
                publishMode: "sample" as const,
              };
            }
            return v;
          });
          return variants === post.variants ? post : { ...post, variants };
        });

        const campaigns = s.campaigns.map((camp) => {
          if (camp.status !== "running") return camp;
          const campPosts = camp.posts.map((p) => {
            if (
              p.status === "scheduled" &&
              new Date(p.scheduledAt).getTime() <= now
            ) {
              changed = true;
              return {
                ...p,
                status: "published" as const,
                publishedAt: new Date().toISOString(),
              };
            }
            return p;
          });
          return campPosts === camp.posts
            ? camp
            : { ...camp, posts: campPosts };
        });

        if (!changed) return s;
        return { ...s, posts, campaigns };
      });
    };

    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, [ready]);

  const setActiveBrandId = useCallback((id: string) => {
    setState((s) => ({ ...s, activeBrandId: id }));
  }, []);

  const addBrand = useCallback(
    (brand: Omit<Brand, "id" | "followers"> & { followers?: number }) => {
      const id = `brand-${crypto.randomUUID().slice(0, 8)}`;
      setState((s) => ({
        ...s,
        brands: [
          ...s.brands,
          {
            ...brand,
            id,
            followers: brand.followers ?? 0,
          },
        ],
        activeBrandId: id,
        analyticsByBrand: {
          ...s.analyticsByBrand,
          [id]: SEED_STATE.analyticsByBrand["brand-aurora"]!.map((p) => ({
            ...p,
            reach: Math.round(p.reach * 0.4),
            engagement: Math.round(p.engagement * 0.4),
            followers: brand.followers ?? 0,
          })),
        },
      }));
    },
    [],
  );

  const addPost = useCallback(
    (input: {
      variants: Omit<PlatformVariant, "publishedAt" | "publishMode">[];
      mediaLabel?: string;
      firstComment?: string;
    }) => {
      setState((s) => ({
        ...s,
        posts: [
          {
            id: `post-${crypto.randomUUID().slice(0, 8)}`,
            brandId: s.activeBrandId,
            mediaLabel: input.mediaLabel,
            firstComment: input.firstComment,
            createdAt: new Date().toISOString(),
            variants: input.variants,
          },
          ...s.posts,
        ],
      }));
    },
    [],
  );

  const updateVariantStatus = useCallback(
    (postId: string, platform: Platform, status: PostStatus) => {
      setState((s) => ({
        ...s,
        posts: s.posts.map((post) => {
          if (post.id !== postId) return post;
          return {
            ...post,
            variants: post.variants.map((v) =>
              v.platform === platform
                ? {
                    ...v,
                    status,
                    publishedAt:
                      status === "published"
                        ? new Date().toISOString()
                        : v.publishedAt,
                    publishMode:
                      status === "published" ? "sample" : v.publishMode,
                  }
                : v,
            ),
          };
        }),
      }));
    },
    [],
  );

  const markInboxRead = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      inbox: s.inbox.map((i) => (i.id === id ? { ...i, unread: false } : i)),
    }));
  }, []);

  const replyInbox = useCallback((id: string, _reply: string) => {
    setState((s) => ({
      ...s,
      inbox: s.inbox.map((i) =>
        i.id === id ? { ...i, unread: false, replied: true } : i,
      ),
    }));
  }, []);

  const addCampaign = useCallback(
    (input: {
      name: string;
      goal: string;
      platforms: Platform[];
      startAt: string;
      endAt: string;
      posts: Omit<CampaignPost, "id" | "publishedAt">[];
    }) => {
      setState((s) => ({
        ...s,
        campaigns: [
          {
            id: `camp-${crypto.randomUUID().slice(0, 8)}`,
            brandId: s.activeBrandId,
            name: input.name,
            goal: input.goal,
            platforms: input.platforms,
            status: "draft",
            startAt: new Date(input.startAt).toISOString(),
            endAt: new Date(input.endAt).toISOString(),
            posts: input.posts.map((p) => ({
              ...p,
              id: `cp-${crypto.randomUUID().slice(0, 8)}`,
              scheduledAt: new Date(p.scheduledAt).toISOString(),
            })),
          },
          ...s.campaigns,
        ],
      }));
    },
    [],
  );

  const setCampaignStatus = useCallback(
    (id: string, status: CampaignStatus) => {
      setState((s) => ({
        ...s,
        campaigns: s.campaigns.map((c) => {
          if (c.id !== id) return c;
          if (status === "running") {
            return {
              ...c,
              status,
              posts: c.posts.map((p) =>
                p.status === "draft"
                  ? { ...p, status: "scheduled" as const }
                  : p,
              ),
            };
          }
          return { ...c, status };
        }),
      }));
    },
    [],
  );

  const completeCampaign = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      campaigns: s.campaigns.map((c) => {
        if (c.id !== id) return c;
        const posts = c.posts.map((p) =>
          p.status === "scheduled" || p.status === "draft"
            ? {
                ...p,
                status: "published" as const,
                publishedAt: new Date().toISOString(),
              }
            : p,
        );
        return {
          ...c,
          status: "completed" as const,
          completedAt: new Date().toISOString(),
          posts,
          metrics: simulateMetrics(posts),
        };
      }),
    }));
  }, []);

  const resetSampleData = useCallback(() => {
    setState(SEED_STATE);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_STATE));
  }, []);

  const activeBrand =
    state.brands.find((b) => b.id === state.activeBrandId) ?? state.brands[0]!;

  const value = useMemo<StoreValue>(
    () => ({
      ready,
      state,
      activeBrand,
      brandPosts: state.posts.filter((p) => p.brandId === activeBrand.id),
      brandInbox: state.inbox.filter((i) => i.brandId === activeBrand.id),
      brandCampaigns: state.campaigns.filter(
        (c) => c.brandId === activeBrand.id,
      ),
      setActiveBrandId,
      addBrand,
      addPost,
      updateVariantStatus,
      markInboxRead,
      replyInbox,
      addCampaign,
      setCampaignStatus,
      completeCampaign,
      resetSampleData,
    }),
    [
      ready,
      state,
      activeBrand,
      setActiveBrandId,
      addBrand,
      addPost,
      updateVariantStatus,
      markInboxRead,
      replyInbox,
      addCampaign,
      setCampaignStatus,
      completeCampaign,
      resetSampleData,
    ],
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
