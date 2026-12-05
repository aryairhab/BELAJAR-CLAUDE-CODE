import Link from "next/link";
import { getStore } from "@/lib/store";
import { formatDate } from "@/lib/format";
import { rentalStatusLabel } from "@/lib/workflow";
import { getBusinessType } from "@/lib/catalog";

export default async function RentalList() {
  const rentals = await (await getStore()).listRentals();
  return (
    <>
      <h1 className="text-[32px]">Permintaan sewa</h1>
      {rentals.length === 0 ? (
        <p className="card mt-8 p-8 text-muted">Belum ada permintaan sewa. Permintaan yang dikirim dari situs akan muncul di sini.</p>
      ) : (
        <div className="card mt-8 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-[14.5px]">
            <caption className="sr-only">Daftar permintaan sewa</caption>
            <thead className="border-b border-line bg-sand/50 text-[13px] uppercase tracking-wider text-muted">
              <tr><th className="p-4">Kode</th><th className="p-4">Penyewa</th><th className="p-4">Bisnis</th><th className="p-4">Produk</th><th className="p-4">Status</th><th className="p-4">Masuk</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rentals.map((r) => (
                <tr key={r.id} className="hover:bg-sand/30">
                  <td className="p-4 font-mono"><Link className="link-underline font-semibold" href={`/admin/sewa/${r.id}`}>{r.code}</Link></td>
                  <td className="p-4">{r.customerName}</td>
                  <td className="p-4">{getBusinessType(r.businessType)?.name ?? r.businessType}</td>
                  <td className="p-4">{r.items.length} jenis</td>
                  <td className="p-4"><span className={`badge ${r.status === "cancelled" ? "badge-danger" : r.status === "submitted" ? "badge-warn" : "badge-neutral"}`}>{rentalStatusLabel[r.status]}</span></td>
                  <td className="p-4 text-muted">{formatDate(r.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
