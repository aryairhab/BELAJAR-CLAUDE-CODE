import Link from "next/link";
import { BusinessNeeds } from "@/components/home/BusinessNeeds";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ProductVisual } from "@/components/catalog/ProductVisual";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Check, Repeat, Shield, Truck, Wallet, ArrowRight, Clipboard, Chat } from "@/components/ui/Icons";
import { categories, getProduct, products } from "@/lib/catalog";
import { site } from "@/lib/site";

const featuredSlugs = [
  "mesin-espresso-2-group", "oven-konveksi-5-tray", "meja-kerja-stainless",
  "kursi-kafe-stackable", "showcase-kue-kaca", "chiller-freezer-2-pintu",
];

const benefits = [
  { icon: Wallet, title: "Modal tetap lincah", text: "Gunakan dana untuk bahan baku, tim, dan pemasaran, bukan untuk membeli peralatan di awal." },
  { icon: Repeat, title: "Fleksibel mengikuti bisnis", text: "Pilih durasi sewa, misalnya 1, 3, 6, atau 12 bulan (contoh), lalu perpanjang atau kembalikan sesuai kebutuhan." },
  { icon: Shield, title: "Periksa sebelum membayar", text: "Anda memeriksa kondisi, spesifikasi, dan fungsi setelah barang tiba. Pembayaran baru dilakukan setelah Anda menyetujui." },
  { icon: Truck, title: "Satu platform terpadu", text: "Furnitur, dapur, minuman, dan display dikoordinasikan dalam satu permintaan sewa." },
];

const renterSteps = [
  { n: "01", t: "Pilih produk", d: "Dari rekomendasi jenis bisnis atau langsung dari katalog Sewa." },
  { n: "02", t: "Tentukan durasi", d: "Atur jumlah unit dan lama sewa untuk tiap produk." },
  { n: "03", t: "Kirim permintaan", d: "Isi data dan alamat pengiriman. Belum ada pembayaran." },
  { n: "04", t: "Konfirmasi via WhatsApp", d: "Kami cek ketersediaan lalu konfirmasi harga dan jadwal." },
  { n: "05", t: "Inspeksi, lalu bayar", d: "Barang diantar, Anda periksa, dan bayar hanya setelah menyetujui." },
];

export default function HomePage() {
  const featured = featuredSlugs.map(getProduct).filter((p): p is NonNullable<typeof p> => !!p);
  return (
    <>
      {/* HERO */}
      <section className="border-b border-line">
        <div className="container-site grid items-center gap-12 py-14 lg:grid-cols-12 lg:py-24">
          <div className="rise lg:col-span-6">
            <p className="eyebrow mb-5">Sewa furnitur &amp; peralatan F&amp;B</p>
            <h1 className="text-[40px] sm:text-[52px] lg:text-[60px]">
              Lengkapi bisnis F&amp;B Anda, <span className="text-orange-ink">tanpa investasi besar.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[18px] text-muted">
              Temukan dan sewa furnitur serta peralatan komersial berkualitas untuk Coffee Shop, Bakery, Restoran,
              dan F&amp;B Tenant melalui satu platform terpadu.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/sewa">Jelajahi Produk <ArrowRight width={18} height={18} /></LinkButton>
              <LinkButton href="/titip-aset" variant="outline">Titipkan Aset Anda</LinkButton>
            </div>
            <ul className="mt-10 grid gap-3 text-[14.5px] sm:grid-cols-3">
              {["Tanpa pembayaran saat pengajuan", "Bayar setelah inspeksi & persetujuan", "Konfirmasi lewat WhatsApp"].map((t) => (
                <li key={t} className="flex items-start gap-2"><Check className="mt-0.5 shrink-0 text-orange-ink" width={18} height={18} /><span>{t}</span></li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6" aria-hidden="false">
            <div className="grid grid-cols-6 grid-rows-[auto_auto] gap-3">
              <div className="col-span-4 overflow-hidden rounded-xl border border-line"><div className="aspect-[4/3]"><ProductVisual kind="espresso" label="Mesin espresso" /></div></div>
              <div className="col-span-2 overflow-hidden rounded-xl border border-line"><div className="aspect-[3/4] sm:aspect-auto sm:h-full"><ProductVisual kind="chair" label="Kursi kafe" /></div></div>
              <div className="col-span-2 overflow-hidden rounded-xl border border-line"><div className="aspect-square"><ProductVisual kind="oven" label="Oven konveksi" /></div></div>
              <div className="col-span-4 overflow-hidden rounded-xl border border-line"><div className="aspect-[16/9]"><ProductVisual kind="showcase" label="Showcase kue" /></div></div>
            </div>
            <p className="mt-3 text-[12.5px] text-muted">Ilustrasi demo. Foto produk asli akan ditampilkan setelah aset diverifikasi.</p>
          </div>
        </div>
      </section>

      <BusinessNeeds />

      {/* CATEGORIES */}
      <section aria-labelledby="kategori" className="section bg-paper border-y border-line">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Kategori" title="Empat kategori untuk ruang bisnis F&B" />
            <LinkButton href="/sewa" variant="outline" size="sm">Lihat semua produk</LinkButton>
          </div>
          <h2 id="kategori" className="sr-only">Daftar kategori produk</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => {
              const sample = products.find((p) => p.categorySlug === c.slug)!;
              const n = products.filter((p) => p.categorySlug === c.slug).length;
              return (
                <li key={c.slug}>
                  <Link href={`/sewa?kategori=${c.slug}`} className="group block overflow-hidden rounded-lg border border-line bg-soft transition-all hover:-translate-y-0.5 hover:shadow-lift">
                    <div className="aspect-[4/3] overflow-hidden"><ProductVisual kind={sample.kind} label={c.name} className="transition-transform duration-500 group-hover:scale-105" /></div>
                    <div className="p-5">
                      <h3 className="text-[19px]">{c.name}</h3>
                      <p className="mt-1 line-clamp-2 text-[14px] text-muted">{c.description}</p>
                      <p className="mt-3 text-[13px] font-semibold">{n} produk demo</p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* FEATURED */}
      <section aria-labelledby="unggulan" className="section">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Produk pilihan" title="Contoh produk yang bisa disewa"
              description="Semua produk, harga, dan ketersediaan di bawah adalah contoh demo sampai diverifikasi." />
            <LinkButton href="/sewa" variant="outline" size="sm">Buka katalog</LinkButton>
          </div>
          <h2 id="unggulan" className="sr-only">Produk pilihan</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}
          </ul>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section aria-labelledby="alur" className="section on-dark bg-obsidian text-soft">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">Cara kerja</p>
            <h2 id="alur" className="text-[30px] sm:text-[36px]">Dari pilih produk sampai sewa aktif</h2>
            <p className="mt-4 text-[17px] text-on-dark-muted">Pengajuan tidak memerlukan pembayaran. Anda membayar hanya setelah produk diantar dan Anda menyetujuinya.</p>
          </div>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-xl border border-white/15 bg-white/15 md:grid-cols-5">
            {renterSteps.map((s) => (
              <li key={s.n} className="bg-obsidian p-6">
                <span className="text-[13px] font-bold text-orange">{s.n}</span>
                <h3 className="mt-3 text-[18px]">{s.t}</h3>
                <p className="mt-2 text-[14.5px] text-on-dark-muted">{s.d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8"><LinkButton href="/cara-kerja" variant="outline">Lihat alur lengkap penyewa &amp; pemilik aset</LinkButton></div>
        </div>
      </section>

      {/* BENEFITS */}
      <section aria-labelledby="manfaat" className="section">
        <div className="container-site">
          <SectionHeading eyebrow="Manfaat menyewa" title="Mengapa menyewa, bukan membeli?" />
          <h2 id="manfaat" className="sr-only">Manfaat menyewa</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, text }) => (
              <li key={title} className="card p-6">
                <span className="grid h-11 w-11 place-items-center rounded-md bg-orange-tint text-orange-ink"><Icon /></span>
                <h3 className="mt-5 text-[19px]">{title}</h3>
                <p className="mt-2 text-[14.5px] text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* OWNER INVITATION */}
      <section aria-labelledby="pemilik" className="section border-y border-line bg-paper">
        <div className="container-site grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-3">Untuk pemilik aset</p>
            <h2 id="pemilik" className="text-[30px] sm:text-[36px]">Furnitur dan peralatan menganggur? Jadikan produktif.</h2>
            <p className="mt-4 text-[17px] text-muted">
              Titipkan aset yang layak kepada FURNISHARE untuk disewakan (<strong>Titip Sewa</strong>) atau dijual (<strong>Titip Jual</strong>).
              Pengajuan Anda diverifikasi, diinspeksi langsung, dan disepakati lebih dulu sebelum aset diambil atau ditampilkan.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/titip-aset">Titipkan Aset</LinkButton>
              <LinkButton href="/cara-kerja#pemilik" variant="outline">Pelajari prosesnya</LinkButton>
            </div>
          </div>
          <ul className="grid gap-4 lg:col-span-6 sm:grid-cols-2">
            {[
              { t: "Titip Sewa", d: "Aset disewakan oleh FURNISHARE. Pembagian hasil sewa ditetapkan dalam perjanjian." },
              { t: "Titip Jual", d: "Aset dijual melalui FURNISHARE. Komisi dan syarat penjualan ditetapkan dalam perjanjian." },
            ].map((x) => (
              <li key={x.t} className="rounded-lg border border-line bg-soft p-6">
                <h3 className="text-[21px]">{x.t}</h3>
                <p className="mt-2 text-[14.5px] text-muted">{x.d}</p>
              </li>
            ))}
            <li className="rounded-lg border border-obsidian bg-obsidian p-6 text-soft sm:col-span-2">
              <p className="text-[14.5px]"><strong className="text-orange">Penting:</strong> mengirim formulir bukan berarti aset diterima. Inspeksi fisik dan perjanjian wajib sebelum aset diambil atau ditayangkan.</p>
            </li>
          </ul>
        </div>
      </section>

      {/* TRUST */}
      <section aria-labelledby="layanan" className="section">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Layanan & kepercayaan" title="Transparan tentang apa yang sudah dan belum final" />
            <h2 id="layanan" className="sr-only">Informasi layanan</h2>
            <p className="mt-4 text-[16px] text-muted">
              {site.name} sedang dalam tahap pengembangan. Kami tidak menampilkan testimoni, rating, atau logo mitra sebelum benar-benar ada.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="card p-6">
              <Chat className="text-orange-ink" />
              <h3 className="mt-4 text-[18px]">Tindak lanjut oleh manusia</h3>
              <p className="mt-2 text-[14.5px] text-muted">Staf kami menghubungi Anda lewat WhatsApp untuk mengonfirmasi detail. Tidak ada otomatisasi WhatsApp yang diklaim.</p>
            </div>
            <div className="card p-6">
              <Clipboard className="text-orange-ink" />
              <h3 className="mt-4 text-[18px]">Kebijakan menyusul</h3>
              <p className="mt-2 text-[14.5px] text-muted">Deposit, pembatalan, denda, biaya antar, dan komisi belum ditetapkan. Semuanya dikonfirmasi sebelum Anda menyetujui apa pun.</p>
            </div>
            <div className="card p-6 sm:col-span-2">
              <Shield className="text-orange-ink" />
              <h3 className="mt-4 text-[18px]">Aturan yang sudah tegas</h3>
              <ul className="mt-2 space-y-1.5 text-[14.5px] text-muted">
                <li>• Tidak ada pembayaran saat permintaan sewa dikirim.</li>
                <li>• Pembayaran hanya setelah pengantaran, inspeksi, dan persetujuan penyewa.</li>
                <li>• Aset pemilik tidak diambil atau ditayangkan sebelum inspeksi fisik dan perjanjian.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
