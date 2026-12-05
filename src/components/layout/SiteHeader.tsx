"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { useRentalList } from "@/components/RentalListProvider";
import { Close, List, Menu } from "@/components/ui/Icons";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 text-[19px] font-bold tracking-tight">
      <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-md bg-orange text-obsidian text-[17px] font-extrabold">F</span>
      <span className={dark ? "text-soft" : "text-obsidian"}>FURNISHARE</span>
    </span>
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

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-soft/95 backdrop-blur-sm">
      <a href="#konten" className="sr-only-focusable fixed left-3 top-3 z-50 rounded-md bg-obsidian px-4 py-2 text-soft">Lewati ke konten</a>
      <div className="container-site flex h-[68px] items-center justify-between gap-6">
        <Link href="/" aria-label="FURNISHARE, ke beranda"><Logo /></Link>

        <nav aria-label="Navigasi utama" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined}
                  className={`relative rounded-md px-4 py-2 text-[15px] font-semibold transition-colors hover:bg-obsidian/5 ${isActive(n.href) ? "text-obsidian" : "text-muted"}`}>
                  {n.label}
                  {isActive(n.href) && <span className="absolute inset-x-4 -bottom-[13px] h-[3px] rounded-full bg-orange" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">{listLink}</div>
          <button type="button" className="btn btn-ghost md:hidden" aria-expanded={open} aria-controls="menu-mobile"
            aria-label={open ? "Tutup menu" : "Buka menu"} onClick={() => setOpen((o) => !o)}>
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Navigasi seluler" className="border-t border-line bg-soft md:hidden">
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
