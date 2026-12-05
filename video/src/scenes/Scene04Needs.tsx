import { useFrame } from "../useFrame";
import { AbsoluteFill, interpolate } from "remotion";
import { Bg } from "../Bg";
import { Camera } from "../Camera";
import { Device } from "../Device";
import { SceneShell } from "../Scene";
import { Tag, clamp } from "./common";

export const Scene04Needs: React.FC = () => {
  const f = useFrame();
  const toCatalog = interpolate(f, [200, 220], [0, 1], clamp);
  return (
    <SceneShell id={4}>
      <Bg />
      {/* orbit around the laptop showing the Business Needs section */}
      <Camera keys={[{ f: 0, ry: -34, rx: 8, z: -200, x: 200 }, { f: 150, ry: 6, rx: 2, z: 80 }, { f: 300, ry: 30, rx: -4, z: 140, x: -120 }]} perspective={1500}>
        <Device kind="laptop" shot="home-needs.jpg" style={{ opacity: 1 - toCatalog }} />
        <Device kind="laptop" shot="catalog.jpg" style={{ opacity: toCatalog }} />
        <Tag at={50} style={{ left: 120, top: 250, transform: "translateZ(160px)" }} accent>Coffee Shop</Tag>
        <Tag at={80} style={{ left: 90, top: 420, transform: "translateZ(220px)" }}>Bakery</Tag>
        <Tag at={110} style={{ right: 100, top: 330, transform: "translateZ(200px)" }}>Restaurant</Tag>
        <Tag at={140} style={{ right: 140, top: 520, transform: "translateZ(160px)" }}>F&amp;B Tenant</Tag>
        <Tag at={205} style={{ left: 760, top: 150, transform: "translateZ(240px)" }} accent>Full catalog</Tag>
      </Camera>
      <AbsoluteFill style={{ pointerEvents: "none" }} />
    </SceneShell>
  );
};
