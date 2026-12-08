#!/usr/bin/env python3
"""
live_clipper.py - record a YouTube live stream and auto-cut clips while it is still running.

Two signals trigger a clip:
  1. CHAT SPIKE   - live chat message rate jumps well above its recent average (pytchat).
  2. SPOKEN KEYWORD - faster-whisper transcribes the recording in chunks and looks for
                      hype words ("no way", "insane", "let's go", ...).

ffmpeg writes the stream to a growing .ts file; each trigger cuts PRE seconds before to
POST seconds after the moment. Optional 9:16 vertical crop for Shorts.

Install
  pip install yt-dlp pytchat faster-whisper
  ffmpeg + ffprobe must be on PATH

Usage
  python live_clipper.py URL --vertical
  python live_clipper.py URL --keywords "no way,insane,clutch" --whisper-model small
  python live_clipper.py URL --no-chat            # whisper only
  python live_clipper.py URL --no-whisper         # chat only

Only clip streams you own or have written permission to clip and monetize.
"""
import argparse
import collections
import os
import re
import statistics
import subprocess
import sys
import threading
import time
from datetime import datetime

DEFAULT_KEYWORDS = (
    "no way,oh my god,omg,insane,crazy,let's go,lets go,clutch,unbelievable,"
    "what the,holy,are you kidding,that's incredible,sick,wow"
)


def log(msg):
    print(f"[{datetime.now():%H:%M:%S}] {msg}", flush=True)


def probe_duration(path):
    """Duration (s) of the recording so far; 0 if unreadable."""
    try:
        r = subprocess.run(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
            capture_output=True, text=True)
        return float(r.stdout.strip() or 0)
    except (ValueError, OSError):
        return 0.0


def start_recorder(url, rec_path):
    """Resolve stream URLs with yt-dlp, then let ffmpeg write a cuttable MPEG-TS file."""
    while True:
        r = subprocess.run(
            [sys.executable, "-m", "yt_dlp", "-g", "-f", "bv*[height<=1080]+ba/b", url],
            capture_output=True, text=True)
        urls = [u for u in r.stdout.split() if u.startswith("http")]
        if urls:
            break
        log("stream not available yet, retrying in 15s")
        time.sleep(15)
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-nostats"]
    for u in urls:
        cmd += ["-reconnect", "1", "-reconnect_streamed", "1", "-reconnect_delay_max", "5", "-i", u]
    if len(urls) == 2:
        cmd += ["-map", "0:v:0", "-map", "1:a:0"]
    cmd += ["-c", "copy", "-f", "mpegts", rec_path]
    log("recording started")
    return subprocess.Popen(cmd)


def cut_clip(rec_path, out_path, start, length, vertical):
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{start:.2f}", "-i", rec_path, "-t", f"{length:.2f}"]
    if vertical:
        # center-crop to 9:16 and scale to 1080x1920
        cmd += ["-vf", "crop=ih*9/16:ih,scale=1080:1920", "-c:v", "libx264",
                "-preset", "veryfast", "-crf", "20", "-c:a", "aac", "-b:a", "160k"]
    else:
        cmd += ["-c", "copy"]
    cmd.append(out_path)
    if subprocess.run(cmd).returncode == 0:
        log(f"clip saved: {out_path}")
    else:
        log("ffmpeg failed for this clip")


class Clipper:
    """Shared by both detectors: one cooldown, one clip counter, timestamps on the recording's timeline."""

    def __init__(self, rec_path, out_dir, args):
        self.rec_path, self.out_dir, self.args = rec_path, out_dir, args
        self.lock = threading.Lock()
        self.last_t = -1e9
        self.n = 0

    def trigger(self, t, reason):
        with self.lock:
            if t - self.last_t < self.args.cooldown:
                return
            self.last_t = t
            self.n += 1
            n = self.n
        log(f"TRIGGER #{n} at {t:.0f}s - {reason}")
        threading.Thread(target=self._cut, args=(t, n), daemon=True).start()

    def _cut(self, t, n):
        a = self.args
        start, end = max(0.0, t - a.pre), t + a.post
        deadline = time.time() + a.post + 120
        while probe_duration(self.rec_path) < end and time.time() < deadline:
            time.sleep(2)  # wait until the recording has reached the end of the clip
        out = os.path.join(self.out_dir, f"clip_{datetime.now():%H%M%S}_{n}.mp4")
        cut_clip(self.rec_path, out, start, end - start, a.vertical)


def watch_chat(url, rec_path, clipper, args):
    window = args.window
    history = collections.deque(maxlen=args.history)
    bucket_start, count = time.time(), 0

    def messages():
        import pytchat
        vid = url.split("v=")[-1].split("&")[0] if "v=" in url else url.rstrip("/").split("/")[-1]
        while True:
            try:
                log("connecting to live chat...")
                chat = pytchat.create(video_id=vid)
                while chat.is_alive():
                    for m in chat.get().sync_items():
                        yield m
                    time.sleep(0.5)
                log("chat ended")
                return
            except KeyboardInterrupt:
                raise
            except Exception as e:
                log(f"chat error ({type(e).__name__}), retrying in 10s")
                time.sleep(10)

    for _ in messages():
        count += 1
        now = time.time()
        if now - bucket_start < window:
            continue
        rate = count / (now - bucket_start)
        count, bucket_start = 0, now
        if len(history) >= 6:
            mean = statistics.mean(history)
            std = statistics.pstdev(history) or 0.5
            if rate >= args.min_rate and rate > mean + args.sensitivity * std:
                clipper.trigger(probe_duration(rec_path), f"chat spike {rate:.1f} msg/s (avg {mean:.1f})")
        history.append(rate)


def watch_audio(rec_path, out_dir, clipper, args):
    """Transcribe the recording chunk by chunk and trigger on spoken keywords."""
    from faster_whisper import WhisperModel

    kws = [k.strip().lower() for k in args.keywords.split(",") if k.strip()]
    patterns = [(k, re.compile(r"\b" + re.escape(k) + r"\b")) for k in kws]
    log(f"loading whisper model '{args.whisper_model}' (first run downloads it)...")
    model = WhisperModel(args.whisper_model, device="cpu", compute_type="int8")
    log(f"whisper ready, watching for {len(kws)} keywords")

    import numpy as np

    pos, chunk = 0.0, float(args.chunk)
    while True:
        dur = probe_duration(rec_path)
        if dur - pos < chunk + 1:
            time.sleep(2)
            continue
        if dur - pos > args.max_lag:
            log(f"whisper is {dur - pos:.0f}s behind, skipping ahead (use a smaller --whisper-model)")
            pos = dur - chunk - 1
        try:
            # raw 16 kHz mono float32 samples straight from ffmpeg (no file decoding needed)
            r = subprocess.run(
                ["ffmpeg", "-loglevel", "error", "-ss", f"{pos:.2f}", "-t", f"{chunk:.2f}",
                 "-i", rec_path, "-vn", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                capture_output=True)
            audio = np.frombuffer(r.stdout, dtype=np.float32)
            if r.returncode == 0 and audio.size:
                segments, _ = model.transcribe(audio, vad_filter=True, beam_size=1,
                                               language=args.language or None)
                for seg in segments:
                    text = seg.text.strip()
                    if args.show_transcript:
                        log(f"  [{pos + seg.start:.0f}s] {text}")
                    low = text.lower()
                    for k, pat in patterns:
                        if pat.search(low):
                            clipper.trigger(pos + seg.start, f'keyword "{k}": {text}')
                            break
        except Exception as e:
            log(f"whisper error ({type(e).__name__}: {e})")
        pos += chunk


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("url")
    p.add_argument("--out", default="clips", help="output folder")
    p.add_argument("--pre", type=int, default=40, help="seconds before the moment")
    p.add_argument("--post", type=int, default=20, help="seconds after the moment")
    p.add_argument("--cooldown", type=int, default=60, help="min seconds between clips")
    p.add_argument("--vertical", action="store_true", help="9:16 crop for Shorts")
    # chat signal
    p.add_argument("--no-chat", action="store_true", help="disable chat-spike detection")
    p.add_argument("--window", type=float, default=10, help="chat rate bucket size (s)")
    p.add_argument("--history", type=int, default=30, help="buckets used for the baseline")
    p.add_argument("--sensitivity", type=float, default=2.5, help="std-devs above baseline")
    p.add_argument("--min-rate", type=float, default=1.0, help="min msgs/sec to count as a spike")
    # whisper signal
    p.add_argument("--no-whisper", action="store_true", help="disable spoken-keyword detection")
    p.add_argument("--keywords", default=DEFAULT_KEYWORDS, help="comma-separated trigger words/phrases")
    p.add_argument("--whisper-model", default="base", help="tiny | base | small | medium (bigger = slower)")
    p.add_argument("--language", default="", help="e.g. en, hi (empty = auto-detect)")
    p.add_argument("--chunk", type=int, default=15, help="seconds of audio per transcription chunk")
    p.add_argument("--max-lag", type=int, default=90, help="skip ahead if whisper falls this far behind")
    p.add_argument("--show-transcript", action="store_true", help="print what whisper hears")
    args = p.parse_args()

    if args.no_chat and args.no_whisper:
        sys.exit("both detectors disabled - nothing to do")

    os.makedirs(args.out, exist_ok=True)
    rec_path = os.path.join(args.out, "recording.ts")
    rec = start_recorder(args.url, rec_path)
    clipper = Clipper(rec_path, args.out, args)

    if not args.no_whisper:
        threading.Thread(target=watch_audio, args=(rec_path, args.out, clipper, args), daemon=True).start()
    try:
        if not args.no_chat:
            watch_chat(args.url, rec_path, clipper, args)
        else:
            while rec.poll() is None:
                time.sleep(2)
    except KeyboardInterrupt:
        pass
    finally:
        rec.terminate()
        log("stopped")


if __name__ == "__main__":
    main()
