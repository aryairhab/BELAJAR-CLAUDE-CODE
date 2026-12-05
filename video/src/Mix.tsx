import { Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sfxCues, voWindows } from "./sfxCues";

const BASE = 0.5;
const DUCKED = 0.22;

/** Music ducks smoothly (8 frames) under each narration window. */
const bgmVolume = (f: number) => {
  let v = BASE;
  for (const w of voWindows) {
    const k = Math.min(1, Math.max(0, Math.min((f - (w.from - 8)) / 8, (w.to + 8 - f) / 8)));
    v = Math.min(v, BASE - (BASE - DUCKED) * k);
  }
  return v;
};

export const Mix: React.FC = () => (
  <>
    <Audio src={staticFile("audio/bgm.mp3")} volume={bgmVolume} />
    {sfxCues.map((c, i) => (
      <Sequence key={i} from={c.frame} durationInFrames={180} name={`sfx ${c.file}`}>
        <Audio src={staticFile(`audio/${c.file}.wav`)} volume={c.volume * 0.85} />
      </Sequence>
    ))}
  </>
);
