"use client";

import { Button } from "@/components/ui/Button";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="container-site py-24 text-center" role="alert">
      <h1 className="text-[36px]">Terjadi kesalahan</h1>
      <p className="mx-auto mt-4 max-w-md text-muted">Halaman gagal dimuat. Silakan coba lagi. Jika terus berulang, hubungi kami lewat halaman Bantuan.</p>
      <Button className="mt-8" onClick={reset}>Coba lagi</Button>
    </div>
  );
}
