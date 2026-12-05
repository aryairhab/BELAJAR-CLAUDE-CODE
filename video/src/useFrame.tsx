import { createContext, useContext } from "react";
import { useCurrentFrame } from "remotion";

/** Per-scene time scale: scenes were authored on a longer timeline, so the editor compresses them uniformly. */
export const SpeedContext = createContext(1);

/** Drop-in replacement for useCurrentFrame inside scenes: returns the authored-timeline frame. */
export const useFrame = (): number => useCurrentFrame() * useContext(SpeedContext);
