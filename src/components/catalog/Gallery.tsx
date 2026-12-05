"use client";

import { useState } from "react";

export function Gallery({ slides, label }: { slides: { id: string; name: string; node: React.ReactNode }[]; label: string }) {
  const [active, setActive] = useState(slides[0].id);
  return (
    <div aria-label={`Galeri ${label}`}>
      <div className="overflow-hidden rounded-lg border border-line">
        <div className="aspect-[4/3]">{slides.find((s) => s.id === active)?.node}</div>
      </div>
      <div className="mt-3 flex gap-3" role="tablist" aria-label="Pilih tampilan">
        {slides.map((s) => (
          <button key={s.id} type="button" role="tab" aria-selected={active === s.id} onClick={() => setActive(s.id)}
            className={`w-28 overflow-hidden rounded-md border-2 text-left transition-colors ${active === s.id ? "border-orange" : "border-line hover:border-obsidian"}`}>
            <div className="aspect-[4/3]">{s.node}</div>
            <span className="block bg-paper px-2 py-1 text-[12px] font-semibold">{s.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
