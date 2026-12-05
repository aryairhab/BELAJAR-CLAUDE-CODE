import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToListPanel } from "@/components/catalog/AddToListPanel";
import { ProductCard } from "@/components/catalog/ProductCard";
import { DimensionDiagram, ProductVisual, hasPhoto } from "@/components/catalog/ProductVisual";
import { Gallery } from "@/components/catalog/Gallery";
import { AvailabilityBadge, DemoBadge } from "@/components/ui/Badges";
import { getCategory, getProduct, products, relatedProducts } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { title: p.name, description: p.shortDescription } : { title: "Produk tidak ditemukan" };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.categorySlug)!;
  const { widthCm, depthCm, heightCm } = product.dimensions;
  const rows: [string, string][] = [
    ["Kategori", category.name],
    ["Dimensi (L × K × T)", `${widthCm} × ${depthCm} × ${heightCm} cm`],
    ["Material", product.material],
    ["Kondisi", product.condition],
    ...product.specifications.map((s): [string, string] => [s.label, s.value]),
  ];

  return (
    <div className="container-site py-8 lg:py-12">
      <nav aria-label="Jejak halaman" className="text-[14px] text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/sewa" className="link-underline">Sewa</Link></li><li aria-hidden="true">/</li>
          <li><Link href={`/sewa?kategori=${category.slug}`} className="link-underline">{category.name}</Link></li><li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-obsidian">{product.name}</li>
        </ol>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Gallery
            label={product.name}
            slides={[
              { id: "utama", name: "Tampak utama", node: <ProductVisual kind={product.kind} slug={product.slug} label={product.name} priority /> },
              { id: "dimensi", name: "Skema dimensi", node: <DimensionDiagram widthCm={widthCm} depthCm={depthCm} heightCm={heightCm} /> },
            ]}
          />
          <p className="mt-3 text-[12.5px] text-muted">{hasPhoto(product.slug) ? "Foto contoh (demo), belum tentu unit yang dikirim. Foto unit aktual diberikan setelah barang diverifikasi." : "Gambar adalah ilustrasi demo, bukan foto unit sebenarnya. Foto aktual diberikan setelah barang diverifikasi."}</p>
        </div>

        <div className="lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2"><DemoBadge>Produk demo</DemoBadge><AvailabilityBadge value={product.availability} /></div>
          <h1 className="h-page mt-4" style={{ fontSize: "clamp(32px,4.2vw,54px)" }}>{product.name}</h1>
          <p className="mt-4 text-[17px] text-muted">{product.description}</p>
          <div className="mt-6"><AddToListPanel product={product} /></div>
        </div>
      </div>

      <section aria-labelledby="spesifikasi" className="mt-14 max-w-3xl">
        <h2 id="spesifikasi" className="text-[26px]">Spesifikasi</h2>
        <dl className="card mt-5 divide-y divide-line overflow-hidden">
          {rows.map(([k, v]) => (
            <div key={k} className="grid gap-1 px-5 py-3.5 sm:grid-cols-3">
              <dt className="text-[14px] font-semibold text-muted">{k}</dt>
              <dd className="sm:col-span-2">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-[13px] text-muted">Seluruh data pada halaman ini adalah contoh demo sampai diverifikasi oleh FURNISHARE.</p>
      </section>

      <section aria-labelledby="terkait" className="mt-16">
        <h2 id="terkait" className="text-[26px]">Produk terkait</h2>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts(product).map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}
        </ul>
      </section>
    </div>
  );
}
