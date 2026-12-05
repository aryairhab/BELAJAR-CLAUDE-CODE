import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Bg } from "../Bg";
import { Camera } from "../Camera";
import { SceneShell } from "../Scene";
import { brand } from "../brand";
import timing from "../timing.json";
import words from "../words.json";

const FPS = timing.fps;
const t1 = timing.scenes[0];
const W = (words as unknown as Record<string, { t: number; d: number; w: string }[]>)["1"];
/** Real frame at which spoken word `i` begins (the visual lands 2 frames ahead so it reads as simultaneous). */
const at = (i: number) => Math.round(t1.voStart + W[i].t * FPS) - 2;

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** A block that fades/rises in at `from` and fades/rises out at `to` (omit `to` to stay). Same slot = smooth crossfade. */
const Show: React.FC<{ from: number; to?: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const f = useCurrentFrame();
  const inn = interpolate(f, [from, from + 12], [0, 1], { ...clamp, easing: ease });
  const out = to === undefined ? 0 : interpolate(f, [to - 4, to + 6], [0, 1], { ...clamp, easing: Easing.bezier(0.4, 0, 0.6, 1) });
  const o = inn * (1 - out);
  if (o <= 0.001) return null;
  return (
    <div style={{ position: "absolute", left: 140, right: 140, top: "50%", opacity: o, transform: `translateY(calc(-50% + ${(1 - inn) * 46 - out * 30}px))` }}>{children}</div>
  );
};

const Line: React.FC<{ at: number; children: React.ReactNode; size?: number; color?: string }> = ({ at: a, children, size = 150, color = brand.soft }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [a, a + 12], [0, 1], { ...clamp, easing: ease });
  return (
    <div style={{ fontFamily: brand.font, fontWeight: 800, fontSize: size, lineHeight: 1, letterSpacing: "-0.04em", color, opacity: p, translate: `0 ${(1 - p) * 44}px` }}>{children}</div>
  );
};

export const Scene01Problem: React.FC = () => {
  const f = useCurrentFrame();
  const total = t1.durationFrames;
  const blur = interpolate(f, [0, 36, total], [16, 0, 5], clamp);
  const dim = interpolate(f, [0, at(9), total], [0.5, 0.62, 0.84], clamp);
  return (
    <SceneShell id={1}>
      <Bg />
      <Camera keys={[{ f: 0, z: -300, s: 1.35, ry: 6, rz: -2 }, { f: 360, z: 220, s: 1.9, ry: -4, rz: 1 }]}>
        <Img src={staticFile("img/hero.jpg")} style={{ position: "absolute", inset: -80, width: "calc(100% + 160px)", height: "calc(100% + 160px)", objectFit: "cover", filter: `blur(${blur}px) saturate(1.1)` }} />
      </Camera>
      <AbsoluteFill style={{ background: `rgba(11,12,13,${dim})` }} />
      {/* "Opening a cafe, a bakery or a restaurant" */}
      <Show from={at(2)} to={at(4)}><Line at={at(2)} size={190}>Cafe.</Line></Show>
      <Show from={at(4)} to={at(7)}><Line at={at(4)} size={190}>Bakery.</Line></Show>
      <Show from={at(7)} to={at(9)}><Line at={at(7)} size={190}>Restaurant.</Line></Show>
      {/* "...takes more than a great idea" */}
      <Show from={at(9)} to={at(14)}>
        <Line at={at(9)}>More than</Line>
        <Line at={at(11)} color={brand.orange}>a good idea.</Line>
      </Show>
      {/* "Tables, chairs, ovens, espresso machines" */}
      <Show from={at(14)} to={at(19)}>
        <Line at={at(14)} size={124}>Tables.</Line>
        <Line at={at(15)} size={124}>Chairs.</Line>
        <Line at={at(16)} size={124}>Ovens.</Line>
        <Line at={at(17)} size={124} color={brand.orange}>Espresso machines.</Line>
      </Show>
      {/* "But you don't have to buy everything. Just rent it!" */}
      <Show from={at(19)}>
        <Line at={at(20)} size={104}>No need to</Line>
        <Line at={at(24)} size={104}>buy everything.</Line>
        <div style={{ height: 14 }} />
        <Line at={at(26)} size={176} color={brand.orange}>Just rent it.</Line>
      </Show>
    </SceneShell>
  );
};
