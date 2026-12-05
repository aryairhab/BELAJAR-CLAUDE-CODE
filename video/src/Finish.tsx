import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import timing from "./timing.json";

const starts = timing.scenes.map((s) => s.startFrame).slice(1);

/** Global finishing: vignette, soft light leak that sweeps across each cut, and a drifting film grain. */
export const Finish: React.FC = () => {
  const f = useCurrentFrame();
  // distance to the nearest cut (negative before it, positive after)
  const near = starts.reduce((best, s) => (Math.abs(f - s) < Math.abs(best) ? f - s : best), 999);
  const leak = interpolate(near, [-6, 0, 14], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sweep = interpolate(near, [-6, 14], [-20, 120], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: `radial-gradient(520px 900px at ${sweep}% 50%, rgba(255,140,40,${0.34 * leak}), transparent 70%)`, mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)" }} />
      <Img src={staticFile("img/grain.png")} style={{ position: "absolute", left: -256, top: -256, width: 2300, height: 1500, objectFit: "none", opacity: 0.07, mixBlendMode: "overlay", transform: `translate(${(f * 37) % 256}px, ${(f * 53) % 256}px)` }} />
    </AbsoluteFill>
  );
};
