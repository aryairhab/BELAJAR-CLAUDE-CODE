import { useFrame } from "./useFrame";
import { Easing, interpolate } from "remotion";
import type { CSSProperties, ReactNode } from "react";

export type CamKey = { f: number; x?: number; y?: number; z?: number; rx?: number; ry?: number; rz?: number; s?: number };

const ease = Easing.bezier(0.65, 0, 0.35, 1);
const channel = (keys: CamKey[], frame: number, k: keyof Omit<CamKey, "f">, fallback: number) => {
  const pts = keys.map((c) => ({ f: c.f, v: c[k] ?? fallback }));
  return interpolate(frame, pts.map((p) => p.f), pts.map((p) => p.v), {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease,
  });
};

/** A virtual camera: the world moves opposite to the camera, so keyframes describe where the camera goes. */
export const Camera: React.FC<{ keys: CamKey[]; perspective?: number; style?: CSSProperties; children: ReactNode }> = ({
  keys, perspective = 1600, style, children,
}) => {
  const frame = useFrame();
  const x = channel(keys, frame, "x", 0), y = channel(keys, frame, "y", 0), z = channel(keys, frame, "z", 0);
  const rx = channel(keys, frame, "rx", 0), ry = channel(keys, frame, "ry", 0), rz = channel(keys, frame, "rz", 0);
  const s = channel(keys, frame, "s", 1);
  return (
    <div style={{ position: "absolute", inset: 0, perspective, ...style }}>
      <div
        style={{
          position: "absolute", inset: 0, transformStyle: "preserve-3d",
          transform: `translate3d(${-x}px, ${-y}px, ${-z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${s})`,
        }}
      >
        {children}
      </div>
    </div>
  );
};
