import { useFrame } from "../useFrame";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import { Bg } from "../Bg";
import { Camera } from "../Camera";
import { SceneShell } from "../Scene";
import { brand } from "../brand";
import { Slot, WLine, wordFrame, wordAuthored } from "../wordsync";

const items = ["sofa-lounge-2-dudukan", "meja-makan-kayu-4-orang", "kursi-kafe-stackable", "oven-konveksi-5-tray", "mesin-espresso-2-group", "showcase-kue-kaca"];

export const Scene02Idle: React.FC = () => {
  const f = useFrame();
  const lit = interpolate(f, [wordAuthored(2, 6), wordAuthored(2, 6) + 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) });
  return (
    <SceneShell id={2}>
      <Bg hue={0.7} />
      {/* dutch-angle drift over dim, unused products */}
      <Camera keys={[{ f: 0, x: -260, y: 60, rz: -9, ry: 14, s: 1.05 }, { f: 180, x: 240, y: -50, rz: -5, ry: -10, s: 1.15 }]} perspective={1400}>
        <div style={{ position: "absolute", left: 160, top: 200, width: 1600, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 36 }}>
          {items.map((slug, i) => {
            const on = i === 4;
            return (
              <div key={slug} style={{
                height: 300, borderRadius: 32, overflow: "hidden", position: "relative",
                outline: on ? `${6 * lit}px solid ${brand.orange}` : "none",
                transform: `translateZ(${on ? lit * 120 : 0}px)`,
              }}>
                <Img src={staticFile(`img/products/${slug}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: on ? `grayscale(${1 - lit}) brightness(${0.4 + lit * 0.7})` : "grayscale(1) brightness(0.38)" }} />
              </div>
            );
          })}
        </div>
      </Camera>
      <Slot from={wordFrame(2, 1)} to={wordFrame(2, 6)} style={{ position: "absolute", left: 140, top: 110 }}>
        <WLine at={wordFrame(2, 1)} size={130}>Great gear.</WLine>
      </Slot>
      <Slot from={wordFrame(2, 6)} style={{ position: "absolute", left: 140, top: 110 }}>
        <WLine at={wordFrame(2, 6)} size={130}>Going to <span style={{ color: brand.orange }}>waste.</span></WLine>
      </Slot>
    </SceneShell>
  );
};
