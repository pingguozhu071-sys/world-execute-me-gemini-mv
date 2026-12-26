#!/usr/bin/env python3
"""
Zero-Reencode MP4 Cover Art (`attached_pic`) Embedder & Bit-Exact Audio Parity Guard
for Cinema-Grade Code-Driven Music Videos (`cinema-code-mv`).

Embeds either a specific timestamp frame from the finished MP4 (`--timestamp`) or a custom
poster image (`--cover-image`) as a universally compatible 1920x1080 Baseline RGB JPEG
thumbnail (`disposition:v:1 attached_pic`), keeping BOTH video (`-c:v:0 copy`) and lossless
audio (`-c:a copy`) 100% untouched, verified via decoded-PCM MD5 before atomic swap.

Usage examples:
  # Embed frame at 00:17.80 from the MP4 itself as its cover thumbnail:
  python embed_cover.py --video "Master [4K60 Lossless].mp4" --timestamp 17.80 --audio "Source.flac"

  # Embed a custom cover image:
  python embed_cover.py --video "Master [4K60 Lossless].mp4" --cover-image "poster.png"
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image


def audio_md5(path: Path) -> str:
    res = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(path), "-map", "0:a:0", "-f", "md5", "-"],
        capture_output=True,
        text=True,
        check=True,
    )
    return res.stdout.strip()


def prepare_baseline_jpeg(src_img: Path, dst_jpg: Path, max_w: int = 1920, max_h: int = 1080, quality: int = 95) -> None:
    im = Image.open(src_img).convert("RGB")
    if im.width > max_w or im.height > max_h:
        im.thumbnail((max_w, max_h), Image.Resampling.LANCZOS)
    im.save(dst_jpg, "JPEG", quality=quality, subsampling=0, progressive=False, optimize=True)
    print(f"[Cover] Prepared Baseline RGB JPEG {im.size} ({dst_jpg.stat().st_size / 1024:.0f} KB)")


def parse_args() -> argparse.Namespace:
    p = argparse.ArgumentParser(description="Embed Baseline JPEG cover art into an MP4 with zero video/audio re-encode.")
    p.add_argument("--video", type=Path, required=True, help="Target MP4 master file (updated atomically in place).")
    group = p.add_mutually_exclusive_group(required=True)
    group.add_argument("--timestamp", type=float, help="Timestamp in seconds inside --video to extract as cover art.")
    group.add_argument("--cover-image", type=Path, help="External PNG/JPG image to embed as cover art.")
    p.add_argument("--audio", type=Path, help="Optional original lossless audio file to verify bit-exact MD5 parity.")
    p.add_argument("--max-width", type=int, default=1920)
    p.add_argument("--max-height", type=int, default=1080)
    p.add_argument("--quality", type=int, default=95)
    return p.parse_args()


def main() -> None:
    args = parse_args()
    if not args.video.exists():
        sys.exit(f"[FAIL] Video not found: {args.video}")

    before_md5 = audio_md5(args.audio) if (args.audio and args.audio.exists()) else audio_md5(args.video)

    with tempfile.TemporaryDirectory(prefix="cinema_mv_cover_") as tmp_dir:
        tmp_root = Path(tmp_dir)
        cover_jpg = tmp_root / "cover_baseline.jpg"

        if args.timestamp is not None:
            raw_png = tmp_root / "extracted_frame.png"
            subprocess.run(
                [
                    "ffmpeg", "-y", "-v", "error",
                    "-ss", f"{args.timestamp:.3f}",
                    "-i", str(args.video),
                    "-frames:v", "1",
                    str(raw_png),
                ],
                check=True,
            )
            prepare_baseline_jpeg(raw_png, cover_jpg, args.max_width, args.max_height, args.quality)
        else:
            if not args.cover_image.exists():
                sys.exit(f"[FAIL] Cover image not found: {args.cover_image}")
            prepare_baseline_jpeg(args.cover_image, cover_jpg, args.max_width, args.max_height, args.quality)

        tmp_mp4 = args.video.with_name(args.video.stem + ".cover_tmp" + args.video.suffix)
        try:
            subprocess.run(
                [
                    "ffmpeg", "-y", "-v", "warning",
                    "-i", str(args.video),
                    "-i", str(cover_jpg),
                    "-map", "0:v:0", "-map", "0:a:0", "-map", "1:v:0",
                    "-c:v:0", "copy", "-c:a", "copy", "-c:v:1", "copy",
                    "-disposition:v:0", "default", "-disposition:v:1", "attached_pic",
                    "-map_metadata", "0",
                    "-movflags", "+faststart",
                    str(tmp_mp4),
                ],
                check=True,
            )

            # Verify bit-exact audio MD5 & attached_pic disposition BEFORE atomic swap!
            after_md5 = audio_md5(tmp_mp4)
            if after_md5 != before_md5:
                raise RuntimeError(f"Audio MD5 drift detected! before={before_md5} after={after_md5}")

            probe = subprocess.run(
                ["ffprobe", "-v", "quiet", "-print_format", "json", "-show_streams", str(tmp_mp4)],
                capture_output=True, text=True, check=True,
            )
            streams = json.loads(probe.stdout)["streams"]
            has_pic = any(s.get("disposition", {}).get("attached_pic") == 1 for s in streams)
            if not has_pic:
                raise RuntimeError("Embedded cover stream missing attached_pic=1 disposition.")

            tmp_mp4.replace(args.video)
            print(f"[Done] Embedded cover into {args.video.name} (streams={len(streams)}, audio MD5 bit-exact: {after_md5})")
        except Exception:
            if tmp_mp4.exists():
                tmp_mp4.unlink(missing_ok=True)
            raise


if __name__ == "__main__":
    main()
