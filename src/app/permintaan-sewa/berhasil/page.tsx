import type { Metadata } from "next";
import { LinkButton } from "@/components/ui/Button";
import { Check } from "@/components/ui/Icons";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = { title: "Permintaan terkirim" };

export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ kode?: string; mode?: string }> }) {
  const { kode, mode } = await searchParams;
  const code = kode && /^FS-R-\d{8}-[A-Z2-9]{5}$/.test(kode) ? kode : null;
  const wa = whatsappLink(code ? `Halo FURNISHARE, saya baru mengirim permintaan sewa dengan kode ${code}.` : undefined);

  if (!code) {
    return (
      <div className="container-site py-20 text-center">
        <h1 className="text-[32px]">Kode permintaan tidak ditemukan</h1>
        <p className="mt-3 text-muted">Halaman ini muncul setelah Anda mengirim permintaan sewa.</p>
        <div className="mt-8"><LinkButton href="/sewa">Ke katalog Sewa</LinkButton></div>
      </div>
    );
  }

  return (
    <div className="container-site py-16 lg:py-24">
      <div className="mx-auto max-w-2xl">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-ok-tint text-ok"><Check width={28} height={28} /></span>
        <h1 className="mt-6 text-[36px] sm:text-[44px]">Permintaan sewa terkirim</h1>
        <p className="mt-4 text-[17px] text-muted">Terima kasih. Permintaan Anda belum final: kami akan memeriksa ketersediaan lalu menghubungi Anda lewat WhatsApp.</p>

        <div className="card mt-8 p-6">
          <p className="text-[13px] font-semibold uppercase tracking-wider text-muted">Kode permintaan</p>
          <p className="mt-1 font-mono text-[24px] font-bold tracking-wide">{code}</p>
          <p className="mt-2 text-[14px] text-muted">Simpan kode ini untuk menanyakan status permintaan.</p>
        </div>

        <h2 className="mt-10 text-[22px]">Langkah berikutnya</h2>
        <ol className="mt-4 space-y-4">
          {[
            "Tim kami memeriksa ketersediaan produk yang Anda minta.",
            "Kami menghubungi Anda lewat WhatsApp untuk mengonfirmasi spesifikasi, jumlah, durasi, harga, biaya antar/pemasangan, dan jadwal pengiriman.",
            "Produk diantar. Anda memeriksa kondisi, spesifikasi, kelengkapan, dan fungsinya.",
            "Pembayaran dilakukan hanya setelah Anda menyetujui produk. Tidak ada pembayaran yang diminta sekarang.",
          ].map((t, i) => (
            <li key={i} className="flex gap-4"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-obsidian text-[13px] font-bold text-soft">{i + 1}</span><p>{t}</p></li>
          ))}
        </ol>

        {mode && mode !== "supabase" && (
          <p role="note" className="mt-8 rounded-md border border-line bg-paper p-4 text-[13.5px] text-muted">
            <strong className="text-obsidian">Catatan mode demo:</strong> penyimpanan database produksi belum dikonfigurasi, sehingga data hanya
            tersimpan sementara di server pengembangan.
          </p>
        )}

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <LinkButton href="/sewa">Lihat produk lain</LinkButton>
          {wa ? <a className="btn btn-outline" href={wa} target="_blank" rel="noopener noreferrer">Hubungi via WhatsApp</a> : <LinkButton href="/bantuan" variant="outline">Pusat bantuan</LinkButton>}
        </div>
      </div>
    </div>
  );
}
