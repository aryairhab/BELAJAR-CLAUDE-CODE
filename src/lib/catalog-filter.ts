import { categories, isBusinessTypeSlug, products, recommendations } from "./catalog";
import type { BusinessTypeSlug, CategorySlug, Product } from "./types";

export type SortKey = "relevan" | "harga-asc" | "harga-desc" | "nama";
export type PriceBand = "" | "lt500" | "500-1000" | "gt1000";

export interface CatalogQuery {
  q: string;
  kategori: CategorySlug | "";
  kebutuhan: BusinessTypeSlug | "";
  /** When true, show all products even if a business type is selected. */
  semua: boolean;
  harga: PriceBand;
  tersedia: boolean;
  urut: SortKey;
}

const sorts: SortKey[] = ["relevan", "harga-asc", "harga-desc", "nama"];
const bands: PriceBand[] = ["", "lt500", "500-1000", "gt1000"];

export function parseQuery(get: (k: string) => string | null): CatalogQuery {
  const kat = get("kategori") ?? "";
  const keb = get("kebutuhan");
  const harga = (get("harga") ?? "") as PriceBand;
  const urut = (get("urut") ?? "relevan") as SortKey;
  return {
    q: (get("q") ?? "").slice(0, 80),
    kategori: categories.some((c) => c.slug === kat) ? (kat as CategorySlug) : "",
    kebutuhan: isBusinessTypeSlug(keb) ? keb : "",
    semua: get("semua") === "1",
    harga: bands.includes(harga) ? harga : "",
    tersedia: get("tersedia") === "1",
    urut: sorts.includes(urut) ? urut : "relevan",
  };
}

export function toSearchParams(q: CatalogQuery): URLSearchParams {
  const sp = new URLSearchParams();
  if (q.q) sp.set("q", q.q);
  if (q.kategori) sp.set("kategori", q.kategori);
  if (q.kebutuhan) sp.set("kebutuhan", q.kebutuhan);
  if (q.kebutuhan && q.semua) sp.set("semua", "1");
  if (q.harga) sp.set("harga", q.harga);
  if (q.tersedia) sp.set("tersedia", "1");
  if (q.urut !== "relevan") sp.set("urut", q.urut);
  return sp;
}

const inBand = (price: number, band: PriceBand) =>
  band === "" || (band === "lt500" ? price < 500000 : band === "500-1000" ? price >= 500000 && price <= 1000000 : price > 1000000);

export interface CatalogResult { items: Product[]; recommendedSlugs: Set<string> }

export function filterCatalog(query: CatalogQuery): CatalogResult {
  const rec = query.kebutuhan ? recommendations[query.kebutuhan] : [];
  const recSet = new Set(rec);
  const needle = query.q.trim().toLowerCase();

  let items = products.filter((p) => {
    if (query.kebutuhan && !query.semua && !recSet.has(p.slug)) return false;
    if (query.kategori && p.categorySlug !== query.kategori) return false;
    if (query.tersedia && p.availability !== "available") return false;
    if (!inBand(p.demoMonthlyPrice, query.harga)) return false;
    if (needle) {
      const hay = `${p.name} ${p.shortDescription} ${p.material}`.toLowerCase();
      if (!needle.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  });

  items = [...items].sort((a, b) => {
    switch (query.urut) {
      case "harga-asc": return a.demoMonthlyPrice - b.demoMonthlyPrice;
      case "harga-desc": return b.demoMonthlyPrice - a.demoMonthlyPrice;
      case "nama": return a.name.localeCompare(b.name, "id");
      default: {
        // relevance: recommended first (by recommendation order), then catalogue order
        const ia = rec.indexOf(a.slug), ib = rec.indexOf(b.slug);
        if (ia !== -1 || ib !== -1) return (ia === -1 ? 1e6 : ia) - (ib === -1 ? 1e6 : ib);
        return 0;
      }
    }
  });
  return { items, recommendedSlugs: recSet };
}
