import "server-only";
import { LocalStore } from "./local";
import type { Store } from "./types";

let cached: Store | null = null;

export function supabaseConfigured() {
  return !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export async function getStore(): Promise<Store> {
  if (cached) return cached;
  if (supabaseConfigured()) {
    const { SupabaseStore } = await import("./supabase");
    cached = new SupabaseStore(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
  } else {
    cached = new LocalStore();
  }
  return cached;
}
