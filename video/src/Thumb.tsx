import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { brand } from "./brand";

export const THUMB_FRAMES = 45;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Cover card. `hold` freezes the animation at its settled state (used for the still export). */
export const ThumbCard: React.FC<{ hold?: boolean }> = ({ hold }) => {
  const raw = useCurrentFrame();
  const f = hold ? 30 : raw;
  const bgScale = interpolate(f, [0, THUMB_FRAMES], [1.12, 1.0], clamp);
  const logo = interpolate(f, [2, 16], [0, 1], { ...clamp, easing: ease });
  const head = interpolate(f, [8, 22], [0, 1], { ...clamp, easing: ease });
  const sub = interpolate(f, [16, 30], [0, 1], { ...clamp, easing: ease });
  const out = hold ? 1 : interpolate(raw, [THUMB_FRAMES - 8, THUMB_FRAMES], [1, 0], { ...clamp, easing: Easing.bezier(0.4, 0, 0.6, 1) });
  return (
    <AbsoluteFill style={{ background: brand.deep, overflow: "hidden" }}>
      <Img src={staticFile("img/hero.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transform: `scale(${bgScale})`, filter: "blur(14px) saturate(1.1)", opacity: 0.9 }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(11,12,13,0.78) 0%, rgba(11,12,13,0.6) 45%, rgba(11,12,13,0.9) 100%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(900px 600px at 78% 20%, rgba(255,121,0,0.28), transparent 62%)" }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 34, opacity: out }}>
        <div style={{ display: "flex", alignItems: "center", gap: 34, opacity: logo, transform: `translateY(${(1 - logo) * 30}px) scale(${0.94 + 0.06 * logo})` }}>
          <Img src={staticFile("img/logo-hd.png")} style={{ height: 190 }} />
          <div style={{ fontFamily: brand.font, fontWeight: 800, fontSize: 160, letterSpacing: "-0.04em", color: brand.orange }}>FURNISHARE</div>
        </div>
        <div style={{ fontFamily: brand.font, fontWeight: 800, fontSize: 92, letterSpacing: "-0.04em", color: brand.soft, opacity: head, transform: `translateY(${(1 - head) * 40}px)` }}>
          Rent smarter. <span style={{ color: brand.orange }}>Share more.</span>
        </div>
        <div style={{ fontFamily: brand.font, fontWeight: 600, fontSize: 36, color: brand.muted, opacity: sub, transform: `translateY(${(1 - sub) * 24}px)`, textAlign: "center" }}>
          Layanan penyewaan furnitur dan peralatan untuk ruang bisnis F&amp;B
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** First 1.5 s of the video: the cover card with a soft low boom and a bell. */
export const Thumb: React.FC = () => (
  <>
    <ThumbCard />
    <Audio src={staticFile("audio/sfx-hit.wav")} volume={0.55} />
    <Audio src={staticFile("audio/sfx-chime.wav")} volume={0.3} />
  </>
);
