import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogView } from "@/components/catalog/CatalogView";

export const metadata: Metadata = {
  title: "Sewa — Katalog Furnitur & Peralatan F&B",
  description: "Jelajahi katalog sewa furnitur dan peralatan komersial untuk bisnis F&B. Cari, filter, dan urutkan.",
};

export default function SewaPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-site py-12 lg:py-16">
          <p className="eyebrow mb-3">Katalog Sewa</p>
          <h1 className="text-[36px] sm:text-[46px]">Furnitur &amp; peralatan untuk ruang bisnis F&amp;B</h1>
          <p className="mt-4 max-w-2xl text-[17px] text-muted">
            Pilih produk dari semua kategori. Katalog ini berisi <strong className="text-obsidian">data demo</strong>: harga dan
            ketersediaan hanyalah contoh dan akan dikonfirmasi oleh FURNISHARE.
          </p>
        </div>
      </section>
      <Suspense fallback={<div className="container-site py-16 text-muted" role="status">Memuat katalog…</div>}>
        <CatalogView />
      </Suspense>
    </>
  );
}
