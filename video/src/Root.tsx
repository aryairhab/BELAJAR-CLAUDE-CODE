import { AbsoluteFill, Composition, Img, staticFile } from "remotion";
import { brand } from "./brand";
import "./fonts";

const Placeholder = () => (
  <AbsoluteFill style={{ background: brand.obsidian, alignItems: "center", justifyContent: "center" }}>
    <Img src={staticFile("img/logo-wordmark.png")} style={{ width: 640 }} />
  </AbsoluteFill>
);

export const RemotionRoot = () => (
  <Composition id="Furnishare" component={Placeholder} durationInFrames={90} fps={30} width={1920} height={1080} />
);
