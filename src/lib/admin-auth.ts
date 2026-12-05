import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Minimal admin gate: a shared access code (ADMIN_ACCESS_CODE) exchanged for an HMAC-signed,
 * HttpOnly, expiring cookie. This is an interim control for a demo/MVP. Production should move
 * to Supabase Auth + the `user_roles` table (see supabase/migrations/0001_init.sql).
 * There is NO default code: if the env vars are missing, the admin area stays closed.
 */
const COOKIE = "fs_admin";
const TTL_SECONDS = 60 * 60 * 8;

export function adminConfigured(): boolean {
  return !!process.env.ADMIN_ACCESS_CODE && (process.env.ADMIN_SESSION_SECRET?.length ?? 0) >= 32;
}

const sign = (payload: string) => createHmac("sha256", process.env.ADMIN_SESSION_SECRET!).update(payload).digest("hex");

function safeEqual(a: string, b: string) {
  const ha = createHmac("sha256", "cmp").update(a).digest();
  const hb = createHmac("sha256", "cmp").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export function checkAccessCode(input: string): boolean {
  return adminConfigured() && safeEqual(input, process.env.ADMIN_ACCESS_CODE!);
}

export async function startAdminSession() {
  const exp = Math.floor(Date.now() / 1000) + TTL_SECONDS;
  const value = `${exp}.${sign(`admin:${exp}`)}`;
  (await cookies()).set(COOKIE, value, {
    httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: TTL_SECONDS,
  });
}

export async function endAdminSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin(): Promise<boolean> {
  if (!adminConfigured()) return false;
  const v = (await cookies()).get(COOKIE)?.value;
  if (!v) return false;
  const [exp, mac] = v.split(".");
  if (!exp || !mac || !/^\d+$/.test(exp) || Number(exp) < Date.now() / 1000) return false;
  return safeEqual(mac, sign(`admin:${exp}`));
}
