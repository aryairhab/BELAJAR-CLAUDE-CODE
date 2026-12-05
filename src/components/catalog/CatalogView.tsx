"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { businessTypes, categories, getBusinessType, products } from "@/lib/catalog";
import { filterCatalog, parseQuery, toSearchParams, type CatalogQuery } from "@/lib/catalog-filter";
import { ProductCard } from "./ProductCard";
import { Button } from "@/components/ui/Button";
import { Close, Filter, Info, Search } from "@/components/ui/Icons";

export function CatalogView() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const query = useMemo(() => parseQuery((k) => sp.get(k)), [sp]);
  const [drawer, setDrawer] = useState(false);
  const [text, setText] = useState(query.q);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Keep the input in sync when the URL changes elsewhere (e.g. "reset filters").
  const [prevQ, setPrevQ] = useState(query.q);
  if (prevQ !== query.q) { setPrevQ(query.q); setText(query.q); }

  const push = (patch: Partial<CatalogQuery>) => {
    const next = { ...query, ...patch };
    const qs = toSearchParams(next).toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const onSearch = (v: string) => {
    setText(v);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => push({ q: v }), 250);
  };

  const { items, recommendedSlugs } = useMemo(() => filterCatalog(query), [query]);
  const biz = query.kebutuhan ? getBusinessType(query.kebutuhan) : null;
  const activeFilters = [query.q, query.kategori, query.harga, query.tersedia && "1"].filter(Boolean).length;

  const filters = (
    <div className="space-y-7">
      <fieldset>
        <legend className="field-label">Kebutuhan bisnis</legend>
        <select className="input" value={query.kebutuhan} onChange={(e) => push({ kebutuhan: e.target.value as CatalogQuery["kebutuhan"], semua: false })}>
          <option value="">Semua produk</option>
          {businessTypes.map((b) => <option key={b.slug} value={b.slug}>Rekomendasi: {b.name}</option>)}
        </select>
        <p className="field-hint">Hanya saran, bukan paket tetap.</p>
      </fieldset>
      <fieldset>
        <legend className="field-label">Kategori</legend>
        <div className="space-y-1">
          {[{ slug: "", name: "Semua kategori" }, ...categories].map((c) => (
            <label key={c.slug} className="flex min-h-10 cursor-pointer items-center gap-3 rounded-md px-2 hover:bg-obsidian/5">
              <input type="radio" name="kategori" className="h-4 w-4 accent-orange" checked={query.kategori === c.slug}
                onChange={() => push({ kategori: c.slug as CatalogQuery["kategori"] })} />
              <span className="text-[15px]">{c.name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="field-label">Harga sewa demo / bulan</legend>
        <select className="input" value={query.harga} onChange={(e) => push({ harga: e.target.value as CatalogQuery["harga"] })}>
          <option value="">Semua harga</option>
          <option value="lt500">Di bawah Rp 500.000</option>
          <option value="500-1000">Rp 500.000 – Rp 1.000.000</option>
          <option value="gt1000">Di atas Rp 1.000.000</option>
        </select>
      </fieldset>
      <label className="flex min-h-10 cursor-pointer items-center gap-3">
        <input type="checkbox" className="h-4 w-4 accent-orange" checked={query.tersedia} onChange={(e) => push({ tersedia: e.target.checked })} />
        <span className="text-[15px]">Hanya yang tersedia (demo)</span>
      </label>
      {(activeFilters > 0 || query.kebutuhan) && (
        <Button variant="ghost" size="sm" onClick={() => router.replace(pathname, { scroll: false })}>Atur ulang semua filter</Button>
      )}
    </div>
  );

  return (
    <div className="container-site pb-24">
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor="cari" className="sr-only">Cari produk</label>
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input id="cari" type="search" className="input pl-12" placeholder="Cari: espresso, oven, meja stainless…" value={text} onChange={(e) => onSearch(e.target.value)} />
        </div>
        <div className="flex gap-3">
          <div className="flex-1 sm:w-64">
            <label htmlFor="urut" className="sr-only">Urutkan</label>
            <select id="urut" className="input" value={query.urut} onChange={(e) => push({ urut: e.target.value as CatalogQuery["urut"] })}>
              <option value="relevan">{biz ? "Rekomendasi dulu" : "Urutan standar"}</option>
              <option value="harga-asc">Harga terendah</option>
              <option value="harga-desc">Harga tertinggi</option>
              <option value="nama">Nama A–Z</option>
            </select>
          </div>
          <button type="button" className="btn btn-outline lg:hidden" onClick={() => setDrawer(true)} aria-haspopup="dialog">
            <Filter width={18} height={18} /> Filter{activeFilters ? ` (${activeFilters})` : ""}
          </button>
        </div>
      </div>

      {biz && (
        <div role="status" className="mt-6 flex flex-col gap-3 rounded-lg border border-obsidian bg-obsidian p-5 text-soft sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-3">
            <Info className="mt-0.5 shrink-0 text-orange" />
            <p className="text-[15px]">
              {query.semua
                ? <>Menampilkan <strong>semua produk</strong>. Produk yang disarankan untuk <strong>{biz.name}</strong> ditandai &ldquo;Rekomendasi&rdquo; dan diurutkan lebih dulu.</>
                : <>Menampilkan <strong>rekomendasi untuk {biz.name}</strong>. Ini bukan paket tetap: Anda bebas menambah produk lain dari semua kategori.</>}
            </p>
          </div>
          <div className="flex shrink-0 gap-2 on-dark">
            <Button size="sm" variant="outline" onClick={() => push({ semua: !query.semua })}>{query.semua ? "Hanya rekomendasi" : "Tampilkan semua produk"}</Button>
            <Button size="sm" variant="ghost" className="text-soft hover:!bg-white/10" onClick={() => push({ kebutuhan: "", semua: false })} aria-label="Hapus pilihan kebutuhan bisnis"><Close width={18} height={18} /></Button>
          </div>
        </div>
      )}

      <div className="mt-8 grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block" aria-label="Filter produk">{filters}</aside>

        <section aria-label="Hasil pencarian">
          <p className="mb-5 text-[14px] text-muted" aria-live="polite">
            Menampilkan <strong className="text-obsidian">{items.length}</strong> dari {products.length} produk demo
          </p>
          {items.length === 0 ? (
            <div className="card p-10 text-center">
              <h2 className="text-[22px]">Tidak ada produk yang cocok</h2>
              <p className="mx-auto mt-2 max-w-md text-muted">Coba ubah kata kunci atau longgarkan filter. Anda juga bisa membuka semua produk.</p>
              <Button className="mt-6" onClick={() => router.replace(pathname, { scroll: false })}>Atur ulang filter</Button>
            </div>
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((p) => <li key={p.slug}><ProductCard product={p} recommended={recommendedSlugs.has(p.slug)} /></li>)}
            </ul>
          )}
        </section>
      </div>

      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filter produk">
          <div className="absolute inset-0 bg-obsidian/60" onClick={() => setDrawer(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-xl bg-soft p-6 shadow-lift">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-[20px]">Filter</h2>
              <button className="btn btn-ghost" onClick={() => setDrawer(false)} aria-label="Tutup filter"><Close /></button>
            </div>
            {filters}
            <Button className="mt-8 w-full" onClick={() => setDrawer(false)}>Lihat {items.length} produk</Button>
          </div>
        </div>
      )}
    </div>
  );
}
