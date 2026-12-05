import { useFrame } from "../useFrame";
import { AbsoluteFill, interpolate } from "remotion";
import { Bg } from "../Bg";
import { Camera } from "../Camera";
import { SceneShell } from "../Scene";
import { brand } from "../brand";
import { clamp, outExpo } from "./common";

const steps = ["Delivery", "Inspection", "Approval", "Payment"];
const at = [24, 52, 80, 118];

export const Scene07Delivery: React.FC = () => {
  const f = useFrame();
  return (
    <SceneShell id={7}>
      <Bg />
      {/* overhead snap: the camera drops from a steep angle to straight top-down */}
      <Camera keys={[{ f: 0, rx: 68, y: 200, z: -300, s: 1.1 }, { f: 22, rx: 0, y: 0, z: 0, s: 1 }, { f: 180, z: 80, s: 1.04 }]} perspective={1300}>
        <div style={{ position: "absolute", left: 170, right: 170, top: 330, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ position: "absolute", left: 90, right: 90, top: 68, height: 8, background: "rgba(241,238,231,0.14)", borderRadius: 4 }} />
          <div style={{ position: "absolute", left: 90, top: 68, height: 8, width: `${interpolate(f, [24, 118], [0, 78], clamp)}%`, background: brand.orange, borderRadius: 4 }} />
          {steps.map((s, i) => {
            const on = interpolate(f, [at[i], at[i] + 12], [0, 1], { ...clamp, easing: outExpo });
            const last = i === 3;
            return (
              <div key={s} style={{ width: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
                <div style={{
                  width: 144, height: 144, borderRadius: 999, display: "grid", placeItems: "center",
                  background: on > 0.5 ? brand.orange : "#1b1d1f", border: `4px solid ${on > 0.5 ? brand.orange : "rgba(241,238,231,0.22)"}`,
                  scale: String(1 + 0.12 * Math.sin(on * Math.PI)), fontFamily: brand.font, fontWeight: 800, fontSize: 64, color: on > 0.5 ? brand.obsidian : brand.muted,
                }}>
                  {last && on < 0.5 ? (
                    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke={brand.muted} strokeWidth="2.4" strokeLinecap="round"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></svg>
                  ) : i + 1}
                </div>
                <div style={{ fontFamily: brand.font, fontWeight: 700, fontSize: 46, color: on > 0.5 ? brand.soft : brand.muted }}>{s}</div>
              </div>
            );
          })}
        </div>
        <AbsoluteFill style={{ top: 130, alignItems: "center", height: 160 }}>
          <div style={{ fontFamily: brand.font, fontWeight: 800, fontSize: 96, letterSpacing: "-0.04em", color: brand.soft }}>
            Pay <span style={{ color: brand.orange }}>after</span> you approve.
          </div>
        </AbsoluteFill>
      </Camera>
    </SceneShell>
  );
};
