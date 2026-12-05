import { useFrame } from "../useFrame";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Bg } from "../Bg";
import { Camera } from "../Camera";
import { Device } from "../Device";
import { SceneShell } from "../Scene";
import { Headline, Tag, clamp, outExpo, useReveal } from "./common";
import { brand } from "../brand";
import { WLine, wordFrame, wordAuthored } from "../wordsync";

export const Scene06Request: React.FC = () => {
  const f = useFrame();
  const fly = interpolate(f, [0, 34], [0, 1], { ...clamp, easing: outExpo });
  const ring = useReveal(wordAuthored(6, 6), 24);
  return (
    <SceneShell id={6}>
      <Bg />
      <AbsoluteFill style={{ padding: "0 0 0 150px", justifyContent: "center" }}>
        <WLine at={wordFrame(6, 0)} size={104}>Send a request.</WLine>
        <WLine at={wordFrame(6, 3)} size={150}>No payment</WLine>
        <WLine at={wordFrame(6, 5)} size={150} color={brand.orange}>yet.</WLine>
        <div style={{ marginTop: 36, width: 130, height: 130, borderRadius: 999, border: `10px solid ${brand.orange}`, display: "grid", placeItems: "center", opacity: ring, scale: String(0.6 + 0.4 * ring) }}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke={brand.orange} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" strokeDasharray="30" strokeDashoffset={30 * (1 - ring)} /></svg>
        </div>
      </AbsoluteFill>
      {/* phone flies in with a tilt, then a slow tilt-shift settle */}
      <Camera keys={[{ f: 0, rx: 14, ry: -18 }, { f: 240, rx: -4, ry: 10, z: 120 }]} perspective={1400}>
        <div style={{ position: "absolute", inset: 0, transform: `translate3d(0, ${(1 - fly) * 1300}px, 0) rotateZ(${(1 - fly) * 28}deg)`, transformOrigin: "72% 50%" }}>
          <Device kind="phone" shot="request-phone-s.jpg" style={{ left: "72%" }} />
        </div>
        <Tag at={wordAuthored(6, 13)} style={{ left: 1100, top: 760, transform: "translateZ(160px)" }} accent>WhatsApp confirmation</Tag>
      </Camera>
    </SceneShell>
  );
};
