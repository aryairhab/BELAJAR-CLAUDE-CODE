import { describe, expect, it } from "vitest";
import { assetSubmissionSchema, normalizeWhatsapp, rentalRequestSchema, sniffImage, validatePhotos } from "../src/lib/validation";
import { filterCatalog, parseQuery } from "../src/lib/catalog-filter";
import { products, recommendations } from "../src/lib/catalog";

const validRental = {
  customerName: "Budi Santoso", email: "budi@example.com", whatsapp: "0812 3456 7890", businessType: "coffee-shop",
  deliveryAddress: "Jl. Mawar No. 5, Bandung", items: [{ slug: "kursi-kafe-stackable", quantity: 4, durationMonths: 3 }],
};

describe("whatsapp", () => {
  it("normalises Indonesian formats", () => {
    expect(normalizeWhatsapp("0812-3456-7890")).toBe("+6281234567890");
    expect(normalizeWhatsapp("+62 812 3456 7890")).toBe("+6281234567890");
    expect(normalizeWhatsapp("81234567890")).toBe("+6281234567890");
  });
  it("rejects invalid", () => {
    for (const bad of ["", "abc", "12345", "+1 202 555 0100", "0212345678"]) expect(normalizeWhatsapp(bad)).toBeNull();
  });
});

describe("rental request schema", () => {
  it("accepts a valid request and defaults optional fields", () => {
    const r = rentalRequestSchema.safeParse(validRental);
    expect(r.success).toBe(true);
    if (r.success) { expect(r.data.whatsapp).toBe("+6281234567890"); expect(r.data.notes).toBe(""); }
  });
  it("rejects empty cart, unknown product, bad qty, duplicates, bad email", () => {
    expect(rentalRequestSchema.safeParse({ ...validRental, items: [] }).success).toBe(false);
    expect(rentalRequestSchema.safeParse({ ...validRental, items: [{ slug: "nope", quantity: 1, durationMonths: 1 }] }).success).toBe(false);
    expect(rentalRequestSchema.safeParse({ ...validRental, items: [{ slug: "kursi-kafe-stackable", quantity: 0, durationMonths: 1 }] }).success).toBe(false);
    const dup = { slug: "kursi-kafe-stackable", quantity: 1, durationMonths: 1 };
    expect(rentalRequestSchema.safeParse({ ...validRental, items: [dup, dup] }).success).toBe(false);
    expect(rentalRequestSchema.safeParse({ ...validRental, email: "x" }).success).toBe(false);
    expect(rentalRequestSchema.safeParse({ ...validRental, businessType: "hotel" }).success).toBe(false);
  });
  it("has no payment field: payment is never collected at submission", () => {
    const r = rentalRequestSchema.safeParse({ ...validRental, payment: "card" });
    expect(r.success && "payment" in r.data).toBe(false);
  });
});

const validAsset = {
  ownerName: "Sari", email: "sari@example.com", whatsapp: "081234567890", assetName: "Oven konveksi", category: "peralatan-dapur-komersial",
  condition: "baik", quantity: "1", description: "Oven konveksi 5 tray, dipakai 2 tahun, berfungsi normal.", preferredService: "titip_sewa", acknowledged: "true",
};

describe("asset submission schema", () => {
  it("accepts valid and parses optional price", () => {
    const r = assetSubmissionSchema.safeParse({ ...validAsset, estimatedValue: "Rp 5.000.000" });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.estimatedValue).toBe(5000000);
    const empty = assetSubmissionSchema.safeParse(validAsset);
    expect(empty.success && empty.data.estimatedValue).toBeNull();
  });
  it("requires acknowledgement that submission is not acceptance, and a valid service", () => {
    expect(assetSubmissionSchema.safeParse({ ...validAsset, acknowledged: undefined }).success).toBe(false);
    expect(assetSubmissionSchema.safeParse({ ...validAsset, preferredService: "hibah" }).success).toBe(false);
  });
  it("rejects short description / bad quantity", () => {
    expect(assetSubmissionSchema.safeParse({ ...validAsset, description: "pendek" }).success).toBe(false);
    expect(assetSubmissionSchema.safeParse({ ...validAsset, quantity: "0" }).success).toBe(false);
    expect(assetSubmissionSchema.safeParse({ ...validAsset, quantity: "abc" }).success).toBe(false);
  });
});

describe("photos", () => {
  it("validates count, type and size", () => {
    expect(validatePhotos([])).toMatch(/minimal 1/);
    expect(validatePhotos([{ name: "a.gif", type: "image/gif", size: 10 }])).toMatch(/JPG/);
    expect(validatePhotos([{ name: "a.jpg", type: "image/jpeg", size: 6 * 1024 * 1024 }])).toMatch(/5 MB/);
    expect(validatePhotos([{ name: "a.jpg", type: "image/jpeg", size: 1000 }])).toBeNull();
  });
  it("sniffs real content", () => {
    expect(sniffImage(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]))).toBe("image/jpeg");
    expect(sniffImage(new Uint8Array([0x89, 0x50, 0x4e, 0x47]))).toBe("image/png");
    expect(sniffImage(new TextEncoder().encode("<?php echo 1;"))).toBeNull();
  });
});

describe("catalog filter", () => {
  const q = (s: string) => parseQuery((k) => new URLSearchParams(s).get(k));
  it("business type shows recommendations only, never a fixed package; semua=1 shows everything", () => {
    const rec = filterCatalog(q("kebutuhan=coffee-shop"));
    expect(rec.items.map((p) => p.slug).sort()).toEqual([...recommendations["coffee-shop"]].sort());
    expect(rec.items.length).toBeLessThan(products.length);
    const all = filterCatalog(q("kebutuhan=coffee-shop&semua=1"));
    expect(all.items.length).toBe(products.length);
    expect(all.items[0].slug).toBe(recommendations["coffee-shop"][0]);
  });
  it("Sewa without params shows the full catalogue", () => {
    expect(filterCatalog(q("")).items.length).toBe(products.length);
  });
  it("search, category, price and sort work together; bad params are ignored", () => {
    expect(filterCatalog(q("q=espresso")).items.map((p) => p.slug)).toEqual(["mesin-espresso-2-group"]);
    expect(filterCatalog(q("kategori=peralatan-minuman")).items.every((p) => p.categorySlug === "peralatan-minuman")).toBe(true);
    expect(filterCatalog(q("harga=lt500")).items.every((p) => p.demoMonthlyPrice < 500000)).toBe(true);
    const asc = filterCatalog(q("urut=harga-asc")).items.map((p) => p.demoMonthlyPrice);
    expect([...asc].sort((a, b) => a - b)).toEqual(asc);
    expect(filterCatalog(q("kategori=hacked&harga=zzz&urut=zzz&kebutuhan=zzz")).items.length).toBe(products.length);
  });
  it("all recommendation slugs exist", () => {
    for (const list of Object.values(recommendations)) for (const s of list) expect(products.some((p) => p.slug === s)).toBe(true);
  });
});
