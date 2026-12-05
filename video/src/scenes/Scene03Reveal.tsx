import { useFrame } from "../useFrame";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import { Bg } from "../Bg";
import { Camera } from "../Camera";
import { SceneShell } from "../Scene";
import { brand } from "../brand";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const out = Easing.bezier(0.16, 1, 0.3, 1);

const Chip: React.FC<{ label: string; x: number; at: number }> = ({ label, x, at }) => {
  const f = useFrame();
  const p = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: out });
  return (
    <div style={{
      position: "absolute", top: 760, left: x, opacity: p, translate: `0 ${(1 - p) * 40}px`,
      fontFamily: brand.font, fontWeight: 700, fontSize: 40, color: brand.soft, padding: "18px 38px",
      borderRadius: 999, border: "2px solid rgba(241,238,231,0.35)", background: "rgba(23,25,27,0.8)",
    }}>{label}</div>
  );
};

export const Scene03Reveal: React.FC = () => {
  const f = useFrame();
  // whip pan in (0-14), then match-cut zoom through the logo mark
  const streak = interpolate(f, [0, 8, 14], [1, 1, 0], clamp);
  const logoScale = interpolate(f, [0, 14, 60, 80], [0.9, 1, 1, 1], clamp);
  const wordIn = interpolate(f, [26, 44], [0, 1], { ...clamp, easing: out });
  const link = interpolate(f, [120, 170], [0, 1], { ...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1) });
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
        <Chip label="Businesses that need equipment" x={220} at={100} />
        <Chip label="Owners who have it" x={1160} at={112} />
        <div style={{ position: "absolute", top: 800, left: 1068 - 80 * link, width: 160 * link, height: 6, background: brand.orange, borderRadius: 3, opacity: link > 0 ? 1 : 0 }} />
      </Camera>
      <AbsoluteFill style={{ background: `linear-gradient(90deg, transparent, rgba(255,121,0,0.5), transparent)`, opacity: streak * 0.45, mixBlendMode: "screen" }} />
    </SceneShell>
  );
};
