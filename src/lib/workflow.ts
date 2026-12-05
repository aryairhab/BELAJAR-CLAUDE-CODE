/**
 * Operational state machines (see DATABASE_SCHEMA.md §6).
 * Pure functions: the server applies only actions this module offers.
 */

export const RENTAL_STATUSES = [
  "submitted", "under_review", "awaiting_customer_confirmation", "confirmed", "preparing",
  "dispatched", "inspection_pending", "approved_by_customer", "payment_pending", "paid", "active", "completed",
] as const;
export type RentalStatus = (typeof RENTAL_STATUSES)[number] | "cancelled";

export const rentalStatusLabel: Record<RentalStatus, string> = {
  submitted: "Permintaan masuk",
  under_review: "Sedang ditinjau",
  awaiting_customer_confirmation: "Menunggu konfirmasi penyewa",
  confirmed: "Dikonfirmasi",
  preparing: "Disiapkan",
  dispatched: "Dalam pengiriman",
  inspection_pending: "Menunggu inspeksi penyewa",
  approved_by_customer: "Disetujui penyewa",
  payment_pending: "Menunggu pembayaran",
  paid: "Pembayaran terverifikasi",
  active: "Sewa aktif",
  completed: "Selesai",
  cancelled: "Dibatalkan",
};

export interface Action {
  id: string;
  label: string;
  /** Resulting values on the record. */
  set: Record<string, string>;
  requiresNote?: boolean;
  tone?: "primary" | "danger" | "neutral";
  hint?: string;
}

export function rentalActions(status: RentalStatus): Action[] {
  if (status === "cancelled" || status === "completed") return [];
  const i = RENTAL_STATUSES.indexOf(status);
  const next = RENTAL_STATUSES[i + 1];
  const actions: Action[] = [];
  if (next) {
    const hints: Partial<Record<RentalStatus, string>> = {
      approved_by_customer: "Pembayaran baru boleh jatuh tempo setelah penyewa menyetujui hasil inspeksi.",
      payment_pending: "Hanya tersedia setelah penyewa menyetujui produk.",
      paid: "Verifikasi manual oleh admin. Penyewa tidak dapat menandai lunas sendiri.",
    };
    actions.push({ id: `to_${next}`, label: `Tandai: ${rentalStatusLabel[next]}`, set: { status: next }, tone: "primary", hint: hints[next] });
  }
  if (status === "inspection_pending") {
    actions.push({
      id: "mismatch_replace", label: "Produk tidak sesuai: siapkan pengganti", set: { status: "preparing" },
      requiresNote: true, tone: "neutral", hint: "Penanganan mengikuti kebijakan yang belum final. Catat kesepakatan dengan penyewa.",
    });
  }
  if (i < RENTAL_STATUSES.indexOf("active")) {
    actions.push({ id: "cancel", label: "Batalkan permintaan", set: { status: "cancelled" }, requiresNote: true, tone: "danger" });
  }
  return actions;
}

/* ------------------------------ Assets ------------------------------ */

export const VERIFICATION = ["submitted", "preliminary_review", "initially_approved", "inspection_scheduled", "needs_repair", "rejected", "approved"] as const;
export type Verification = (typeof VERIFICATION)[number];
export type AgreementStatus = "not_started" | "pending" | "signed" | "ended";
export type PickupStatus = "not_scheduled" | "scheduled" | "collected";
export type ListingStatus = "not_listed" | "draft" | "published" | "withdrawn";

export interface AssetState {
  verificationStatus: Verification;
  agreementStatus: AgreementStatus;
  pickupStatus: PickupStatus;
  listingStatus: ListingStatus;
}

export const verificationLabel: Record<Verification, string> = {
  submitted: "Diajukan",
  preliminary_review: "Verifikasi awal",
  initially_approved: "Persetujuan awal (belum final)",
  inspection_scheduled: "Inspeksi fisik dijadwalkan",
  needs_repair: "Perlu perbaikan",
  rejected: "Ditolak",
  approved: "Lolos inspeksi",
};
export const agreementLabel: Record<AgreementStatus, string> = { not_started: "Belum dimulai", pending: "Menunggu tanda tangan", signed: "Ditandatangani", ended: "Berakhir" };
export const pickupLabel: Record<PickupStatus, string> = { not_scheduled: "Belum dijadwalkan", scheduled: "Dijadwalkan", collected: "Sudah diambil" };
export const listingLabel: Record<ListingStatus, string> = { not_listed: "Belum tayang", draft: "Draf listing", published: "Tayang", withdrawn: "Ditarik" };

export function assetActions(s: AssetState): Action[] {
  const a: Action[] = [];
  const v = s.verificationStatus;
  const terminal = v === "rejected";

  if (v === "submitted") a.push({ id: "v_prelim", label: "Mulai verifikasi awal", set: { verificationStatus: "preliminary_review" }, tone: "primary" });
  if (v === "preliminary_review") a.push({ id: "v_initial", label: "Beri persetujuan awal & hubungi via WhatsApp", set: { verificationStatus: "initially_approved" }, tone: "primary", hint: "Persetujuan awal bukan penerimaan final. Inspeksi fisik tetap wajib." });
  if (v === "initially_approved") a.push({ id: "v_schedule", label: "Jadwalkan inspeksi fisik", set: { verificationStatus: "inspection_scheduled" }, tone: "primary" });
  if (v === "inspection_scheduled" || v === "needs_repair") {
    if (v === "inspection_scheduled") a.push({ id: "v_repair", label: "Hasil: perlu perbaikan", set: { verificationStatus: "needs_repair" }, requiresNote: true, tone: "neutral", hint: "Catat opsi perbaikan yang didiskusikan." });
    a.push({
      id: "v_approve", label: v === "needs_repair" ? "Pemilik setuju perbaikan: lolos inspeksi" : "Hasil: layak, lolos inspeksi",
      set: { verificationStatus: "approved", ...(v === "needs_repair" ? { ownerConsentForRepair: "true" } : {}) },
      requiresNote: true, tone: "primary", hint: "Catat hasil kondisi, fungsi, kelengkapan, dan kesesuaian.",
    });
    if (v === "needs_repair") a.push({ id: "v_reschedule", label: "Jadwalkan ulang inspeksi", set: { verificationStatus: "inspection_scheduled" }, tone: "neutral" });
  }
  if (!terminal && v !== "approved") a.push({ id: "v_reject", label: "Tolak barang", set: { verificationStatus: "rejected" }, requiresNote: true, tone: "danger" });

  // Downstream tracks are locked until inspection passes. This enforces:
  // no agreement before inspection, no pickup before agreement, no listing before pickup.
  if (v === "approved") {
    if (s.agreementStatus === "not_started") a.push({ id: "a_pending", label: "Mulai perjanjian barang", set: { agreementStatus: "pending" }, tone: "primary" });
    if (s.agreementStatus === "pending") a.push({ id: "a_signed", label: "Catat perjanjian ditandatangani", set: { agreementStatus: "signed" }, requiresNote: true, tone: "primary", hint: "Catat ringkasan syarat yang disepakati. Jangan memakai angka komisi yang belum disetujui." });
  }
  if (v === "approved" && s.agreementStatus === "signed") {
    if (s.pickupStatus === "not_scheduled") a.push({ id: "p_sched", label: "Jadwalkan pengambilan barang", set: { pickupStatus: "scheduled" }, tone: "primary" });
    if (s.pickupStatus === "scheduled") a.push({ id: "p_collected", label: "Barang sudah diambil", set: { pickupStatus: "collected" }, tone: "primary" });
  }
  if (v === "approved" && s.agreementStatus === "signed" && s.pickupStatus === "collected") {
    if (s.listingStatus === "not_listed" || s.listingStatus === "withdrawn") a.push({ id: "l_draft", label: "Buat draf listing katalog", set: { listingStatus: "draft" }, tone: "primary", hint: "Siapkan (bersihkan, periksa) barang dulu. Publikasi hanya setelah detail, kondisi, harga, dan ketersediaan terverifikasi." });
    if (s.listingStatus === "draft") a.push({ id: "l_publish", label: "Tayangkan di katalog", set: { listingStatus: "published" }, requiresNote: true, tone: "primary", hint: "Catat bahwa detail, kondisi, harga, dan ketersediaan sudah diverifikasi." });
    if (s.listingStatus === "published") a.push({ id: "l_withdraw", label: "Tarik dari katalog", set: { listingStatus: "withdrawn" }, requiresNote: true, tone: "neutral" });
  }
  return a;
}

export function applyAction<T extends Record<string, unknown>>(
  record: T, actions: Action[], actionId: string, note: string,
): { ok: true; patch: Record<string, unknown>; action: Action } | { ok: false; error: string } {
  const action = actions.find((x) => x.id === actionId);
  if (!action) return { ok: false, error: "Tindakan tidak diizinkan pada status saat ini." };
  if (action.requiresNote && note.trim().length < 3) return { ok: false, error: "Catatan wajib diisi untuk tindakan ini." };
  const patch: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(action.set)) patch[k] = v === "true" ? true : v;
  void record;
  return { ok: true, patch, action };
}
