import type { Metadata } from "next";
import { LinkButton } from "@/components/ui/Button";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = { title: "Bantuan", description: "Pertanyaan umum dan cara menghubungi FURNISHARE." };

const faqs = [
  ["Apakah saya harus membayar saat mengirim permintaan sewa?", "Tidak. Pengajuan hanya berupa permintaan. Pembayaran baru dilakukan setelah produk diantar, Anda periksa, dan Anda setujui."],
  ["Apakah harga di situs ini final?", "Belum. Harga dan ketersediaan yang tampil adalah contoh demo. Harga final, biaya antar, dan pemasangan dikonfirmasi oleh tim kami melalui WhatsApp."],
  ["Apakah paket rekomendasi bersifat tetap?", "Tidak. Rekomendasi per jenis bisnis hanyalah saran. Anda bebas menambah, mengurangi, atau memilih produk lain."],
  ["Apakah deposit, denda keterlambatan, dan kebijakan pembatalan sudah ada?", "Belum ditetapkan. Kebijakan tersebut akan dikonfirmasi dan dipublikasikan sebelum layanan diaktifkan secara penuh."],
  ["Jika barang saya sudah dikirim lewat formulir, apakah sudah diterima?", "Belum. Setelah verifikasi awal, barang tetap perlu inspeksi fisik dan perjanjian. Barang tidak diambil sebelum keduanya selesai."],
  ["Apakah ada pembayaran online di situs ini?", "Belum. Pembayaran online tidak terintegrasi. Tindak lanjut pembayaran dilakukan manual setelah inspeksi dan persetujuan."],
];

export default function HelpPage() {
  const wa = whatsappLink("Halo FURNISHARE, saya ingin bertanya.");
  return (
    <div className="container-site py-14 lg:py-20">
      <p className="eyebrow mb-3">Bantuan</p>
      <h1 className="text-[38px] sm:text-[48px]">Pertanyaan umum</h1>
      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-8">
          {faqs.map(([q, a]) => (
            <details key={q} className="card group p-5 open:bg-paper">
              <summary className="cursor-pointer list-none text-[17px] font-semibold marker:hidden">
                <span className="flex items-center justify-between gap-4">{q}<span aria-hidden="true" className="text-xl transition-transform group-open:rotate-45">+</span></span>
              </summary>
              <p className="mt-3 text-[15.5px] text-muted">{a}</p>
            </details>
          ))}
        </div>
        <aside className="lg:col-span-4">
          <div className="card p-6">
            <h2 className="text-[20px]">Hubungi kami</h2>
            {wa ? (
              <>
                <p className="mt-2 text-[15px] text-muted">Tim kami menanggapi lewat WhatsApp.</p>
                <a className="btn btn-primary mt-5 w-full" href={wa} target="_blank" rel="noopener noreferrer">Chat WhatsApp</a>
              </>
            ) : (
              <p className="mt-2 text-[15px] text-muted">Nomor WhatsApp resmi belum dikonfigurasi pada situs ini. Untuk saat ini, kirim permintaan sewa atau pengajuan barang, dan staf kami akan menghubungi Anda.</p>
            )}
            <div className="mt-5 flex flex-col gap-2"><LinkButton href="/sewa" variant="outline">Lihat katalog</LinkButton><LinkButton href="/titip-barang" variant="outline">Titip barang</LinkButton></div>
          </div>
        </aside>
      </div>
    </div>
  );
}
