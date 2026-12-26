---
name: cinema-code-mv
description: Cinema-grade direction, flexible medium routing (pure WebGL2/2.5D graphic cinema OR Blender 3D toon/watercolor hybrid), 10-style camera choreography, diegetic typography, 4-ink Risograph/SpriteFX compositing, bespoke 4K theatrical cover studio, and low-RAM GPU 4K30/4K60/4K120/4K300 lossless mastering pipeline for code-driven music videos (MVs). Use whenever creating, iterating, auditing, or mastering an original animated MV, kinetic lyric film, or audio-reactive generative film—especially when aiming for festival/Blu-ray aesthetic cohesion, zero AI-slop inertia, multi-round numbered storyboard review, and hardware-accelerated export on memory-constrained machines.
---

# Cinema-Grade Code-Driven MV Production (`cinema-code-mv` v3.0)

An agent-agnostic **director's bible and production architecture** for crafting theatrical, festival-grade music videos—whether pure WebGL2/Canvas2D graphic cinema or Blender 3D + 2.5D hybrid films—with bespoke camera grammar, diegetic typography, lossless audio mastering, and zero-readback GPU export up to **4K300 (`3840×2160 @ 300fps`)** on standard 16 GB RAM laptops.

> **Core Philosophy — Craft Over Templates**: Never treat this skill as a rigid checklist that makes every song look identical. Every law below protects **aesthetic cohesion, technical precision, and emotional impact**, while deliberately leaving palette, ink system, camera rhythm, typography layout, and visual metaphors free to grow organically from the song's own soul.

---

## Core Aesthetic Constitution (8 Non-Negotiable Laws)

1. **Song-First Medium Routing (Never Force One Tech Stack onto Every Song)**
   - Match the rendering route to the song's genre, spatial mood, and artistic grammar:
     - **Route A — Pure WebGL2 + 2.5D Graphic Cinema + 3/4-Ink Risograph/Cel**: Ideal for cybernetic, mathematical, avant-garde, hyper-rhythmic, stark graphic-editorial tracks (e.g., electronic/math-pop/Vocaloid conceptual MVs). **Do not** dilute crisp graphic-editorial worlds with clunky 3D meshes.
     - **Route B — Native Blender 3D (EEVEE Toon / Watercolor) + 2.5D Cutout Hybrid**: Ideal for lyrical, atmospheric, sweeping spatial-flythrough anime films where physical perspective corridors, camera rails, and parallax depth carry the emotion. Anchor native transparent-background 2.5D cutouts inside lit 3D worlds rather than exposing stiff procedural 3D mannequins.
   - Commit to **One World, One Material Language** per film. Never paste raw painterly album covers or mismatched photos flat onto a cel/graphic world—transform external art procedurally into 3D starlight point clouds, color-harmonized glass memory prisms, or traced vector blueprints.

2. **Bold First-Draft Ambition & Zero Flat-Color Laziness**
   - Never ship sparse, flat-backdrop V1 drafts hoping "minimalism" excuses emptiness. Even serene pauses need tactile living depth (micro-grain, faint parallax starfield, horizon haze, optical ticks, decaying signal line, or atmospheric lighting).
   - Active scenes require **≥ 3 depth layers**: GPU atmosphere/3D world, structural/architectural/typographic mid-layer, and integrated focal art or foreground parallax.

3. **Zero AI-Slop Inertia & Anti-Homogenization Law**
   - **Never let one visual trick become a lazy default across the entire film**:
     - Do **not** dump every lyric into the same bottom-center subtitle bar (use **diegetic scene-integrated typography** anchored to waves, orbits, architecture, blueprints, and glass).
     - Do **not** spam repetitive beat-shakes ("zoom-bounce on every kick"), uniform slow screen-wobble across every shot, or giant opaque black glitch slabs covering the screen.
     - For **repeating/counting sequences** (`1..6`, multilingual callouts, refrain loops), keep one unifying structural anchor while escalating composition, color temperature, typography geometry, and mechanical complexity on every step.

4. **Zero Hard-Chop Edges, Clipped Crowns, Sticker Seams, or Edge-Bleed**
   - Prioritize **native transparent-background (RGBA) character/prop cutouts** over full-frame opaque wallpapers so shaders, 3D geometry, and typography weave freely behind *and* in front of subjects. Reserve full-bleed 16:9 hero plates strictly for climaxes.
   - Never expose a straight horizontal torso chop, a shaved-off top hair crown, or a naked pasted-sticker outline. Route every raster plate through procedural **SpriteFX** (bottom dissolution, Ben-Day halftone, atmospheric rim wash, chromatic misregistration, code-in-shadow).
   - **Zero Edge-Bleed Law**: Always clear every offscreen render buffer before drawing, and apply exact **trigonometric geometric overscan** whenever a camera rotates or translates so previous frames or black borders never leak at screen edges.

5. **Intentional Multi-Style Camera Choreography**
   - Reject monotonous copy-paste wobble. Choreograph every shot from a **10-style cinema camera grammar** (`locked`, `glideIn`, `glideOut`, `pan`, `tilt`, `snapZoom`, distinct alternating `cleaveR`/`cleaveL`, restrained `pendulum`, `horizonRoll`, `whipSnap`)—or smooth analytical Bezier/Catmull-Rom spline rails in Blender 3D.
   - Cap entry-zoom and damp foreground parallax so heads, hands, and lyrics never get awkwardly cropped.

6. **True GPU Multi-Pass Compositing & Match-Cut Continuity**
   - Run a **3-Stage GPU Pipeline**: WebGL2 World Shader (`gl3d`) → Dual-Buffer Master 4K Canvas2D (`ctxA` + `ctxB`) → Real-Time WebGL2 Cinema Post-Compositor (`GLPostCompositor`) handling smooth cross-scene transitions (prism wipes, RGB lens shear, iris bloom, shatter cuts, VHS tears), subtle film halation, optical CA, and vignette.
   - Sculpt macro pacing (*Quiet → Build → Rupture → Breath → Catharsis*) and connect acts with geometric **match-cuts** (orbital ring → iris pupil, horizon beam → typographic rule, trajectory → architectural axis).

7. **Frame-Accurate Deterministic Audio Sync (Including 120/300 fps Sub-Frame Interpolation)**
   - Pre-extract deterministic 60 Hz DSP curves (`rms`, `bass`, `mid`, `high`, `vocal`, `onset`, `beat_pulse`, `chroma`, `wave64`) and parsed `.lrc` lyrics into JSON.
   - Drive every visual strictly as a pure function `renderFrame(t)` with **true sub-frame linear interpolation** between DSP samples so `120 fps` and `300 fps` masters stay silky smooth with zero 60 Hz micro-stutter.

8. **Ruthless Art Curation & Original Directorial Voice**
   - When using image generators (e.g., Nano Banana), lock a **master character reference sheet** and pass it on every pose generation/edit; diffusion models without visual references drift into generic "AI slop."
   - Audit every generated asset ruthlessly—reject tacky AI screaming faces, blown highlights, anatomy flaws, or style breaks and reroll/edit immediately. Learn craft and pacing from reference works, never clone their layouts or mascots.

---

## Seven-Phase Director-in-the-Loop Production Pipeline

Execute sequentially. Never jump straight from coding to a final 4K lossless master render.

### Phase 1: Musical, Lyrical & Conceptual Deep Dive
1. Probe workspace audio (`ffprobe`), inspect `.lrc` lyrics, and inspect/extract album artwork if present.
2. Research the song's backstory, thematic subtext, and **verified official track credits** (artist, album, year, composition, vocal/lyrics, cover illustrator).
3. Lock a **Flexible Creative Bible** with the user (or autonomously if authorized):
   - **Medium Route**: Route A (Pure WebGL2/2.5D Graphic Cinema) or Route B (Blender 3D Toon/Watercolor + 2.5D Hybrid).
   - **Act Arc & Emotional Temperature Map**: Quiet vs explosive contrast, palette/ink system (3-ink or 4-ink with dedicated narrative accent), typography hierarchy (display / editorial lyric / diegetic telemetry), and motif metaphors.
   - **Asset Strategy**: Native transparent RGBA cutouts first; exact list of poses/props and rare 16:9 hero splashes; strict character token consistency.

### Phase 2: Deterministic DSP & 3/4-Ink Asset Pipeline
1. Extract 60 Hz DSP curves & synced lyrics with [`scripts/extract_audio_features.py`](scripts/extract_audio_features.py):
   ```bash
   python scripts/extract_audio_features.py --audio "song.flac" --lrc "song.lrc" --out-dir data --fps 60
   ```
2. Process plates with [`scripts/separate_ink_plates.py`](scripts/separate_ink_plates.py):
   - Supports native transparent RGBA passthrough (`--mode alpha`), clean matting (`flat`, `fullbleed`, `darksky`), **3-ink or 4-ink separation** (`primary`, `dark`, `light`, optional dedicated `--accent-hue` plate such as crimson), 0 px bottom tight-crop, `flatBottom` flag, OpenCV 4K vector contour tracing, and 3D starlight point-cloud sampling.
   - Inspect every processed plate visually before wiring into scenes.

### Phase 3: Modular 3-Stage GPU Architecture (or Blender 3D Rail Pipeline)
- **Route A (Pure WebGL2 + Canvas2D + GLPost)**:
  - `src/engine/webgl3d.js`: Shared GPU fragment shader engine (`2560×1440` internal for 4K delivery) with diverse, mood-matched shader worlds (`u_mode`). See [references/webgl2-and-3d-cookbook.md](references/webgl2-and-3d-cookbook.md).
  - `src/engine/gl_post.js`: Real-time WebGL2 post-compositor supporting dual-canvas GPU transitions (`sceneA` → `sceneB`), film halation, radial CA, vignette, and CRT collapse.
  - `src/engine/cinema_rig.js`: 10-style bespoke camera choreography with exact trigonometric overscan protection. See [references/camera-and-blender-hybrid.md](references/camera-and-blender-hybrid.md).
  - `src/engine/geo3d.js` / `avant_garde.js` / `visceral_fx.js`: Analytical 3D/4D geometry, physical/mathematical structures, organic/visceral motifs.
  - `src/engine/spritefx.js`: Procedural 3/4-ink compositing, bottom dissolution, kinetic slicing, code-in-shadow, vector laser draw-on. See [references/aesthetic-and-compositing.md](references/aesthetic-and-compositing.md).
  - `src/engine/kinetic.js`: Proportional-kerned `drawArcLyric`, scene-anchored `drawDiegeticLyric`, and varied kinetic typography systems.
  - `src/scenes/act*.js`: Pure deterministic scene modules partitioned by musical act.
- **Route B (Blender 3D + 2.5D Hybrid)**:
  - Analytical spline camera rails, custom EEVEE toon/watercolor shader nodes, native RGBA 2.5D cards lit in 3D space, and clean Canvas2D/FFmpeg typography compositing. See [references/camera-and-blender-hybrid.md](references/camera-and-blender-hybrid.md).

### Phase 4: Numbered Storyboard Gate & First-Edition Preview Video (初版必渲，不逐次重渲)
**HARD GATE — Never launch the final 4K lossless master before storyboard + first-edition review and approval.**
1. Render 36–60 representative keyframes across every shot, transition midpoint, climax, and closing card into numbered contact sheets + a unified full-MV review poster (`--poster`) via [`scripts/stamp_storyboard.py`](scripts/stamp_storyboard.py).
2. **Ruthless Self-Inspection First**: Audit every cell at high resolution against the **20 Anti-Slop Checks** in [references/aesthetic-and-compositing.md](references/aesthetic-and-compositing.md). Fix every self-spotted flaw *before* showing the user.
3. **Agreed First-Edition Video Render**: Once initial visual direction and storyboard are agreed upon, render a fast full-length **First-Edition Preview** (e.g., `720p30` or `1080p30` with audio) so the user can evaluate real camera motion, transitions, and audio-visual rhythm alongside composition.
4. **Iterate on Storyboards, Not Full Renders**: Collect unified feedback on framing + motion, then iterate subsequent refinement rounds rapidly on numbered storyboard sheets (plus targeted 10–15 s transition clips if needed)—do **not** re-render the entire video on every minor round until final sign-off.

### Phase 5: Bespoke Editorial End-Credits & Solo 1080p/4K Audit
Reserve `3.0–4.5s` for closing credits matching the film's exact visual identity (symmetrical Swiss 2-column grid **or** asymmetric 3-zone editorial/code-manifest layout—never a stiff cookie-cutter box):
1. **Verified Original Track Credits**: Title, artist, album/year, composition, vocal/lyrics, artwork.
2. **Production & AI Attribution**: Platform/studio, exact **AI Model Name — Thinking Level**, visual/code architecture, and dynamic live format seal (`4K·60` / `4K·120` / `4K·300`, codec, lossless FLAC).
3. Render the closing frame solo, visually inspect plumb alignment, margins, contrast, and multi-state transition polish until spotless.

### Phase 6: Multi-FPS GPU Master Export, Multi-Edition Delivery & QA
1. **Low-RAM Zero-Readback GPU Export**: Stream Chromium WebCodecs hardware H.264 Annex-B NALs over a zero-alloc binary WebSocket directly to disk (`~140 MB` Node RSS), using the deterministic `encFps=30` MediaFoundation workaround scaled cleanly for **4K60, 4K120, or 4K300**, then remux zero-reencode with FFmpeg + exact ITU-T Table A-1 integer `level_idc` (`51` for 4K30, `52` for 4K60, `60` for 4K120, `62` for 4K300) + `-c:a flac -compression_level 8` + `+faststart`. See [references/render-and-qa-pipeline.md](references/render-and-qa-pipeline.md).
2. **Automated + Decoded-Frame Visual QA**: Run [`scripts/verify_master.py`](scripts/verify_master.py) to validate exact geometry, constant FPS, H.264 profile/level/BT.709, bit-exact decoded-PCM FLAC MD5 parity, AND extract 6–10 real decoded 4K frames directly from the final MP4 (explicitly including **transition boundaries** to prove zero edge-bleed!).
3. **Optional Companion Editions (Zero Video Re-Encode)**:
   - **Social / Mobile AAC Edition**: `-c:v copy -c:a aac -b:a 320k -movflags +faststart` for platforms (QQ / WeChat / mobile) that reject FLAC-in-MP4.
   - **Video-Only Intermediate** (`-c:v copy -an -dn -sn`): For external AI super-resolution / frame-interpolation tools (NVIDIA / RIFE / Topaz), ready to remux lossless FLAC afterward.

### Phase 7: Bespoke 4K Theatrical Cover Studio & Workspace Hygiene
1. **Never Settle for a Bland Standing-Portrait Frame as Cover**: Build a lightweight `cover_studio` reusing the MV's real WebGL2 shaders, 4-ink plates, 3D geometry, and `GLPostCompositor` to render **3 distinct native 4K (`3840×2160`) theatrical cover concepts** (e.g., Iconic Symbolic Thumbnail, Split-World Blu-ray Jacket, Emotional Narrative Poster). Self-audit all 3 at high resolution, stitch a 3-way comparison sheet for user selection, and save the chosen 4K PNG cleanly for B站/YouTube upload.
2. **Zero-Reencode Cover Embedding**: Embed the approved cover as a universally compatible `1920×1080` Baseline RGB JPEG (`attached_pic=1`) across ALL MP4 editions via [`scripts/embed_cover.py`](scripts/embed_cover.py), confirming bit-exact audio MD5 parity after every write.
3. **Clean Workspace Hygiene & Source Archiving**: Only after all QA and cover checks pass, archive the clean, syntax-verified source tree into a CRC-verified `.zip`, remove obsolete drafts and temporary render caches (always using PowerShell `-LiteralPath` for filenames with `[...]`), and leave only original inputs + verified final deliverables.

---

## Pre-Delivery Director's Audit Rubric (Target ≥ 92 / 100)

| Axis | Weight | Pass Criteria |
|---|---:|---|
| Stylistic Cohesion & Song-Matched Medium | 20 | Right engine for the song; unified material/ink world; curated zero-slop art |
| Edge, Crown, Seam & Overscan Cleanliness | 15 | Zero chop edges, clipped crowns, sticker seams, or camera transition edge-bleed |
| Camera Choreography & GPU Flow | 15 | Multi-style intentional camera grammar; GPU dual-pass transitions; quiet-vs-climax breathing |
| Diegetic Typography & Anti-Inertia Craft | 15 | Scene-integrated lyrics; progressive sequence variety; zero monotonous template spam |
| Visual Depth & Purposeful Showmanship | 15 | ≥3 depth layers; shaders/3D/visceral motifs anchored directly to lyrics |
| Bespoke Cover Art & Editorial Credits | 10 | Thumbnail-worthy bespoke 4K cover; tailored, plumb-aligned closing credits |
| Technical Master & Multi-Edition Integrity | 10 | Native 4K30/60/120/300, exact `level_idc`, BT.709, bit-exact FLAC MD5, decoded QA frames passed |

---

## Reference Library & Turnkey CLI Tools

| Need | File |
|---|---|
| Cross-agent install paths, prerequisites & benchmark prompt | [README.md](README.md) |
| 3/4-ink harmony, native alpha strategy, SpriteFX, diegetic lyrics, anti-slop 20-point checklist | [references/aesthetic-and-compositing.md](references/aesthetic-and-compositing.md) |
| 10-style camera choreography, trigonometric overscan law, progressive sequences & Blender 3D hybrid guide | [references/camera-and-blender-hybrid.md](references/camera-and-blender-hybrid.md) |
| 3-stage WebGL2 + GLPost shader architecture, 18-world GLSL cookbook & analytical 3D/4D geometry | [references/webgl2-and-3d-cookbook.md](references/webgl2-and-3d-cookbook.md) |
| Low-RAM GPU 4K30/60/120/300 WebCodecs pipeline, `level_idc` fix, multi-edition delivery, cover studio & QA | [references/render-and-qa-pipeline.md](references/render-and-qa-pipeline.md) |
| Deterministic 60 Hz audio DSP + `.lrc` lyric JSON extractor CLI | [`scripts/extract_audio_features.py`](scripts/extract_audio_features.py) |
| 3/4-ink plate separator, native RGBA alpha mode, vector tracer & 3D point-cloud CLI | [`scripts/separate_ink_plates.py`](scripts/separate_ink_plates.py) |
| Numbered storyboard contact-sheet stamper & unified review poster CLI | [`scripts/stamp_storyboard.py`](scripts/stamp_storyboard.py) |
| Multi-FPS 4K master probe, exact `level_idc`, video-only check, bit-exact MD5 & decoded-frame QA CLI | [`scripts/verify_master.py`](scripts/verify_master.py) |
| Zero-reencode MP4 Baseline JPEG cover art embedder (`attached_pic`) + MD5 verifier CLI | [`scripts/embed_cover.py`](scripts/embed_cover.py) |
