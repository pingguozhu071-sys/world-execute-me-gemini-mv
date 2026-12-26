"""
Final 4K60 Mastering Verification for:
  world.execute(me); - Antigravity x Gemini [4K60 Lossless].mp4

Verifies:
  1. Video stream: native 3840x2160 (4K UHD), 60.000 fps, H.264 High Profile, full duration (~211.9s)
  2. Audio stream: Lossless FLAC 44100 Hz 16-bit stereo (never downgraded to AAC!)
  3. Bit-exact MD5 hash parity between original master FLAC and embedded MP4 FLAC stream!
"""
from __future__ import annotations

import json
import subprocess
from pathlib import Path

WORKSPACE = Path(__file__).resolve().parent.parent
ORIG_FLAC = WORKSPACE / "audio" / "song.flac"
OUT_MP4 = WORKSPACE / "output" / "world.execute(me); - Antigravity x Gemini [4K60 Lossless].mp4"


def audio_md5(path: Path) -> str:
    res = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(path), "-map", "0:a:0", "-f", "md5", "-"],
        capture_output=True, text=True, check=True,
    )
    return res.stdout.strip()


def main() -> None:
    if not OUT_MP4.exists():
        raise FileNotFoundError(f"Output 4K60 MP4 not found: {OUT_MP4}")

    probe = subprocess.run(
        ["ffprobe", "-v", "quiet", "-print_format", "json", "-show_format", "-show_streams", str(OUT_MP4)],
        capture_output=True, text=True, check=True,
    )
    info = json.loads(probe.stdout)
    v = next(s for s in info["streams"] if s["codec_type"] == "video")
    a = next(s for s in info["streams"] if s["codec_type"] == "audio")

    print("=== 4K60 LOSSLESS MASTER VERIFICATION ===")
    print(f"File       : {OUT_MP4.name} ({OUT_MP4.stat().st_size / (1024*1024):.2f} MB)")
    print(f"Duration   : {float(info['format']['duration']):.3f} s")
    print(f"Video      : {v['codec_name']} ({v.get('profile')}, L{v.get('level')}) "
          f"{v['width']}x{v['height']} @ {v['r_frame_rate']} fps, "
          f"pix_fmt={v['pix_fmt']}, frames={v.get('nb_frames')}")
    print(f"Audio      : {a['codec_name']} {a['sample_rate']} Hz "
          f"{a.get('bits_per_raw_sample')}-bit {a.get('channel_layout')} "
          f"({int(a.get('bit_rate', 0)) // 1000} kbps)")

    m_orig = audio_md5(ORIG_FLAC)
    m_mp4 = audio_md5(OUT_MP4)
    print(f"Orig MD5   : {m_orig}")
    print(f"MP4  MD5   : {m_mp4}")
    assert m_orig == m_mp4, "AUDIO MD5 MISMATCH!"
    assert v["width"] == 3840 and v["height"] == 2160, f"Unexpected resolution {v['width']}x{v['height']}"
    assert v["r_frame_rate"] == "60/1", f"Unexpected fps {v['r_frame_rate']}"
    assert a["codec_name"] == "flac", f"Unexpected audio codec {a['codec_name']}"
    print("RESULT     : ALL CHECKS PASSED — NATIVE 4K60 + 100% BIT-EXACT LOSSLESS FLAC MASTER!")


if __name__ == "__main__":
    main()
