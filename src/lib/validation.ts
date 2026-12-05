import { z } from "zod";
import { businessTypes, categories, getProduct } from "./catalog";

/** Normalise Indonesian mobile numbers to +62 form. Returns null when invalid. */
export function normalizeWhatsapp(input: string): string | null {
  let d = input.replace(/[\s\-().]/g, "");
  if (!/^\+?\d+$/.test(d)) return null;
  d = d.replace(/^\+/, "");
  if (d.startsWith("0")) d = "62" + d.slice(1);
  else if (d.startsWith("8")) d = "62" + d;
  if (!d.startsWith("62")) return null;
  const national = d.slice(2);
  if (!/^8\d{8,12}$/.test(national)) return null; // Indonesian mobile: 8xx + 8–12 digits
  return "+" + d;
}

const name = (label: string) =>
  z.string().trim().min(2, `${label} minimal 2 karakter`).max(100, `${label} maksimal 100 karakter`);

const email = z.string().trim().toLowerCase().max(160, "Email terlalu panjang").pipe(z.email("Format email tidak valid"));

const whatsapp = z.string().trim().min(1, "Mohon isi nomor WhatsApp Anda")
  .transform((v, ctx) => {
    const n = normalizeWhatsapp(v);
    if (!n) { ctx.addIssue({ code: "custom", message: "Mohon gunakan nomor WhatsApp Indonesia, contohnya 0812xxxxxxxx" }); return z.NEVER; }
    return n;
  });

const businessSlugs = businessTypes.map((b) => b.slug) as [string, ...string[]];
const categorySlugs = categories.map((c) => c.slug) as [string, ...string[]];

export const rentalItemSchema = z.object({
  slug: z.string().refine((s) => !!getProduct(s), "Produk tidak dikenali"),
  quantity: z.number().int("Jumlah harus bilangan bulat").min(1, "Jumlah minimal 1").max(50, "Jumlah maksimal 50"),
  durationMonths: z.number().int().min(1, "Durasi minimal 1 bulan").max(36, "Durasi maksimal 36 bulan"),
});

export const rentalRequestSchema = z.object({
  customerName: name("Nama"),
  email,
  whatsapp,
  businessType: z.enum(businessSlugs, "Pilih jenis bisnis"),
  deliveryAddress: z.string().trim().min(10, "Alamat pengiriman minimal 10 karakter").max(500, "Alamat maksimal 500 karakter"),
  notes: z.string().trim().max(1000, "Catatan maksimal 1000 karakter").optional().default(""),
  requestedStartDate: z.string().trim().optional().default("").refine(
    (v) => v === "" || (/^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v))), "Tanggal tidak valid"),
  items: z.array(rentalItemSchema).min(1, "Pilih minimal satu produk").max(30, "Maksimal 30 jenis produk per permintaan")
    .refine((a) => new Set(a.map((i) => i.slug)).size === a.length, "Ada produk yang terduplikasi"),
  /** Honeypot: real users never fill this. */
  website: z.string().max(0).optional().default(""),
});
export type RentalRequestInput = z.infer<typeof rentalRequestSchema>;

export const conditionOptions = [
  { value: "sangat-baik", label: "Sangat baik: nyaris seperti baru" },
  { value: "baik", label: "Baik: ada tanda pemakaian wajar" },
  { value: "perlu-perbaikan", label: "Perlu perbaikan" },
  { value: "tidak-yakin", label: "Tidak yakin: mohon dinilai saat inspeksi" },
] as const;

export const ASSET_PHOTO_MAX = 6;
export const ASSET_PHOTO_MAX_BYTES = 5 * 1024 * 1024;
export const ASSET_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;

export const assetSubmissionSchema = z.object({
  ownerName: name("Nama pemilik"),
  email,
  whatsapp,
  assetName: name("Nama barang"),
  category: z.enum(categorySlugs, "Mohon pilih kategori barang"),
  brand: z.string().trim().max(80).optional().default(""),
  model: z.string().trim().max(80).optional().default(""),
  condition: z.enum(conditionOptions.map((c) => c.value) as [string, ...string[]], "Mohon pilih kondisi barang"),
  quantity: z.coerce.number("Jumlah harus angka").int("Jumlah harus bilangan bulat").min(1, "Minimal 1 unit").max(500, "Maksimal 500 unit"),
  estimatedValue: z.string().trim().optional().default("")
    .transform((v, ctx) => {
      if (v === "") return null;
      const n = Number(v.replace(/[.\s]/g, "").replace(/^Rp/i, ""));
      if (!Number.isFinite(n) || n < 0 || n > 10_000_000_000) {
        ctx.addIssue({ code: "custom", message: "Perkiraan harga harus berupa angka rupiah" }); return z.NEVER;
      }
      return n;
    }),
  description: z.string().trim().min(20, "Ceritakan sedikit lebih lengkap ya, minimal 20 karakter").max(1500, "Deskripsi maksimal 1500 karakter"),
  preferredService: z.enum(["titip_sewa", "titip_jual"], "Mohon pilih Titip Sewa atau Titip Jual"),
  acknowledged: z.literal("true", "Mohon centang pernyataan ini agar kami bisa melanjutkan"),
  website: z.string().max(0).optional().default(""),
});
export type AssetSubmissionInput = z.infer<typeof assetSubmissionSchema>;

export type FieldErrors = Record<string, string>;

export function flattenErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_form";
    if (!(key in out)) out[key] = issue.message;
  }
  return out;
}

/** Validate photo metadata (type/size/count). Content sniffing happens on the server. */
export function validatePhotos(files: { name: string; type: string; size: number }[]): string | null {
  if (files.length < 1) return "Mohon unggah minimal 1 foto barang Anda";
  if (files.length > ASSET_PHOTO_MAX) return `Maksimal ${ASSET_PHOTO_MAX} foto`;
  for (const f of files) {
    if (!(ASSET_PHOTO_TYPES as readonly string[]).includes(f.type)) return `${f.name}: hanya JPG, PNG, atau WebP`;
    if (f.size > ASSET_PHOTO_MAX_BYTES) return `${f.name}: ukuran maksimal 5 MB`;
    if (f.size === 0) return `${f.name}: file kosong`;
  }
  return null;
}

export function sniffImage(bytes: Uint8Array): "image/jpeg" | "image/png" | "image/webp" | null {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "image/png";
  if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
      bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return "image/webp";
  return null;
}
