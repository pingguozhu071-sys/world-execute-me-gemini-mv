"""
High-Precision 60fps Real PCM + HPSS + Chroma + Spectral Flux Binary DSP Extractor (V7)
Uses soundfile + librosa + PyTorch CUDA (RTX 5060) on the lossless CD FLAC master.
Outputs compact binary `data/audio_dsp_v7.bin` (80 bytes/frame = ~1.0 MB for 12,715 frames):
  For each frame f in [0..n_frames-1]:
    - bytes [0..63]  : int8[64]  real-time PCM oscilloscope waveform slice (-127..+127)
    - byte  [64]     : uint8     HPSS harmonic energy (0..255)
    - byte  [65]     : uint8     HPSS percussive transient energy (0..255)
    - byte  [66]     : uint8     spectral centroid brightness (0..255)
    - byte  [67]     : uint8     spectral flux / attack spike (0..255)
    - bytes [68..79] : uint8[12] 12-semitone C..B musical chroma energy (0..255)
"""

import json
import os
import time
import numpy as np
import soundfile as sf
import librosa
import torch

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
AUDIO_PATH = os.path.abspath(os.path.join(ROOT, '..', '..', 'Mili - world.execute (me) ;.flac'))
FEATS_JSON = os.path.join(ROOT, 'data', 'audio_features.json')
OUT_BIN = os.path.join(ROOT, 'data', 'audio_dsp_v7.bin')
OUT_META = os.path.join(ROOT, 'data', 'audio_dsp_v7_meta.json')

def norm_u8(arr, p_lo=2, p_hi=99.2):
    lo = np.percentile(arr, p_lo)
    hi = np.percentile(arr, p_hi)
    v = np.clip((arr - lo) / max(1e-8, hi - lo), 0.0, 1.0)
    return (v * 255.0).round().astype(np.uint8)

def main():
    t0 = time.time()
    meta = json.load(open(FEATS_JSON, 'r', encoding='utf-8'))['meta']
    fps = int(meta['fps'])
    n_frames = int(meta['n_frames'])

    y_stereo, sr = sf.read(AUDIO_PATH, dtype='float32')
    y = y_stereo.mean(axis=1) if y_stereo.ndim > 1 else y_stereo
    n_samples = len(y)
    print(f'[DSP V7] Loaded {AUDIO_PATH}: sr={sr}, samples={n_samples}, dur={n_samples/sr:.3f}s, frames={n_frames}')

    # 1. Exact 64-sample real PCM oscilloscope slices per 60fps frame (phase-aligned zero-crossing trigger!)
    # Using a 256-sample window (~5.8ms) decimated to 64 samples with rising-edge trigger stabilization
    # so oscilloscope waveforms look razor-sharp and readable like a real Tektronix CRT scope!
    wave64 = np.zeros((n_frames, 64), dtype=np.int8)
    win = 256
    search = 192
    for f in range(n_frames):
        center = int(round((f / fps) * sr))
        s0 = max(0, min(n_samples - win - search - 1, center - win // 2))
        seg_search = y[s0 : s0 + search]
        # Find rising zero-crossing for rock-solid oscilloscope lock
        trig = 0
        for k in range(1, len(seg_search)):
            if seg_search[k - 1] <= 0.0 and seg_search[k] > 0.0:
                trig = k
                break
        slice_raw = y[s0 + trig : s0 + trig + win]
        if len(slice_raw) < win:
            slice_raw = np.pad(slice_raw, (0, win - len(slice_raw)))
        # Downsample 256 -> 64 cleanly via 4-sample averaging + dynamic normalization envelope
        dec = slice_raw.reshape(64, 4).mean(axis=1)
        peak = max(0.08, float(np.max(np.abs(dec))))
        scaled = np.clip((dec / peak) * min(1.0, peak * 2.2), -1.0, 1.0)
        wave64[f] = np.clip(np.round(scaled * 127.0), -127, 127).astype(np.int8)

    # 2. GPU-accelerated STFT on RTX 5060 via PyTorch CUDA for super-fast HPSS & spectral features!
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    hop = int(round(sr / fps))  # ~735 samples per 60fps frame
    n_fft = 2048
    yt = torch.from_numpy(y).to(device)
    hann = torch.hann_window(n_fft, device=device)
    stft = torch.stft(yt, n_fft=n_fft, hop_length=hop, win_length=n_fft, window=hann, return_complex=True)
    mag = torch.abs(stft).cpu().numpy()  # (1025, T)
    print(f'[DSP V7] PyTorch {device} STFT done in {time.time()-t0:.2f}s, shape={mag.shape}')

    # HPSS separation (harmonic vs percussive spectrograms)
    H, P = librosa.decompose.hpss(mag, margin=2.0)
    harm_e = np.sqrt(np.mean(H * H, axis=0))
    perc_e = np.sqrt(np.mean(P * P, axis=0))

    # Spectral centroid & half-wave-rectified spectral flux
    freqs = librosa.fft_frequencies(sr=sr, n_fft=n_fft)[:, None]
    mag_sum = np.maximum(1e-7, np.sum(mag, axis=0))
    centroid = np.sum(freqs * mag, axis=0) / mag_sum
    diff = np.maximum(0.0, np.diff(mag, axis=1, prepend=mag[:, :1]))
    flux = np.mean(diff, axis=0)

    # 12-semitone Chromagram (C..B)
    chroma = librosa.feature.chroma_stft(S=H * H, sr=sr, n_fft=n_fft, hop_length=hop)  # (12, T)

    # Resample all time-series to exact n_frames
    def fit_1d(arr):
        xs_old = np.linspace(0, 1, len(arr))
        xs_new = np.linspace(0, 1, n_frames)
        return np.interp(xs_new, xs_old, arr)

    harm_u8 = norm_u8(fit_1d(harm_e))
    perc_u8 = norm_u8(fit_1d(perc_e), p_lo=5, p_hi=99.5)
    cent_u8 = norm_u8(fit_1d(centroid))
    flux_u8 = norm_u8(fit_1d(flux), p_lo=5, p_hi=99.5)

    chroma_u8 = np.zeros((n_frames, 12), dtype=np.uint8)
    for b in range(12):
        chroma_u8[:, b] = norm_u8(fit_1d(chroma[b]), p_lo=5, p_hi=99.0)

    # Pack exact 80-byte stride binary table
    buf = np.zeros((n_frames, 80), dtype=np.uint8)
    buf[:, 0:64] = wave64.view(np.uint8)
    buf[:, 64] = harm_u8
    buf[:, 65] = perc_u8
    buf[:, 66] = cent_u8
    buf[:, 67] = flux_u8
    buf[:, 68:80] = chroma_u8

    buf.tofile(OUT_BIN)
    with open(OUT_META, 'w', encoding='utf-8') as f:
        json.dump({
            'fps': fps, 'n_frames': n_frames, 'stride': 80,
            'layout': 'wave64(int8[64]),harm(u8),perc(u8),centroid(u8),flux(u8),chroma12(u8[12])',
            'bytes': int(buf.nbytes),
        }, f, indent=2)
    print(f'[DSP V7] Wrote {OUT_BIN} ({buf.nbytes/1024:.1f} KB) in {time.time()-t0:.2f}s!')

if __name__ == '__main__':
    main()
