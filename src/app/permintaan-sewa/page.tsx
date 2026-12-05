import type { Metadata } from "next";
import { RentalRequestForm } from "@/components/forms/RentalRequestForm";

export const metadata: Metadata = {
  title: "Permintaan Sewa",
  description: "Kirim permintaan sewa furnitur dan peralatan F&B. Tanpa pembayaran saat pengajuan.",
};

export default function RentalRequestPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-site py-12">
          <h1 className="h-page">Kirim permintaan sewa Anda</h1>
          <p className="mt-4 max-w-2xl text-[17px] text-muted">Tinjau produk, durasi, dan data pengiriman. Pembayaran tidak diminta pada tahap ini.</p>
        </div>
      </section>
      <RentalRequestForm />
    </>
  );
}
