import { Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "./brand";
import timing from "./timing.json";
import words from "./words.json";

const FPS = timing.fps;
type W = { t: number; d: number; w: string };
const all = words as unknown as Record<string, W[]>;
const sc = (id: number) => timing.scenes.find((s) => s.id === id)! as { voStart: number; speed?: number };

/** Real (scene-local) frame at which spoken word `i` of scene `id` begins; visuals land 2 frames early. */
export const wordFrame = (id: number, i: number) => Math.round(sc(id).voStart + all[String(id)][i].t * FPS) - 2;
/** Same moment expressed on the scene's authored timeline (for components that use useFrame). */
export const wordAuthored = (id: number, i: number) => wordFrame(id, i) * (sc(id).speed ?? 1);

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Fade/rise in at `from`, fade/rise out at `to`; blocks sharing a slot crossfade. */
export const Slot: React.FC<{ from: number; to?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ from, to, children, style }) => {
  const f = useCurrentFrame();
  const inn = interpolate(f, [from, from + 12], [0, 1], { ...clamp, easing: ease });
  const out = to === undefined ? 0 : interpolate(f, [to - 4, to + 6], [0, 1], { ...clamp, easing: Easing.bezier(0.4, 0, 0.6, 1) });
  const o = inn * (1 - out);
  if (o <= 0.001) return null;
  return <div style={{ opacity: o, transform: `translateY(${(1 - inn) * 46 - out * 30}px)`, ...style }}>{children}</div>;
};

export const WLine: React.FC<{ at: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, size = 150, color = brand.soft, children }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease });
  return <div style={{ fontFamily: brand.font, fontWeight: 800, fontSize: size, lineHeight: 1, letterSpacing: "-0.04em", color, opacity: p, translate: `0 ${(1 - p) * 44}px` }}>{children}</div>;
};
