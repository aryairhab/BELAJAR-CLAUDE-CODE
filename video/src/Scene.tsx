import { AbsoluteFill, Sequence } from "remotion";
import { Audio } from "@remotion/media";
import { staticFile } from "remotion";
import { Subtitle } from "./Subtitle";
import script from "./script.json";
import timing from "./timing.json";
import { SpeedContext } from "./useFrame";

/** Wraps a scene: narration starts after a short lead-in, subtitle spans the scene. */
export const SceneShell: React.FC<{ id: number; children: React.ReactNode }> = ({ id, children }) => {
  const t = timing.scenes.find((s) => s.id === id)!;
  const sub = script.find((s) => s.id === id)!.sub;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#0b0c0d" }}>
      <SpeedContext.Provider value={(t as { speed?: number }).speed ?? 1}>{children}</SpeedContext.Provider>
      <Sequence from={t.voStart} durationInFrames={t.voFrames + 6} name={`Narration ${id}`}>
        <Audio src={staticFile(`audio/vo-${String(id).padStart(2, "0")}.mp3`)} />
      </Sequence>
      <Subtitle text={sub} durationInFrames={t.durationFrames} />
    </AbsoluteFill>
  );
};
