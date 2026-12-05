import Link from "next/link";
import { getStore } from "@/lib/store";

export default async function AdminHome() {
  const store = await getStore();
  const [rentals, assets] = await Promise.all([store.listRentals(), store.listAssets()]);
  const newRentals = rentals.filter((r) => r.status === "submitted").length;
  const newAssets = assets.filter((a) => a.verificationStatus === "submitted").length;
  const cards = [
    { href: "/admin/sewa", t: "Permintaan sewa", n: rentals.length, sub: `${newRentals} baru perlu ditinjau` },
    { href: "/admin/aset", t: "Barang titipan", n: assets.length, sub: `${newAssets} baru perlu verifikasi awal` },
  ];
  return (
    <>
      <h1 className="text-[32px]">Ringkasan</h1>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2">
        {cards.map((c) => (
          <li key={c.href}><Link href={c.href} className="card block p-6 transition-shadow hover:shadow-lift">
            <p className="text-[14px] font-semibold text-muted">{c.t}</p>
            <p className="mt-1 text-[44px] font-bold leading-none">{c.n}</p>
            <p className="mt-2 text-[14px]">{c.sub}</p>
          </Link></li>
        ))}
      </ul>
      <p className="mt-10 max-w-2xl text-[14.5px] text-muted">
        Alur admin ini menegakkan aturan: pembayaran hanya setelah inspeksi dan persetujuan penyewa; perjanjian, pengambilan, dan listing barang hanya setelah inspeksi lolos.
        Manajemen produk, kategori, dan konten situs belum tersedia (lihat tab Katalog).
      </p>
    </>
  );
}
