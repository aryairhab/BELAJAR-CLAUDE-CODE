import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="container-site py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-[40px]">Halaman tidak ditemukan</h1>
      <p className="mx-auto mt-4 max-w-md text-muted">Halaman atau produk yang Anda cari tidak ada atau sudah dipindahkan.</p>
      <div className="mt-8 flex justify-center gap-3"><LinkButton href="/sewa">Buka katalog Sewa</LinkButton><LinkButton href="/" variant="outline">Ke beranda</LinkButton></div>
    </div>
  );
}
