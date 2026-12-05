// Measure each narration file and derive beat-snapped scene lengths into src/timing.json.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const FPS = 30, BAR = 30, LEAD = 12, TAIL = 14, MAX_SPEED = 1.15;
const base = JSON.parse(readFileSync(`${root}/src/baseTiming.json`, "utf8")).scenes;
const scenes = JSON.parse(readFileSync(`${root}/src/script.json`, "utf8"));
let start = 0;
const out = scenes.map((s) => {
  const file = `${root}/public/audio/vo-${String(s.id).padStart(2, "0")}.mp3`;
  const sec = parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]).toString());
  const voFrames = Math.ceil(sec * FPS);
  const baseDur = base.find((b) => b.id === s.id).durationFrames;
  // Never squeeze the authored animation by more than MAX_SPEED; the narration decides the rest.
  const durationFrames = Math.max(Math.ceil((voFrames + LEAD + TAIL) / BAR) * BAR, Math.ceil(baseDur / MAX_SPEED / BAR) * BAR);
  const speed = +(base.find((b) => b.id === s.id).durationFrames / durationFrames).toFixed(4);
  const row = { id: s.id, voFrames, voStart: LEAD, startFrame: start, durationFrames, speed };
  start += durationFrames;
  return row;
});
writeFileSync(`${root}/src/timing.json`, JSON.stringify({ fps: FPS, scenes: out, totalFrames: start }, null, 2));
console.log(out.map((r) => `${r.id}: vo ${r.voFrames}f -> ${r.durationFrames}f`).join("\n"), "\ntotal", start, "frames =", (start / FPS).toFixed(1), "s");
