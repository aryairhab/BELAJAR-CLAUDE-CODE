import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Bg } from "../Bg";
import { Camera } from "../Camera";
import { Device } from "../Device";
import { SceneShell } from "../Scene";
import { brand } from "../brand";
import { Headline, clamp, outExpo } from "./common";

export const Scene09Close: React.FC = () => {
  const f = useCurrentFrame();
  const dim = interpolate(f, [0, 50, 76], [0, 0.0, 0.86], clamp);
  const blur = interpolate(f, [50, 76], [0, 7], clamp);
  const url = interpolate(f, [88, 104], [0, 1], { ...clamp, easing: outExpo });
  return (
    <SceneShell id={9}>
      <Bg />
      {/* pull-back crane: start inside the site, rise and retreat to the full lockup */}
      <Camera keys={[{ f: 0, z: -520, y: 80, rx: 6, s: 1.6 }, { f: 70, z: 0, y: 0, rx: 0, s: 1 }, { f: 180, z: 120, y: -40, s: 1.04 }]} perspective={1500}>
        <Device kind="laptop" shot="home-hero.jpg" style={{ filter: `blur(${blur}px)` }} />
      </Camera>
      <AbsoluteFill style={{ background: `rgba(11,12,13,${dim})` }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 24, marginTop: -90 }}>
        <div style={{ opacity: interpolate(f, [60, 78], [0, 1], clamp), display: "flex", alignItems: "center", gap: 30 }}>
          <Img src={staticFile("img/logo.png")} style={{ height: 150 }} />
          <div style={{ fontFamily: brand.font, fontWeight: 800, fontSize: 140, letterSpacing: "-0.04em", color: brand.orange }}>FURNISHARE</div>
        </div>
        <Headline at={78} size={84}>Rent smarter. Share more.</Headline>
        <div style={{ opacity: url, fontFamily: brand.font, fontWeight: 600, fontSize: 36, color: brand.muted, textAlign: "center" }}>
          furnishare-zeta.vercel.app<br />
          <span style={{ fontSize: 28 }}>Prototype · demo content</span>
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
};
