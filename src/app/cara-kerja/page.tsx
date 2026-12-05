import type { Metadata } from "next";
import { LinkButton } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Cara Kerja",
  description: "Alur penyewa dan pemilik barang di FURNISHARE, dari permintaan hingga transaksi.",
};

const renter = [
  ["Akses situs", "Penyewa membuka beranda FURNISHARE."],
  ["Pilih kebutuhan bisnis (opsional)", "Pilih Coffee Shop, Bakery, Restoran, atau F&B Tenant untuk mendapat rekomendasi produk. Rekomendasi bukan paket tetap."],
  ["Pilih produk", "Lewat rekomendasi atau menu Sewa. Keduanya menuju katalog yang sama dan Anda bebas menambah atau mengurangi produk."],
  ["Tentukan durasi sewa", "Misalnya 1, 3, 6, atau 12 bulan (contoh; aturan final menyusul)."],
  ["Kirim permintaan", "Isi data, produk, jumlah, durasi, alamat, dan catatan. Belum ada pembayaran."],
  ["Konfirmasi pesanan", "FURNISHARE memeriksa ketersediaan lalu menghubungi Anda lewat WhatsApp untuk mengonfirmasi produk, spesifikasi, jumlah, durasi, harga, biaya antar/pemasangan, dan jadwal."],
  ["Pengantaran produk", "FURNISHARE mengantar produk ke lokasi Anda."],
  ["Inspeksi & persetujuan", "Anda memeriksa kondisi fisik, spesifikasi, kelengkapan, dan fungsi. Jika tidak sesuai, penggantian atau pembatalan ditangani sesuai kebijakan (belum final)."],
  ["Pembayaran sewa", "Dilakukan hanya setelah inspeksi dan persetujuan Anda."],
  ["Serah terima & sewa aktif", "Setelah pembayaran diverifikasi, masa sewa dimulai pada tanggal yang disepakati."],
  ["Selesai sewa", "Perpanjang, atau kembalikan: FURNISHARE mengatur penjemputan dan memeriksa kondisi barang."],
];

const owner = [
  ["Registrasi barang", "Daftarkan furnitur/peralatan lewat situs, unggah foto dan informasi produk."],
  ["Verifikasi awal", "FURNISHARE meninjau informasi dan foto yang dikirim."],
  ["Persetujuan awal", "Jika memenuhi kriteria awal, FURNISHARE menghubungi pemilik lewat WhatsApp. Ini belum penerimaan final."],
  ["Inspeksi akhir", "Inspeksi fisik atas kondisi, fungsi, kelengkapan, dan kesesuaian. Layak: lanjut ke perjanjian. Perlu perbaikan: dibahas dan butuh persetujuan pemilik. Tidak layak: ditolak."],
  ["Perjanjian barang", "Menyepakati Titip Sewa atau Titip Jual, harga, bagi hasil/komisi, perawatan, penyimpanan, serta syarat pengembalian atau penjualan."],
  ["Pengambilan barang", "Hanya untuk barang yang sudah lolos inspeksi dan disepakati."],
  ["Persiapan barang", "Dibersihkan, diperiksa, dan disiapkan."],
  ["Penayangan produk", "Barang ditayangkan di katalog FURNISHARE setelah detail terverifikasi."],
  ["Transaksi & penyelesaian", "Saat disewa atau terjual, pemilik menerima bagiannya sesuai perjanjian."],
];

function Steps({ items }: { items: string[][] }) {
  return (
    <ol className="mt-8 space-y-0">
      {items.map(([t, d], i) => (
        <li key={t} className="relative flex gap-5 pb-8 last:pb-0">
          {i < items.length - 1 && <span aria-hidden="true" className="absolute left-[17px] top-10 h-[calc(100%-2rem)] w-px bg-line" />}
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-obsidian text-[14px] font-bold text-soft">{i + 1}</span>
          <div><h3 className="text-[19px]">{t}</h3><p className="mt-1 text-[15.5px] text-muted">{d}</p></div>
        </li>
      ))}
    </ol>
  );
}

export default function HowItWorksPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-site py-14 lg:py-20">
          <p className="eyebrow mb-3">Cara kerja</p>
          <h1 className="max-w-3xl text-[38px] sm:text-[52px]">Dua alur, satu platform</h1>
          <p className="mt-5 max-w-2xl text-[17px] text-muted">Penyewa memperoleh peralatan tanpa investasi besar. Pemilik barang memanfaatkan barang yang menganggur. Kedua alur punya pemeriksaan yang jelas sebelum uang atau barang berpindah.</p>
          <nav aria-label="Lompat ke alur" className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-outline btn-sm" href="#penyewa">Alur penyewa</a>
            <a className="btn btn-outline btn-sm" href="#pemilik">Alur pemilik barang</a>
          </nav>
        </div>
      </section>

      <div className="container-site grid gap-16 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
        <section id="penyewa" aria-labelledby="h-penyewa" className="scroll-mt-24">
          <p className="eyebrow mb-2">Untuk penyewa</p>
          <h2 id="h-penyewa" className="text-[30px]">Dari permintaan hingga sewa selesai</h2>
          <div className="mt-5 rounded-md bg-orange-tint p-4 text-[14.5px]"><strong>Aturan utama:</strong> tidak ada pembayaran saat permintaan dikirim. Pembayaran hanya setelah pengantaran, inspeksi, dan persetujuan Anda.</div>
          <Steps items={renter} />
          <div className="mt-8 flex gap-3"><LinkButton href="/sewa">Mulai menyewa</LinkButton></div>
        </section>

        <section id="pemilik" aria-labelledby="h-pemilik" className="scroll-mt-24">
          <p className="eyebrow mb-2">Untuk pemilik barang</p>
          <h2 id="h-pemilik" className="text-[30px]">Dari registrasi hingga penyelesaian</h2>
          <div className="mt-5 rounded-md bg-orange-tint p-4 text-[14.5px]"><strong>Aturan utama:</strong> barang tidak diambil sebelum inspeksi fisik dan perjanjian. Pengajuan bukan penerimaan.</div>
          <Steps items={owner} />
          <div className="mt-8 flex gap-3"><LinkButton href="/titip-barang">Titipkan barang</LinkButton></div>
        </section>
      </div>
    </>
  );
}
