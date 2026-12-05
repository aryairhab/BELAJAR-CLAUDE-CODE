"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { categories } from "@/lib/catalog";
import {
  ASSET_PHOTO_MAX, ASSET_PHOTO_TYPES, assetSubmissionSchema, conditionOptions, flattenErrors, validatePhotos, type FieldErrors,
} from "@/lib/validation";
import { Button, LinkButton } from "@/components/ui/Button";
import { Alert, Check, Info, Upload } from "@/components/ui/Icons";
import { Field, focusFirstError } from "./Field";

/** Downscale large photos in the browser so the upload stays small. Falls back to the original file on any failure. */
async function shrink(file: File): Promise<File> {
  try {
    if (file.size < 600_000) return file;
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", 0.82));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch { return file; }
}

interface Result { code: string; persistence: string; photosStored: boolean }

export function AssetForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const [photos, setPhotos] = useState<File[]>([]);
  const [result, setResult] = useState<Result | null>(null);

  async function addPhotos(list: FileList | null) {
    if (!list) return;
    const incoming = Array.from(list);
    const processed = await Promise.all(incoming.map(shrink));
    const next = [...photos, ...processed].slice(0, ASSET_PHOTO_MAX);
    setPhotos(next);
    setErrors((e) => { const { photos: _omit, ...rest } = e; void _omit; return rest; });
    if (photos.length + processed.length > ASSET_PHOTO_MAX) setErrors((e) => ({ ...e, photos: `Maksimal ${ASSET_PHOTO_MAX} foto. Kelebihan foto diabaikan.` }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError("");
    const fd = new FormData(e.currentTarget);
    const fields: Record<string, string> = {};
    for (const [k, v] of fd.entries()) if (typeof v === "string") fields[k] = v;
    const errs: FieldErrors = {};
    const check = assetSubmissionSchema.safeParse(fields);
    if (!check.success) Object.assign(errs, flattenErrors(check.error));
    const pErr = validatePhotos(photos);
    if (pErr) errs.photos = pErr;
    else if (photos.reduce((n, f) => n + f.size, 0) > 4_400_000) errs.photos = "Total ukuran foto masih terlalu besar (maksimal ±4 MB). Kurangi jumlah foto atau pakai resolusi lebih kecil.";
    if (Object.keys(errs).length) { setErrors(errs); requestAnimationFrame(() => focusFirstError(formRef.current)); return; }
    setErrors({});

    const body = new FormData();
    for (const [k, v] of Object.entries(fields)) body.append(k, v);
    photos.forEach((f) => body.append("photos", f, f.name));
    setLoading(true);
    try {
      const res = await fetch("/api/asset-submissions", { method: "POST", body });
      const json = await res.json().catch(() => ({}));
      if (res.status === 201) { setResult(json); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
      if (json.errors) { setErrors(json.errors); requestAnimationFrame(() => focusFirstError(formRef.current)); }
      else setServerError(json.error ?? "Terjadi kesalahan. Silakan coba lagi.");
    } catch {
      setServerError("Tidak dapat menghubungi server. Periksa koneksi Anda lalu coba lagi. Isian Anda masih tersimpan di halaman ini.");
    } finally { setLoading(false); }
  }

  if (result) {
    return (
      <div className="mx-auto max-w-2xl py-6" role="status">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-ok-tint text-ok"><Check width={28} height={28} /></span>
        <h2 className="mt-6 text-[34px]">Pengajuan aset diterima</h2>
        <p className="mt-3 text-[17px] text-muted">
          Pengajuan Anda <strong className="text-obsidian">belum berarti aset diterima</strong>. Tim kami akan melakukan verifikasi awal atas data dan foto,
          lalu menghubungi Anda lewat WhatsApp bila memenuhi kriteria awal.
        </p>
        <div className="card mt-6 p-6">
          <p className="text-[13px] font-semibold uppercase tracking-wider text-muted">Kode pengajuan</p>
          <p className="mt-1 font-mono text-[24px] font-bold">{result.code}</p>
        </div>
        <ol className="mt-8 space-y-3 text-[15.5px]">
          <li>1. Verifikasi awal oleh tim FURNISHARE.</li>
          <li>2. Bila lolos, kami menghubungi Anda lewat WhatsApp (persetujuan awal, bukan penerimaan final).</li>
          <li>3. Inspeksi fisik: kondisi, fungsi, kelengkapan, dan kesesuaian.</li>
          <li>4. Perjanjian aset. Aset baru diambil setelah inspeksi dan perjanjian.</li>
        </ol>
        {result.persistence !== "supabase" && (
          <p className="mt-6 rounded-md border border-line bg-paper p-4 text-[13.5px] text-muted">
            <strong className="text-obsidian">Catatan mode demo:</strong> database produksi belum dikonfigurasi. Data tersimpan sementara dan <strong>foto tidak disimpan</strong> (hanya metadata).
          </p>
        )}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row"><LinkButton href="/">Kembali ke beranda</LinkButton><LinkButton href="/cara-kerja#pemilik" variant="outline">Lihat alur pemilik aset</LinkButton></div>
      </div>
    );
  }

  const err = (k: string) => errors[k];

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-12">
      <section aria-labelledby="pemilik-data" className="space-y-5">
        <h2 id="pemilik-data" className="text-[24px]">1. Data pemilik</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Nama pemilik" required error={err("ownerName")}>{(a) => <input {...a} name="ownerName" autoComplete="name" className="input" />}</Field>
          <Field label="Email" required error={err("email")}>{(a) => <input {...a} name="email" type="email" autoComplete="email" className="input" />}</Field>
          <Field label="Nomor WhatsApp" required error={err("whatsapp")} hint="Kami menghubungi Anda lewat WhatsApp setelah verifikasi awal.">
            {(a) => <input {...a} name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="0812 3456 7890" className="input" />}
          </Field>
        </div>
      </section>

      <section aria-labelledby="aset-data" className="space-y-5">
        <h2 id="aset-data" className="text-[24px]">2. Data aset</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Nama aset" required error={err("assetName")}>{(a) => <input {...a} name="assetName" placeholder="Contoh: Oven konveksi 5 tray" className="input" />}</Field>
          <Field label="Kategori aset" required error={err("category")}>
            {(a) => (
              <select {...a} name="category" defaultValue="" className="input">
                <option value="" disabled>Pilih kategori</option>
                {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
            )}
          </Field>
          <Field label="Merek" error={err("brand")}>{(a) => <input {...a} name="brand" className="input" />}</Field>
          <Field label="Model" error={err("model")}>{(a) => <input {...a} name="model" className="input" />}</Field>
          <Field label="Kondisi aset" required error={err("condition")} hint="Penilaian akhir dilakukan lewat inspeksi fisik.">
            {(a) => (
              <select {...a} name="condition" defaultValue="" className="input">
                <option value="" disabled>Pilih kondisi</option>
                {conditionOptions.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            )}
          </Field>
          <Field label="Jumlah unit" required error={err("quantity")}>{(a) => <input {...a} name="quantity" type="number" inputMode="numeric" min={1} defaultValue={1} className="input" />}</Field>
          <Field label="Perkiraan harga (Rp)" error={err("estimatedValue")} hint="Hanya perkiraan Anda. Harga final disepakati dalam perjanjian.">
            {(a) => <input {...a} name="estimatedValue" inputMode="numeric" placeholder="Contoh: 5000000" className="input" />}
          </Field>
        </div>
        <Field label="Deskripsi aset" required error={err("description")} hint="Usia pemakaian, fungsi, kelengkapan, kerusakan (jika ada), dan lokasi aset.">
          {(a) => <textarea {...a} name="description" className="input" />}
        </Field>
      </section>

      <section aria-labelledby="layanan-pilih" className="space-y-5">
        <h2 id="layanan-pilih" className="text-[24px]">3. Layanan yang diinginkan</h2>
        <fieldset aria-describedby={err("preferredService") ? "svc-err" : undefined} data-field-error={err("preferredService") ? "true" : undefined}>
          <legend className="sr-only">Layanan yang diinginkan</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { v: "titip_sewa", t: "Titip Sewa", d: "Aset disewakan melalui FURNISHARE. Pembagian hasil sewa disepakati dalam perjanjian." },
              { v: "titip_jual", t: "Titip Jual", d: "Aset dijual melalui FURNISHARE. Komisi dan syarat penjualan disepakati dalam perjanjian." },
            ].map((o) => (
              <label key={o.v} className="card has-[:checked]:border-obsidian has-[:checked]:bg-orange-tint relative flex cursor-pointer gap-3 p-5 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-obsidian">
                <input type="radio" name="preferredService" value={o.v} className="mt-1 h-4 w-4 accent-obsidian" />
                <span><span className="block text-[17px] font-semibold">{o.t}</span><span className="mt-1 block text-[14px] text-muted">{o.d}</span></span>
              </label>
            ))}
          </div>
          {err("preferredService") && <p id="svc-err" role="alert" className="field-error">{err("preferredService")}</p>}
        </fieldset>
      </section>

      <section aria-labelledby="foto" className="space-y-4">
        <h2 id="foto" className="text-[24px]">4. Foto aset</h2>
        <div data-field-error={err("photos") ? "true" : undefined}>
          <label htmlFor="photos" className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 border-dashed border-line bg-paper p-8 text-center transition-colors hover:border-obsidian has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-obsidian">
            <Upload className="text-orange-ink" width={28} height={28} />
            <span className="font-semibold">Pilih foto aset</span>
            <span className="text-[13.5px] text-muted">JPG, PNG, atau WebP · maksimal {ASSET_PHOTO_MAX} foto · foto besar dikecilkan otomatis</span>
          </label>
          <input id="photos" type="file" multiple accept={ASSET_PHOTO_TYPES.join(",")} className="sr-only"
            aria-describedby={err("photos") ? "photos-err" : undefined} aria-invalid={!!err("photos")}
            onChange={(e) => { void addPhotos(e.target.files); e.target.value = ""; }} />
          {err("photos") && <p id="photos-err" role="alert" className="field-error">{err("photos")}</p>}
        </div>
        {photos.length > 0 && (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {photos.map((f, i) => (
              <li key={`${f.name}-${i}`} className="card overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={URL.createObjectURL(f)} alt={`Pratinjau foto ${i + 1}: ${f.name}`} className="aspect-[4/3] w-full object-cover" onLoad={(e) => URL.revokeObjectURL(e.currentTarget.src)} />
                <div className="flex items-center justify-between gap-2 p-2 text-[12.5px]">
                  <span className="truncate">{f.name}</span>
                  <button type="button" className="font-semibold text-danger underline" onClick={() => setPhotos(photos.filter((_, j) => j !== i))} aria-label={`Hapus foto ${f.name}`}>Hapus</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-4">
        <div className="flex gap-3 rounded-md bg-orange-tint p-4 text-[14.5px]">
          <Info className="mt-0.5 shrink-0 text-orange-ink" />
          <p><strong>Pengajuan bukan penerimaan.</strong> Setelah verifikasi awal, aset tetap harus lolos inspeksi fisik dan disepakati dalam perjanjian sebelum diambil atau ditayangkan di katalog.</p>
        </div>
        <div data-field-error={err("acknowledged") ? "true" : undefined}>
          <label className="flex cursor-pointer items-start gap-3">
            <input type="checkbox" name="acknowledged" value="true" className="mt-1 h-5 w-5 accent-obsidian"
              aria-invalid={!!err("acknowledged")} aria-describedby={err("acknowledged") ? "ack-err" : undefined} />
            <span className="text-[15px]">Saya memahami bahwa pengajuan ini belum berarti aset diterima, dan bahwa inspeksi fisik serta perjanjian diperlukan.</span>
          </label>
          {err("acknowledged") && <p id="ack-err" role="alert" className="field-error">{err("acknowledged")}</p>}
        </div>
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Jangan diisi<input name="website" tabIndex={-1} autoComplete="off" /></label></div>

        {serverError && <div role="alert" className="flex gap-3 rounded-md bg-danger-tint p-4 text-[14.5px] text-danger"><Alert className="mt-0.5 shrink-0" /><p>{serverError}</p></div>}
        {Object.keys(errors).length > 0 && !serverError && <p role="alert" className="text-[14px] font-semibold text-danger">Periksa kembali {Object.keys(errors).length} isian yang belum sesuai.</p>}

        <Button type="submit" loading={loading} className="w-full sm:w-auto">{loading ? "Mengirim…" : "Kirim pengajuan aset"}</Button>
        <p className="text-[13px] text-muted">Dengan mengirim, Anda setuju dihubungi lewat WhatsApp/email terkait pengajuan ini. <Link href="/bantuan" className="link-underline">Pelajari lebih lanjut</Link>.</p>
      </section>
    </form>
  );
}
