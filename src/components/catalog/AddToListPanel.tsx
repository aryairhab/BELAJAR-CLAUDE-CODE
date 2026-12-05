"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { durationOptions } from "@/lib/catalog";
import { formatIDR } from "@/lib/format";
import { MAX_QTY, useRentalList } from "@/components/RentalListProvider";
import { Button } from "@/components/ui/Button";
import { Check } from "@/components/ui/Icons";

export function AddToListPanel({ product }: { product: Product }) {
  const { add, has } = useRentalList();
  const [quantity, setQuantity] = useState(1);
  const [duration, setDuration] = useState<number>(3);
  const [added, setAdded] = useState(false);
  const unavailable = product.availability === "rented";

  return (
    <div className="card p-6">
      <p className="text-[28px] font-bold">{formatIDR(product.demoMonthlyPrice)}<span className="text-[15px] font-medium text-muted"> / bulan</span></p>
      <p className="mt-1 text-[13px] text-muted">Harga demo untuk ilustrasi. Harga final, biaya antar, dan pemasangan dikonfirmasi via WhatsApp.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="qty" className="field-label">Jumlah unit</label>
          <div className="flex items-center overflow-hidden rounded-md border-[1.5px] border-line bg-paper">
            <button type="button" className="grid h-12 w-12 place-items-center text-xl hover:bg-obsidian/5" aria-label="Kurangi jumlah"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
            <input id="qty" inputMode="numeric" className="h-12 w-full min-w-0 bg-transparent text-center font-semibold outline-none"
              value={quantity} aria-label="Jumlah unit"
              onChange={(e) => { const n = parseInt(e.target.value.replace(/\D/g, ""), 10); setQuantity(Number.isNaN(n) ? 1 : Math.min(MAX_QTY, Math.max(1, n))); }} />
            <button type="button" className="grid h-12 w-12 place-items-center text-xl hover:bg-obsidian/5" aria-label="Tambah jumlah"
              onClick={() => setQuantity((q) => Math.min(MAX_QTY, q + 1))}>+</button>
          </div>
        </div>
        <div>
          <label htmlFor="durasi" className="field-label">Durasi sewa</label>
          <select id="durasi" className="input" value={duration} onChange={(e) => setDuration(Number(e.target.value))}>
            {durationOptions.map((d) => <option key={d} value={d}>{d} bulan</option>)}
          </select>
          <p className="field-hint">Contoh durasi; batas dan aturan final menyusul.</p>
        </div>
      </div>

      <Button className="mt-6 w-full" disabled={unavailable}
        onClick={() => { add({ slug: product.slug, quantity, durationMonths: duration }); setAdded(true); }}>
        {has(product.slug) ? "Perbarui di Daftar Sewa" : "Tambah ke permintaan sewa"}
      </Button>
      {unavailable && <p className="field-hint">Produk demo ini sedang disewa. Anda tetap dapat menanyakan ketersediaan berikutnya lewat bantuan.</p>}

      <div role="status" aria-live="polite" className="mt-4 min-h-6">
        {added && (
          <div className="rounded-md bg-ok-tint p-4 text-[14.5px] text-ok">
            <p className="flex items-center gap-2 font-semibold"><Check width={18} height={18} /> Ditambahkan ke Daftar Sewa.</p>
            <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-semibold">
              <Link href="/permintaan-sewa" className="link-underline">Lanjut ke permintaan sewa</Link>
              <Link href="/sewa" className="link-underline">Tambah produk lain</Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
