import { useFrame } from "../useFrame";
import { Easing, interpolate } from "remotion";
import { brand } from "../brand";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const outExpo = Easing.bezier(0.16, 1, 0.3, 1);

/** 0 -> 1 spring-like reveal starting at local frame `at`. */
export const useReveal = (at: number, len = 14) => interpolate(useFrame(), [at, at + len], [0, 1], { ...clamp, easing: outExpo });

export const Tag: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties; accent?: boolean }> = ({ at, children, style, accent }) => {
  const p = useReveal(at);
  return (
    <div style={{
      position: "absolute", opacity: p, translate: `0 ${(1 - p) * 36}px`, fontFamily: brand.font, fontWeight: 700, fontSize: 40,
      color: accent ? brand.obsidian : brand.soft, background: accent ? brand.orange : "rgba(23,25,27,0.88)",
      border: accent ? "none" : "2px solid rgba(241,238,231,0.3)", padding: "16px 34px", borderRadius: 999, whiteSpace: "nowrap", ...style,
    }}>{children}</div>
  );
};

export const Headline: React.FC<{ at: number; children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties }> = ({ at, children, size = 120, color = brand.soft, style }) => {
  const p = useReveal(at, 16);
  return (
    <div style={{ fontFamily: brand.font, fontWeight: 800, fontSize: size, lineHeight: 0.96, letterSpacing: "-0.04em", color, opacity: p, translate: `0 ${(1 - p) * 50}px`, ...style }}>{children}</div>
  );
};
