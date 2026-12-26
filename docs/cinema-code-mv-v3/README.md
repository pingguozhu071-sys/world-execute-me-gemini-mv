# `cinema-code-mv` — Portable Cinema-Grade Code-Driven MV Skill (v3.0)

A self-contained, agent-agnostic directorial and engineering skill package for crafting festival-grade, pure-code WebGL2/2.5D graphic MVs and Blender 3D toon/watercolor hybrid MVs—complete with 10-style camera choreography, diegetic typography, bespoke 4K cover studio, and zero-readback GPU mastering up to **4K300 (`3840×2160 @ 300fps`)** with bit-exact lossless FLAC audio on standard 16 GB RAM laptops.

---

## Portable Installation Across AI Coding Agents

Unzip `cinema-code-mv/` into your target agent's skill directory:

| AI Agent / Tool | Global Install Path | Project-Local Path |
|---|---|---|
| **Google Antigravity** | `~/.gemini/config/skills/cinema-code-mv/` | `.agents/skills/cinema-code-mv/` |
| **Claude Code** | `~/.claude/skills/cinema-code-mv/` | `.claude/skills/cinema-code-mv/` |
| **OpenAI Codex CLI** | `~/.codex/skills/cinema-code-mv/` | `.agents/skills/cinema-code-mv/` |
| **Cursor / Generic Agent** | `~/.agents/skills/cinema-code-mv/` | `.agents/skills/cinema-code-mv/` |

Each installation exposes:
- `SKILL.md` — Master aesthetic constitution, 7-phase director-in-the-loop workflow, and 100-point audit rubric.
- `references/` — Four deep production manuals (`aesthetic-and-compositing.md`, `camera-and-blender-hybrid.md`, `webgl2-and-3d-cookbook.md`, `render-and-qa-pipeline.md`).
- `scripts/` — Five turnkey Python CLI tools for DSP extraction, 3/4-ink plate separation, storyboard stamping, multi-FPS master verification, and zero-reencode cover embedding.

---

## System Prerequisites

- **Python 3.10+** with packages: `numpy`, `pillow`, `opencv-python`, `librosa`, `soundfile`
  ```bash
  pip install numpy pillow opencv-python librosa soundfile
  ```
- **Node.js 20+** (zero third-party npm deps required when using raw CDP + WebSocket, or optional `playwright-core`) plus local Chrome / Edge / Chromium with hardware GPU acceleration
- **FFmpeg & FFprobe** (on `PATH`) with `h264_metadata` bitstream filter and native `flac` + `aac` muxers
- **Optional (Route B only)**: **Blender 4.2+ / 5.x** (headless `--background --python` with EEVEE Next GPU acceleration) for lyrical 3D anime/watercolor flythrough MVs

---

## Included Turnkey CLI Scripts

1. `scripts/extract_audio_features.py` — Extracts deterministic 60 Hz DSP features (`rms`, `bass`, `mid`, `high`, `vocal`, `onset`, `beat_pulse`, `mel32_30hz`, `beat_times`) and parsed `.lrc` lyrics into compact JSON (designed for sub-frame linear interpolation at 60/120/300 fps).
2. `scripts/separate_ink_plates.py` — Supports native transparent RGBA cutouts (`--mode alpha`) plus `flat`, `fullbleed`, and `darksky` matting; separates 3-ink or **4-ink** plates (optional dedicated `--accent-hue` plate), performs 0 px bottom tight-crop, detects `flatBottom`, traces 4K OpenCV vector contours, and samples 3D importance-weighted point clouds.
3. `scripts/stamp_storyboard.py` — Stamps high-contrast numbered shot badges (`#01 00:01.4 Label`) onto contact sheets and stitches a unified full-MV review poster (`--poster`).
4. `scripts/verify_master.py` — Verifies resolution, constant FPS (`30`/`60`/`120`/`300`), exact ITU-T H.264 `level_idc` (`51`/`52`/`60`/`62`), BT.709 color tags, lossless FLAC or AAC audio streams (`--video-only` supported for upscaler intermediates), bit-exact decoded-PCM MD5 parity, embedded `attached_pic` cover status, and extracts real decoded 4K QA frames from the finished MP4.
5. `scripts/embed_cover.py` — Prepares a universally compatible `1920×1080` Baseline RGB JPEG from either a bespoke 4K cover image (`--cover-image`) or an MP4 timestamp (`--timestamp`), embeds it as `attached_pic=1` with zero video/audio re-encoding (`-c copy`), and verifies bit-exact audio MD5 parity before atomic replacement.

---

## What's New in v3.0 (Battle-Tested Across 4K300 WebGL2 & 4K30 Blender 3D MVs)

- **Flexible Medium Routing**: Clear architectural split between Route A (Pure WebGL2/2.5D Graphic Cinema) and Route B (Blender 3D Toon/Watercolor + 2.5D Cutout Hybrid) so no song is forced into the wrong medium.
- **3-Stage GPU Architecture (`gl3d` → Dual-Buffer `Canvas2D` → `GLPostCompositor`)**: True GPU cross-scene transitions, optical film halation, radial CA, and mandatory pre-pass clear preventing frame edge-bleed.
- **10-Style Bespoke Camera Grammar & Exact Trigonometric Overscan Law**: Eliminates monotonous beat-bouncing, repetitive screen-wobble, unwanted subject cropping, and rotated-frame corner leakage.
- **Anti-Inertia & Diegetic Typography Craft**: Proportional-kerned arc lyrics (`drawArcLyric`), scene-anchored lyrics (`drawDiegeticLyric`), progressive counting sequences, native RGBA cutout priority, and ruthless AI-art reference curation.
- **Multi-FPS 4K30/4K60/4K120/4K300 Mastering & Multi-Edition Delivery**: Sub-frame linear DSP interpolation, exact FFmpeg Table A-1 `level_idc` integer fix (`51`/`52`/`60`/`62`), plus zero-reencode Social AAC and Video-Only upscaler editions.
- **Bespoke 4K Theatrical Cover Studio**: Dedicated 3-concept 4K cover generation workflow replacing bland standing-frame thumbnails.

---

## Benchmark Prompt for Testing Another Agent

Drop a lossless song (`.flac`/`.wav`) and `.lrc` lyrics into an empty workspace, install `cinema-code-mv` v3.0, and prompt:

> Use the `cinema-code-mv` skill to direct and build an original 4K60 (or 4K120) lossless-audio code-driven MV for the song in this workspace. Research the song deeply first, choose the visual route and ink/material language that truly fit the track, follow every aesthetic law and hard gate in the skill (including numbered storyboard review, first-edition preview video, diegetic lyrics, bespoke multi-style camera choreography, and a 3-concept bespoke 4K cover studio), include editorial end credits with verified track authors and your exact model name/thinking level, and verify bit-exact lossless audio parity plus decoded 4K QA frames before cleaning up.
