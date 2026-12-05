"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { businessTypes, durationOptions, getProduct } from "@/lib/catalog";
import { formatIDR } from "@/lib/format";
import { flattenErrors, rentalRequestSchema, type FieldErrors } from "@/lib/validation";
import { MAX_QTY, useRentalList } from "@/components/RentalListProvider";
import { ProductVisual } from "@/components/catalog/ProductVisual";
import { Button, LinkButton } from "@/components/ui/Button";
import { Alert, Info, Trash } from "@/components/ui/Icons";
import { Field, focusFirstError } from "./Field";

export function RentalRequestForm() {
  const router = useRouter();
  const { items, ready, update, remove, clear } = useRentalList();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const [tomorrow] = useState(() => new Date(Date.now() + 86_400_000).toISOString().slice(0, 10));
  const estimate = items.reduce((n, i) => n + (getProduct(i.slug)?.demoMonthlyPrice ?? 0) * i.quantity * i.durationMonths, 0);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError("");
    const fd = new FormData(e.currentTarget);
    const payload = {
      customerName: String(fd.get("customerName") ?? ""), email: String(fd.get("email") ?? ""),
      whatsapp: String(fd.get("whatsapp") ?? ""), businessType: String(fd.get("businessType") ?? ""),
      deliveryAddress: String(fd.get("deliveryAddress") ?? ""), notes: String(fd.get("notes") ?? ""),
      requestedStartDate: String(fd.get("requestedStartDate") ?? ""), website: String(fd.get("website") ?? ""),
      items,
    };
    const check = rentalRequestSchema.safeParse(payload);
    if (!check.success) {
      const errs = flattenErrors(check.error);
      setErrors(errs);
      requestAnimationFrame(() => focusFirstError(formRef.current));
      return;
    }
    if (payload.requestedStartDate && payload.requestedStartDate < tomorrow) {
      setErrors({ requestedStartDate: "Pilih tanggal mulai mulai besok atau setelahnya" });
      requestAnimationFrame(() => focusFirstError(formRef.current));
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      const res = await fetch("/api/rental-requests", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const json = await res.json().catch(() => ({}));
      if (res.status === 201) {
        clear();
        router.push(`/permintaan-sewa/berhasil?kode=${encodeURIComponent(json.code)}&mode=${json.persistence ?? ""}`);
        return;
      }
      if (json.errors) { setErrors(json.errors); requestAnimationFrame(() => focusFirstError(formRef.current)); }
      else setServerError(json.error ?? "Terjadi kesalahan. Silakan coba lagi.");
    } catch {
      setServerError("Tidak dapat menghubungi server. Periksa koneksi internet Anda lalu coba lagi. Daftar sewa Anda tidak hilang.");
    } finally {
      setLoading(false);
    }
  }

  if (!ready) return <div className="container-site py-16 text-muted" role="status">Memuat Daftar Sewa…</div>;

  if (items.length === 0) {
    return (
      <div className="container-site py-16">
        <div className="card mx-auto max-w-xl p-10 text-center">
          <h2 className="text-[24px]">Daftar Sewa Anda masih kosong</h2>
          <p className="mt-3 text-muted">Pilih produk dari katalog atau mulai dari rekomendasi jenis bisnis. Anda belum perlu membayar apa pun.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <LinkButton href="/sewa">Buka katalog Sewa</LinkButton>
            <LinkButton href="/#kebutuhan" variant="outline">Pilih kebutuhan bisnis</LinkButton>
          </div>
        </div>
      </div>
    );
  }

  const err = (k: string) => errors[k];

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="container-site grid gap-10 pb-24 pt-10 lg:grid-cols-12">
      <div className="space-y-10 lg:col-span-7">
        <section aria-labelledby="produk">
          <h2 id="produk" className="text-[24px]">1. Produk yang diminta</h2>
          <ul className="mt-5 space-y-4">
            {items.map((it) => {
              const p = getProduct(it.slug)!;
              return (
                <li key={it.slug} className="card grid gap-4 p-4 sm:grid-cols-[120px_1fr]">
                  <div className="aspect-[4/3] overflow-hidden rounded-md"><ProductVisual kind={p.kind} slug={p.slug} label={p.name} /></div>
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <Link href={`/sewa/${p.slug}`} className="text-[17px] font-semibold hover:text-orange-ink">{p.name}</Link>
                      <button type="button" className="btn btn-ghost btn-sm -mr-2 -mt-1" onClick={() => remove(it.slug)} aria-label={`Hapus ${p.name}`}><Trash width={18} height={18} /></button>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <div>
                        <label className="field-label text-[13px]" htmlFor={`q-${it.slug}`}>Jumlah</label>
                        <input id={`q-${it.slug}`} type="number" inputMode="numeric" min={1} max={MAX_QTY} className="input !min-h-11" value={it.quantity}
                          onChange={(e) => { const n = parseInt(e.target.value, 10); if (!Number.isNaN(n)) update(it.slug, { quantity: Math.min(MAX_QTY, Math.max(1, n)) }); }} />
                      </div>
                      <div>
                        <label className="field-label text-[13px]" htmlFor={`d-${it.slug}`}>Durasi</label>
                        <select id={`d-${it.slug}`} className="input !min-h-11" value={it.durationMonths} onChange={(e) => update(it.slug, { durationMonths: Number(e.target.value) })}>
                          {[...new Set<number>([...durationOptions, it.durationMonths])].sort((a, b) => a - b).map((d) => <option key={d} value={d}>{d} bulan</option>)}
                        </select>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          {err("items") && <p role="alert" className="field-error">{err("items")}</p>}
          <p className="mt-4 text-[14px]"><Link href="/sewa" className="link-underline font-semibold">+ Tambah produk lain dari katalog</Link></p>
        </section>

        <section aria-labelledby="data" className="space-y-5">
          <h2 id="data" className="text-[24px]">2. Data Anda</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Nama lengkap" required error={err("customerName")}>{(a) => <input {...a} name="customerName" autoComplete="name" className="input" />}</Field>
            <Field label="Email" required error={err("email")}>{(a) => <input {...a} name="email" type="email" autoComplete="email" className="input" />}</Field>
            <Field label="Nomor WhatsApp" required error={err("whatsapp")} hint="Kami menghubungi Anda lewat WhatsApp untuk konfirmasi.">
              {(a) => <input {...a} name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="0812 3456 7890" className="input" />}
            </Field>
            <Field label="Jenis bisnis" required error={err("businessType")}>
              {(a) => (
                <select {...a} name="businessType" defaultValue="" className="input">
                  <option value="" disabled>Pilih jenis bisnis</option>
                  {businessTypes.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}
                </select>
              )}
            </Field>
          </div>
        </section>

        <section aria-labelledby="kirim" className="space-y-5">
          <h2 id="kirim" className="text-[24px]">3. Pengiriman</h2>
          <Field label="Alamat pengiriman" required error={err("deliveryAddress")} hint="Sertakan nama jalan, kota, dan patokan lokasi.">
            {(a) => <textarea {...a} name="deliveryAddress" autoComplete="street-address" className="input" />}
          </Field>
          <Field label="Tanggal mulai yang diharapkan" error={err("requestedStartDate")} hint="Jadwal final dikonfirmasi bersama tim kami.">
            {(a) => <input {...a} name="requestedStartDate" type="date" min={tomorrow} className="input sm:max-w-xs" />}
          </Field>
          <Field label="Catatan tambahan" error={err("notes")} hint="Misalnya akses lokasi, lantai, atau kebutuhan pemasangan.">
            {(a) => <textarea {...a} name="notes" className="input" />}
          </Field>
          {/* Honeypot: hidden from people and assistive tech */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>Jangan diisi<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
        </section>
      </div>

      <aside className="lg:col-span-5">
        <div className="card sticky top-24 p-6">
          <h2 className="text-[22px]">Ringkasan permintaan</h2>
          <dl className="mt-4 space-y-2 text-[15px]">
            <div className="flex justify-between"><dt className="text-muted">Jenis produk</dt><dd className="font-semibold">{items.length}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Total unit</dt><dd className="font-semibold">{items.reduce((n, i) => n + i.quantity, 0)}</dd></div>
            <div className="flex justify-between border-t border-line pt-2"><dt className="text-muted">Perkiraan demo*</dt><dd className="font-semibold">{formatIDR(estimate)}</dd></div>
          </dl>
          <p className="mt-2 text-[12.5px] text-muted">*Hanya ilustrasi dari harga demo. Harga final, biaya antar, dan pemasangan dikonfirmasi lewat WhatsApp.</p>

          <div className="mt-5 flex gap-3 rounded-md bg-orange-tint p-4 text-[14px]">
            <Info className="mt-0.5 shrink-0 text-orange-ink" />
            <p><strong>Ini permintaan, bukan checkout.</strong> Tidak ada pembayaran sekarang. Anda membayar hanya setelah produk diantar, diperiksa, dan Anda menyetujuinya.</p>
          </div>

          {serverError && (
            <div role="alert" className="mt-4 flex gap-3 rounded-md bg-danger-tint p-4 text-[14px] text-danger"><Alert className="mt-0.5 shrink-0" /><p>{serverError}</p></div>
          )}
          {Object.keys(errors).length > 0 && !serverError && (
            <p role="alert" className="mt-4 text-[14px] font-semibold text-danger">Periksa kembali {Object.keys(errors).length} isian yang belum sesuai.</p>
          )}

          <Button type="submit" className="mt-5 w-full" loading={loading}>{loading ? "Mengirim…" : "Kirim permintaan sewa"}</Button>
          <p className="mt-3 text-[13px] text-muted">Selanjutnya: kami memeriksa ketersediaan lalu menghubungi Anda lewat WhatsApp untuk konfirmasi produk, jumlah, durasi, harga, biaya antar/pemasangan, dan jadwal.</p>
        </div>
      </aside>
    </form>
  );
}
