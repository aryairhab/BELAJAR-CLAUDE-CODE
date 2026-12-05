import Link from "next/link";
import { notFound } from "next/navigation";
import { assetAction } from "../../../actions";
import { ActionForm } from "@/components/admin/ActionForm";
import { getCategory } from "@/lib/catalog";
import { formatDate, formatIDR } from "@/lib/format";
import { getStore } from "@/lib/store";
import { agreementLabel, assetActions, listingLabel, pickupLabel, verificationLabel } from "@/lib/workflow";
import { conditionOptions } from "@/lib/validation";

export default async function AssetDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const a = await (await getStore()).getAsset(id);
  if (!a) notFound();
  const actions = assetActions(a);
  const tracks = [
    ["Verifikasi", verificationLabel[a.verificationStatus]],
    ["Perjanjian", agreementLabel[a.agreementStatus]],
    ["Pengambilan", pickupLabel[a.pickupStatus]],
    ["Listing", listingLabel[a.listingStatus]],
  ];
  return (
    <>
      <p className="text-[14px]"><Link href="/admin/aset" className="link-underline">← Semua barang</Link></p>
      <h1 className="mt-3 font-mono text-[28px]">{a.code}</h1>
      <ul className="mt-4 grid gap-3 sm:grid-cols-4">
        {tracks.map(([k, v]) => <li key={k} className="card p-4"><p className="text-[12.5px] font-semibold uppercase tracking-wider text-muted">{k}</p><p className="mt-1 font-semibold">{v}</p></li>)}
      </ul>
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <section className="card p-6" aria-labelledby="barang">
            <h2 id="barang" className="text-[20px]">{a.assetName}</h2>
            <dl className="mt-4 grid gap-3 text-[15px] sm:grid-cols-2">
              <div><dt className="text-muted">Kategori</dt><dd className="font-semibold">{getCategory(a.category)?.name}</dd></div>
              <div><dt className="text-muted">Layanan</dt><dd className="font-semibold">{a.preferredService === "titip_sewa" ? "Titip Sewa" : "Titip Jual"}</dd></div>
              <div><dt className="text-muted">Merek / model</dt><dd>{[a.brand, a.model].filter(Boolean).join(" / ") || "–"}</dd></div>
              <div><dt className="text-muted">Jumlah</dt><dd>{a.quantity} unit</dd></div>
              <div><dt className="text-muted">Kondisi (menurut pemilik)</dt><dd>{conditionOptions.find((c) => c.value === a.condition)?.label ?? a.condition}</dd></div>
              <div><dt className="text-muted">Perkiraan harga pemilik</dt><dd>{a.estimatedValue != null ? formatIDR(a.estimatedValue) : "–"}</dd></div>
              <div className="sm:col-span-2"><dt className="text-muted">Deskripsi</dt><dd className="whitespace-pre-line">{a.description}</dd></div>
            </dl>
          </section>
          <section className="card p-6" aria-labelledby="pemilik">
            <h2 id="pemilik" className="text-[20px]">Pemilik</h2>
            <dl className="mt-4 grid gap-3 text-[15px] sm:grid-cols-3">
              <div><dt className="text-muted">Nama</dt><dd className="font-semibold">{a.ownerName}</dd></div>
              <div><dt className="text-muted">Email</dt><dd><a className="link-underline" href={`mailto:${a.email}`}>{a.email}</a></dd></div>
              <div><dt className="text-muted">WhatsApp</dt><dd><a className="link-underline" href={`https://wa.me/${a.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">{a.whatsapp}</a></dd></div>
            </dl>
          </section>
          <section aria-labelledby="foto">
            <h2 id="foto" className="text-[20px]">Foto terkirim</h2>
            {a.photos.length === 0 ? <p className="mt-2 text-muted">Tidak ada foto.</p> : (
              <ul className="mt-3 space-y-1 text-[14.5px]">
                {a.photos.map((p, i) => <li key={i}>{p.name} {p.stored ? <span className="badge badge-ok">tersimpan</span> : <span className="badge badge-warn">tidak disimpan (mode demo)</span>}</li>)}
              </ul>
            )}
          </section>
          {a.inspectionNotes && <section className="card p-6"><h2 className="text-[20px]">Catatan inspeksi</h2><p className="mt-3 whitespace-pre-line">{a.inspectionNotes}</p></section>}
          <section aria-labelledby="riwayat">
            <h2 id="riwayat" className="text-[20px]">Riwayat</h2>
            <ol className="mt-4 space-y-3 border-l-2 border-line pl-5">
              {[...a.log].reverse().map((l, i) => (
                <li key={i} className="text-[14.5px]"><p className="font-semibold">{l.action === "submitted" ? "Barang diajukan" : l.action}</p><p className="text-muted">{formatDate(l.at)} · {l.actor}</p>{l.note && <p className="mt-1">{l.note}</p>}</li>
              ))}
            </ol>
          </section>
        </div>
        <aside className="lg:col-span-4">
          <div className="card sticky top-6 p-6">
            <h2 className="text-[20px]">Langkah berikutnya</h2>
            <p className="mt-1 mb-4 text-[13.5px] text-muted">Perjanjian, pengambilan, dan listing terkunci sampai tahap sebelumnya selesai.</p>
            <ActionForm id={a.id} actions={actions} action={assetAction} />
          </div>
        </aside>
      </div>
    </>
  );
}
