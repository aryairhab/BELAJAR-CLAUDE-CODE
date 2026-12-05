import Image from "next/image";
import type { VisualKind } from "@/lib/types";
import { productPhotos } from "@/lib/photos";

export const hasPhoto = (slug?: string) => !!slug && slug in productPhotos;

/**
 * Consistent line-art ILLUSTRATIONS used as placeholders for product photos.
 * They are not photographs of real inventory; callers must show a demo label.
 */
const INK = "#17191B";
const ACC = "#FF7900";
const FILL = "#FAF8F3";
const GLASS = "#E9F0F0";

const S = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" } as const;

function Shapes({ kind }: { kind: VisualKind }) {
  switch (kind) {
    case "dining-table":
      return (<g {...S} fill={FILL}>
        <rect x="80" y="110" width="240" height="16" rx="4" />
        <rect x="100" y="126" width="12" height="124" /><rect x="288" y="126" width="12" height="124" />
        <rect x="100" y="140" width="200" height="8" fill="none" /><rect x="170" y="100" width="60" height="10" rx="3" fill={ACC} stroke={INK} />
      </g>);
    case "chair":
      return (<g {...S} fill={FILL}>
        <rect x="150" y="70" width="100" height="80" rx="10" /><rect x="140" y="150" width="120" height="22" rx="6" fill={ACC} />
        <path d="M152 172V250M248 172V250" /><path d="M165 172V250M235 172V250" strokeWidth="0" />
        <path d="M160 215H240" />
      </g>);
    case "sofa":
      return (<g {...S} fill={FILL}>
        <rect x="90" y="100" width="220" height="70" rx="18" /><rect x="60" y="130" width="40" height="84" rx="12" />
        <rect x="300" y="130" width="40" height="84" rx="12" /><rect x="90" y="164" width="220" height="50" rx="10" />
        <path d="M200 166V212" /><path d="M85 214V240M315 214V240" /><rect x="120" y="120" width="60" height="26" rx="8" fill={ACC} />
      </g>);
    case "bar-stool":
      return (<g {...S} fill={FILL}>
        <ellipse cx="200" cy="100" rx="58" ry="14" fill={ACC} /><path d="M142 100v16c0 8 26 14 58 14s58-6 58-14v-16" />
        <rect x="193" y="130" width="14" height="110" /><ellipse cx="200" cy="190" rx="34" ry="8" fill="none" />
        <ellipse cx="200" cy="246" rx="48" ry="9" />
      </g>);
    case "bar-counter":
      return (<g {...S} fill={FILL}>
        <rect x="40" y="110" width="320" height="18" rx="5" /><rect x="58" y="128" width="284" height="122" />
        <rect x="78" y="146" width="80" height="86" fill="none" /><rect x="170" y="146" width="80" height="86" fill={ACC} />
        <rect x="262" y="146" width="60" height="86" fill="none" /><path d="M58 240H342" strokeWidth="0" />
      </g>);
    case "outdoor-set":
      return (<g {...S} fill={FILL}>
        <ellipse cx="200" cy="140" rx="62" ry="12" /><rect x="194" y="152" width="12" height="90" /><ellipse cx="200" cy="246" rx="36" ry="7" />
        <rect x="62" y="130" width="40" height="60" rx="8" /><rect x="56" y="190" width="52" height="12" rx="4" fill={ACC} /><path d="M66 202V246M98 202V246" />
        <rect x="298" y="130" width="40" height="60" rx="8" /><rect x="292" y="190" width="52" height="12" rx="4" fill={ACC} /><path d="M302 202V246M334 202V246" />
      </g>);
    case "cashier-counter":
      return (<g {...S} fill={FILL}>
        <rect x="70" y="140" width="260" height="14" rx="4" /><rect x="86" y="154" width="228" height="96" />
        <rect x="104" y="172" width="90" height="58" fill="none" /><rect x="206" y="172" width="90" height="20" fill={ACC} />
        <rect x="236" y="84" width="60" height="44" rx="5" fill={INK} /><path d="M266 128V140M250 140H282" />
      </g>);
    case "stove":
      return (<g {...S} fill={FILL}>
        <rect x="80" y="120" width="240" height="22" rx="4" /><ellipse cx="140" cy="112" rx="30" ry="7" fill={ACC} /><ellipse cx="260" cy="112" rx="30" ry="7" fill={ACC} />
        <rect x="80" y="142" width="240" height="108" rx="6" /><circle cx="120" cy="162" r="7" /><circle cx="160" cy="162" r="7" /><circle cx="240" cy="162" r="7" /><circle cx="280" cy="162" r="7" />
        <rect x="104" y="182" width="192" height="56" rx="4" /><path d="M120 192H280" />
      </g>);
    case "fryer":
      return (<g {...S} fill={FILL}>
        <rect x="100" y="120" width="200" height="130" rx="8" /><rect x="116" y="100" width="76" height="24" rx="3" /><rect x="208" y="100" width="76" height="24" rx="3" />
        <path d="M192 112H300" strokeWidth="0" /><rect x="116" y="146" width="168" height="28" rx="4" fill={ACC} />
        <circle cx="150" cy="160" r="6" fill={FILL} /><circle cx="250" cy="160" r="6" fill={FILL} /><rect x="116" y="192" width="168" height="44" rx="4" />
        <path d="M116 108H60M284 108H340" />
      </g>);
    case "oven":
      return (<g {...S} fill={FILL}>
        <rect x="90" y="80" width="220" height="170" rx="10" /><rect x="108" y="102" width="150" height="124" rx="6" fill={GLASS} />
        <path d="M122 136H244M122 170H244M122 204H244" strokeWidth="2" /><rect x="272" y="102" width="26" height="124" rx="4" />
        <circle cx="285" cy="124" r="7" fill={ACC} /><circle cx="285" cy="152" r="7" /><circle cx="285" cy="180" r="7" /><path d="M120 214h-0" />
      </g>);
    case "worktable":
      return (<g {...S} fill={FILL}>
        <rect x="60" y="96" width="280" height="22" rx="3" /><rect x="60" y="118" width="280" height="12" rx="3" />
        <path d="M78 130V250M322 130V250" strokeWidth="9" /><rect x="84" y="200" width="232" height="10" rx="2" fill={ACC} /><path d="M70 250H88M312 250H330" />
      </g>);
    case "sink":
      return (<g {...S} fill={FILL}>
        <rect x="50" y="130" width="300" height="14" rx="3" /><rect x="50" y="108" width="300" height="22" rx="3" />
        <rect x="76" y="144" width="110" height="34" rx="4" fill={GLASS} /><rect x="214" y="144" width="110" height="34" rx="4" fill={GLASS} />
        <path d="M200 108V70c0-14 22-14 22 0v6" /><circle cx="222" cy="82" r="5" fill={ACC} />
        <path d="M70 178V250M330 178V250" strokeWidth="8" /><rect x="86" y="214" width="228" height="9" rx="2" />
      </g>);
    case "hood":
      return (<g {...S} fill={FILL}>
        <rect x="176" y="40" width="48" height="52" /><path d="M176 92L96 156H304L224 92Z" /><path d="M120 148H280" />
        <rect x="108" y="156" width="184" height="12" rx="3" /><path d="M140 136L152 156M170 130L180 156M200 128V156M230 130L220 156M260 136L248 156" strokeWidth="2" />
        <circle cx="150" cy="182" r="5" fill={ACC} /><circle cx="250" cy="182" r="5" fill={ACC} /><path d="M150 168V177M250 168V177" strokeWidth="2" />
      </g>);
    case "chiller":
      return (<g {...S} fill={FILL}>
        <rect x="110" y="44" width="180" height="206" rx="8" /><path d="M200 44V250" /><rect x="178" y="130" width="8" height="52" rx="3" fill={INK} /><rect x="214" y="130" width="8" height="52" rx="3" fill={INK} />
        <rect x="132" y="62" width="40" height="14" rx="3" fill={ACC} /><path d="M126 250V262M274 250V262" />
        <rect x="124" y="92" width="60" height="26" rx="3" fill="none" strokeWidth="2" /><rect x="216" y="92" width="60" height="26" rx="3" fill="none" strokeWidth="2" />
      </g>);
    case "dishwasher":
      return (<g {...S} fill={FILL}>
        <rect x="90" y="100" width="220" height="150" rx="8" /><rect x="90" y="100" width="220" height="30" rx="8" /><rect x="108" y="110" width="50" height="10" rx="3" fill={ACC} />
        <circle cx="270" cy="115" r="6" /><rect x="130" y="142" width="140" height="92" rx="6" fill={GLASS} /><rect x="160" y="150" width="80" height="8" rx="3" fill={INK} />
        <path d="M150 190H250M150 212H250" strokeWidth="2" />
      </g>);
    case "espresso":
      return (<g {...S} fill={FILL}>
        <rect x="90" y="84" width="220" height="40" rx="8" /><rect x="90" y="124" width="220" height="86" rx="8" /><path d="M96 84h208" strokeWidth="0" />
        <rect x="128" y="138" width="34" height="16" rx="3" /><rect x="238" y="138" width="34" height="16" rx="3" /><circle cx="200" cy="146" r="9" fill={ACC} />
        <rect x="136" y="168" width="22" height="24" rx="3" fill={ACC} /><rect x="242" y="168" width="22" height="24" rx="3" />
        <rect x="100" y="210" width="200" height="14" rx="3" /><path d="M300 150l24 40" /><path d="M110 224V240M290 224V240" />
      </g>);
    case "grinder":
      return (<g {...S} fill={FILL}>
        <path d="M150 40H250L232 130H168Z" fill={GLASS} /><rect x="140" y="30" width="120" height="10" rx="3" fill={INK} />
        <rect x="160" y="130" width="80" height="102" rx="10" /><circle cx="200" cy="164" r="14" fill={ACC} /><rect x="176" y="196" width="48" height="22" rx="3" />
        <rect x="140" y="232" width="120" height="16" rx="4" />
      </g>);
    case "blender":
      return (<g {...S} fill={FILL}>
        <rect x="150" y="48" width="100" height="12" rx="4" fill={INK} /><path d="M156 60L170 170H230L244 60Z" fill={GLASS} /><path d="M163 120H237" strokeWidth="2" />
        <rect x="146" y="170" width="108" height="78" rx="10" /><circle cx="200" cy="200" r="13" fill={ACC} /><path d="M244 80C282 80 282 140 238 146" />
      </g>);
    case "icemaker":
      return (<g {...S} fill={FILL}>
        <rect x="110" y="54" width="180" height="196" rx="10" /><path d="M130 76H270M130 90H270" strokeWidth="2" /><rect x="130" y="112" width="140" height="106" rx="6" fill={GLASS} />
        <rect x="146" y="176" width="22" height="22" rx="3" fill="#fff" /><rect x="174" y="188" width="22" height="22" rx="3" fill="#fff" /><rect x="202" y="172" width="22" height="22" rx="3" fill="#fff" /><rect x="230" y="186" width="22" height="22" rx="3" fill="#fff" />
        <circle cx="254" cy="232" r="5" fill={ACC} />
      </g>);
    case "juicer":
      return (<g {...S} fill={FILL}>
        <rect x="140" y="168" width="120" height="76" rx="10" /><rect x="172" y="76" width="56" height="92" rx="6" fill={GLASS} /><rect x="160" y="62" width="80" height="14" rx="4" fill={INK} />
        <path d="M260 196h34l-8 -22" /><rect x="286" y="196" width="40" height="48" rx="5" fill={ACC} /><circle cx="200" cy="206" r="10" />
      </g>);
    case "showcase":
      return (<g {...S} fill={FILL}>
        <rect x="70" y="90" width="260" height="130" rx="8" fill={GLASS} /><path d="M70 150H330" /><rect x="70" y="220" width="260" height="30" rx="4" />
        <rect x="96" y="126" width="38" height="24" rx="5" fill={ACC} /><rect x="152" y="130" width="38" height="20" rx="5" fill="#fff" /><rect x="214" y="126" width="38" height="24" rx="5" fill={ACC} /><rect x="270" y="130" width="38" height="20" rx="5" fill="#fff" />
        <rect x="104" y="184" width="46" height="26" rx="5" fill="#fff" /><rect x="180" y="184" width="46" height="26" rx="5" fill={ACC} /><rect x="256" y="184" width="46" height="26" rx="5" fill="#fff" />
      </g>);
    case "display-fridge":
      return (<g {...S} fill={FILL}>
        <rect x="120" y="40" width="160" height="22" rx="4" fill={ACC} /><rect x="120" y="62" width="160" height="188" rx="6" /><rect x="134" y="76" width="132" height="160" rx="4" fill={GLASS} />
        <path d="M134 118H266M134 160H266M134 202H266" strokeWidth="2" /><rect x="150" y="90" width="12" height="26" rx="3" fill={ACC} /><rect x="176" y="90" width="12" height="26" rx="3" /><rect x="202" y="90" width="12" height="26" rx="3" fill={ACC} /><rect x="228" y="90" width="12" height="26" rx="3" />
        <rect x="150" y="132" width="12" height="26" rx="3" /><rect x="176" y="132" width="12" height="26" rx="3" fill={ACC} /><rect x="202" y="132" width="12" height="26" rx="3" /><rect x="228" y="174" width="12" height="26" rx="3" fill={ACC} />
      </g>);
    case "warmer":
      return (<g {...S} fill={FILL}>
        <rect x="80" y="110" width="240" height="12" rx="4" fill={INK} /><path d="M120 122v18M200 122v18M280 122v18" stroke={ACC} />
        <path d="M90 140H310V220H90Z" fill={GLASS} /><rect x="90" y="220" width="220" height="26" rx="4" />
        <rect x="108" y="190" width="70" height="30" rx="4" fill={ACC} /><rect x="198" y="196" width="86" height="24" rx="4" fill="#fff" /><circle cx="296" cy="233" r="5" fill={ACC} />
      </g>);
    case "bread-rack":
      return (<g {...S} fill={FILL}>
        <rect x="110" y="56" width="180" height="188" rx="4" fill="none" />
        <path d="M110 108H290M110 156H290M110 204H290" />
        <ellipse cx="150" cy="96" rx="22" ry="10" fill={ACC} /><ellipse cx="205" cy="96" rx="22" ry="10" fill={ACC} /><ellipse cx="258" cy="96" rx="22" ry="10" fill={ACC} />
        <ellipse cx="170" cy="144" rx="26" ry="10" fill="#fff" /><ellipse cx="238" cy="144" rx="26" ry="10" fill="#fff" />
        <ellipse cx="150" cy="192" rx="22" ry="10" fill={ACC} /><ellipse cx="205" cy="192" rx="22" ry="10" fill="#fff" />
        <circle cx="124" cy="256" r="8" /><circle cx="276" cy="256" r="8" />
      </g>);
  }
}

export function ProductVisual({
  kind, label, className = "", slug, priority = false,
}: { kind: VisualKind; label: string; className?: string; slug?: string; priority?: boolean }) {
  if (slug && productPhotos[slug]) {
    return (
      <div className={`relative h-full w-full bg-sand ${className}`}>
        <Image src={productPhotos[slug]} alt={label} fill sizes="(min-width:1024px) 400px, 90vw" className="object-cover" priority={priority} />
      </div>
    );
  }
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`Ilustrasi demo: ${label}`}
      className={`block h-full w-full ${className}`}
    >
      <rect width="400" height="300" fill="#E6E1D4" />
      <ellipse cx="200" cy="262" rx="150" ry="10" fill="#17191B" opacity="0.08" />
      <Shapes kind={kind} />
    </svg>
  );
}

/** Simple front-view dimension schematic (width x height) scaled to the box. */
export function DimensionDiagram({
  widthCm, depthCm, heightCm,
}: { widthCm: number; depthCm: number; heightCm: number }) {
  const max = Math.max(widthCm, heightCm);
  const scale = 170 / max;
  const w = widthCm * scale;
  const h = heightCm * scale;
  const x = 200 - w / 2;
  const y = 150 - h / 2;
  return (
    <svg viewBox="0 0 400 300" role="img"
      aria-label={`Skema dimensi: lebar ${widthCm} cm, tinggi ${heightCm} cm, kedalaman ${depthCm} cm`}
      className="block h-full w-full">
      <rect width="400" height="300" fill="#E6E1D4" />
      <rect x={x} y={y} width={w} height={h} rx="4" fill="#FAF8F3" stroke={INK} strokeWidth="3" />
      <g stroke={ACC} strokeWidth="2.5" fill="none" strokeLinecap="round">
        <path d={`M${x} ${y + h + 18}H${x + w}M${x} ${y + h + 12}v12M${x + w} ${y + h + 12}v12`} />
        <path d={`M${x + w + 18} ${y}V${y + h}M${x + w + 12} ${y}h12M${x + w + 12} ${y + h}h12`} />
      </g>
      <g fontFamily="sans-serif" fontSize="13" fontWeight="600" fill={INK} textAnchor="middle">
        <text x={200} y={y + h + 40}>Lebar {widthCm} cm</text>
        <text x={x + w + 34} y={150} transform={`rotate(90 ${x + w + 34} 150)`}>Tinggi {heightCm} cm</text>
        <text x={200} y={y + h / 2 + 5}>Kedalaman {depthCm} cm</text>
      </g>
    </svg>
  );
}
