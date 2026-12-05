import { useFrame } from "../useFrame";
import { AbsoluteFill, interpolate } from "remotion";
import { Bg } from "../Bg";
import { Camera } from "../Camera";
import { Device } from "../Device";
import { SceneShell } from "../Scene";
import { brand } from "../brand";
import { Headline, clamp, outExpo } from "./common";

const steps = ["Submit with photos", "Verification", "In-person inspection", "Agreement on terms", "Pick-up & listing"];
const at = [70, 105, 140, 180, 225];

export const Scene08Owner: React.FC = () => {
  const f = useFrame();
  const scroll = interpolate(f, [30, 280], [0, 900], clamp);
  return (
    <SceneShell id={8}>
      <Bg />
      {/* orbit around a tilted screen of the Titip Barang form */}
      <Camera keys={[{ f: 0, ry: 30, rx: 8, x: -330, z: -160 }, { f: 300, ry: 6, rx: -3, x: -300, z: 40 }]} perspective={1500}>
        <Device kind="laptop" shot="titip.jpg" scrollY={scroll} style={{ scale: "0.82" }} />
      </Camera>
      <AbsoluteFill style={{ padding: "100px 0 0 130px" }}>
        <Headline at={8} size={104}>Titip <span style={{ color: brand.orange }}>Barang.</span></Headline>
        <div style={{ marginTop: 44, display: "flex", flexDirection: "column", gap: 18 }}>
          {steps.map((s, i) => {
            const on = interpolate(f, [at[i], at[i] + 12], [0, 1], { ...clamp, easing: outExpo });
            return (
              <div key={s} style={{ display: "flex", alignItems: "center", gap: 22, opacity: 0.25 + 0.75 * on, translate: `${(1 - on) * -30}px 0` }}>
                <div style={{ width: 46, height: 46, borderRadius: 999, background: on > 0.5 ? brand.orange : "#222", display: "grid", placeItems: "center", fontFamily: brand.font, fontWeight: 800, fontSize: 24, color: brand.obsidian }}>{i + 1}</div>
                <div style={{ fontFamily: brand.font, fontWeight: 700, fontSize: 38, color: brand.soft }}>{s}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
};
