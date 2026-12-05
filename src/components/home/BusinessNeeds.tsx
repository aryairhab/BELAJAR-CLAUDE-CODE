import Link from "next/link";
import { businessTypes, recommendations } from "@/lib/catalog";
import { Bread, Coffee, Fork, Store, ArrowRight } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = { "coffee-shop": Coffee, bakery: Bread, restoran: Fork, "tenant-fnb": Store } as const;

export function BusinessNeeds() {
  return (
    <section aria-labelledby="kebutuhan" className="section glow-section">
      <div className="container-site">
        <SectionHeading
          eyebrow="Pilih kebutuhan bisnis"
          title="Mulai dari jenis bisnis Anda"
          description="Pilih salah satu untuk melihat rekomendasi produk. Rekomendasi bukan paket tetap: Anda tetap bebas menambah, mengurangi, dan memilih produk dari semua kategori."
        />
        <h2 id="kebutuhan" className="sr-only">Pilihan jenis bisnis</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {businessTypes.map((b) => {
            const Icon = icons[b.slug];
            return (
              <li key={b.slug}>
                <Link href={`/sewa?kebutuhan=${b.slug}`}
                  className="card group flex h-full flex-col p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-obsidian hover:shadow-lift">
                  <span className="grid h-12 w-12 place-items-center rounded-md bg-sand text-orange"><Icon width={24} height={24} /></span>
                  <h3 className="mt-5 text-[22px]">{b.name}</h3>
                  <p className="mt-2 text-[15px] text-muted">{b.description}</p>
                  <p className="mt-auto flex items-center justify-between pt-6 text-[14px] font-semibold">
                    <span>{recommendations[b.slug].length} produk disarankan</span>
                    <ArrowRight className="transition-transform group-hover:translate-x-1" />
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-[14px] text-muted">
          Lebih suka melihat semuanya? <Link className="link-underline font-semibold text-obsidian" href="/sewa">Buka katalog Sewa lengkap</Link>.
        </p>
      </div>
    </section>
  );
}
