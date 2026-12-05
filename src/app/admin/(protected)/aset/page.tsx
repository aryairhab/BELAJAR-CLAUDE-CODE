import Link from "next/link";
import { getStore } from "@/lib/store";
import { formatDate } from "@/lib/format";
import { getCategory } from "@/lib/catalog";
import { verificationLabel } from "@/lib/workflow";

export default async function AssetList() {
  const assets = await (await getStore()).listAssets();
  return (
    <>
      <h1 className="text-[32px]">Barang titipan</h1>
      {assets.length === 0 ? (
        <p className="card mt-8 p-8 text-muted">Belum ada pengajuan barang.</p>
      ) : (
        <div className="card mt-8 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-[14.5px]">
            <caption className="sr-only">Daftar pengajuan barang</caption>
            <thead className="border-b border-line bg-sand/50 text-[13px] uppercase tracking-wider text-muted">
              <tr><th className="p-4">Kode</th><th className="p-4">Barang</th><th className="p-4">Pemilik</th><th className="p-4">Layanan</th><th className="p-4">Verifikasi</th><th className="p-4">Masuk</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {assets.map((a) => (
                <tr key={a.id} className="hover:bg-sand/30">
                  <td className="p-4 font-mono"><Link className="link-underline font-semibold" href={`/admin/aset/${a.id}`}>{a.code}</Link></td>
                  <td className="p-4">{a.assetName}<span className="block text-[13px] text-muted">{getCategory(a.category)?.name}</span></td>
                  <td className="p-4">{a.ownerName}</td>
                  <td className="p-4">{a.preferredService === "titip_sewa" ? "Titip Sewa" : "Titip Jual"}</td>
                  <td className="p-4"><span className={`badge ${a.verificationStatus === "rejected" ? "badge-danger" : a.verificationStatus === "submitted" ? "badge-warn" : "badge-neutral"}`}>{verificationLabel[a.verificationStatus]}</span></td>
                  <td className="p-4 text-muted">{formatDate(a.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
