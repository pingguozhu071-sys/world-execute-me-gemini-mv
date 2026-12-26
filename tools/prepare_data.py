"""
Self-contained 60fps audio DSP analysis & lyric timeline builder for
Mili - world.execute(me); (V6 Director's Cut).

Computes frame-exact bass, mid, high, vocal, rms, onset, beat_pulse and
32-band log-mel spectrum directly from the lossless CD-master FLAC with
zero dependency on external cache directories.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

import librosa
import numpy as np
import soundfile as sf

FPS = 60
MV_ROOT = Path(__file__).resolve().parent.parent
V2_DATA = MV_ROOT / "data"


def find_workspace_file(filename: str) -> Path:
    for cand in [MV_ROOT, MV_ROOT.parent, MV_ROOT.parent.parent]:
        p = cand / filename
        if p.exists():
            return p
    raise FileNotFoundError(f"Could not locate {filename} above {MV_ROOT}")


def parse_lrc(path: Path) -> list[dict]:
    lines = []
    pat = re.compile(r"^\[(\d{2}):(\d{2}\.\d+)\](.*)$")
    with open(path, "r", encoding="utf-8") as f:
        for raw in f:
            m = pat.match(raw.strip())
            if not m:
                continue
            mm, ss, txt = int(m.group(1)), float(m.group(2)), m.group(3).strip()
            t = round(mm * 60.0 + ss, 3)
            lines.append({"i": len(lines), "t": t, "text": txt})
    for idx, item in enumerate(lines):
        item["end"] = lines[idx + 1]["t"] if idx + 1 < len(lines) else round(item["t"] + 4.5, 3)
    return lines


def smooth_envelope(x: np.ndarray, attack: float = 0.45, release: float = 0.12) -> np.ndarray:
    out = np.zeros_like(x, dtype=np.float32)
    cur = 0.0
    for i, val in enumerate(x):
        cur = cur + (val - cur) * (attack if val > cur else release)
        out[i] = cur
    return out


def main() -> None:
    V2_DATA.mkdir(parents=True, exist_ok=True)
    audio_path = find_workspace_file("Mili - world.execute (me) ;.flac")
    lrc_path = find_workspace_file("Mili - world.execute (me) ;.lrc")

    lyrics = parse_lrc(lrc_path)
    with open(V2_DATA / "lyrics.json", "w", encoding="utf-8") as f:
        json.dump(lyrics, f, indent=2, ensure_ascii=False)

    y_stereo, sr = sf.read(str(audio_path), dtype="float32")
    duration = len(y_stereo) / sr
    n_frames = int(np.ceil(duration * FPS))
    frame_times = np.arange(n_frames, dtype=np.float64) / FPS

    mono = y_stereo.mean(axis=1) if y_stereo.ndim > 1 else y_stereo
    y_harm, y_perc = librosa.effects.hpss(mono, margin=2.0)

    hop = 256
    n_fft = 2048
    S = np.abs(librosa.stft(mono, n_fft=n_fft, hop_length=hop))
    S_harm = np.abs(librosa.stft(y_harm, n_fft=n_fft, hop_length=hop))
    freqs = librosa.fft_frequencies(sr=sr, n_fft=n_fft)
    stft_times = librosa.frames_to_time(np.arange(S.shape[1]), sr=sr, hop_length=hop)

    def band_energy(spec: np.ndarray, f_lo: float, f_hi: float) -> np.ndarray:
        mask = (freqs >= f_lo) & (freqs < f_hi)
        raw = np.sqrt(np.mean(spec[mask] ** 2, axis=0))
        interp = np.interp(frame_times, stft_times, raw).astype(np.float32)
        p98 = np.percentile(interp, 98.5) + 1e-6
        return np.clip(interp / p98, 0.0, 1.35)

    bass = smooth_envelope(band_energy(S, 60, 220), 0.58, 0.15)
    mid = smooth_envelope(band_energy(S, 250, 2000), 0.48, 0.14)
    vocal = smooth_envelope(band_energy(S_harm, 300, 3400), 0.45, 0.15)
    high = smooth_envelope(band_energy(S, 3500, 14000), 0.55, 0.18)

    rms_raw = librosa.feature.rms(y=mono, frame_length=n_fft, hop_length=hop)[0]
    rms = np.interp(frame_times, stft_times, rms_raw).astype(np.float32)
    rms = np.clip(rms / (np.percentile(rms, 98) + 1e-6), 0.0, 1.25)
    rms_smooth = smooth_envelope(rms, 0.35, 0.10)

    onset_env_raw = librosa.onset.onset_strength(y=y_perc, sr=sr, hop_length=hop)
    onset_env = np.interp(frame_times, stft_times, onset_env_raw).astype(np.float32)
    onset_env = np.clip(onset_env / (np.percentile(onset_env, 98.5) + 1e-6), 0.0, 1.4)
    onset_smooth = smooth_envelope(onset_env, 0.80, 0.20)

    _, beat_frames = librosa.beat.beat_track(onset_envelope=onset_env_raw, sr=sr, hop_length=hop)
    beat_times = librosa.frames_to_time(beat_frames, sr=sr, hop_length=hop)

    beat_pulse = np.zeros(n_frames, dtype=np.float32)
    for idx, t in enumerate(frame_times):
        pos = np.searchsorted(beat_times, t, side="right") - 1
        if pos >= 0:
            beat_pulse[idx] = float(np.exp(-(t - beat_times[pos]) * 9.5))

    mel = librosa.feature.melspectrogram(S=S**2, sr=sr, n_mels=64, fmin=30.0, fmax=15000.0)
    mel_db = librosa.power_to_db(mel, ref=np.max)
    mel_norm = np.clip((mel_db + 64.0) / 64.0, 0.0, 1.0)
    mel_60 = np.zeros((n_frames, 64), dtype=np.float32)
    for b in range(64):
        col = np.interp(frame_times, stft_times, mel_norm[b]).astype(np.float32)
        mel_60[:, b] = smooth_envelope(col, 0.55, 0.18)
    mel32 = mel_60.reshape(n_frames, 32, 2).mean(axis=2)

    def q1d(arr: np.ndarray) -> list[int]:
        return np.clip(np.round(arr * 200.0), 0, 255).astype(int).tolist()

    mel32_30 = np.clip(np.round(mel32[::2] * 255.0), 0, 255).astype(int).tolist()

    payload = {
        "meta": {
            "fps": FPS,
            "n_frames": n_frames,
            "duration": round(duration, 4),
            "bpm": 130.0,
            "beat0": 0.344,
            "beat_sec": round(60.0 / 130.0, 6),
        },
        "beat_times": [round(float(x), 3) for x in beat_times],
        "bass": q1d(bass),
        "mid": q1d(mid),
        "high": q1d(high),
        "vocal": q1d(vocal),
        "rms": q1d(rms_smooth),
        "onset": q1d(onset_smooth),
        "beat_pulse": q1d(beat_pulse),
        "mel32_30hz": mel32_30,
    }
    out_p = V2_DATA / "audio_features.json"
    with open(out_p, "w", encoding="utf-8") as f:
        json.dump(payload, f, separators=(",", ":"))
    print(f"[OK] Prepared V6 audio data: {len(lyrics)} lyrics, {n_frames} frames ({duration:.3f}s) -> {out_p.stat().st_size/1024:.1f} KB")


if __name__ == "__main__":
    main()
