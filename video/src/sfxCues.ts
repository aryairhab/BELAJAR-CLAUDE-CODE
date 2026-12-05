import timing from "./timing.json";

export type Cue = { frame: number; file: string; volume: number };

const scene = (id: number) => timing.scenes.find((s) => s.id === id)! as { startFrame: number; speed?: number };
/** `local` is in authored-timeline frames; scenes are compressed by `speed`, so cues scale with them. */
const at = (id: number, local: number, file: string, volume = 0.6): Cue => {
  const s = scene(id);
  return { frame: s.startFrame + Math.round(local / (s.speed ?? 1)), file, volume };
};

/** Sound effects, placed on cuts and on the same local frames the visuals animate on. */
export const sfxCues: Cue[] = [
  // scene 1: kinetic words
  at(1, 14, "sfx-hit", 0.7), at(1, 134, "sfx-tick"), at(1, 158, "sfx-tick"), at(1, 182, "sfx-tick"), at(1, 204, "sfx-tick", 0.8),
  at(1, 262, "sfx-hit", 0.7),
  // scene 2
  at(2, -6, "sfx-whoosh", 0.5), at(2, 75, "sfx-chime", 0.5),
  // scene 3: riser into the reveal, whip pan, chips
  at(2, 120, "sfx-riser", 0.55), at(3, 0, "sfx-hit", 0.9), at(3, 0, "sfx-whoosh", 0.6), at(3, 26, "sfx-click"),
  at(3, 100, "sfx-click"), at(3, 112, "sfx-click"), at(3, 140, "sfx-chime", 0.5),
  // scene 4
  at(4, -6, "sfx-whoosh", 0.5), at(4, 50, "sfx-click"), at(4, 80, "sfx-click"), at(4, 110, "sfx-click"), at(4, 140, "sfx-click"), at(4, 205, "sfx-whoosh", 0.4),
  // scene 5
  at(5, -6, "sfx-whoosh", 0.5), at(5, 36, "sfx-click"), at(5, 70, "sfx-click"), at(5, 104, "sfx-click"),
  // scene 6
  at(6, -6, "sfx-whoosh", 0.6), at(6, 28, "sfx-hit", 0.5), at(6, 100, "sfx-chime", 0.6), at(6, 120, "sfx-click"),
  // scene 7
  at(7, -6, "sfx-whoosh", 0.5), at(7, 22, "sfx-hit", 0.5), at(7, 24, "sfx-tick"), at(7, 52, "sfx-tick"), at(7, 80, "sfx-tick"), at(7, 118, "sfx-chime", 0.8),
  // scene 8
  at(8, -6, "sfx-whoosh", 0.5), at(8, 70, "sfx-tick"), at(8, 105, "sfx-tick"), at(8, 140, "sfx-tick"), at(8, 180, "sfx-tick"), at(8, 225, "sfx-chime", 0.6),
  // scene 9
  at(8, 270, "sfx-riser", 0.5), at(9, 0, "sfx-hit", 0.8), at(9, 60, "sfx-whoosh", 0.5), at(9, 78, "sfx-chime", 0.7),
].filter((c) => c.frame >= 0);

/** Narration windows in global frames, used to duck the music underneath. */
export const voWindows = timing.scenes.map((s) => ({ from: s.startFrame + s.voStart, to: s.startFrame + s.voStart + s.voFrames }));
