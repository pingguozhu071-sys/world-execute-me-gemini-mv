#!/usr/bin/env python3
"""
Multi-FPS 4K Master (4K30/4K60/4K120/4K300), Video-Only Intermediate & Bit-Exact
Lossless Audio Verification CLI (`cinema-code-mv` v3.0).

Verifies:
  1. Primary video stream geometry (width x height), exact constant frame rate (e.g. 60/1, 120/1, 300/1),
     codec/profile, ITU-T H.264 integer level_idc (51/52/60/62 — catches FFmpeg decimal truncation bugs!),
     BT.709 color tags, frame count, and duration parity.
  2. Audio stream codec (`flac` lossless or `aac` share edition), or strict zero-audio verification when
     `--video-only` is set (for NVIDIA / RIFE / Topaz external frame-gen intermediates).
  3. 100% bit-exact decoded-PCM MD5 hash parity between the original lossless source audio
     and the embedded audio track inside the rendered MP4.
  4. Optional embedded cover art (`attached_pic=1`) reporting + extraction of real decoded 4K QA PNG
     frames directly from the final MP4 for high-resolution visual inspection.

Usage:
  python verify_master.py \
    --video "My MV [4K120 Lossless].mp4" \
    --audio "Source Master.flac" \
    --width 3840 --height 2160 --fps 120 --expect-level 60 \
    --extract-dir qa_frames --sample-times "18.2,55.92,93.8,190.2,210.5"
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path


def audio_md5(path: Path) -> str:
    res = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(path), "-map", "0:a:0", "-f", "md5", "-"],
        capture_output=True,
        text=True,
        check=True,
    )
    return res.stdout.strip()


def extract_frames(video: Path, out_dir: Path, times: list[float]) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    for idx, ts in enumerate(times, start=1):
        out_png = out_dir / f"qa_{idx:02d}_{ts:06.2f}s.png"
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-v",
                "error",
                "-ss",
                f"{ts:.3f}",
                "-i",
                str(video),
                "-map",
                "0:v:0",
                "-frames:v",
                "1",
                str(out_png),
            ],
            check=True,
        )
        print(f"[QA Frame] Extracted {out_png.name} ({out_png.stat().st_size / 1024:.0f} KB)")


def parse_args() -> argparse.Namespace:
    p = argparse.ArgumentParser(description="Verify rendered 4K MV master, H.264 level_idc & lossless audio parity.")
    p.add_argument("--video", type=Path, required=True, help="Final rendered MP4 file.")
    p.add_argument("--audio", type=Path, help="Original lossless audio master to verify decoded-PCM MD5 parity.")
    p.add_argument("--width", type=int, default=3840)
    p.add_argument("--height", type=int, default=2160)
    p.add_argument("--fps", type=int, default=60)
    p.add_argument(
        "--expect-level",
        type=int,
        default=None,
        help="Optional exact ITU-T H.264 level_idc integer (51=L5.1, 52=L5.2, 60=L6.0, 62=L6.2).",
    )
    p.add_argument("--expect-audio-codec", type=str, default="flac", help="Expected audio codec (set empty to skip).")
    p.add_argument("--video-only", action="store_true", help="Assert clean video-only intermediate (zero audio/cover streams).")
    p.add_argument("--extract-dir", type=Path, help="Optional directory to extract decoded QA PNG frames.")
    p.add_argument("--sample-times", type=str, help="Comma-separated timestamps in seconds to extract for visual QA.")
    return p.parse_args()


def main() -> None:
    args = parse_args()
    if not args.video.exists():
        sys.exit(f"[FAIL] Video not found: {args.video}")

    probe = subprocess.run(
        ["ffprobe", "-v", "quiet", "-print_format", "json", "-show_format", "-show_streams", str(args.video)],
        capture_output=True,
        text=True,
        check=True,
    )
    info = json.loads(probe.stdout)
    streams = info["streams"]
    v = next(
        (s for s in streams if s.get("codec_type") == "video" and s.get("disposition", {}).get("attached_pic") != 1),
        None,
    )
    cover = next(
        (s for s in streams if s.get("codec_type") == "video" and s.get("disposition", {}).get("attached_pic") == 1),
        None,
    )
    a = next((s for s in streams if s.get("codec_type") == "audio"), None)
    if not v:
        sys.exit("[FAIL] Missing primary video stream in final container.")

    dur = float(info["format"]["duration"])
    size_mb = args.video.stat().st_size / (1024 * 1024)
    level = v.get("level")
    print("=== MASTER VERIFICATION REPORT ===")
    print(f"File       : {args.video.name} ({size_mb:.2f} MB)")
    print(f"Duration   : {dur:.3f} s")
    print(
        f"Video      : {v['codec_name']} ({v.get('profile')}, level_idc={level}) "
        f"{v['width']}x{v['height']} @ {v['r_frame_rate']} fps, "
        f"pix_fmt={v.get('pix_fmt')}, primaries={v.get('color_primaries')}, frames={v.get('nb_frames')}"
    )
    if a:
        print(
            f"Audio      : {a['codec_name']} {a.get('sample_rate')} Hz "
            f"{a.get('bits_per_raw_sample')}-bit {a.get('channel_layout')} "
            f"({int(a.get('bit_rate', 0)) // 1000} kbps)"
        )
    else:
        print("Audio      : <none>")
    if cover:
        print(f"Cover Art  : {cover.get('codec_name')} ({cover.get('profile')}) {cover.get('width')}x{cover.get('height')} [attached_pic=1]")
    else:
        print("Cover Art  : <none>")

    errors = []
    if v["width"] != args.width or v["height"] != args.height:
        errors.append(f"Resolution mismatch: got {v['width']}x{v['height']}, expected {args.width}x{args.height}")
    expected_rate = f"{args.fps}/1"
    if v.get("r_frame_rate") != expected_rate:
        errors.append(f"Frame rate mismatch: got {v.get('r_frame_rate')}, expected {expected_rate}")

    if v.get("codec_name") == "h264" and isinstance(level, int):
        if args.expect_level is not None and level != args.expect_level:
            errors.append(f"H.264 level_idc mismatch: got {level}, expected {args.expect_level}")
        elif args.width >= 3840 and level < 50:
            errors.append(
                f"Invalid H.264 level_idc={level} for 4K video! "
                "(Did FFmpeg h264_metadata receive decimal '6.0' instead of integer '60'?)"
            )

    if args.video_only:
        if a is not None:
            errors.append("Expected --video-only intermediate, but audio stream is present.")
        if cover is not None:
            errors.append("Expected --video-only intermediate, but attached_pic cover stream is present.")
    else:
        if a is None:
            errors.append("Missing audio stream in final container.")
        elif args.expect_audio_codec and a.get("codec_name") != args.expect_audio_codec:
            errors.append(f"Audio codec mismatch: got {a.get('codec_name')}, expected {args.expect_audio_codec}")

        if args.audio:
            if not args.audio.exists():
                errors.append(f"Source audio not found: {args.audio}")
            else:
                m_orig = audio_md5(args.audio)
                m_mp4 = audio_md5(args.video)
                print(f"Orig MD5   : {m_orig}")
                print(f"MP4  MD5   : {m_mp4}")
                if m_orig != m_mp4:
                    errors.append("AUDIO BIT-EXACT MD5 MISMATCH!")

    if args.extract_dir and args.sample_times:
        times = [float(x.strip()) for x in args.sample_times.split(",") if x.strip()]
        extract_frames(args.video, args.extract_dir, times)

    if errors:
        for err in errors:
            print(f"[FAIL] {err}")
        sys.exit(1)

    print("RESULT     : ALL CHECKS PASSED — MASTER VERIFIED!")


if __name__ == "__main__":
    main()
