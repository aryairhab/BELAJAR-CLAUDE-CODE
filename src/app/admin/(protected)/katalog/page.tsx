import { categories, products } from "@/lib/catalog";
import { formatIDR } from "@/lib/format";

export default function AdminCatalog() {
  return (
    <>
      <h1 className="text-[32px]">Katalog (hanya baca)</h1>
      <p className="mt-3 max-w-2xl rounded-md bg-warn-tint p-4 text-[14.5px] text-warn">
        Pengelolaan produk, kategori, dan ketersediaan belum diimplementasikan. Katalog saat ini adalah data demo di kode
        (<code>src/lib/catalog.ts</code>). Tabel <code>products</code> sudah dirancang di skema Supabase untuk fase berikutnya.
      </p>
      <div className="card mt-8 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-[14.5px]">
          <thead className="border-b border-line bg-sand/50 text-[13px] uppercase tracking-wider text-muted"><tr><th className="p-4">Produk</th><th className="p-4">Kategori</th><th className="p-4">Harga demo</th><th className="p-4">Ketersediaan demo</th></tr></thead>
          <tbody className="divide-y divide-line">
            {products.map((p) => (
              <tr key={p.slug}><td className="p-4">{p.name}</td><td className="p-4">{categories.find((c) => c.slug === p.categorySlug)?.name}</td><td className="p-4">{formatIDR(p.demoMonthlyPrice)}</td><td className="p-4">{p.availability}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
