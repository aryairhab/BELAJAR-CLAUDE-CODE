import Image from "next/image";
import Link from "next/link";
import { heroPhoto } from "@/lib/photos";
import { BusinessNeeds } from "@/components/home/BusinessNeeds";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ProductVisual } from "@/components/catalog/ProductVisual";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Repeat, Shield, Truck, Wallet, ArrowRight, Clipboard, Chat } from "@/components/ui/Icons";
import { businessTypes, categories, getProduct, products } from "@/lib/catalog";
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
      <section className="px-3 pt-3" aria-labelledby="judul-utama">
        <div className="relative isolate flex min-h-[840px] flex-col overflow-hidden rounded-[28px] bg-deep lg:h-[calc(100svh-24px)] lg:min-h-[720px] lg:rounded-[36px]">
          {heroPhoto && <Image src={heroPhoto} alt="" fill priority sizes="100vw" className="-z-30 object-cover object-[68%_50%]" />}
          <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-r from-[#0b0c0d] via-[#0b0c0d]/75 to-[#0b0c0d]/10" />
          <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-t from-[#0b0c0d]/95 via-transparent to-[#0b0c0d]/60" />
          <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: "radial-gradient(55% 60% at 88% 38%, rgb(255 121 0 / 0.28), transparent 70%)" }} />

          <div className="container-site relative flex flex-1 items-center pb-10 pt-32">
            <div className="rise max-w-5xl">
              <p className="inline-flex rounded-full border border-white/20 bg-white/[0.08] px-4 py-1.5 text-[13px] font-medium text-white/90 backdrop-blur-md">
                Sewa furnitur &amp; peralatan F&amp;B
              </p>
              <h1 id="judul-utama" className="mt-6 text-[clamp(36px,4.4vw,66px)] font-medium leading-[1.04] tracking-[-0.03em]">
                Lengkapi Bisnis F&amp;B Anda
                <span className="block">Tanpa Investasi Besar<span className="text-orange">.</span></span>
              </h1>
              <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/70">
                Sewa furnitur dan peralatan komersial berkualitas untuk Coffee Shop, Bakery, Restoran, dan F&amp;B Tenant
                melalui satu platform terpadu.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <LinkButton href="/sewa" arrow>Jelajahi Produk</LinkButton>
                <Link href="/titip-aset" className="btn border border-white/25 bg-white/[0.08] text-white backdrop-blur-md hover:bg-white/[0.16]">
                  Titipkan Aset Anda <ArrowRight width={18} height={18} />
                </Link>
              </div>
            </div>
          </div>

          <div className="container-site relative pb-6">
            <ul className="grid overflow-hidden rounded-[24px] border border-white/15 bg-white/[0.07] shadow-[0_30px_80px_-30px_rgb(0,0,0,0.8)] backdrop-blur-xl md:grid-cols-3 lg:ml-auto lg:w-[80%]">
              {[
                ["Tanpa bayar di awal", "Kirim permintaan dulu. Harga dan jadwal dikonfirmasi lewat WhatsApp."],
                ["Periksa sebelum bayar", "Bayar hanya setelah produk diantar dan Anda menyetujui kondisinya."],
                ["Bebas memilih", "Rekomendasi hanya saran, bukan paket tetap. Tambah atau ganti sesuka Anda."],
              ].map(([t, d]) => (
                <li key={t} className="relative border-white/15 px-7 py-6 before:absolute before:left-4 before:top-4 before:h-2.5 before:w-2.5 before:border-l before:border-t before:border-white/60 before:content-[''] max-md:border-b max-md:last:border-b-0 md:border-l md:first:border-l-0">
                  <h2 className="text-[21px] font-medium tracking-tight">{t}</h2>
                  <p className="mt-2 text-[13.5px] leading-snug text-white/65">{d}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11.5px] text-white/55 lg:ml-auto lg:w-[80%]">
              Foto latar: Shixart1985 / Wikimedia Commons, CC BY 2.0. Gambar contoh (demo), bukan unit yang disewakan.
            </p>
          </div>
        </div>

        {/* "Made for" band: business types only, no invented partners */}
        <div className="mt-3 panel-glow rounded-[28px] px-6 py-7 lg:rounded-[36px]">
          <div className="container-site flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[10rem] text-[13px] leading-snug text-muted">Dirancang untuk bisnis F&amp;B seperti</p>
            <ul className="flex flex-wrap gap-x-10 gap-y-3 text-[17px] font-medium">
              {businessTypes.map((bt) => <li key={bt.slug}><Link href={`/sewa?kebutuhan=${bt.slug}`} className="transition-colors hover:text-orange-ink">{bt.name}</Link></li>)}
            </ul>
          </div>
        </div>
      </section>

      <BusinessNeeds />

      {/* CATEGORIES */}
      <section aria-labelledby="kategori" className="section glow-section">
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
                    <div className="aspect-[4/3] overflow-hidden"><ProductVisual kind={sample.kind} slug={sample.slug} label={c.name} className="transition-transform duration-500 group-hover:scale-105" /></div>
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
      <section aria-labelledby="unggulan" className="section glow-section" style={{ "--glow-x": "-10%", "--glow-y": "10%" } as React.CSSProperties}>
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
      <section aria-labelledby="alur" className="section panel-glow mx-3 rounded-[32px] text-obsidian lg:rounded-[56px]">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">Cara kerja</p>
            <h2 id="alur" className="text-[34px] sm:text-[44px] lg:text-[52px]">Dari pilih produk sampai sewa aktif</h2>
            <p className="mt-4 text-[17px] text-on-dark-muted">Pengajuan tidak memerlukan pembayaran. Anda membayar hanya setelah produk diantar dan Anda menyetujuinya.</p>
          </div>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-5">
            {renterSteps.map((s) => (
              <li key={s.n} className="bg-deep p-6">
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
      <section aria-labelledby="pemilik" className="section glow-section">
        <div className="container-site grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-3">Untuk pemilik aset</p>
            <h2 id="pemilik" className="text-[34px] sm:text-[44px] lg:text-[52px]">Furnitur dan peralatan menganggur? Jadikan produktif.</h2>
            <p className="mt-4 text-[17px] text-muted">
              Titipkan aset yang layak kepada FURNISHARE untuk disewakan (<strong>Titip Sewa</strong>) atau dijual (<strong>Titip Jual</strong>).
              Pengajuan Anda diverifikasi, diinspeksi langsung, dan disepakati lebih dulu sebelum aset diambil atau ditampilkan.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/titip-aset" arrow>Titipkan Aset</LinkButton>
              <LinkButton href="/cara-kerja#pemilik" variant="outline">Pelajari prosesnya</LinkButton>
            </div>
          </div>
          <ul className="grid gap-4 lg:col-span-6 sm:grid-cols-2">
            {[
              { t: "Titip Sewa", d: "Aset disewakan oleh FURNISHARE. Pembagian hasil sewa ditetapkan dalam perjanjian." },
              { t: "Titip Jual", d: "Aset dijual melalui FURNISHARE. Komisi dan syarat penjualan ditetapkan dalam perjanjian." },
            ].map((x) => (
              <li key={x.t} className="card p-7">
                <h3 className="text-[21px]">{x.t}</h3>
                <p className="mt-2 text-[14.5px] text-muted">{x.d}</p>
              </li>
            ))}
            <li className="rounded-[24px] border border-orange/30 bg-orange-tint/60 p-6 sm:col-span-2">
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
