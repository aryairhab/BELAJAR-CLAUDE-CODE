import Link from "next/link";
import type { Product } from "@/lib/types";
import { getCategory } from "@/lib/catalog";
import { formatIDR } from "@/lib/format";
import { AvailabilityBadge, DemoBadge } from "@/components/ui/Badges";
import { ProductVisual, hasPhoto } from "./ProductVisual";

export function ProductCard({ product, recommended = false }: { product: Product; recommended?: boolean }) {
  const category = getCategory(product.categorySlug);
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden p-3 transition-all duration-300 hover:-translate-y-1 hover:border-orange/40 hover:shadow-[0_30px_80px_-30px_rgb(255,121,0,0.35)]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[18px]">
        <ProductVisual kind={product.kind} slug={product.slug} label={product.name} className="transition-transform duration-500 group-hover:scale-[1.03]" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <DemoBadge>{hasPhoto(product.slug) ? "Demo · foto contoh" : "Demo · ilustrasi"}</DemoBadge>
          {recommended && <span className="badge bg-orange text-[#17191B]">Rekomendasi</span>}
        </div>
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <p className="text-[12px] font-semibold uppercase tracking-wider text-muted">{category?.name}</p>
        <h3 className="mt-1 text-[19px] leading-snug">
          <Link href={`/sewa/${product.slug}`} className="after:absolute after:inset-0 focus-visible:after:rounded-lg">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[14.5px] text-muted">{product.shortDescription}</p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-5">
          <div>
            <p className="text-[18px] font-bold">{formatIDR(product.demoMonthlyPrice)}<span className="text-[13px] font-medium text-muted"> / bulan</span></p>
            <p className="text-[12px] text-muted">Harga demo, belum dikonfirmasi</p>
          </div>
          <AvailabilityBadge value={product.availability} />
        </div>
      </div>
    </article>
  );
}
