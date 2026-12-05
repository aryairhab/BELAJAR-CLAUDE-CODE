import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { adminConfigured, isAdmin } from "@/lib/admin-auth";

export const dynamic = "force-dynamic"; // reads server env at request time

export const metadata: Metadata = { title: "Masuk Admin", robots: { index: false, follow: false } };

export default async function AdminLogin() {
  if (await isAdmin()) redirect("/admin");
  const configured = adminConfigured();
  return (
    <div className="container-site grid place-items-center py-20">
      <div className="card w-full max-w-md p-8">
        <p className="eyebrow">Area terproteksi</p>
        <h1 className="mt-2 text-[28px]">Masuk Admin</h1>
        {configured ? (
          <div className="mt-6"><LoginForm /></div>
        ) : (
          <p className="mt-4 rounded-md bg-warn-tint p-4 text-[14.5px] text-warn">
            Area admin ditutup karena belum dikonfigurasi. Setel <code>ADMIN_ACCESS_CODE</code> dan <code>ADMIN_SESSION_SECRET</code> (minimal 32 karakter) pada environment variable server. Tidak ada kode bawaan.
          </p>
        )}
      </div>
    </div>
  );
}
