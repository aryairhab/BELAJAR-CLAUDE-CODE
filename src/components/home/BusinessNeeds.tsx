import Link from "next/link";
import { businessTypes, recommendations } from "@/lib/catalog";
import { ArrowRight } from "@/components/ui/Icons";
import { Reveal } from "./Reveal";

/** Business Needs Selection: four large editorial rows that lead into the filtered catalogue. */
export function BusinessNeeds() {
  return (
    <section aria-labelledby="kebutuhan" className="frame panel-glow mt-3 py-20 lg:py-28">
      <div className="container-site">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 id="kebutuhan" className="h-section lg:col-span-8">
              Mulai dari jenis <span className="text-orange">bisnis</span> Anda.
            </h2>
            <p className="text-[16px] leading-relaxed text-muted lg:col-span-4">
              Pilih satu untuk melihat rekomendasi produk. Rekomendasi bukan paket tetap: Anda tetap bebas menambah, mengurangi, dan memilih produk dari semua kategori.
            </p>
          </div>
        </Reveal>

        <ul className="mt-14 border-t border-white/15">
          {businessTypes.map((b, i) => (
            <li key={b.slug} className="border-b border-white/15">
              <Reveal delay={i * 70}>
                <Link href={`/sewa?kebutuhan=${b.slug}`}
                  className="group flex flex-col gap-3 py-8 sm:grid sm:grid-cols-[minmax(0,6fr)_minmax(0,4fr)_auto] sm:items-center sm:gap-10 lg:py-10">
                  <span className="text-[clamp(36px,6.2vw,84px)] font-bold leading-none tracking-[-0.04em] transition-all duration-500 ease-out group-hover:translate-x-3 group-hover:text-orange">
                    {b.name}
                  </span>
                  <span className="max-w-md text-[15px] leading-snug text-muted">{b.description}</span>
                  <span className="flex items-center justify-between gap-5 sm:justify-end">
                    <span className="text-[14px] font-medium text-muted">{recommendations[b.slug].length} produk disarankan</span>
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/25 transition-all duration-300 group-hover:border-orange group-hover:bg-orange group-hover:text-[#17191B]">
                      <ArrowRight width={22} height={22} />
                    </span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-[15px] text-muted">
          Lebih suka melihat semuanya? <Link className="link-underline font-semibold text-obsidian" href="/sewa">Buka katalog Sewa lengkap</Link>.
        </p>
      </div>
    </section>
  );
}
