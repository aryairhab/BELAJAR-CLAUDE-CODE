import { Img, staticFile } from "remotion";
import type { CSSProperties } from "react";
import { brand } from "./brand";

type Props = {
  kind: "laptop" | "phone";
  shot: string; // file in public/shots
  /** Vertical offset (px of the screenshot) so a tall page can scroll inside the screen. */
  scrollY?: number;
  style?: CSSProperties;
};

/** A thick-bezelled screen carrying a real screenshot of the site. */
export const Device: React.FC<Props> = ({ kind, shot, scrollY = 0, style }) => {
  const w = kind === "laptop" ? 1280 : 420;
  const h = kind === "laptop" ? 800 : 880;
  const bezel = kind === "laptop" ? 18 : 16;
  return (
    <div
      style={{
        position: "absolute", left: "50%", top: kind === "laptop" ? "calc(50% - 44px)" : "calc(50% - 64px)", scale: kind === "laptop" ? "1.04" : "0.94", width: w + bezel * 2, height: h + bezel * 2,
        marginLeft: -(w + bezel * 2) / 2, marginTop: -(h + bezel * 2) / 2,
        borderRadius: kind === "laptop" ? 34 : 64, background: "#050607", padding: bezel,
        boxShadow: "0 60px 140px rgba(0,0,0,0.65), 0 0 0 2px #2a2d30, inset 0 0 0 2px #1a1c1e",
        ...style,
      }}
    >
      <div style={{ position: "relative", width: w, height: h, overflow: "hidden", borderRadius: kind === "laptop" ? 20 : 50, background: brand.obsidian }}>
        <Img src={staticFile(`shots/${shot}`)} style={{ width: "100%", display: "block", transform: `translateY(${-scrollY}px)` }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 38%)", pointerEvents: "none" }} />
      </div>
    </div>
  );
};
