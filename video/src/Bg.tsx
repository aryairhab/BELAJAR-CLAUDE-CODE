import { useFrame } from "./useFrame";
import { AbsoluteFill } from "remotion";
import { brand } from "./brand";

/** Dark editorial background with slow-drifting orange light pools (same mood as the site). */
export const Bg: React.FC<{ hue?: number }> = ({ hue = 1 }) => {
  const f = useFrame();
  const a = Math.sin(f / 70) * 8, b = Math.cos(f / 90) * 8;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(900px 600px at ${78 + a}% ${18 + b}%, rgba(255,121,0,${0.26 * hue}), transparent 62%),
                     radial-gradient(800px 560px at ${12 - a}% ${92 - b}%, rgba(255,121,0,${0.18 * hue}), transparent 60%),
                     ${brand.deep}`,
      }}
    />
  );
};
