import { useFrame } from "../useFrame";
import { interpolate } from "remotion";
import { Bg } from "../Bg";
import { Camera } from "../Camera";
import { Device } from "../Device";
import { SceneShell } from "../Scene";
import { Tag, clamp } from "./common";
import { Easing } from "remotion";

export const Scene05Catalog: React.FC = () => {
  const f = useFrame();
  const scroll = interpolate(f, [0, 170], [250, 1500], { ...clamp, easing: Easing.bezier(0.45, 0, 0.25, 1) });
  return (
    <SceneShell id={5}>
      <Bg />
      {/* vertical crane: camera rises along the catalog while the page scrolls inside the screen */}
      <Camera keys={[{ f: 0, y: 260, rx: 24, z: -100, rz: -3 }, { f: 180, y: -140, rx: -6, z: 120, rz: 2 }]} perspective={1500}>
        <Device kind="laptop" shot="catalog.jpg" scrollY={scroll} />
        <Tag at={36} style={{ left: 150, top: 330, transform: "translateZ(220px)" }} accent>Products</Tag>
        <Tag at={70} style={{ right: 130, top: 300, transform: "translateZ(260px)" }}>Quantity</Tag>
        <Tag at={104} style={{ right: 170, top: 560, transform: "translateZ(200px)" }}>Rental duration</Tag>
      </Camera>
    </SceneShell>
  );
};
