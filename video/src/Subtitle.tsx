import { interpolate, useCurrentFrame } from "remotion";
import { brand } from "./brand";
import subs from "./subs.json";
import timing from "./timing.json";

type Cue = { text: string; from: number; to: number };

/** Indonesian subtitle that follows the narration phrase by phrase (cue times come from the TTS output). */
export const Subtitle: React.FC<{ id: number }> = ({ id }) => {
  const frame = useCurrentFrame();
  const t = timing.scenes.find((s) => s.id === id)!;
  const cues = (subs as unknown as Record<string, Cue[]>)[String(id)] ?? [];
  const FPS = timing.fps;
  const idx = cues.findIndex((c, i) => {
    const a = t.voStart + c.from * FPS;
    const b = i + 1 < cues.length ? t.voStart + cues[i + 1].from * FPS : t.voStart + c.to * FPS + 8;
    return frame >= a - 2 && frame < b;
  });
  if (idx < 0) return null;
  const c = cues[idx];
  const a = t.voStart + c.from * FPS;
  const opacity = interpolate(frame, [a - 2, a + 3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rise = interpolate(frame, [a - 2, a + 6], [14, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 160, right: 160, bottom: 40, display: "flex", justifyContent: "center", opacity, transform: `translateY(${rise}px)` }}>
      <div
        style={{
          fontFamily: brand.font, fontWeight: 600, fontSize: 40, lineHeight: 1.3, textAlign: "center", color: brand.soft,
          background: "rgba(11,12,13,0.66)", padding: "14px 32px", borderRadius: 18, textWrap: "balance",
          boxShadow: "0 10px 40px rgba(0,0,0,0.45)",
        }}
      >
        {c.text}
      </div>
    </div>
  );
};
