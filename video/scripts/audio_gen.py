"""Synthesize original SFX and a 120 BPM BGM (royalty-free). Writes WAVs into public/audio."""
import wave, os
import numpy as np

SR = 44100
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = f"{root}/public/audio"
rng = np.random.default_rng(7)

def save(name, x, stereo=False):
    x = np.clip(x, -1, 1)
    pk = np.max(np.abs(x)) or 1
    x = x / pk * 0.89  # about -1 dBFS peak
    if x.ndim == 1: x = np.stack([x, x], 1)
    pcm = (x * 32767).astype("<i2")
    with wave.open(f"{out}/{name}.wav", "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())

def t(d): return np.arange(int(SR * d)) / SR
def env(x, a=0.005, r=0.2):
    n = len(x); e = np.ones(n); na = max(1, int(a * SR)); nr = max(1, int(r * SR))
    e[:na] = np.linspace(0, 1, na); e[-nr:] = np.minimum(e[-nr:], np.linspace(1, 0, nr)); return x * e
def lowpass(x, fc):
    a = np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); s = 0.0
    for i, v in enumerate(x): s = (1 - a) * v + a * s; y[i] = s
    return y
def sweep_lp(x, f0, f1):
    n = len(x); y = np.zeros(n); s = 0.0
    fc = np.linspace(f0, f1, n)
    for i in range(n):
        a = np.exp(-2 * np.pi * fc[i] / SR); s = (1 - a) * x[i] + a * s; y[i] = s
    return y

# --- SFX ---
tt = t(0.7); noise = rng.standard_normal(len(tt))
save("sfx-whoosh", env(sweep_lp(noise, 400, 7000) * np.sin(np.pi * tt / 0.7) ** 1.5, 0.02, 0.25))
tt = t(0.9); f = 110 * np.exp(-tt * 4) + 38
hit = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 3.2) + 0.5 * lowpass(rng.standard_normal(len(tt)), 3000) * np.exp(-tt * 14)
save("sfx-hit", hit)
tt = t(2.0); n = rng.standard_normal(len(tt))
save("sfx-riser", env(sweep_lp(n, 300, 9000) * (tt / 2.0) ** 2 + 0.25 * np.sin(2 * np.pi * np.cumsum(200 * 2 ** (tt * 2.2)) / SR) * (tt / 2.0), 0.05, 0.03))
tt = t(0.12); save("sfx-tick", np.sin(2 * np.pi * 1800 * tt) * np.exp(-tt * 55) + 0.3 * rng.standard_normal(len(tt)) * np.exp(-tt * 90))
tt = t(0.25); save("sfx-click", (np.sin(2 * np.pi * 900 * tt) + 0.5 * np.sin(2 * np.pi * 1350 * tt)) * np.exp(-tt * 28))
tt = t(0.9)
chime = (np.sin(2 * np.pi * 784 * tt) * np.exp(-tt * 5) + np.sin(2 * np.pi * 1175 * np.maximum(tt - 0.12, 0)) * (tt > 0.12) * np.exp(-np.maximum(tt - 0.12, 0) * 5) + 0.3 * np.sin(2 * np.pi * 1568 * tt) * np.exp(-tt * 7))
save("sfx-chime", chime)

# --- BGM: 120 BPM, A minor, length follows src/timing.json ---
import json
timing = json.load(open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "src/timing.json")))
DUR = timing["totalFrames"] / timing["fps"]
BPM = 120; beat = 60 / BPM; bars = int(DUR / (4 * beat)) + 1; total = int(bars * 4 * beat * SR) + SR
mix = np.zeros((total, 2))
def add(x, at, pan=0.0, gain=1.0):
    i = int(at * SR); j = min(total, i + len(x))
    if i >= total: return
    seg = x[: j - i] * gain
    mix[i:j, 0] += seg * (1 - max(pan, 0)); mix[i:j, 1] += seg * (1 + min(pan, 0))

def kick():
    tt = t(0.32); f = 48 + 120 * np.exp(-tt * 28)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9)
def hat(open_=False):
    d = 0.18 if open_ else 0.05; tt = t(d)
    n = rng.standard_normal(len(tt)); n = n - lowpass(n, 6000)
    return n * np.exp(-tt * (22 if open_ else 80)) * 0.5
def clap():
    tt = t(0.22); n = lowpass(rng.standard_normal(len(tt)), 3500) - lowpass(rng.standard_normal(len(tt)), 700)
    return n * (np.exp(-tt * 22) + 0.6 * np.exp(-np.maximum(tt - 0.012, 0) * 40)) * 0.7
def bass(freq, d):
    tt = t(d); saw = 2 * ((tt * freq) % 1) - 1
    return env(lowpass(saw, 420) * 0.9 + np.sin(2 * np.pi * freq * tt) * 0.5, 0.004, 0.06)
def pad(freqs, d):
    tt = t(d); x = sum(np.sin(2 * np.pi * f * tt) + 0.5 * np.sin(2 * np.pi * f * 1.004 * tt) for f in freqs)
    return env(lowpass(x, 1800), 0.4, 0.6) * 0.18
def pluck(freq):
    tt = t(0.35); return (np.sin(2 * np.pi * freq * tt) + 0.4 * np.sin(2 * np.pi * freq * 2 * tt)) * np.exp(-tt * 9) * 0.35

A, F, C, G = 55.0, 43.65, 65.41, 49.0  # bass roots: A1, F1, C2, G1
roots = [A, F, C, G]
chords = [[220, 261.63, 329.63], [174.61, 220, 261.63], [261.63, 329.63, 392], [196, 246.94, 293.66]]
arp_notes = [440, 523.25, 659.25, 523.25]
OUT = bars - 3  # outro bar
K, H, B, C2 = (lambda b: b >= 6), (lambda b: b >= 9), (lambda b: b >= 9), (lambda b: b >= 13)
for bar in range(bars):
    t0 = bar * 4 * beat
    chord = (bar // 2) % 4
    if bar % 2 == 0: add(pad(chords[chord], 8 * beat), t0, gain=0.9 if bar < OUT else 1.0)
    outro = bar >= OUT
    if K(bar) and not (outro and bar > OUT):
        for b in range(4): add(kick(), t0 + b * beat, gain=0.9)
    if bar in (5, 8, 12, 17, 20, 25, 29, OUT - 1): add(clap(), t0 + 3.5 * beat, gain=0.5)  # fills before scene changes
    if H(bar) and not outro:
        for b in range(8): add(hat(b % 2 == 1), t0 + b * beat / 2, pan=0.3 if b % 2 else -0.3, gain=0.5)
    if C2(bar) and not outro:
        add(clap(), t0 + 1 * beat, gain=0.8); add(clap(), t0 + 3 * beat, gain=0.8)
    if B(bar) and not outro:
        r = roots[chord]
        for b in range(8):
            f = r * (2 if b % 4 == 3 else 1)
            add(bass(f, beat / 2 * 0.9), t0 + b * beat / 2, gain=0.8)
    if bar >= 17 and not outro:
        for b in range(8): add(pluck(arp_notes[(b + bar) % 4] * (0.5 if chord in (1, 3) else 1)), t0 + b * beat / 2 + beat / 4, pan=0.4 if b % 2 else -0.4, gain=0.35)
    if bar < 6:  # sparse intro: soft sub pulse on beats
        for b in range(4): add(kick(), t0 + b * beat, gain=0.18)
add(kick(), OUT * 4 * beat, gain=1.1)
# gentle master fade out over the last 2 bars
n = np.arange(total); fade = np.clip((total - n) / (3.5 * SR), 0, 1)
mix = mix * fade[:, None]
mix = mix[: int(DUR * SR)]
save("bgm", mix * 0.9)
print("ok", {f: os.path.getsize(f"{out}/{f}") // 1024 for f in os.listdir(out) if f.endswith(".wav")})
