import { useFrame } from "../useFrame";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import { Bg } from "../Bg";
import { Camera } from "../Camera";
import { SceneShell } from "../Scene";
import { brand } from "../brand";
import { beatPulse } from "../beats";

const pop = (f: number, at: number) =>
  interpolate(f, [at, at + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) });

const Line: React.FC<{ at: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, children, size = 150, color = brand.soft }) => {
  const f = useFrame();
  const p = pop(f, at);
  return (
    <div style={{ fontFamily: brand.font, fontWeight: 800, fontSize: size, lineHeight: 0.95, letterSpacing: "-0.04em", color, opacity: p, translate: `0 ${(1 - p) * 60}px` }}>
      {children}
    </div>
  );
};

export const Scene01Problem: React.FC = () => {
  const f = useFrame();
  const blur = interpolate(f, [0, 40, 130, 150], [18, 0, 0, 8], { extrapolateRight: "clamp" });
  const dim = interpolate(f, [120, 150], [0.45, 0.82], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <SceneShell id={1}>
      <Bg />
      {/* macro push-in through the espresso machine with a rack focus */}
      <Camera keys={[{ f: 0, z: -300, s: 1.35, ry: 6, rz: -2 }, { f: 360, z: 220, s: 1.9, ry: -4, rz: 1 }]}>
        <Img src={staticFile("img/hero.jpg")} style={{ position: "absolute", inset: -80, width: "calc(100% + 160px)", height: "calc(100% + 160px)", objectFit: "cover", filter: `blur(${blur}px) saturate(1.1)` }} />
      </Camera>
      <AbsoluteFill style={{ background: `rgba(11,12,13,${dim})` }} />
      <AbsoluteFill style={{ padding: "0 140px", justifyContent: "center", gap: 18 }}>
        {f < 140 && (
          <div style={{ opacity: interpolate(f, [100, 130], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
            <Line at={14}>More than</Line>
            <Line at={22}>a good idea.</Line>
          </div>
        )}
        {f >= 130 && f < 235 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 6, opacity: interpolate(f, [215, 235], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
            <Line at={134} size={120}>Tables.</Line>
            <Line at={158} size={120}>Chairs.</Line>
            <Line at={182} size={120}>Ovens.</Line>
            <Line at={204} size={120} color={brand.orange}>Espresso machines.</Line>
          </div>
        )}
        {f >= 228 && (
          <div>
            <Line at={232} size={104}>The equipment alone</Line>
            <Line at={246} size={104}>can cost</Line>
            <Line at={262} size={190} color={brand.orange}>a fortune.</Line>
          </div>
        )}
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, bottom: 0, height: 8, width: `${beatPulse(f) * 100}%`, background: brand.orange, opacity: 0.0 }} />
    </SceneShell>
  );
};
