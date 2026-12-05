"""English narration per scene (Edge TTS, en-US-AndrewNeural) with word-level timings.
Writes public/audio/vo-XX.mp3, src/words.json (per-word seconds) and src/subs.json (Indonesian subtitle cues
timed from the English words of each sentence pair). Usage: venv/bin/python narration.py [rate] [pitch]"""
import asyncio, json, os, re, sys
import edge_tts
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
scenes = json.load(open(f"{root}/src/script.json"))
rate = sys.argv[1] if len(sys.argv) > 1 else "+12%"
pitch = sys.argv[2] if len(sys.argv) > 2 else "+4Hz"
proxy = os.environ.get("HTTPS_PROXY") or None
os.makedirs(f"{root}/public/audio", exist_ok=True)

def split_phrases(text, a, b, maxlen=44):
    if len(text) <= maxlen: return [(text, a, b)]
    parts = [x.strip() for x in re.split(r"(?<=[,.!?])\s+", text) if x.strip()]
    out, cur = [], ""
    for p in parts:
        if cur and len(cur) + len(p) + 1 > maxlen: out.append(cur); cur = p
        else: cur = (cur + " " + p).strip()
    if cur: out.append(cur)
    tot = sum(len(x) for x in out); t = a; res = []
    for x in out:
        d = (b - a) * len(x) / tot; res.append((x, t, t + d)); t += d
    return res

async def one(s):
    out = f"{root}/public/audio/vo-{s['id']:02d}.mp3"
    comm = edge_tts.Communicate(s["spoken"], "en-US-AndrewNeural", rate=rate, pitch=pitch, boundary="WordBoundary", proxy=proxy)
    words, audio = [], bytearray()
    async for ch in comm.stream():
        if ch["type"] == "audio": audio += ch["data"]
        elif ch["type"] == "WordBoundary":
            words.append({"t": round(ch["offset"] / 1e7, 3), "d": round(ch["duration"] / 1e7, 3), "w": ch["text"]})
    open(out, "wb").write(audio)
    return words

allwords, subs = {}, {}
for s in scenes:
    words = asyncio.run(one(s)); allwords[s["id"]] = words
    k, cues = 0, []
    for en, idn in s["pairs"]:
        n = len(en.split())
        win = words[k:k + n]; k += n
        if not win: win = [words[-1]]
        cues += split_phrases(idn, win[0]["t"], win[-1]["t"] + win[-1]["d"])
    subs[s["id"]] = [{"text": t, "from": round(a, 3), "to": round(b, 3)} for t, a, b in cues]
    print("scene", s["id"], len(words), "words,", len(cues), "cues")
json.dump(allwords, open(f"{root}/src/words.json", "w"), indent=1)
json.dump(subs, open(f"{root}/src/subs.json", "w"), ensure_ascii=False, indent=1)
