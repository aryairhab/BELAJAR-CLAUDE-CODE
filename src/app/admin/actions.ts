"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { adminConfigured, checkAccessCode, endAdminSession, isAdmin, startAdminSession } from "@/lib/admin-auth";
import { rateLimit } from "@/lib/rate-limit";
import { getStore } from "@/lib/store";
import { applyAction, assetActions, rentalActions } from "@/lib/workflow";

export async function loginAction(_prev: { error?: string } | undefined, formData: FormData): Promise<{ error?: string }> {
  if (!adminConfigured()) return { error: "Area admin belum dikonfigurasi (ADMIN_ACCESS_CODE dan ADMIN_SESSION_SECRET)." };
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rateLimit(`admin-login:${ip}`, 5, 5 * 60_000)) return { error: "Terlalu banyak percobaan. Coba lagi dalam beberapa menit." };
  if (!checkAccessCode(String(formData.get("code") ?? ""))) return { error: "Kode akses salah." };
  await startAdminSession();
  redirect("/admin");
}

export async function logoutAction() {
  await endAdminSession();
  redirect("/admin/login");
}

type Result = { error?: string; ok?: string };

export async function rentalAction(_prev: Result | undefined, formData: FormData): Promise<Result> {
  if (!(await isAdmin())) return { error: "Sesi admin tidak valid. Silakan masuk kembali." };
  const id = String(formData.get("id") ?? "");
  const note = String(formData.get("note") ?? "").trim().slice(0, 1000);
  const store = await getStore();
  const rec = await store.getRental(id);
  if (!rec) return { error: "Permintaan tidak ditemukan." };
  const res = applyAction(rec as unknown as Record<string, unknown>, rentalActions(rec.status), String(formData.get("action") ?? ""), note);
  if (!res.ok) return { error: res.error };
  const at = new Date().toISOString();
  await store.updateRental(id, res.patch as { status: typeof rec.status }, { at, actor: "admin", action: res.action.id, note: note || undefined, from: rec.status, to: String(res.patch.status) });
  revalidatePath("/admin", "layout");
  return { ok: `Status diperbarui: ${res.action.label}` };
}

export async function assetAction(_prev: Result | undefined, formData: FormData): Promise<Result> {
  if (!(await isAdmin())) return { error: "Sesi admin tidak valid. Silakan masuk kembali." };
  const id = String(formData.get("id") ?? "");
  const note = String(formData.get("note") ?? "").trim().slice(0, 1000);
  const store = await getStore();
  const rec = await store.getAsset(id);
  if (!rec) return { error: "Barang tidak ditemukan." };
  const res = applyAction(rec as unknown as Record<string, unknown>, assetActions(rec), String(formData.get("action") ?? ""), note);
  if (!res.ok) return { error: res.error };
  const at = new Date().toISOString();
  await store.updateAsset(id, res.patch, { at, actor: "admin", action: res.action.id, note: note || undefined, from: rec.verificationStatus, to: String(res.patch.verificationStatus ?? "") || undefined });
  revalidatePath("/admin", "layout");
  return { ok: `Diperbarui: ${res.action.label}` };
}
