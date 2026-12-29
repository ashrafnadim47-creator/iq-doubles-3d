import json
import os
import subprocess
import sys
import urllib.request
from pathlib import Path

API_KEY = os.environ.get("CARTESIA_API_KEY", "").strip()
if not API_KEY:
    print("ERROR: CARTESIA_API_KEY not set in environment", file=sys.stderr)
    sys.exit(1)

VOICE_ID = os.environ.get("CARTESIA_VOICE_ID", "7e8cb11d-37af-476b-ab8f-25da99b18644")  # Anuj - Engaging Narrator
MODEL_ID = os.environ.get("CARTESIA_MODEL_ID", "sonic-2")
BASE_DIR = Path(__file__).resolve().parent.parent
SCRIPT_PATH = BASE_DIR / "SCRIPT_ELEVENLABS_VO.txt"
CHUNKS_DIR = BASE_DIR / "out" / "vo_chunks"
OUT_MP3 = BASE_DIR / "public" / "vo_iq_doubles.mp3"
CHUNKS_DIR.mkdir(parents=True, exist_ok=True)
OUT_MP3.parent.mkdir(parents=True, exist_ok=True)

text = SCRIPT_PATH.read_text(encoding="utf-8").strip()
paragraphs = [p.strip() for p in text.split("\n\n") if p.strip()]
print(f"Loaded {len(paragraphs)} paragraphs from {SCRIPT_PATH.name}")

# Group short adjacent paragraphs to keep each request ~500-900 chars for smooth prosody
chunks = []
buf = ""
for p in paragraphs:
    if len(buf) + len(p) + 2 <= 900:
        buf = f"{buf}\n\n{p}".strip() if buf else p
    else:
        if buf:
            chunks.append(buf)
        buf = p
if buf:
    chunks.append(buf)

print(f"Grouped into {len(chunks)} TTS chunks")

wav_files = []
for idx, chunk in enumerate(chunks, 1):
    out_wav = CHUNKS_DIR / f"chunk_{idx:03d}.wav"
    wav_files.append(out_wav)
    if out_wav.exists() and out_wav.stat().st_size > 1000:
        print(f"[{idx}/{len(chunks)}] cached ({out_wav.stat().st_size} bytes)")
        continue

    payload = {
        "model_id": MODEL_ID,
        "transcript": chunk,
        "voice": {"mode": "id", "id": VOICE_ID},
        "language": "hi",
        "output_format": {
            "container": "wav",
            "encoding": "pcm_s16le",
            "sample_rate": 44100,
        },
    }
    req = urllib.request.Request(
        "https://api.cartesia.ai/tts/bytes",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "X-API-Key": API_KEY,
            "Cartesia-Version": "2024-06-10",
            "Content-Type": "application/json",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            data = resp.read()
        out_wav.write_bytes(data)
        print(f"[{idx}/{len(chunks)}] ok ({len(data)} bytes)")
    except Exception as e:
        print(f"[{idx}/{len(chunks)}] FAIL: {e}", file=sys.stderr)
        sys.exit(2)

# Stitch with tiny 0.18s natural breath gap using ffmpeg concat demuxer
gap_wav = CHUNKS_DIR / "_gap.wav"
subprocess.run(
    ["ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", "0.18", "-c:a", "pcm_s16le", str(gap_wav)],
    check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
)
list_file = CHUNKS_DIR / "_concat.txt"
lines = []
for i, wf in enumerate(wav_files):
    lines.append(f"file '{wf.as_posix()}'")
    if i < len(wav_files) - 1:
        lines.append(f"file '{gap_wav.as_posix()}'")
list_file.write_text("\n".join(lines) + "\n", encoding="utf-8")

raw_wav = CHUNKS_DIR / "_full_raw.wav"
subprocess.run(
    ["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(list_file), "-c", "copy", str(raw_wav)],
    check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
)
# Encode clean 192 kbps MP3 (exact duration preserved)
subprocess.run(
    ["ffmpeg", "-y", "-i", str(raw_wav), "-af", "loudnorm=I=-15:TP=-1.5:LRA=7", "-c:a", "libmp3lame", "-b:a", "192k", str(OUT_MP3)],
    check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
)
dur = subprocess.check_output(
    ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(OUT_MP3)],
    text=True,
).strip()
print(f"DONE: {OUT_MP3} | DURATION={float(dur):.2f}s ({float(dur)/60:.2f} min) | SIZE={OUT_MP3.stat().st_size} bytes")
