import { useFrame } from "../useFrame";
import { useCurrentFrame } from "remotion";
import { wordFrame } from "../wordsync";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import { Bg } from "../Bg";
import { Camera } from "../Camera";
import { SceneShell } from "../Scene";
import { brand } from "../brand";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const out = Easing.bezier(0.16, 1, 0.3, 1);
const ease2 = Easing.bezier(0.16, 1, 0.3, 1);

const overshoot = Easing.bezier(0.34, 1.35, 0.64, 1);

/** Chip that glides in on an arc from its side, then is pulled toward the other chip and bumps into it on `contact`. */
const Chip: React.FC<{ label: string; rest: number; width: number; side: -1 | 1; at: number; contact: number }> = ({ label, rest, width, side, at, contact }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 24], [0, 1], { ...clamp, easing: overshoot });
  const pull = interpolate(f, [contact - 12, contact], [0, 1], { ...clamp, easing: Easing.bezier(0.5, 0, 0.2, 1) });
  const since = Math.max(0, f - contact);
  const bump = f >= contact ? 1 + 0.06 * Math.exp(-since / 5) * Math.cos(since / 2) : 1;
  const x = rest + side * (1 - p) * 1100 - side * pull * 80 + 0;
  return (
    <div style={{
      position: "absolute", top: 760, left: x, width, textAlign: "center", whiteSpace: "nowrap", opacity: Math.min(1, p * 3),
      transform: `rotateZ(${side * (1 - p) * -7}deg) scale(${bump})`,
      fontFamily: brand.font, fontWeight: 700, fontSize: 40, color: brand.soft, padding: "18px 0",
      borderRadius: 999, border: `2px solid ${pull > 0.9 ? "rgba(255,121,0,0.9)" : "rgba(241,238,231,0.35)"}`, background: "rgba(23,25,27,0.8)",
    }}>{label}</div>
  );
};

/** Contact moment: two expanding rings and a burst of sparks. */
const Burst: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const k = f - at;
  if (k < 0 || k > 34) return null;
  const ring = (delay: number) => {
    const q = interpolate(k - delay, [0, 24], [0, 1], { ...clamp, easing: ease2 });
    return <div style={{ position: "absolute", left: 1070 - 20 - 230 * q, top: 800 - 20 - 230 * q, width: 40 + 460 * q, height: 40 + 460 * q, borderRadius: 999, border: `${4 * (1 - q) + 1}px solid ${brand.orange}`, opacity: (1 - q) * 0.9 }} />;
  };
  const q = interpolate(k, [0, 30], [0, 1], { ...clamp, easing: ease2 });
  return (
    <>
      {ring(0)}{ring(6)}
      {Array.from({ length: 12 }).map((_, i) => {
        const ang = (i / 12) * Math.PI * 2 + 0.3, dist = 40 + 190 * q * (0.7 + 0.3 * ((i * 7) % 3) / 2);
        return <div key={i} style={{ position: "absolute", left: 1070 + Math.cos(ang) * dist - 5, top: 800 + Math.sin(ang) * dist * 0.62 - 5, width: 10, height: 10, borderRadius: 999, background: i % 2 ? brand.orange : brand.soft, opacity: (1 - q) * 0.95 }} />;
      })}
    </>
  );
};

export const Scene03Reveal: React.FC = () => {
  const f = useFrame();
  // whip pan in (0-14), then match-cut zoom through the logo mark
  const streak = interpolate(f, [0, 8, 14], [1, 1, 0], clamp);
  const logoScale = interpolate(f, [0, 14, 60, 80], [0.9, 1, 1, 1], clamp);
  const wordIn = interpolate(f, [26, 44], [0, 1], { ...clamp, easing: out });
  return (
    <SceneShell id={3}>
      <Bg />
      <Camera keys={[{ f: 0, x: 1400, ry: -30, s: 1.1 }, { f: 16, x: 0, ry: 0, s: 1 }, { f: 100, z: 40 }, { f: 240, y: 160, z: 160, s: 1.05 }]}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 40, marginTop: -150 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 36, scale: String(logoScale) }}>
            <Img src={staticFile("img/logo-hd.png")} style={{ height: 210 }} />
            <div style={{ overflow: "hidden", width: 1130 * wordIn, opacity: wordIn }}>
              <div style={{ fontFamily: brand.font, fontWeight: 800, fontSize: 172, letterSpacing: "-0.04em", color: brand.orange, whiteSpace: "nowrap", paddingRight: 24 }}>FURNISHARE</div>
            </div>
          </div>
        </div>
        <Chip label="Businesses that need equipment" rest={188} width={780} side={-1} at={wordFrame(3, 6)} contact={wordFrame(3, 14)} />
        <Chip label="Owners who have it" rest={1172} width={560} side={1} at={wordFrame(3, 11)} contact={wordFrame(3, 14)} />
        <Burst at={wordFrame(3, 14)} />
      </Camera>
      <AbsoluteFill style={{ background: `linear-gradient(90deg, transparent, rgba(255,121,0,0.5), transparent)`, opacity: streak * 0.45, mixBlendMode: "screen" }} />
    </SceneShell>
  );
};
