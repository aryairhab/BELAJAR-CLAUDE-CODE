import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BEAT } from "./beats";
import timing from "./timing.json";

const starts = timing.scenes.map((s) => s.startFrame);

/** Beat-driven camera energy: a tiny pulse on every beat plus a fast push-in that settles after each cut. */
export const Punch: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const pulse = Math.pow(1 - (f % BEAT) / BEAT, 3);
  const since = starts.reduce((best, s) => (f >= s && f - s < best ? f - s : best), 999);
  const cut = interpolate(since, [0, 9], [0.09, 0], { extrapolateRight: "clamp", easing: (x) => 1 - Math.pow(1 - x, 3) });
  const roll = interpolate(since, [0, 9], [-0.9, 0], { extrapolateRight: "clamp", easing: (x) => 1 - Math.pow(1 - x, 3) });
  return <AbsoluteFill style={{ transform: `scale(${1 + 0.008 * pulse + cut}) rotate(${roll}deg)`, transformOrigin: "50% 50%" }}>{children}</AbsoluteFill>;
};
