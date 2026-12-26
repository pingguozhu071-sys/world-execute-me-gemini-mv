"""
Audio analysis and precise timeline extraction for Mili - world.execute(me);
Produces frame-exact 60fps acoustic features (bass, mid, high, rms, onset,
beat impulse, vocal energy, 64-band log-mel spectrum, harmonic/percussive)
so every GPU shader and vector animation breathes in lockstep with the master FLAC.
"""
from __future__ import annotations

import json
import os
import re
from pathlib import Path

import librosa
import numpy as np
import soundfile as sf

FPS = 60
WORKSPACE = Path(__file__).resolve().parent.parent
AUDIO_PATH = WORKSPACE / "audio" / "song.flac"
LRC_PATH = WORKSPACE / "audio" / "song.lrc"
OUT_DIR = WORKSPACE / "data"


def parse_lrc(path: Path) -> list[dict]:
    lines = []
    pattern = re.compile(r"^\[(\d{2}):(\d{2}\.\d+)\](.*)$")
    with open(path, "r", encoding="utf-8") as f:
        for raw in f:
            raw = raw.strip()
            m = pattern.match(raw)
            if not m:
                continue
            mm, ss, text = int(m.group(1)), float(m.group(2)), m.group(3).strip()
            t = mm * 60.0 + ss
            lines.append({"t": t, "text": text})
    for i, item in enumerate(lines):
        if i + 1 < len(lines):
            item["end"] = lines[i + 1]["t"]
        else:
            item["end"] = item["t"] + 4.0
    return lines


def smooth_envelope(x: np.ndarray, attack: float = 0.45, release: float = 0.12) -> np.ndarray:
    out = np.zeros_like(x, dtype=np.float32)
    cur = 0.0
    for i, val in enumerate(x):
        if val > cur:
            cur = cur + (val - cur) * attack
        else:
            cur = cur + (val - cur) * release
        out[i] = cur
    return out


def analyze_audio() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    y_stereo, sr = sf.read(str(AUDIO_PATH), dtype="float32")
    duration = len(y_stereo) / sr
    n_frames = int(np.ceil(duration * FPS))
    frame_times = np.arange(n_frames, dtype=np.float64) / FPS

    mono = y_stereo.mean(axis=1)
    # Harmonic / percussive separation for musical expressiveness
    y_harm, y_perc = librosa.effects.hpss(mono, margin=2.0)

    hop = 256
    n_fft = 2048

    S = np.abs(librosa.stft(mono, n_fft=n_fft, hop_length=hop))
    S_harm = np.abs(librosa.stft(y_harm, n_fft=n_fft, hop_length=hop))
    S_perc = np.abs(librosa.stft(y_perc, n_fft=n_fft, hop_length=hop))
    freqs = librosa.fft_frequencies(sr=sr, n_fft=n_fft)
    stft_times = librosa.frames_to_time(np.arange(S.shape[1]), sr=sr, hop_length=hop)

    def band_energy(spec: np.ndarray, f_lo: float, f_hi: float) -> np.ndarray:
        mask = (freqs >= f_lo) & (freqs < f_hi)
        raw = np.sqrt(np.mean(spec[mask] ** 2, axis=0))
        interp = np.interp(frame_times, stft_times, raw).astype(np.float32)
        p98 = np.percentile(interp, 98.5) + 1e-6
        return np.clip(interp / p98, 0.0, 1.35)

    sub_bass = smooth_envelope(band_energy(S, 20, 90), 0.60, 0.16)
    bass = smooth_envelope(band_energy(S, 60, 220), 0.58, 0.15)
    mid = smooth_envelope(band_energy(S, 250, 2000), 0.48, 0.14)
    vocal = smooth_envelope(band_energy(S_harm, 300, 3400), 0.45, 0.15)
    high = smooth_envelope(band_energy(S, 3500, 14000), 0.55, 0.18)
    perc_env = smooth_envelope(band_energy(S_perc, 40, 8000), 0.72, 0.22)

    rms_raw = librosa.feature.rms(y=mono, frame_length=n_fft, hop_length=hop)[0]
    rms = np.interp(frame_times, stft_times, rms_raw).astype(np.float32)
    rms = np.clip(rms / (np.percentile(rms, 98) + 1e-6), 0.0, 1.25)
    rms_smooth = smooth_envelope(rms, 0.35, 0.10)

    # Stereo width / balance for subtle spatial shimmer
    diff = np.abs(y_stereo[:, 0] - y_stereo[:, 1])
    diff_rms = librosa.feature.rms(y=diff, frame_length=n_fft, hop_length=hop)[0]
    stereo_width = np.interp(frame_times, stft_times, diff_rms).astype(np.float32)
    stereo_width = np.clip(stereo_width / (np.percentile(stereo_width, 98) + 1e-6), 0.0, 1.2)
    stereo_width = smooth_envelope(stereo_width, 0.35, 0.12)

    # Onset strength & beat tracking
    onset_env_raw = librosa.onset.onset_strength(y=y_perc, sr=sr, hop_length=hop)
    onset_env = np.interp(frame_times, stft_times, onset_env_raw).astype(np.float32)
    onset_env = np.clip(onset_env / (np.percentile(onset_env, 98.5) + 1e-6), 0.0, 1.4)
    onset_smooth = smooth_envelope(onset_env, 0.80, 0.20)

    tempo, beat_frames = librosa.beat.beat_track(onset_envelope=onset_env_raw, sr=sr, hop_length=hop)
    beat_times = librosa.frames_to_time(beat_frames, sr=sr, hop_length=hop)

    # Build crisp exponential beat impulse & continuous beat phase
    beat_pulse = np.zeros(n_frames, dtype=np.float32)
    beat_phase = np.zeros(n_frames, dtype=np.float32)
    for idx, t in enumerate(frame_times):
        pos = np.searchsorted(beat_times, t, side="right") - 1
        if pos >= 0:
            dt = t - beat_times[pos]
            beat_pulse[idx] = float(np.exp(-dt * 9.5))
            if pos + 1 < len(beat_times):
                span = max(beat_times[pos + 1] - beat_times[pos], 1e-4)
                beat_phase[idx] = float(np.clip(dt / span, 0.0, 1.0))

    # 64-band log-mel spectrum normalized [0, 1]
    mel = librosa.feature.melspectrogram(
        S=S**2, sr=sr, n_mels=64, fmin=30.0, fmax=15000.0
    )
    mel_db = librosa.power_to_db(mel, ref=np.max)
    mel_norm = np.clip((mel_db + 64.0) / 64.0, 0.0, 1.0)  # shape (64, T_stft)
    mel_60 = np.zeros((n_frames, 64), dtype=np.float32)
    for b in range(64):
        col = np.interp(frame_times, stft_times, mel_norm[b]).astype(np.float32)
        mel_60[:, b] = smooth_envelope(col, 0.55, 0.18)

    # Cumulative musical time (speeds up subtly on high energy for flowing nebula)
    energy_time = np.cumsum(0.016667 * (0.65 + 0.85 * rms_smooth)).astype(np.float32)

    np.savez_compressed(
        OUT_DIR / "audio_features.npz",
        fps=np.array([FPS], dtype=np.int32),
        duration=np.array([duration], dtype=np.float64),
        n_frames=np.array([n_frames], dtype=np.int32),
        tempo=np.array([float(np.atleast_1d(tempo)[0])], dtype=np.float32),
        beat_times=beat_times.astype(np.float32),
        frame_times=frame_times.astype(np.float32),
        sub_bass=sub_bass,
        bass=bass,
        mid=mid,
        vocal=vocal,
        high=high,
        perc=perc_env,
        rms=rms_smooth,
        rms_raw=rms,
        stereo_width=stereo_width,
        onset=onset_smooth,
        beat_pulse=beat_pulse,
        beat_phase=beat_phase,
        mel=mel_60,
        energy_time=energy_time,
    )

    lyrics = parse_lrc(LRC_PATH)
    with open(OUT_DIR / "lyrics.json", "w", encoding="utf-8") as f:
        json.dump(lyrics, f, indent=2, ensure_ascii=False)

    print(f"Saved audio_features.npz: {n_frames} frames ({duration:.3f}s @ {FPS}fps), BPM={float(np.atleast_1d(tempo)[0]):.2f}, beats={len(beat_times)}, lyrics={len(lyrics)}")


if __name__ == "__main__":
    analyze_audio()
