import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { logoutAction } from "../actions";
import { getStore } from "@/lib/store";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdmin())) redirect("/admin/login");
  const store = await getStore();
  return (
    <div>
      <div className="border-b border-line bg-deep text-obsidian">
        <div className="container-site flex flex-wrap items-center justify-between gap-3 py-3">
          <nav aria-label="Navigasi admin" className="flex flex-wrap items-center gap-1 text-[14px] font-semibold">
            <span className="mr-3 text-orange">ADMIN</span>
            <Link className="rounded-md px-3 py-2 hover:bg-white/10" href="/admin">Ringkasan</Link>
            <Link className="rounded-md px-3 py-2 hover:bg-white/10" href="/admin/sewa">Permintaan sewa</Link>
            <Link className="rounded-md px-3 py-2 hover:bg-white/10" href="/admin/aset">Barang titipan</Link>
            <Link className="rounded-md px-3 py-2 hover:bg-white/10" href="/admin/katalog">Katalog</Link>
          </nav>
          <form action={logoutAction}><button className="btn btn-outline btn-sm">Keluar</button></form>
        </div>
      </div>
      {store.mode !== "supabase" && (
        <div role="note" className="border-b border-line bg-warn-tint">
          <p className="container-site py-2.5 text-[13.5px] text-warn">
            <strong>Mode demo ({store.mode === "file" ? "berkas lokal .data/" : "memori sementara"}):</strong> Supabase belum dikonfigurasi. Data tidak durable di hosting serverless.
          </p>
        </div>
      )}
      <div className="container-site py-10">{children}</div>
    </div>
  );
}
