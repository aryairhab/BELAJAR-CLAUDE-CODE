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

# --- SFX (layered, stereo, with a small synthetic room reverb) ---
def reverb(x, tail=1.1, wet=0.35, seed=3):
    """Convolution with an exponentially decaying noise impulse response (stereo decorrelated)."""
    r = np.random.default_rng(seed); n = int(tail * SR); k = np.arange(n) / SR
    outc = []
    for ch in range(2):
        ir = r.standard_normal(n) * np.exp(-k * 5.5) * (1 - np.exp(-k * 200))
        ir = ir - lowpass(ir, 600) * 0.0  # keep full band, damp highs below
        ir = lowpass(ir, 5500)
        L = len(x) + n; N = 1 << (L - 1).bit_length()
        y = np.fft.irfft(np.fft.rfft(x, N) * np.fft.rfft(ir, N), N)[:L]
        outc.append(y / (np.max(np.abs(y)) + 1e-9) * np.max(np.abs(x)) * wet)
    dry = np.stack([np.pad(x, (0, n)), np.pad(x, (0, n))], 1)
    return dry + np.stack(outc, 1)
def fade(x, a=0.004, r=0.03):
    na, nr = int(a * SR), int(r * SR); x = x.copy(); x[:na] *= np.linspace(0, 1, na); x[-nr:] *= np.linspace(1, 0, nr); return x
def pan_lr(x, a, b):
    g = np.linspace(a, b, len(x)); return np.stack([x * np.sqrt(0.5 * (1 - g)), x * np.sqrt(0.5 * (1 + g))], 1)

# ---- futuristic palette: FM pings, warp sweeps, sub drops, bit-crushed bursts, ping-pong echoes ----
def chirp(f0, f1, d, expo=True):
    n = int(d * SR); k = np.linspace(0, 1, n)
    f = f0 * (f1 / f0) ** k if expo else f0 + (f1 - f0) * k
    return np.sin(2 * np.pi * np.cumsum(f) / SR)
def fm(fc, ratio, index, d, decay):
    tt = t(d); return np.sin(2 * np.pi * fc * tt + index * np.exp(-tt * decay * 1.5) * np.sin(2 * np.pi * fc * ratio * tt)) * np.exp(-tt * decay)
def pingpong(x, time=0.11, fb=0.38, taps=5):
    """Stereo ping-pong echo for a mono signal -> stereo."""
    d = int(time * SR); n = len(x) + d * (taps + 1)
    L = np.zeros(n); R = np.zeros(n); g = 1.0
    for i in range(taps + 1):
        tgt = L if i % 2 == 0 else R
        tgt[i * d:i * d + len(x)] += x * g; g *= fb
    return np.stack([L, R], 1)
def flange(x, depth_ms=4.0, rate=0.7, mix=0.6):
    n = len(x); idx = np.arange(n); lfo = (np.sin(2 * np.pi * rate * idx / SR) * 0.5 + 0.5) * depth_ms * SR / 1000 + 8
    src = np.clip((idx - lfo).astype(int), 0, n - 1); return x + mix * x[src]
def crush(x, bits=4): q = 2 ** bits; return np.round(x * q) / q

# ---- premium / elegant palette: silky air, warm sub swell, glass + wood taps, crystal bells, plush reverb ----
def plush(x, tail=2.2, wet=0.35, seed=11, damp=3800):
    """Darker, longer reverb than `reverb` so tails feel expensive rather than metallic."""
    r = np.random.default_rng(seed); n = int(tail * SR); k = np.arange(n) / SR; chans = []
    for ch in range(2):
        ir = r.standard_normal(n) * np.exp(-k * 3.2) * (1 - np.exp(-k * 120)); ir = lowpass(ir, damp)
        L = len(x) + n; N = 1 << (L - 1).bit_length()
        y = np.fft.irfft(np.fft.rfft(x, N) * np.fft.rfft(ir, N), N)[:L]
        chans.append(y / (np.max(np.abs(y)) + 1e-9) * np.max(np.abs(x)) * wet)
    dry = np.pad(x, (0, n)); return np.stack([dry, dry], 1) + np.stack(chans, 1)
def sines(freqs, amps, decays, d):
    tt = t(d); return sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt * dc) for f, a, dc in zip(freqs, amps, decays))

# silk swish: smooth band of air, soft attack and release, gently travelling across the stereo field
tt = t(0.85); shape = np.sin(np.pi * (tt / 0.85) ** 1.1) ** 2.5
air = sweep_lp(rng.standard_normal(len(tt)), 900, 4200) - sweep_lp(rng.standard_normal(len(tt)), 200, 800)
save("sfx-whoosh", pan_lr(fade(air * shape, 0.12, 0.3), -0.35, 0.35))

# soft cinematic boom: round sub with a gentle drop, warm low-mid body, very little transient, plush tail
tt = t(1.8)
sub = np.sin(2 * np.pi * np.cumsum(48 + 26 * np.exp(-tt * 9)) / SR) * np.exp(-tt * 2.0)
body = lowpass(sum(np.sin(2 * np.pi * f * tt) for f in (110, 165, 220)) / 3, 500) * np.exp(-tt * 3.4) * 0.35
tap = lowpass(rng.standard_normal(len(tt)), 1800) * np.exp(-tt * 40) * 0.18
save("sfx-hit", plush(fade(sub + body + tap, 0.012, 0.3), tail=2.4, wet=0.32))

# silk swell: airy noise + stacked soft sines (A major add9) rising in level, ends in a soft fade (no hard cut)
tt = t(2.0); g = np.sin(0.5 * np.pi * tt / 2.0) ** 2.2
pad = sines((220, 277.2, 329.6, 440, 554.4), (1, 0.6, 0.6, 0.5, 0.35), (0, 0, 0, 0, 0), 2.0)
air = sweep_lp(rng.standard_normal(len(tt)), 400, 5500) * 0.5
save("sfx-riser", pan_lr(fade((lowpass(pad, 2400) * 0.45 + air) * g, 0.4, 0.12), -0.25, 0.25))

# glass tap: tiny high sine, quick decay, airy reverb
tt = t(0.2); tap = (np.sin(2 * np.pi * 2093 * tt) + 0.25 * np.sin(2 * np.pi * 3136 * tt)) * np.exp(-tt * 38)
save("sfx-tick", plush(fade(tap, 0.001, 0.05), tail=0.9, wet=0.35))

# wood tap: warm falling sine with a soft body
tt = t(0.25); wood = np.sin(2 * np.pi * np.cumsum(420 + 260 * np.exp(-tt * 40)) / SR) * np.exp(-tt * 30) + 0.2 * lowpass(rng.standard_normal(len(tt)), 900) * np.exp(-tt * 70)
save("sfx-click", plush(fade(lowpass(wood, 2600), 0.001, 0.05), tail=0.9, wet=0.3))

# crystal bell: pure harmonic partials, slow decay, a second note a fifth above, long plush tail
b1 = sines((1046.5, 2093, 3139.5, 4186), (1, 0.38, 0.14, 0.06), (2.2, 3.4, 4.6, 6.0), 2.6)
b2 = np.concatenate([np.zeros(int(0.13 * SR)), sines((1568, 3136, 4704), (0.7, 0.22, 0.08), (2.4, 3.6, 5.0), 2.6)])[: len(b1)]
save("sfx-chime", plush(fade(b1 + b2, 0.002, 0.5), tail=2.6, wet=0.4))

# --- BGM: 120 BPM, A minor, length follows src/timing.json ---
import json
timing = json.load(open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "src/timing.json")))
DUR = timing["totalFrames"] / timing["fps"]
BPM = 120; beat = 60 / BPM; bars = int(DUR / (4 * beat)) + 1; total = int(bars * 4 * beat * SR) + SR
mix = np.zeros((total, 2)); body = np.zeros((total, 2))
def add(x, at, pan=0.0, gain=1.0, layer=None):
    buf = mix if layer is None else layer
    i = int(at * SR); j = min(total, i + len(x))
    if i >= total: return
    seg = x[: j - i] * gain
    buf[i:j, 0] += seg * (1 - max(pan, 0)); buf[i:j, 1] += seg * (1 + min(pan, 0))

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
    if bar % 2 == 0: add(pad(chords[chord], 8 * beat), t0, gain=0.9 if bar < OUT else 1.0, layer=body)
    outro = bar >= OUT
    if K(bar) and not (outro and bar > OUT):
        for b in range(4): add(kick(), t0 + b * beat, gain=0.9)
    if bar in (5, 8, 12, 17, 20, 25, 29, OUT - 1):  # rising snare roll before scene changes
        for k in range(8): add(clap(), t0 + 3 * beat + k * beat / 8, gain=0.25 + 0.075 * k)
    if H(bar) and not outro:
        for b in range(16): add(hat(b % 4 == 2), t0 + b * beat / 4, pan=0.3 if b % 2 else -0.3, gain=(0.55 if b % 2 == 0 else 0.3) + (0.15 if b % 4 == 2 else 0))
    if C2(bar) and not outro:
        add(clap(), t0 + 1 * beat, gain=0.8); add(clap(), t0 + 3 * beat, gain=0.8)
    if B(bar) and not outro:
        r = roots[chord]
        for b in range(8):
            f = r * (2 if b % 4 == 3 else 1)
            add(bass(f, beat / 2 * 0.9), t0 + b * beat / 2, gain=0.8, layer=body)
    if bar >= 17 and not outro:
        for b in range(8): add(pluck(arp_notes[(b + bar) % 4] * (0.5 if chord in (1, 3) else 1)), t0 + b * beat / 2 + beat / 4, pan=0.4 if b % 2 else -0.4, gain=0.35)
    if bar < 6:  # sparse intro: soft sub pulse on beats
        for b in range(4): add(kick(), t0 + b * beat, gain=0.18)
add(kick(), OUT * 4 * beat, gain=1.1)
# sidechain pump: body layer ducks on every kick
kicks = [ (bar * 4 + b) * beat for bar in range(bars) if K(bar) and not (bar >= OUT) for b in range(4)]
duck = np.ones(total)
for kt in kicks:
    i = int(kt * SR); n_ = int(0.28 * SR)
    if i + n_ < total: duck[i:i + n_] = np.minimum(duck[i:i + n_], 0.35 + 0.65 * (np.arange(n_) / n_) ** 1.5)
mix = mix + body * duck[:, None]
# gentle master fade out over the last 2 bars
n = np.arange(total); fade = np.clip((total - n) / (3.5 * SR), 0, 1)
mix = mix * fade[:, None]
mix = mix[: int(DUR * SR)]
save("bgm", mix * 0.9)
print("ok", {f: os.path.getsize(f"{out}/{f}") // 1024 for f in os.listdir(out) if f.endswith(".wav")})
