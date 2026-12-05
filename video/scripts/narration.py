"""English narration per scene with Edge TTS (en-US-AndrewNeural); Indonesian subtitle cues timed from the TTS sentences -> src/subs.json."""
import json, os, re, subprocess, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
scenes = json.load(open(f"{root}/src/script.json"))
exe = sys.argv[1]  # path to edge-tts executable
rate = sys.argv[2] if len(sys.argv) > 2 else "+12%"
pitch = sys.argv[3] if len(sys.argv) > 3 else "+4Hz"
proxy = os.environ.get("HTTPS_PROXY", "")
os.makedirs(f"{root}/public/audio", exist_ok=True)

def secs(t):
    h, m, s = t.replace(",", ".").split(":"); return int(h) * 3600 + int(m) * 60 + float(s)

def split_phrases(text, a, b, maxlen=44):
    """Split a long sentence at commas / conjunctions; share its time by character count."""
    if len(text) <= maxlen: return [(text, a, b)]
    parts = [x.strip() for x in re.split(r"(?<=,)\s+", text) if x.strip()]
    out, cur = [], ""
    for p in parts:
        if cur and len(cur) + len(p) + 1 > maxlen: out.append(cur); cur = p
        else: cur = (cur + " " + p).strip()
    if cur: out.append(cur)
    tot = sum(len(x) for x in out); t = a; res = []
    for x in out:
        d = (b - a) * len(x) / tot; res.append((x, t, t + d)); t += d
    return res

subs = {}
for s in scenes:
    base = f"{root}/public/audio/vo-{s['id']:02d}"
    cmd = [exe, "--voice", "en-US-AndrewNeural", f"--rate={rate}", f"--pitch={pitch}", "--text", s["spoken"], "--write-media", base + ".mp3", "--write-subtitles", base + ".vtt"]
    if proxy: cmd[1:1] = ["--proxy", proxy]
    subprocess.run(cmd, check=True)
    tts = []
    for blk in open(base + ".vtt", encoding="utf8").read().strip().split("\n\n"):
        lines = blk.strip().split("\n")
        if len(lines) < 3 or "-->" not in lines[1]: continue
        x, y = [secs(v.strip()) for v in lines[1].split("-->")]
        tts.append((x, y))
    cues, k = [], 0
    for en, idn in s["pairs"]:
        n = len(re.findall(r"[.!?]+(?:\s|$)", en)) or 1
        win = tts[k:k + n]; k += n
        if not win: win = [tts[-1]]
        cues += split_phrases(idn, win[0][0], win[-1][1])
    os.remove(base + ".vtt")
    subs[s["id"]] = [{"text": t, "from": round(a, 3), "to": round(b, 3)} for t, a, b in cues]
    print("wrote", base, len(cues), "cues")
json.dump(subs, open(f"{root}/src/subs.json", "w"), ensure_ascii=False, indent=1)
