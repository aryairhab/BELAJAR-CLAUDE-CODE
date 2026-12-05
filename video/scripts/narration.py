"""Generate one narration mp3 per scene with Edge TTS (en-US-AndrewNeural, +18%)."""
import json, os, subprocess, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
scenes = json.load(open(f"{root}/src/script.json"))
exe = sys.argv[1]  # path to edge-tts executable
proxy = os.environ.get("HTTPS_PROXY", "")
os.makedirs(f"{root}/public/audio", exist_ok=True)
for s in scenes:
    out = f"{root}/public/audio/vo-{s['id']:02d}.mp3"
    cmd = [exe, "--voice", "en-US-AndrewNeural", "--rate=+18%", "--text", s["spoken"], "--write-media", out]
    if proxy: cmd[1:1] = ["--proxy", proxy]
    subprocess.run(cmd, check=True)
    print("wrote", out)
