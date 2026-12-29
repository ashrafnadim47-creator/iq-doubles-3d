"""
Mixes untouched Cartesia sonic-3 VO (public/vo_iq_doubles.mp3) with real SFX cues
from public/sfx/ (ZERO synth music!) -> 2-pass -14 LUFS, Peak <= -1.0 dBFS.
"""
import json
import re
import subprocess
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
VO_PATH = BASE / "public" / "vo_iq_doubles.mp3"
SFX_DIR = BASE / "public" / "sfx"
VO_MAP = json.loads((BASE / "src" / "film" / "vo_map.json").read_text(encoding="utf-8"))
OUT_M4A = BASE / "out" / "master_audio.m4a"
OUT_M4A.parent.mkdir(parents=True, exist_ok=True)

total_dur = float(VO_MAP["total_sec"])
chunks = {c["idx"]: c["start"] for c in VO_MAP["chunks"]}
ends = {c["idx"]: c["end"] for c in VO_MAP["chunks"]}

def find_sfx(*candidates):
    for name in candidates:
        p = SFX_DIR / name
        if p.exists():
            return p
    return None

# Curated real SFX cues anchored to story events (ZERO synth music!)
WHOOSH = find_sfx("whoosh-fast.ogg", "whoosh.ogg", "appear-and-vanish.ogg")
BOOM = find_sfx("boom-hit-medium.ogg", "boom-hit-strong.ogg", "boom.ogg")
BELL = find_sfx("bell-3.ogg", "alarm-bell.ogg")
PENCIL = find_sfx("165-pencil-write.ogg", "166-pencil-write.ogg")
APPLAUSE = find_sfx("applause.ogg", "applause-1.ogg")
SHUTTER = find_sfx("081-camera-shutter.ogg")
BIRDS = find_sfx("bed-birds.ogg")
RAIN = find_sfx("bed-rain.ogg")

events = []
# IQ doubling hits (whoosh + soft punch)
iq_times = [
    chunks[1] + 31.0, chunks[3] + 23.0, chunks[4] + 18.0, chunks[5] + 28.0,
    chunks[7] + 26.0, chunks[8] + 22.0, chunks[10] + 14.0, chunks[10] + 22.0,
    chunks[10] + 27.0, chunks[11] + 42.0, chunks[13] + 37.0, chunks[16] + 4.0,
    chunks[16] + 9.0, chunks[20] + 12.0, ends[21] - 5.0,
]
for t in iq_times:
    if WHOOSH: events.append((WHOOSH, t - 0.12, 0.30))
    if BOOM: events.append((BOOM, t, 0.24))

# Story beats
if BELL:
    events.append((BELL, chunks[3] - 0.5, 0.22))
    events.append((BELL, chunks[21] + 0.5, 0.22))
if PENCIL:
    events.append((PENCIL, chunks[1] + 16.0, 0.28))
    events.append((PENCIL, chunks[9] + 3.0, 0.28))
if APPLAUSE:
    events.append((APPLAUSE, chunks[12] + 32.0, 0.24))
if SHUTTER:
    events.append((SHUTTER, chunks[13] + 6.0, 0.26))
    events.append((SHUTTER, chunks[13] + 9.5, 0.22))

print(f"Mixing VO ({total_dur:.2f}s) + {len(events)} real SFX cues (ZERO synth music)...")

# Build ffmpeg filter_complex
inputs = ["-i", str(VO_PATH)]
filters = ["[0:a]aresample=48000,aformat=channel_layouts=stereo,volume=1.0[vo]"]
mix_labels = ["[vo]"]

idx = 1
for path, t_sec, vol in events:
    delay_ms = max(0, int(round(t_sec * 1000)))
    inputs.extend(["-i", str(path)])
    lbl = f"s{idx}"
    filters.append(f"[{idx}:a]aresample=48000,aformat=channel_layouts=stereo,volume={vol},adelay={delay_ms}|{delay_ms}[{lbl}]")
    mix_labels.append(f"[{lbl}]")
    idx += 1

# Gentle ambient outdoor birds bed (-29 dB) & climax rain bed (C18..C20)
if BIRDS:
    inputs.extend(["-stream_loop", "-1", "-i", str(BIRDS)])
    filters.append(f"[{idx}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{total_dur:.2f},volume=0.035[birds]")
    mix_labels.append("[birds]")
    idx += 1
if RAIN:
    r_start = chunks[18]
    r_dur = ends[20] - r_start
    r_delay = int(round(r_start * 1000))
    inputs.extend(["-stream_loop", "-1", "-i", str(RAIN)])
    filters.append(f"[{idx}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{r_dur:.2f},afade=t=in:d=2.5,afade=t=out:st={max(0,r_dur-3):.2f}:d=3.0,volume=0.08,adelay={r_delay}|{r_delay}[rain]")
    mix_labels.append("[rain]")
    idx += 1

n_in = len(mix_labels)
filters.append(f"{''.join(mix_labels)}amix=inputs={n_in}:duration=first:dropout_transition=0:normalize=0[mix]")

# Pass 1: measure loudness
cmd1 = [
    "ffmpeg", "-y", *inputs, "-filter_complex",
    ";".join(filters) + ";[mix]loudnorm=I=-14:TP=-1.0:LRA=7:print_format=json[out]",
    "-map", "[out]", "-f", "null", "-"
]
res1 = subprocess.run(cmd1, capture_output=True, text=True)
if res1.returncode != 0:
    print("PASS1 FAIL:", res1.stderr[-1200:])
    raise SystemExit(1)

m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", res1.stderr, re.S)
if not m:
    print("Could not parse loudnorm JSON!")
    raise SystemExit(2)
stats = json.loads(m.group(0))
print("PASS1:", {k: stats[k] for k in ["input_i", "input_tp", "input_lra"]})

# Pass 2: exact 2-pass loudnorm to -14 LUFS, TP -1.0 dBFS
ln2 = (
    f"loudnorm=I=-14:TP=-1.0:LRA=7:"
    f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
    f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
    f"offset={stats['target_offset']}:linear=true"
)
cmd2 = [
    "ffmpeg", "-y", *inputs, "-filter_complex",
    ";".join(filters) + f";[mix]{ln2}[out]",
    "-map", "[out]", "-t", f"{total_dur:.3f}",
    "-c:a", "aac", "-b:a", "192k", "-ar", "48000", str(OUT_M4A)
]
subprocess.run(cmd2, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
print(f"DONE: {OUT_M4A} ({OUT_M4A.stat().st_size} bytes)")
