import { interpolate, useCurrentFrame } from "remotion";
import { brand } from "./brand";

/** Indonesian subtitle, two lines max, kept inside the safe margin. Fades in/out with its scene. */
export const Subtitle: React.FC<{ text: string; durationInFrames: number }> = ({ text, durationInFrames }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [14, 26, durationInFrames - 14, durationInFrames - 4], [0, 1, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  return (
    <div style={{ position: "absolute", left: 160, right: 160, bottom: 40, display: "flex", justifyContent: "center", opacity }}>
      <div
        style={{
          fontFamily: brand.font, fontWeight: 600, fontSize: 38, lineHeight: 1.3, textAlign: "center", color: brand.soft,
          background: "rgba(11,12,13,0.62)", padding: "14px 30px", borderRadius: 18, textWrap: "balance",
          boxShadow: "0 10px 40px rgba(0,0,0,0.45)",
        }}
      >
        {text}
      </div>
    </div>
  );
};
