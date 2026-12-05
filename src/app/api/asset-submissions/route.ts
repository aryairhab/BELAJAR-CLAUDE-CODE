import { NextResponse } from "next/server";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import {
  ASSET_PHOTO_MAX_BYTES, assetSubmissionSchema, flattenErrors, sniffImage, validatePhotos,
} from "@/lib/validation";
import { getStore } from "@/lib/store";
import type { PhotoUpload } from "@/lib/store/types";

export const runtime = "nodejs";
const MAX_TOTAL = 4_400_000; // stays under typical serverless body limits (~4.5 MB)

export async function POST(req: Request) {
  if (!rateLimit(`asset:${clientKey(req)}`, 4)) {
    return NextResponse.json({ error: "Terlalu banyak percobaan. Coba lagi sebentar lagi." }, { status: 429 });
  }
  if (Number(req.headers.get("content-length") ?? 0) > MAX_TOTAL + 200_000) {
    return NextResponse.json({ errors: { photos: "Total ukuran foto terlalu besar (maksimal ±4 MB setelah dikompres)." } }, { status: 413 });
  }

  let form: FormData;
  try { form = await req.formData(); } catch { return NextResponse.json({ error: "Format permintaan tidak valid." }, { status: 400 }); }

  const fields: Record<string, string> = {};
  for (const [k, v] of form.entries()) if (typeof v === "string") fields[k] = v;
  const parsed = assetSubmissionSchema.safeParse(fields);
  const errors = parsed.success ? {} : flattenErrors(parsed.error);

  const files = form.getAll("photos").filter((f): f is File => typeof f !== "string");
  const photoError = validatePhotos(files);
  if (photoError) errors.photos = photoError;
  else if (files.reduce((n, f) => n + f.size, 0) > MAX_TOTAL) errors.photos = "Total ukuran foto terlalu besar (maksimal ±4 MB).";

  if (Object.keys(errors).length || !parsed.success) return NextResponse.json({ errors }, { status: 400 });
  const d = parsed.data;
  if (d.website) return NextResponse.json({ error: "Permintaan ditolak." }, { status: 400 });

  // Sniff real file content; never trust the declared MIME type or the file name.
  const uploads: PhotoUpload[] = [];
  for (const f of files) {
    const bytes = new Uint8Array(await f.arrayBuffer());
    const real = sniffImage(bytes);
    if (!real || bytes.length > ASSET_PHOTO_MAX_BYTES) {
      return NextResponse.json({ errors: { photos: `${f.name}: isi file bukan gambar JPG/PNG/WebP yang valid.` } }, { status: 400 });
    }
    uploads.push({ name: f.name, type: real, size: bytes.length, bytes });
  }

  try {
    const store = await getStore();
    const rec = await store.createAsset({
      ownerName: d.ownerName, email: d.email, whatsapp: d.whatsapp, assetName: d.assetName, category: d.category,
      brand: d.brand, model: d.model, condition: d.condition, quantity: d.quantity, estimatedValue: d.estimatedValue,
      description: d.description, preferredService: d.preferredService,
    }, uploads);
    return NextResponse.json({ code: rec.code, persistence: store.mode, photosStored: rec.photos.every((p) => p.stored) }, { status: 201 });
  } catch (e) {
    console.error("asset-submission failed", e);
    return NextResponse.json({ error: "Gagal menyimpan pengajuan. Silakan coba lagi." }, { status: 500 });
  }
}
