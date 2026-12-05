"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { useRentalList } from "@/components/RentalListProvider";
import { Close, List, Menu } from "@/components/ui/Icons";

export function Logo() {
  return (
    <Image src="/images/logo-wordmark.png" alt="FURNISHARE" width={1111} height={233} className="h-8 w-auto sm:h-9" priority />
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  // Menu is open only for the path it was opened on, so navigating closes it without an effect.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const setOpen = (v: boolean | ((o: boolean) => boolean)) => setOpenPath((cur) => ((typeof v === "function" ? v(cur === pathname) : v) ? pathname : null));
  const { count } = useRentalList();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenPath(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const listLink = (
    <Link href="/permintaan-sewa" className="btn btn-primary btn-sm" aria-label={`Daftar Sewa, ${count} unit`}>
      <List width={18} height={18} />
      Daftar Sewa
      <span className="grid min-w-6 place-items-center rounded-full bg-obsidian px-1.5 py-0.5 text-xs font-bold text-soft" aria-hidden="true">{count}</span>
    </Link>
  );

  const home = pathname === "/";
  return (
    <header className={`sticky top-0 z-40 px-6 pt-4 sm:px-9 ${home ? "-mb-[76px]" : "bg-gradient-to-b from-soft via-soft/85 to-transparent pb-2"}`}>
      <a href="#konten" className="sr-only-focusable fixed left-3 top-3 z-50 rounded-md bg-orange px-4 py-2 text-[#17191B]">Lewati ke konten</a>
      <div className={`relative mx-auto flex h-[60px] items-center justify-between gap-4 ${home ? "" : "max-w-[1240px]"}`}>
        <Link href="/" aria-label="FURNISHARE, ke beranda"><Logo /></Link>

        <nav aria-label="Navigasi utama" className="absolute left-1/2 hidden -translate-x-1/2 md:block">
          <ul className="flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.08] p-1.5 shadow-[0_20px_60px_-20px_rgb(0,0,0,0.8)] backdrop-blur-xl">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined}
                  className={`block rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors ${isActive(n.href) ? "bg-orange text-[#17191B]" : "text-white/85 hover:bg-white/10"}`}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">{listLink}</div>
          <button type="button" className="btn border border-white/20 bg-white/[0.08] backdrop-blur-md md:hidden" aria-expanded={open} aria-controls="menu-mobile"
            aria-label={open ? "Tutup menu" : "Buka menu"} onClick={() => setOpen((o) => !o)}>
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Navigasi seluler" className="mx-auto mt-2 max-w-[1240px] rounded-3xl border border-white/10 bg-soft/95 backdrop-blur-xl md:hidden">
          <ul className="container-site flex flex-col py-3">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined}
                  className={`flex min-h-12 items-center justify-between border-b border-line/70 text-[17px] font-semibold ${isActive(n.href) ? "text-orange-ink" : ""}`}>
                  {n.label}
                </Link>
              </li>
            ))}
            <li className="pt-4">{listLink}</li>
          </ul>
        </nav>
      )}
    </header>
  );
}
