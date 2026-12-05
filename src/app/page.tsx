import Image from "next/image";
import Link from "next/link";
import { heroPhoto, productPhotos } from "@/lib/photos";
import { BusinessNeeds } from "@/components/home/BusinessNeeds";
import { Reveal } from "@/components/home/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/Icons";
import { categories, getProduct } from "@/lib/catalog";
import { formatIDR } from "@/lib/format";
import { site } from "@/lib/site";

// Photo-backed products only: the homepage never shows the line-art placeholders.
const featuredSlugs = [
  "mesin-espresso-2-group", "oven-konveksi-5-tray", "bar-counter-modular",
  "sofa-lounge-2-dudukan", "kompor-gas-4-tungku", "kursi-kafe-stackable",
];
const tileLayout = [
  "lg:col-span-7 lg:row-span-2 min-h-[460px] lg:min-h-[640px]",
  "lg:col-span-5 min-h-[300px]",
  "lg:col-span-5 min-h-[300px]",
  "lg:col-span-4 min-h-[340px]",
  "lg:col-span-4 min-h-[340px]",
  "lg:col-span-4 min-h-[340px]",
];

const benefits = [
  { title: "Modal tetap lincah", text: "Gunakan dana untuk bahan baku, tim, dan pemasaran, bukan untuk membeli peralatan di awal." },
  { title: "Fleksibel mengikuti bisnis", text: "Pilih durasi sewa, misalnya 1, 3, 6, atau 12 bulan (contoh), lalu perpanjang atau kembalikan sesuai kebutuhan." },
  { title: "Periksa sebelum membayar", text: "Anda memeriksa kondisi, spesifikasi, dan fungsi setelah barang tiba. Pembayaran baru dilakukan setelah Anda menyetujui." },
  { title: "Satu platform terpadu", text: "Furnitur, dapur, minuman, dan display dikoordinasikan dalam satu permintaan sewa." },
];

const renterSteps = [
  { n: "01", t: "Pilih produk", d: "Dari rekomendasi jenis bisnis atau langsung dari katalog Sewa." },
  { n: "02", t: "Tentukan durasi", d: "Atur jumlah unit dan lama sewa untuk tiap produk." },
  { n: "03", t: "Kirim permintaan", d: "Isi data dan alamat pengiriman. Belum ada pembayaran." },
  { n: "04", t: "Konfirmasi via WhatsApp", d: "Kami cek ketersediaan lalu konfirmasi harga dan jadwal." },
  { n: "05", t: "Inspeksi, lalu bayar", d: "Barang diantar, Anda periksa, dan bayar hanya setelah menyetujui." },
];

const trust = [
  { t: "Tindak lanjut oleh manusia", d: "Staf kami menghubungi Anda lewat WhatsApp untuk mengonfirmasi detail. Tidak ada otomatisasi WhatsApp yang diklaim." },
  { t: "Kebijakan menyusul", d: "Deposit, pembatalan, denda, biaya antar, dan komisi belum ditetapkan. Semuanya dikonfirmasi sebelum Anda menyetujui apa pun." },
  { t: "Aturan yang sudah tegas", d: "Tidak ada pembayaran saat permintaan dikirim. Bayar hanya setelah pengantaran, inspeksi, dan persetujuan. Barang pemilik tidak diambil atau ditayangkan sebelum inspeksi fisik dan perjanjian." },
];

export default function HomePage() {
  const featured = featuredSlugs.map(getProduct).filter((p): p is NonNullable<typeof p> => !!p);
  return (
    <>
      {/* HERO */}
      <section className="px-3 pt-3" aria-labelledby="judul-utama">
        <div className="relative isolate flex min-h-[860px] flex-col overflow-hidden rounded-[28px] bg-deep lg:h-[calc(100svh-24px)] lg:min-h-[780px] lg:rounded-[40px]">
          {heroPhoto && <Image src={heroPhoto} alt="" fill priority sizes="100vw" className="hero-photo -z-30 object-cover object-[68%_50%]" />}
          <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-r from-[#0b0c0d] via-[#0b0c0d]/75 to-[#0b0c0d]/10" />
          <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-t from-[#0b0c0d]/95 via-transparent to-[#0b0c0d]/60" />
          <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: "radial-gradient(55% 60% at 88% 38%, rgb(255 121 0 / 0.28), transparent 70%)" }} />

          <div className="container-site relative flex flex-1 items-center pb-10 pt-32">
            <div className="rise max-w-5xl">
              <h1 id="judul-utama" className="display">
                Lengkapi bisnis <span className="text-orange">F&amp;B</span> Anda<span className="text-orange">.</span>
                <span className="mt-5 block text-[clamp(22px,3.2vw,40px)] font-medium leading-tight tracking-[-0.02em] text-white/70">Tanpa investasi besar.</span>
              </h1>
              <p className="mt-7 max-w-lg text-[17px] leading-relaxed text-white/70">
                Sewa furnitur dan peralatan komersial berkualitas untuk Coffee Shop, Bakery, Restoran, dan F&amp;B Tenant melalui satu platform terpadu.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <LinkButton href="/sewa" arrow>Jelajahi Produk</LinkButton>
                <Link href="/titip-barang" className="btn border border-white/25 bg-white/[0.08] text-white backdrop-blur-md hover:bg-white/[0.16]">
                  Titipkan Barang Anda <ArrowRight width={18} height={18} />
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

        {/* Category marquee: decorative; the categories are also linked from the catalogue section below */}
        <div aria-hidden="true" className="mt-3 overflow-hidden rounded-[28px] border border-white/10 py-7 lg:rounded-[40px]">
          <div className="marquee">
            {[0, 1].map((half) => (
              <div key={half} className="flex shrink-0 items-center">
                {[...categories, ...categories].map((c, i) => (
                  <span key={`${half}-${i}`} className="flex items-center">
                    <span className="px-8 text-[clamp(26px,3.6vw,52px)] font-semibold tracking-[-0.03em] text-white/90">{c.name}</span>
                    <span className="h-3 w-3 rounded-full bg-orange" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <BusinessNeeds />

      {/* CATALOGUE */}
      <section aria-labelledby="unggulan" className="glow-section py-20 lg:py-28">
        <div className="container-site">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-8">
              <h2 id="unggulan" className="h-section max-w-3xl">Pilihan dari <span className="text-orange">katalog</span>.</h2>
              <div className="flex max-w-xl flex-wrap gap-2">
                {categories.map((c) => (
                  <Link key={c.slug} href={`/sewa?kategori=${c.slug}`}
                    className="rounded-full border border-white/20 bg-white/[0.05] px-4 py-2 text-[14px] font-medium transition-colors hover:border-orange hover:bg-orange hover:text-[#17191B]">
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
            <p className="mt-5 max-w-xl text-[15px] text-muted">Semua produk, harga, dan ketersediaan di bawah adalah contoh demo sampai diverifikasi.</p>
          </Reveal>

          <ul className="mt-12 grid gap-4 lg:grid-cols-12">
            {featured.map((p, i) => {
              const photo = productPhotos[p.slug];
              return (
                <li key={p.slug} className={tileLayout[i]}>
                  <Reveal delay={(i % 3) * 90} className="h-full">
                    <Link href={`/sewa/${p.slug}`} className="group relative isolate flex h-full min-h-[inherit] flex-col justify-end overflow-hidden rounded-[28px] border border-white/10 p-6 lg:rounded-[32px] lg:p-8" style={{ minHeight: "inherit" }}>
                      {photo && <Image src={photo} alt={`${p.name} (foto contoh demo)`} fill sizes="(min-width:1024px) 55vw, 100vw" className="-z-20 object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105" />}
                      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b0c0d]/90 via-[#0b0c0d]/20 to-transparent" />
                      <span className="absolute left-5 top-5 rounded-full bg-obsidian px-3 py-1 text-[12px] font-semibold text-[#17191B]">Demo · foto contoh</span>
                      <h3 className={`font-bold leading-[1.02] tracking-[-0.03em] ${i === 0 ? "text-[clamp(30px,3.6vw,52px)]" : "text-[clamp(22px,2.2vw,30px)]"}`}>{p.name}</h3>
                      <p className="mt-2 flex items-center justify-between gap-4 text-[15px] text-white/80">
                        <span><strong className="text-white">{formatIDR(p.demoMonthlyPrice)}</strong> / bulan (demo)</span>
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/30 transition-all group-hover:border-orange group-hover:bg-orange group-hover:text-[#17191B]"><ArrowRight width={20} height={20} /></span>
                      </p>
                    </Link>
                  </Reveal>
                </li>
              );
            })}
          </ul>
          <div className="mt-10"><LinkButton href="/sewa" arrow>Buka katalog lengkap</LinkButton></div>
        </div>
      </section>

      {/* CINEMATIC STATEMENT */}
      <section aria-labelledby="pernyataan" className="frame relative isolate flex min-h-[620px] items-end overflow-hidden lg:min-h-[720px]">
        {heroPhoto && <Image src={heroPhoto} alt="" fill sizes="100vw" className="-z-20 object-cover object-[12%_70%]" />}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b0c0d] via-[#0b0c0d]/55 to-[#0b0c0d]/25" />
        <div className="container-site w-full pb-14 pt-32 lg:pb-20">
          <Reveal>
            <h2 id="pernyataan" className="display max-w-5xl">Periksa dulu. <span className="text-orange">Bayar kemudian.</span></h2>
            <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-white/75">
              Pembayaran baru dilakukan setelah produk diantar dan Anda menyetujui kondisi, spesifikasi, kelengkapan, dan fungsinya.
            </p>
            <div className="mt-8"><LinkButton href="/cara-kerja" arrow>Lihat cara kerjanya</LinkButton></div>
          </Reveal>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section aria-labelledby="alur" className="py-20 lg:py-28">
        <div className="container-site">
          <Reveal>
            <h2 id="alur" className="h-section max-w-4xl">Dari pilih produk sampai <span className="text-orange">sewa aktif</span>.</h2>
            <p className="mt-5 max-w-xl text-[17px] text-muted">Pengajuan tidak memerlukan pembayaran. Anda membayar hanya setelah produk diantar dan Anda menyetujuinya.</p>
          </Reveal>
          <ol className="mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
            {renterSteps.map((s, i) => (
              <li key={s.n} className="relative border-t border-white/20 pt-6">
                <Reveal delay={i * 90}>
                  <span aria-hidden="true" className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-orange" />
                  <span className="block text-[clamp(52px,5.4vw,76px)] font-bold leading-none tracking-[-0.05em] text-orange">{s.n}</span>
                  <h3 className="mt-5 text-[19px] font-semibold">{s.t}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{s.d}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="mt-12"><LinkButton href="/cara-kerja" variant="outline">Lihat alur lengkap penyewa &amp; pemilik barang</LinkButton></div>
        </div>
      </section>

      {/* BENEFITS + TRUST */}
      <section aria-labelledby="manfaat" className="frame panel-glow py-20 lg:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 id="manfaat" className="h-section lg:sticky lg:top-28">Mengapa <span className="text-orange">menyewa</span>, bukan membeli?</h2>
          </Reveal>
          <ul className="divide-y divide-white/15 border-y border-white/15 lg:col-span-7">
            {benefits.map((b, i) => (
              <li key={b.title}>
                <Reveal delay={i * 70} className="py-8">
                  <h3 className="text-[clamp(24px,2.6vw,34px)] font-bold tracking-[-0.03em]">{b.title}</h3>
                  <p className="mt-2 max-w-xl text-[15.5px] leading-relaxed text-muted">{b.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* OWNER INVITATION */}
      <section aria-labelledby="pemilik" className="frame relative isolate mt-3 overflow-hidden">
        <Image src="/images/products/meja-makan-kayu-4-orang.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b0c0d] via-[#0b0c0d]/85 to-[#0b0c0d]/40" />
        <div className="container-site grid items-end gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <Reveal className="lg:col-span-7">
            <h2 id="pemilik" className="h-section">Ada furnitur atau peralatan yang tak terpakai? <span className="text-orange">Biar kami bantu.</span></h2>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/75">
              Titipkan ke kami, lalu kami bantu menyewakannya (<strong>Titip Sewa</strong>) atau menjualkannya (<strong>Titip Jual</strong>).
              Kami lihat dan periksa barangnya langsung bersama Anda, dan baru menjemputnya setelah semuanya disepakati.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/titip-barang" arrow>Titipkan Barang</LinkButton>
              <LinkButton href="/cara-kerja#pemilik" variant="outline">Pelajari prosesnya</LinkButton>
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5">
            <ul className="divide-y divide-white/20 rounded-[24px] border border-white/20 bg-white/[0.06] backdrop-blur-xl">
              {[
                { t: "Titip Sewa", d: "Barang tetap milik Anda dan kami sewakan. Pembagian hasil sewa kita sepakati bersama." },
                { t: "Titip Jual", d: "Kami bantu menjualkan barang Anda. Komisi dan syarat penjualan kita sepakati bersama." },
              ].map((x) => (
                <li key={x.t} className="p-6">
                  <h3 className="text-[22px] font-bold tracking-tight">{x.t}</h3>
                  <p className="mt-1.5 text-[14.5px] text-white/70">{x.d}</p>
                </li>
              ))}
              <li className="p-6 text-[14.5px]"><strong className="text-orange">Penting:</strong> mengirim formulir bukan berarti barang diterima. Inspeksi fisik dan perjanjian wajib sebelum barang diambil atau ditayangkan.</li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* TRUST */}
      <section aria-labelledby="layanan" className="py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 id="layanan" className="h-section">Transparan sejak <span className="text-orange">awal</span>.</h2>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-muted">
              {site.name} sedang dalam tahap pengembangan. Kami tidak menampilkan testimoni, rating, atau logo mitra sebelum benar-benar ada.
            </p>
          </Reveal>
          <ul className="divide-y divide-white/15 border-y border-white/15 lg:col-span-7">
            {trust.map((x, i) => (
              <li key={x.t}>
                <Reveal delay={i * 70} className="py-7">
                  <h3 className="text-[clamp(22px,2.3vw,30px)] font-bold tracking-[-0.03em]">{x.t}</h3>
                  <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">{x.d}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
