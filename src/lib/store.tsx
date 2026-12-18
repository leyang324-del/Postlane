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
  InboxItem,
  Platform,
  PostStatus,
  ScheduledPost,
} from "@/lib/types";

const STORAGE_KEY = "postlane-state-v1";

interface StoreValue {
  ready: boolean;
  state: AppState;
  activeBrand: Brand;
  brandPosts: ScheduledPost[];
  brandInbox: InboxItem[];
  setActiveBrandId: (id: string) => void;
  addBrand: (brand: Omit<Brand, "id" | "followers"> & { followers?: number }) => void;
  addPost: (input: {
    platforms: Platform[];
    caption: string;
    scheduledAt: string;
    status: PostStatus;
    mediaLabel?: string;
    firstComment?: string;
  }) => void;
  updatePostStatus: (id: string, status: PostStatus) => void;
  markInboxRead: (id: string) => void;
  replyInbox: (id: string, reply: string) => void;
  resetSampleData: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

function loadState(): AppState {
  if (typeof window === "undefined") return SEED_STATE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_STATE;
    const parsed = JSON.parse(raw) as AppState;
    if (!parsed.brands?.length || !parsed.activeBrandId) return SEED_STATE;
    return parsed;
  } catch {
    return SEED_STATE;
  }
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
      platforms: Platform[];
      caption: string;
      scheduledAt: string;
      status: PostStatus;
      mediaLabel?: string;
      firstComment?: string;
    }) => {
      setState((s) => ({
        ...s,
        posts: [
          {
            id: `post-${crypto.randomUUID().slice(0, 8)}`,
            brandId: s.activeBrandId,
            ...input,
          },
          ...s.posts,
        ],
      }));
    },
    [],
  );

  const updatePostStatus = useCallback((id: string, status: PostStatus) => {
    setState((s) => ({
      ...s,
      posts: s.posts.map((p) => (p.id === id ? { ...p, status } : p)),
    }));
  }, []);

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
      setActiveBrandId,
      addBrand,
      addPost,
      updatePostStatus,
      markInboxRead,
      replyInbox,
      resetSampleData,
    }),
    [
      ready,
      state,
      activeBrand,
      setActiveBrandId,
      addBrand,
      addPost,
      updatePostStatus,
      markInboxRead,
      replyInbox,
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
