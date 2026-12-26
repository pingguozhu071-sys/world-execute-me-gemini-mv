#!/usr/bin/env python3
"""
Deterministic Frame-Accurate Audio DSP Feature & LRC Lyric Timeline Extractor
for Cinema-Grade Code-Driven Music Videos (`cinema-code-mv`).

Extracts compact, frame-indexed JSON curves synchronized to the exact audio duration and
target frame rate (default 60 fps) so browser previews and offline 4K60 renders produce
100% identical audio-reactive motion at any timestamp `t`.

Outputs inside `--out-dir`:
  - `audio_features.json`: quantized uint8 curves (`bass`, `mid`, `high`, `vocal`, `rms`,
    `onset`, `beat_pulse`), 30 Hz 32-band `mel32_30hz`, `beat_times`, and `meta` (fps,
    n_frames, duration, bpm, beat0, beat_sec).
  - `lyrics.json` (when `--lrc` is supplied): parsed timestamped lyric lines with `start`/`end`.

Usage:
  python extract_audio_features.py --audio "Track.flac" --lrc "Track.lrc" --out-dir data --fps 60
"""
from __future__ import annotations

import argparse
import json
import re
from pathlib import Path
from typing import List

import librosa
import numpy as np
import soundfile as sf


def parse_lrc(path: Path) -> List[dict]:
    lines: List[dict] = []
    pat = re.compile(r"^\[(\d{1,2}):(\d{2}(?:\.\d+)?)\](.*)$")
    for raw in path.read_text(encoding="utf-8-sig", errors="replace").splitlines():
        m = pat.match(raw.strip())
        if not m:
            continue
        mm, ss, txt = int(m.group(1)), float(m.group(2)), m.group(3).strip()
        if not txt:
            continue
        t = round(mm * 60.0 + ss, 3)
        lines.append({"i": len(lines), "t": t, "text": txt})
    lines.sort(key=lambda item: item["t"])
    for idx, item in enumerate(lines):
        item["i"] = idx
        item["end"] = lines[idx + 1]["t"] if idx + 1 < len(lines) else round(item["t"] + 4.5, 3)
    return lines


def norm_curve(x: np.ndarray, pct: float = 98.5) -> np.ndarray:
    x = np.maximum(0.0, x.astype(np.float32))
    scale = float(np.percentile(x, pct)) if x.size else 1.0
    if scale < 1e-8:
        return np.zeros_like(x)
    return np.clip(x / scale, 0.0, 1.25)


def resample_to_frames(series: np.ndarray, src_times: np.ndarray, dst_times: np.ndarray) -> np.ndarray:
    if series.ndim == 1:
        return np.interp(dst_times, src_times, series).astype(np.float32)
    out = np.empty((len(dst_times), series.shape[1]), dtype=np.float32)
    for col in range(series.shape[1]):
        out[:, col] = np.interp(dst_times, src_times, series[:, col])
    return out


def extract_features(audio_path: Path, fps: int = 60) -> dict:
    data, sr = sf.read(str(audio_path), always_2d=True)
    y = data.mean(axis=1).astype(np.float32)
    duration = float(len(y)) / float(sr)
    n_frames = int(round(duration * fps))
    frame_times = np.arange(n_frames, dtype=np.float64) / float(fps)

    n_fft = 2048
    hop = 512
    stft = np.abs(librosa.stft(y, n_fft=n_fft, hop_length=hop))
    freqs = librosa.fft_frequencies(sr=sr, n_fft=n_fft)
    stft_times = librosa.frames_to_time(np.arange(stft.shape[1]), sr=sr, hop_length=hop)

    def band_energy(f_lo: float, f_hi: float) -> np.ndarray:
        mask = (freqs >= f_lo) & (freqs < f_hi)
        if not np.any(mask):
            return np.zeros(stft.shape[1], dtype=np.float32)
        return np.sqrt(np.mean(stft[mask, :] ** 2, axis=0))

    bass_raw = norm_curve(band_energy(20.0, 180.0))
    mid_raw = norm_curve(band_energy(180.0, 2500.0))
    high_raw = norm_curve(band_energy(2500.0, 16000.0))
    vocal_raw = norm_curve(band_energy(300.0, 3400.0))
    rms_raw = norm_curve(librosa.feature.rms(S=stft, frame_length=n_fft)[0])

    onset_env = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop)
    onset_raw = norm_curve(onset_env)
    tempo, beat_frames = librosa.beat.beat_track(onset_envelope=onset_env, sr=sr, hop_length=hop)
    bpm = float(np.atleast_1d(tempo)[0]) if np.size(tempo) else 120.0
    beat_times = librosa.frames_to_time(beat_frames, sr=sr, hop_length=hop)

    # Smooth exponential kick-beat pulse locked to detected beats
    beat_pulse = np.zeros(n_frames, dtype=np.float32)
    if len(beat_times) > 0:
        idx = np.searchsorted(beat_times, frame_times, side="right") - 1
        valid = idx >= 0
        dt = np.where(valid, frame_times - beat_times[np.clip(idx, 0, len(beat_times) - 1)], 10.0)
        beat_pulse = np.where(valid, np.exp(-dt * 7.5), 0.0).astype(np.float32)

    # 32-band normalized log-mel spectrogram sampled at 30 Hz (every 2nd frame at 60 fps)
    mel = librosa.feature.melspectrogram(S=stft ** 2, sr=sr, n_mels=32, fmin=30.0, fmax=min(16000.0, sr * 0.48))
    mel_db = librosa.power_to_db(mel, ref=np.max)
    mel_norm = np.clip((mel_db + 64.0) / 64.0, 0.0, 1.0).T  # (T, 32)
    mel_60 = resample_to_frames(mel_norm, stft_times, frame_times)
    mel_step = max(1, fps // 30)
    mel32_30 = np.clip(np.round(mel_60[::mel_step] * 255.0), 0, 255).astype(int).tolist()

    def q1d(arr: np.ndarray) -> List[int]:
        interp = resample_to_frames(arr, stft_times, frame_times)
        return np.clip(np.round(interp * 200.0), 0, 255).astype(int).tolist()

    beat0 = round(float(beat_times[0]), 3) if len(beat_times) else 0.0
    return {
        "meta": {
            "fps": fps,
            "n_frames": n_frames,
            "duration": round(duration, 4),
            "sample_rate": int(sr),
            "bpm": round(bpm, 2),
            "beat0": beat0,
            "beat_sec": round(60.0 / max(1.0, bpm), 6),
        },
        "beat_times": [round(float(t), 3) for t in beat_times],
        "bass": q1d(bass_raw),
        "mid": q1d(mid_raw),
        "high": q1d(high_raw),
        "vocal": q1d(vocal_raw),
        "rms": q1d(rms_raw),
        "onset": q1d(onset_raw),
        "beat_pulse": np.clip(np.round(beat_pulse * 200.0), 0, 255).astype(int).tolist(),
        "mel32_30hz": mel32_30,
    }


def parse_args() -> argparse.Namespace:
    p = argparse.ArgumentParser(description="Extract deterministic 60fps audio DSP features & LRC lyrics to JSON.")
    p.add_argument("--audio", type=Path, required=True, help="Input lossless/lossy audio file (.flac, .wav, .mp3).")
    p.add_argument("--lrc", type=Path, help="Optional LRC lyric file to parse into lyrics.json.")
    p.add_argument("--out-dir", type=Path, default=Path("data"), help="Output directory for JSON files.")
    p.add_argument("--fps", type=int, default=60, help="Target frame rate for deterministic feature sampling.")
    return p.parse_args()


def main() -> None:
    args = parse_args()
    if not args.audio.exists():
        raise FileNotFoundError(f"Audio file not found: {args.audio}")

    args.out_dir.mkdir(parents=True, exist_ok=True)
    payload = extract_features(args.audio, fps=args.fps)
    feat_out = args.out_dir / "audio_features.json"
    feat_out.write_text(json.dumps(payload, separators=(",", ":")), encoding="utf-8")
    meta = payload["meta"]
    print(
        f"[AudioDSP] {args.audio.name} -> {feat_out} "
        f"({meta['n_frames']} frames @ {meta['fps']}fps, {meta['duration']:.3f}s, "
        f"BPM={meta['bpm']}, beats={len(payload['beat_times'])}, {feat_out.stat().st_size / 1024:.1f} KB)"
    )

    if args.lrc:
        if not args.lrc.exists():
            raise FileNotFoundError(f"LRC file not found: {args.lrc}")
        lyrics = parse_lrc(args.lrc)
        lrc_out = args.out_dir / "lyrics.json"
        lrc_out.write_text(json.dumps(lyrics, indent=2, ensure_ascii=False), encoding="utf-8")
        print(f"[Lyrics]   Parsed {len(lyrics)} lines -> {lrc_out}")


if __name__ == "__main__":
    main()
