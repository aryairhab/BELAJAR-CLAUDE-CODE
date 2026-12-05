"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";
import type { RentalListItem } from "@/lib/types";
import { getProduct } from "@/lib/catalog";

const KEY = "furnishare.rental-list.v1";
export const MAX_QTY = 50;

interface Ctx {
  items: RentalListItem[];
  ready: boolean;
  count: number;
  add: (item: RentalListItem) => void;
  update: (slug: string, patch: Partial<Pick<RentalListItem, "quantity" | "durationMonths">>) => void;
  remove: (slug: string) => void;
  clear: () => void;
  has: (slug: string) => boolean;
}

const RentalListContext = createContext<Ctx | null>(null);

function sanitize(raw: unknown): RentalListItem[] {
  if (!Array.isArray(raw)) return [];
  const out: RentalListItem[] = [];
  for (const r of raw) {
    if (!r || typeof r !== "object") continue;
    const { slug, quantity, durationMonths } = r as Record<string, unknown>;
    if (typeof slug !== "string" || !getProduct(slug)) continue;
    const q = Number(quantity), d = Number(durationMonths);
    if (!Number.isInteger(q) || q < 1 || q > MAX_QTY || !Number.isInteger(d) || d < 1 || d > 36) continue;
    if (out.some((o) => o.slug === slug)) continue;
    out.push({ slug, quantity: q, durationMonths: d });
  }
  return out;
}

/* Tiny external store over localStorage so SSR/hydration is safe and tabs stay in sync. */
const listeners = new Set<() => void>();
let memory: string | null | undefined; // fallback when localStorage is unavailable

function getRaw(): string | null {
  if (memory !== undefined) return memory;
  try { return localStorage.getItem(KEY); } catch { return null; }
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => { listeners.delete(cb); window.removeEventListener("storage", cb); };
}
function writeRaw(next: string) {
  try { localStorage.setItem(KEY, next); memory = undefined; } catch { memory = next; }
  listeners.forEach((l) => l());
}
const noopSubscribe = () => () => {};

export function RentalListProvider({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(subscribe, getRaw, () => null);
  const ready = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const items = useMemo(() => {
    try { return sanitize(JSON.parse(raw ?? "[]")); } catch { return []; }
  }, [raw]);

  const persist = useCallback((next: RentalListItem[]) => writeRaw(JSON.stringify(next)), []);

  const value = useMemo<Ctx>(() => ({
    items, ready,
    count: items.reduce((n, i) => n + i.quantity, 0),
    add: (item) => {
      const existing = items.find((i) => i.slug === item.slug);
      persist(existing
        ? items.map((i) => i.slug === item.slug
          ? { ...i, quantity: Math.min(MAX_QTY, i.quantity + item.quantity), durationMonths: item.durationMonths } : i)
        : [...items, item]);
    },
    update: (slug, patch) => persist(items.map((i) => (i.slug === slug ? { ...i, ...patch } : i))),
    remove: (slug) => persist(items.filter((i) => i.slug !== slug)),
    clear: () => persist([]),
    has: (slug) => items.some((i) => i.slug === slug),
  }), [items, ready, persist]);

  return <RentalListContext.Provider value={value}>{children}</RentalListContext.Provider>;
}

export function useRentalList() {
  const ctx = useContext(RentalListContext);
  if (!ctx) throw new Error("useRentalList must be used inside RentalListProvider");
  return ctx;
}
