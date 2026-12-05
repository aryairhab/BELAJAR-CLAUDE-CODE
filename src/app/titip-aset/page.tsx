import type { Metadata } from "next";
import { AssetForm } from "@/components/forms/AssetForm";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Titip Aset — Titip Sewa & Titip Jual",
  description: "Titipkan furnitur atau peralatan F&B yang menganggur untuk disewakan atau dijual melalui FURNISHARE.",
};

export default function TitipAsetPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-site grid gap-10 py-12 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-3">Titip Aset</p>
            <h1 className="text-[36px] sm:text-[48px]">Ubah aset menganggur jadi produktif</h1>
            <p className="mt-5 text-[17px] text-muted">
              Punya furnitur atau peralatan F&amp;B yang jarang terpakai? Titipkan kepada FURNISHARE untuk disewakan atau dijual,
              dengan proses verifikasi, inspeksi, dan perjanjian yang jelas.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="card p-6"><h2 className="text-[22px]">Titip Sewa</h2><p className="mt-2 text-[14.5px] text-muted">Aset Anda disewakan kepada pelaku usaha F&amp;B. Pemilik menerima bagiannya sesuai perjanjian setelah transaksi sewa.</p></div>
            <div className="card p-6"><h2 className="text-[22px]">Titip Jual</h2><p className="mt-2 text-[14.5px] text-muted">Aset Anda dijual melalui FURNISHARE. Pemilik menerima hasil penjualan sesuai perjanjian setelah transaksi.</p></div>
            <p className="rounded-lg border border-obsidian bg-obsidian p-5 text-[14.5px] text-soft sm:col-span-2">
              <strong className="text-orange">Belum ditetapkan:</strong> persentase bagi hasil, komisi, tanggung jawab perawatan dan penyimpanan akan
              dibahas dan disepakati tertulis, bukan ditentukan di formulir ini.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <SectionHeading as="h2" title="Apa yang terjadi setelah mengirim?" />
            <ol className="mt-6 space-y-5">
              {[
                ["Verifikasi awal", "Kami meninjau data dan foto yang Anda kirim."],
                ["Persetujuan awal", "Jika memenuhi kriteria awal, kami menghubungi Anda lewat WhatsApp. Ini belum penerimaan final."],
                ["Inspeksi fisik", "Kondisi, fungsi, kelengkapan, dan kesesuaian diperiksa langsung. Hasilnya: layak, perlu perbaikan (dengan persetujuan Anda), atau ditolak."],
                ["Perjanjian", "Layanan, harga, bagi hasil/komisi, perawatan, penyimpanan, serta syarat pengembalian/penjualan disepakati."],
                ["Pengambilan & tayang", "Aset diambil, disiapkan, lalu ditayangkan. Tidak ada yang diambil sebelum inspeksi dan perjanjian."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-obsidian text-[13px] font-bold text-soft">{i + 1}</span>
                  <div><h3 className="text-[17px]">{t}</h3><p className="mt-1 text-[14.5px] text-muted">{d}</p></div>
                </li>
              ))}
            </ol>
          </aside>
          <div className="lg:col-span-8">
            <div className="card p-6 sm:p-10">
              <h2 className="sr-only">Formulir pendaftaran aset</h2>
              <AssetForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
