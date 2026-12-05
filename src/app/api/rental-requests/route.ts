import { NextResponse } from "next/server";
import { getProduct } from "@/lib/catalog";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { flattenErrors, rentalRequestSchema } from "@/lib/validation";
import { getStore } from "@/lib/store";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!rateLimit(`rental:${clientKey(req)}`)) {
    return NextResponse.json({ error: "Terlalu banyak percobaan. Coba lagi sebentar lagi." }, { status: 429 });
  }
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > 100_000) return NextResponse.json({ error: "Permintaan terlalu besar." }, { status: 413 });

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Format permintaan tidak valid." }, { status: 400 }); }

  const parsed = rentalRequestSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ errors: flattenErrors(parsed.error) }, { status: 400 });
  const d = parsed.data;
  if (d.website) return NextResponse.json({ error: "Permintaan ditolak." }, { status: 400 });

  try {
    const store = await getStore();
    const rec = await store.createRental({
      customerName: d.customerName, email: d.email, whatsapp: d.whatsapp, businessType: d.businessType,
      deliveryAddress: d.deliveryAddress, notes: d.notes, requestedStartDate: d.requestedStartDate,
      // Names are re-derived server-side from the slug: never trust client-supplied product names.
      items: d.items.map((i) => ({ slug: i.slug, name: getProduct(i.slug)!.name, quantity: i.quantity, durationMonths: i.durationMonths })),
    });
    return NextResponse.json({ code: rec.code, persistence: store.mode }, { status: 201 });
  } catch (e) {
    console.error("rental-request failed", e);
    return NextResponse.json({ error: "Gagal menyimpan permintaan. Silakan coba lagi." }, { status: 500 });
  }
}
