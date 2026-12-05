import type { Metadata } from "next";
import { AssetForm } from "@/components/forms/AssetForm";

export const metadata: Metadata = {
  title: "Titip Barang — Biarkan Barang Anda Bermanfaat Lagi",
  description: "Punya furnitur atau peralatan F&B yang tidak terpakai? Titipkan ke FURNISHARE, biar kami bantu menyewakan atau menjualnya.",
};

export default function TitipAsetPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-site grid gap-10 py-12 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-6">
            <h1 className="h-page">Barang yang tak terpakai, kini bisa berguna lagi</h1>
            <p className="mt-5 text-[17px] text-muted">
              Di gudang atau sudut usaha Anda mungkin ada meja, kursi, atau mesin yang sudah jarang dipakai. Titipkan ke kami, dan kami bantu
              mencarikan pelaku usaha F&amp;B yang membutuhkannya. Kami temani Anda langkah demi langkah, dari tinjauan awal sampai
              kesepakatan tertulis, jadi Anda selalu tahu apa yang sedang terjadi.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="card p-6"><h2 className="text-[22px]">Titip Sewa</h2><p className="mt-2 text-[14.5px] text-muted">Barang tetap milik Anda dan kami sewakan kepada pelaku usaha F&amp;B yang membutuhkan. Anda menerima bagian dari hasil sewa sesuai kesepakatan.</p></div>
            <div className="card p-6"><h2 className="text-[22px]">Titip Jual</h2><p className="mt-2 text-[14.5px] text-muted">Lebih nyaman melepas barang? Kami bantu menjualkannya, dan Anda menerima hasil penjualan sesuai kesepakatan.</p></div>
            <p className="rounded-lg border border-line bg-deep p-5 text-[14.5px] text-obsidian sm:col-span-2">
              <strong className="text-orange">Soal angka, kita bicarakan bersama.</strong> Bagi hasil, komisi, perawatan, dan penyimpanan belum kami tetapkan di formulir ini.
              Semuanya kita bahas dengan terbuka dan disepakati secara tertulis, supaya adil untuk kedua pihak.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <h2 className="text-[26px] font-bold leading-tight">Setelah Anda mengirim, apa selanjutnya?</h2>
            <ol className="mt-6 space-y-5">
              {[
                ["Kami lihat dulu", "Tim kami membaca data dan melihat foto yang Anda kirim dengan teliti."],
                ["Kami sapa lewat WhatsApp", "Jika tampak sesuai, kami menghubungi Anda untuk berkenalan. Ini baru persetujuan awal, belum keputusan final."],
                ["Kami periksa langsung", "Kami melihat kondisi, fungsi, dan kelengkapan barang secara langsung. Hasilnya bisa layak, perlu perbaikan (kami bicarakan dulu dengan Anda), atau belum sesuai untuk saat ini."],
                ["Kita sepakati bersama", "Layanan, harga, bagi hasil atau komisi, perawatan, penyimpanan, hingga syarat pengembalian atau penjualan kita tuliskan bersama."],
                ["Barang kami jemput dan tayangkan", "Setelah itu barang kami jemput, kami rapikan, lalu kami tampilkan di katalog. Tidak ada barang yang kami jemput sebelum pemeriksaan dan kesepakatan selesai."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-obsidian text-[13px] font-bold text-soft">{i + 1}</span>
                  <div><h3 className="text-[17px]">{t}</h3><p className="mt-1 text-[14.5px] text-muted">{d}</p></div>
                </li>
              ))}
            </ol>
          </aside>
          <div className="lg:col-span-8">
            <div className="border-t border-line pt-8 lg:border-t-0 lg:pt-0">
              <h2 className="sr-only">Formulir pendaftaran barang</h2>
              <AssetForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
