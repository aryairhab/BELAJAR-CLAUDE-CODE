import Link from "next/link";
import { categories } from "@/lib/catalog";
import { nav, site, whatsappLink } from "@/lib/site";
import { Logo } from "./SiteHeader";

export function SiteFooter() {
  const wa = whatsappLink();
  return (
    <footer className="mt-auto border-t border-line panel-glow text-obsidian">
      <div className="container-site grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-4 max-w-md text-[15px] text-on-dark-muted">
            Layanan penyewaan furnitur dan peralatan terintegrasi untuk kebutuhan ruang bisnis F&amp;B,
            dengan layanan Titip Sewa dan Titip Jual bagi pemilik barang.
          </p>
          <p className="mt-6 max-w-md rounded-md border border-line px-3 py-2 text-[13px] text-on-dark-muted">
            Situs ini berisi <strong className="text-obsidian">konten demo</strong>: produk, harga, ketersediaan, dan kondisi
            hanyalah contoh sampai diverifikasi oleh FURNISHARE.
          </p>
        </div>
        <nav aria-label="Navigasi footer" className="md:col-span-2">
          <h2 className="text-sm font-semibold text-obsidian">Jelajahi</h2>
          <ul className="mt-4 space-y-2 text-[15px] text-on-dark-muted">
            {nav.map((n) => <li key={n.href}><Link className="hover:text-orange" href={n.href}>{n.label}</Link></li>)}
            <li><Link className="hover:text-orange" href="/bantuan">Bantuan</Link></li>
          </ul>
        </nav>
        <nav aria-label="Kategori produk" className="md:col-span-3">
          <h2 className="text-sm font-semibold text-obsidian">Kategori</h2>
          <ul className="mt-4 space-y-2 text-[15px] text-on-dark-muted">
            {categories.map((c) => (
              <li key={c.slug}><Link className="hover:text-orange" href={`/sewa?kategori=${c.slug}`}>{c.name}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-2">
          <h2 className="text-sm font-semibold text-obsidian">Kontak</h2>
          <p className="mt-4 text-[15px] text-on-dark-muted">
            Tindak lanjut dilakukan staf kami melalui WhatsApp setelah Anda mengirim permintaan.
          </p>
          {wa
            ? <a className="mt-3 inline-block font-semibold text-orange underline underline-offset-4" href={wa} target="_blank" rel="noopener noreferrer">Chat WhatsApp</a>
            : <Link className="mt-3 inline-block font-semibold text-orange underline underline-offset-4" href="/bantuan">Pusat bantuan</Link>}
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-site flex flex-col gap-2 py-5 text-[13px] text-on-dark-muted sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {site.name}. Proyek tugas inovasi.</span>
          <span>Pembayaran tidak diminta saat pengajuan sewa.</span>
        </div>
      </div>
    </footer>
  );
}
