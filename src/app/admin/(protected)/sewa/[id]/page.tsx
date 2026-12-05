import Link from "next/link";
import { notFound } from "next/navigation";
import { rentalAction } from "../../../actions";
import { ActionForm } from "@/components/admin/ActionForm";
import { getBusinessType } from "@/lib/catalog";
import { formatDate } from "@/lib/format";
import { getStore } from "@/lib/store";
import { rentalActions, rentalStatusLabel } from "@/lib/workflow";

export default async function RentalDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const r = await (await getStore()).getRental(id);
  if (!r) notFound();
  const actions = rentalActions(r.status);
  const waDigits = r.whatsapp.replace(/\D/g, "");
  return (
    <>
      <p className="text-[14px]"><Link href="/admin/sewa" className="link-underline">← Semua permintaan</Link></p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h1 className="font-mono text-[28px]">{r.code}</h1>
        <span className="badge badge-neutral">{rentalStatusLabel[r.status]}</span>
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <section className="card p-6" aria-labelledby="penyewa">
            <h2 id="penyewa" className="text-[20px]">Penyewa</h2>
            <dl className="mt-4 grid gap-3 text-[15px] sm:grid-cols-2">
              <div><dt className="text-muted">Nama</dt><dd className="font-semibold">{r.customerName}</dd></div>
              <div><dt className="text-muted">Jenis bisnis</dt><dd className="font-semibold">{getBusinessType(r.businessType)?.name ?? r.businessType}</dd></div>
              <div><dt className="text-muted">Email</dt><dd><a className="link-underline" href={`mailto:${r.email}`}>{r.email}</a></dd></div>
              <div><dt className="text-muted">WhatsApp</dt><dd><a className="link-underline" href={`https://wa.me/${waDigits}`} target="_blank" rel="noopener noreferrer">{r.whatsapp}</a></dd></div>
              <div className="sm:col-span-2"><dt className="text-muted">Alamat pengiriman</dt><dd className="whitespace-pre-line">{r.deliveryAddress}</dd></div>
              {r.requestedStartDate && <div><dt className="text-muted">Tanggal mulai diharapkan</dt><dd>{r.requestedStartDate}</dd></div>}
              {r.notes && <div className="sm:col-span-2"><dt className="text-muted">Catatan</dt><dd className="whitespace-pre-line">{r.notes}</dd></div>}
            </dl>
          </section>
          <section className="card overflow-x-auto" aria-labelledby="item">
            <h2 id="item" className="p-6 pb-3 text-[20px]">Produk diminta</h2>
            <table className="w-full min-w-[480px] text-left text-[14.5px]">
              <thead className="border-y border-line bg-sand/50 text-[13px] uppercase tracking-wider text-muted"><tr><th className="p-4">Produk</th><th className="p-4">Jumlah</th><th className="p-4">Durasi</th><th className="p-4">Harga terkonfirmasi</th></tr></thead>
              <tbody className="divide-y divide-line">
                {r.items.map((i) => <tr key={i.slug}><td className="p-4">{i.name}</td><td className="p-4">{i.quantity}</td><td className="p-4">{i.durationMonths} bulan</td><td className="p-4 text-muted">Belum dikonfirmasi</td></tr>)}
              </tbody>
            </table>
          </section>
          <section aria-labelledby="riwayat">
            <h2 id="riwayat" className="text-[20px]">Riwayat</h2>
            <ol className="mt-4 space-y-3 border-l-2 border-line pl-5">
              {[...r.log].reverse().map((l, i) => (
                <li key={i} className="text-[14.5px]">
                  <p className="font-semibold">{l.to ? `${rentalStatusLabel[l.from as keyof typeof rentalStatusLabel] ?? l.from} → ${rentalStatusLabel[l.to as keyof typeof rentalStatusLabel] ?? l.to}` : l.action === "submitted" ? "Permintaan dikirim" : l.action}</p>
                  <p className="text-muted">{formatDate(l.at)} · {l.actor}</p>
                  {l.note && <p className="mt-1">{l.note}</p>}
                </li>
              ))}
            </ol>
          </section>
        </div>
        <aside className="lg:col-span-4">
          <div className="card sticky top-6 p-6">
            <h2 className="text-[20px]">Langkah berikutnya</h2>
            <p className="mt-1 mb-4 text-[13.5px] text-muted">Pembayaran hanya dapat jatuh tempo setelah penyewa menyetujui produk yang diantar.</p>
            <ActionForm id={r.id} actions={actions} action={rentalAction} />
          </div>
        </aside>
      </div>
    </>
  );
}
