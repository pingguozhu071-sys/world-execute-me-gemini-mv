# Low-RAM GPU 4K30/60/120/300 Export, Multi-Edition Delivery, Cover Studio & QA Runbook (v3.0)

Battle-tested engineering runbook for mastering deterministic native **4K30 / 4K60 / 4K120 / 4K300 (`3840×2160`)** video with **100% bit-exact lossless FLAC audio**, companion share/upscaler editions, and bespoke 4K cover art on memory-constrained laptops (15–16 GB RAM + discrete GPU).

---

## 1. Why Naive 4K Capture Pipelines Crash or Crawl on 16 GB RAM

| Naive Approach | Failure Mode at 4K High-FPS |
|---|---|
| `page.screenshot()` per frame | 300–800 ms/frame → multi-hour render + severe disk/GC thrashing |
| `ctx.getImageData()` → pipe raw RGBA to FFmpeg | `3840 × 2160 × 4 = 33.18 MB/frame`; GPU→CPU readback stalls to 4–8 fps and OOMs past 12–14 GB RAM |
| Software `libx264` inside WASM / CPU | Pegs CPU at 100%, wastes discrete NVENC/AMF hardware encoder |
| Passing decimal `level=6.0` or `level=6.2` to FFmpeg `h264_metadata` | **CRITICAL BUG**: FFmpeg parses `6.0` as integer `6` (= Level `0.6`!!), breaking hardware decoders! Always pass ITU-T Table A-1 integer `level_idc` (`51`, `52`, `60`, `62`)! |

---

## 2. Zero-Readback WebCodecs Hardware GPU Pipeline (`60 / 120 / 300 fps`)

Keep every pixel **100% on the GPU** from WebGL2 shader → Canvas2D stage → `GLPostCompositor` → hardware H.264 encoder:

1. **Headless Hardware GPU Chromium Flags**:
   ```text
   --headless=new
   --ignore-gpu-blocklist
   --enable-gpu
   --enable-gpu-rasterization
   --use-gl=angle
   --use-angle=d3d11                 # Windows (metal on macOS, vulkan/gl on Linux)
   --force_high_performance_gpu
   --enable-accelerated-video-encode
   --disable-background-timer-throttling
   --disable-renderer-backgrounding
   --disable-backgrounding-occluded-windows
   ```
2. **Deterministic Offline Frame Stepping + Sub-Frame Interpolation**:
   - Step scene time strictly via `t = startSec + frameIndex / targetFps`.
   - Wrap the final composited GPU canvas directly in `new VideoFrame(canvas, { timestamp, duration })`, encode via `encoder.encode(vf, { keyFrame: f % (targetFps * 2) === 0 })`, and immediately call `vf.close()` on every single frame to release the GPU texture immediately!
3. **Generalized Windows MediaFoundation 4K High-FPS Workaround (`60 / 120 / 300 fps`)**:
   - On Windows, Chromium's MediaFoundation hardware `VideoEncoder` probe frequently caps `3840×2160` acceptance at `30 fps` even on RTX 40/50 GPUs whose NVENC easily encodes 4K at 50–90+ real-time fps.
   - **Exact Deterministic Solution for ANY High-FPS Target (`fps > 30`)**:
     - Configure `VideoEncoder` at `encFps = 30`, `codec: 'avc1.640034'`, `bitrateMode: 'variable'`, `latencyMode: 'quality'`, `hardwareAcceleration: 'prefer-hardware'`, `avc: { format: 'annexb' }`.
     - Scale encoder bitrate proportionally to preserve optimal **bits-per-frame**:
       - `4K60`: target `85–100 Mbps` → `encBitrate = Math.round(targetBitrate * (30 / 60))` (`42.5–50 Mbps` at 30p)
       - `4K120`: target `120–160 Mbps` (or crisp VBR `30–60 Mbps` for graphic animation) → `encBitrate = Math.round(targetBitrate * (30 / 120))`
       - `4K300`: scale cleanly via `Math.round(targetBitrate * (30 / 300))` (note: clean 2D/WebGL2 graphic animation compresses dramatically efficiently at 300 fps because inter-frame deltas are tiny — ~65–95 Mbps yields pristine lossless-like clarity at ~1.7 GB for 3.5 min!).
     - Stamp `VideoFrame` timestamps with `encFps = 30`, while advancing scene simulation `t = f / targetFps`.
     - Remux the raw Annex-B `.h264` stream with `-r <targetFps>` and patch the exact ITU-T Table A-1 `level_idc`!
4. **Zero-Allocation Binary WebSocket + Backpressure**:
   - Stream Annex-B NAL chunks directly to a `fs.createWriteStream(tempRawH264)` using a reused `Uint8Array` buffer and raw RFC 6455 `Uint32Array` XOR unmasking.
   - Yield whenever `enc.encodeQueueSize > 8 || ws.bufferedAmount > 8 * 1024 * 1024` so Node RSS stays completely flat (~120–200 MB) even across **63,000+ native 4K frames**!

---

## 3. Exact ITU-T H.264 `level_idc` Table & Zero-Reencode Remux

**NEVER pass decimal strings (`5.2`, `6.0`, `6.2`) to `h264_metadata=level=...`!** Always pass the exact **ITU-T H.264 Table A-1 integer `level_idc`**:

| Target Delivery Spec | FFmpeg `-r` | Exact `h264_metadata` `level=` Integer | Resulting Profile & Level |
|---|---:|---:|---|
| **Native 4K30** | `30` | `51` | `H.264 High@L5.1` |
| **Native 4K60** | `60` | `52` | `H.264 High@L5.2` |
| **Native 4K120** | `120` | `60` | `H.264 High@L6.0` |
| **Native 4K300** | `300` | `62` | `H.264 High@L6.2` |

### Archival Lossless FLAC Remux Command
```bash
ffmpeg -y -loglevel warning \
  -fflags +genpts -r 120 -f h264 -i temp_video.h264 \
  -i "source_master.flac" \
  -map 0:v:0 -map 1:a:0 \
  -c:v copy \
  -bsf:v h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0:level=60 \
  -c:a flac -compression_level 8 \
  -metadata "title=Track Title — Studio / Model" \
  -metadata "artist=Original Artist" \
  -metadata "album=Original Album" \
  -movflags +faststart \
  "Final_Master [4K120 Lossless].mp4"
```
- **Background Execution Rule**: Launch long renders in the background with an ample `NotificationTimeoutSeconds` (`300–900s`) and let reactive wakeup notify completion—never poll in a loop!

---

## 4. Zero-Reencode Companion Editions (Multi-Platform Delivery)

Once the Archival Lossless Master passes verification, produce companion editions in seconds with **zero video re-encoding (`-c:v copy`)**:

1. **Social / Mobile Share Edition (`[4K60 AAC]` / `[4K120 AAC]`)** — Required for QQ, WeChat Moments, iOS/Android players that reject FLAC-in-MP4:
   ```bash
   ffmpeg -y -loglevel warning \
     -i "Final_Master [4K120 Lossless].mp4" \
     -map 0:v:0 -map 0:a:0 \
     -c:v copy \
     -c:a aac -b:a 320k -ar 44100 -ac 2 \
     -map_metadata 0 -movflags +faststart \
     "Final_Master [4K120 AAC].mp4"
   ```
2. **External AI Upscaler / Frame-Gen Intermediate (`[Native 4K30 Video-Only NoAudio]`)** — Clean pure video stream for NVIDIA / RIFE / Topaz super-frame workflows that reject FLAC or cover tracks:
   ```bash
   ffmpeg -y -loglevel warning \
     -i "Final_Master [Native 4K30 Lossless].mp4" \
     -map 0:v:0 -c:v copy -an -dn -sn -movflags +faststart \
     "Final_Master [Native 4K30 Video-Only NoAudio].mp4"
   ```
   When the user returns the frame-interpolated MP4, remux the original `source_master.flac` (`-c:v copy -c:a flac -compression_level 8`) and verify bit-exact PCM MD5 parity + generate the matching AAC share edition!

---

## 5. Mandatory 3-Stage QA Verification Gate (`scripts/verify_master.py`)

- **Stage A — Pre-Render Numbered Storyboard + Solo End-Credits Audit**: Inspect contact sheets + unified review poster (`stamp_storyboard.py --poster`) and solo full-res closing credits before rendering.
- **Stage B — Automated Technical Verification**:
  ```bash
  python scripts/verify_master.py \
    --video "Final_Master [4K120 Lossless].mp4" \
    --audio "source_master.flac" \
    --width 3840 --height 2160 --fps 120 --expect-level 60 \
    --extract-dir qa_frames --sample-times "18.2,55.92,93.8,171.6,190.2,210.5"
  ```
  Checks exact geometry, constant FPS (`30/1`, `60/1`, `120/1`, `300/1`), exact `level_idc` (`51`/`52`/`60`/`62`), BT.709 color tags, lossless audio codec (`flac`), **100% bit-exact decoded-PCM MD5 parity**, and cover stream status. (Pass `--video-only` to verify NoAudio intermediates.)
- **Stage C — Real Decoded 4K Frame Visual Inspection (Including Transition Edges!)**:
  - Always sample **at least 2 transition boundary timestamps** (e.g., mid-whip or mid-wipe between contrasting acts) alongside hero shots and end credits.
  - Visually inspect every extracted PNG at high resolution to confirm zero edge-bleed, zero encoder blocking, zero color washout, and zero clipped crowns/text.

---

## 6. Bespoke 4K Theatrical Cover Studio & Zero-Reencode Embedding

Never lazily extract a static standing-portrait frame as your final cover if it looks flat at thumbnail scale!

1. **Build a Lightweight `cover_studio` (`cover_studio.html` + `cover_studio.js`)**:
   - Reuse the MV's real WebGL2 world shaders (`gl3d`), 3/4-ink plates (`art`, `fx`), analytical 3D geometry, and `GLPostCompositor` to compose **3 genuinely distinct native 4K (`3840×2160`) theatrical cover concepts**:
     - *Concept A — Iconic Symbolic Thumbnail*: Zero standing figure; bold central metaphor (e.g., black hole + reaching hands + fate threads) legible even at `160×90` mobile thumbnail size.
     - *Concept B — Split-World Collector's Blu-ray Jacket*: Dramatic diagonal crystal rift colliding Act 1 serenity against Act 6 tragedy + brutalist asymmetric title lockup.
     - *Concept C — Emotional Narrative Exhibition Poster*: Story-driven dual-pane composition anchoring the song's defining emotional hook.
   - Keep cover spec badges FPS-agnostic (`NATIVE 4K · LOSSLESS FLAC`) so the same cover works cleanly across 4K60, 4K120, and 4K300 editions!
2. **High-Res Self-Audit & User Selection**:
   - Visually audit all 3 native 4K PNGs at high resolution (fix any subtitle overlap, pupil glint offset, shard weight, or framing margin before presenting!).
   - Stitch a labeled 3-panel comparison poster and let the user pick their favorite.
3. **Zero-Reencode Cover Embedding Across All MP4 Editions (`scripts/embed_cover.py`)**:
   - Copy the approved 4K PNG cleanly to the workspace root (handy for direct B站 / YouTube custom cover uploads).
   - Run `embed_cover.py --cover-image "<chosen_4k.png>"` on every MP4 edition (passing `--audio "source_master.flac"` for lossless masters). It encodes a universally compatible `1920×1080` **Baseline RGB JPEG (`subsampling=0, progressive=False, quality=95`)**, embeds it with `-c:v:0 copy -c:a copy -c:v:1 copy -disposition:v:1 attached_pic +faststart`, and verifies bit-exact audio MD5 before atomic replacement.

---

## 7. Workspace Hygiene & Windows PowerShell Safety

1. **Never delete build folders before Stage B, Stage C, and cover embedding pass 100%.**
2. Archive the clean, syntax-verified final source code (`src/`, `export/`, `tools/`, `assets/`, `index.html`, `package.json`) into a CRC-verified `.zip` (excluding `node_modules/`, browser profiles, `__pycache__/`, and scratch renders).
3. **Windows PowerShell Wildcard Trap (`-LiteralPath`)**: Filenames like `My MV [4K120 Lossless].mp4` contain square brackets `[...]`, which PowerShell treats as regex character classes! **Always** use `-LiteralPath` with `Get-Item`, `Test-Path`, `Copy-Item`, and `Remove-Item`.
4. Maintain an explicit **KEEP allow-list** (original source audio/lyrics/art + final verified MP4 editions + standalone 4K cover PNG + clean source `.zip`), delete all temporary directories (`wem_cover/`, scratch build folders, obsolete drafts), and print a final workspace directory listing confirming spotless delivery.
