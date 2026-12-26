# Aesthetic Direction, 4-Ink Compositing & Diegetic Typography Bible (v3.0)

Design laws, anti-inertia principles, and concrete procedural compositing techniques that elevate code-driven MVs into cohesive, festival-grade graphic cinema—without trapping every song inside a rigid formula.

---

## 1. Flexible Ink & Material Architecture (3-Ink & 4-Ink Risograph/Cel)

Choose the material palette that belongs to the song's emotional soul (stark monochrome + cobalt, sumi-e ink + vermilion, deep indigo + champagne gold, botanical watercolor). For graphic-editorial MVs, separating illustrations into **3 or 4 pure ink plates** unlocks dramatic real-time visual control:

- **Plate 1 — Primary Pigment** (e.g., cobalt sapphire, emerald, indigo): dynamically re-tintable per act (serene ice-blue in calm verses, ultraviolet/magenta in rupture, pale silver in solitude).
- **Plate 2 — Deep Ink / Linework** (obsidian `#070A14` or charcoal): anchors razor-sharp 4K silhouettes and doubles as an alpha mask for **code-in-shadow** procedural fills.
- **Plate 3 — Paper / Highlight Ivory** (`#FAF6EE`): preserves luminous skin, eyes, and rim highlights; offset by `(dx, dy)` on drum impacts for tactile Risograph misregistration overprint.
- **Plate 4 — Dedicated Narrative Accent (Optional 4-Ink Upgrade, e.g., Crimson `#E60039`)**: When an illustration carries a pivotal narrative color (crimson threads of fate `赤い糸`, spilled blood-ink, glowing heart, ribbon), isolate it as a 4th independent plate (`--accent-hue red`) so it stays piercingly vivid while Plate 1 re-tints freely—never muddied into gray or washed out by global tinting!

### Native Transparent-Background Priority & Ruthless AI-Art Curation
1. **Transparent Cutouts First, Full-Bleed Plates Sparingly**:
   - Prioritize **native transparent-background (RGBA) cutouts** (such as Nano Banana's native transparent generation) for characters, reaching hands, props, and emblems so WebGL2 shaders, 3D geometry, particles, and typography can weave freely *behind and in front of* the subject.
   - Reserve full-frame 16:9 plates strictly for rare hero/climax splashes—**never** slip into the inertia of generating full-screen opaque wallpapers for every shot.
2. **Reference-Locked Generation (Kill Diffusion Drift)**:
   - Diffusion/DiT models without a visual anchor drift into generic "AI slop" (changing hair, plastic 3D-ish shading, inconsistent proportions).
   - Always pass your locked **master character reference sheet** (or album cover cutout when extracting a motif) into every new pose generation or edit prompt.
3. **Zero Tolerance for Tacky AI Artifacts**:
   - Audit every generated plate ruthlessly at high resolution. If a face looks "AI-tacky" (exaggerated screaming mouth, distorted fingers, blown-out white hair patches, mismatched rendering style), **reject and reroll/edit immediately**—never try to salvage weak art by burying it under heavy blur or glitch noise.
4. **Preserve Authentic Artwork Integrity**:
   - Avoid awkward mid-torso chops wherever possible—prefer full-body zero-G/curled poses, hand/eye macro plates, or intentional 16:9 edge-anchored close-ups.

---

## 2. Style Harmony Law ("One World" Integration of External Artwork)

Raw painterly album covers or photographs clash harshly against crisp 3/4-ink cel art when pasted full-screen as flat backdrops. Transform external artwork into **diegetic memory material inside the MV's own language**:

1. **Importance-Weighted 3D Starlight Point Cloud** (`separate_ink_plates.py --pointcloud-image`):
   - Sample 1,500–2,000 deterministic points weighted by `alpha * (0.25 + 1.35 * luma^1.5 + 1.8 * canny_edge)`.
   - Project in 3D (`rotY`, `tiltX`, radial vortex) so the album motif materializes out of starlight and dissolves back into constellations.
   - **Guardrail**: Leave a clean breathing radius around foreground faces so star specks frame silhouettes rather than speckling awkwardly across cheeks and eyes.
2. **Color-Harmonized Memory Prism / Inlaid Jewel**:
   - Mount the artwork inside a faceted crystal diamond, hexagonal viewfinder, or orbiting glass shard with subtle `'color'`/`'screen'` palette harmonization and crisp specular rim.
3. **4K OpenCV Vector Blueprint** (`--trace-vectors`):
   - Stroke traced contours with animated `setLineDash` draw-on progress and faint additive bloom for system initialization, memory reconstruction, or ghostly cosmic overlays.

---

## 3. Zero-Sticker-Seam Procedural SpriteFX Toolkit

Never drop a character with a naked `ctx.drawImage(sprite, x, y)` onto a GPU shader backdrop. Route every plate through an offscreen compositor (`SpriteFX.drawIntegrated`):

### A. Bottom-Edge Dissolution (Eliminates Horizontal Chop Seams Forever)
Apply `destination-out` compositing over the bottom `18% – 30%` (`dissolveFrac`) of any non-full-bleed sprite (`flatBottom === true`):
- **`scanlines`**: Japanese editorial graphic taper—horizontal cutout bars grow smoothly from `0%` to `100%` of stripe pitch plus soft bottom feather.
- **`gradient`**: Smooth atmospheric mist fade—ideal for nocturnal skies, water, and cosmic floats.
- **`dither` / `halftone`**: Organic dot-screen dissolution into paper grain—ideal for bright editorial acts.
- **`none`**: Strictly for full-bleed edge-anchored shots or full-body poses whose edges never expose a straight horizontal cut.

### B. Surface Materiality & World Coupling
- **Ben-Day Halftone (`source-atop`)**: Stamp a subtle 45° dot screen inside sprite alpha (`0.20–0.36`) so foreground art shares the same tactile grain as the background.
- **Atmospheric Rim Wash (`source-atop`)**: Apply a directional gradient tinted by the active shader's dominant light (`0.15–0.30` alpha) so the character absorbs the scene's illumination.
- **Chromatic Ink Misregistration**: Draw a 3–8 px offset shadow pass of the primary plate in crimson/cyan on transient impacts.
- **Code-in-Shadow Fill**: Clip scrolling monospace source code strictly inside Plate 2 (`dark`) regions so hair shadows and uniforms carry subtle computational life (ensure highlights stay clean—never overexpose hair into flat white blobs!).

### C. Procedural Character Transformations (Beyond Static Slides)
- **Optical Horizontal Kinetic Slicing**: Slice the sprite into 10–32 horizontal bands displaced by subtle beat-synced waves (`sliceBands`, `sliceAmp` kept crisp and readable—never mangling eyebrows/eyes!).
- **Chromatic Silhouette Echoes**: Step 2–3 trailing monochrome silhouettes behind kinetic motion.
- **Optical Prism Blades (NOT Clumsy Crown Voronoi Shards)**: When splitting a portrait dramatically, use razor-sharp diagonal prism blades with specular rims—**never** drop dark opaque Voronoi shards directly on top of a character's forehead/crown (which reads like awkward black headgear!).
- **3D Glass Shard Explosion**: Fracture masks into 60–140 tumbling 3D perspective triangles catching cyan/crimson specular light.

---

## 4. Diegetic Typography, Progressive Sequences & Bespoke Credits

### A. Break Subtitle-Box Inertia — Diegetic Scene-Integrated Lyrics
Dumping every line into the same bottom-center translucent bar makes even a gorgeous MV look like a generic lyric template. Integrate lyrics **into the physical geometry of each shot**:

1. **Proportional-Kerned Curved Arc Text (`drawArcLyric`)**:
   - Place lyrics directly along sine waves, orbital rings, astrolabe tracks, and parabolic escape trajectories.
   - **CRITICAL KERNING RULE**: Advance angular position by **exact measured glyph width** (`ctx.measureText(ch).width / radius`) rather than uniform fixed angle per character—otherwise `i`/`l` drift apart and `W`/`M` collide!
2. **Scene-Anchored Diegetic Lyrics (`drawDiegeticLyric`)**:
   - Pin lyrics to tangent cursors (`DRAG_TANGENT` placed cleanly *below* the sine wave), oscilloscope baselines, architectural headers, EKG trace rails, CRT monitor lines, or glass reflection strips.
   - Vary typography staging per act: quiet poetic serif floating in negative space → mathematical blueprint captions → slanted editorial bands → visceral crimson impact drops → fractured broadcast subtitles.
3. **Clearance & Contrast Guardrails**:
   - Maintain `≥ 40–60 px` clearance (in 1080p logical coordinates) from eyes, hair crowns, and focal symbols.
   - Whenever background micro-code or particles cross a hero title/lyric, apply a soft feathered dark cinema scrim (`0.78–0.90` alpha) or clip background debris out of the title strip so legibility stays 100% razor-sharp even on mobile screens.

### B. Progressive Escalation for Repeating / Counting Sequences
When a song counts (`1..6`, multilingual refrains, escalating lists), **never stamp the same identical template 6 times**:
- Keep one recognizable unifying thread (e.g., consistent portrait hero framing or escalating stage motif) so the sequence feels cohesive.
- Evolve **every single step** across 4 axes: (1) unique spatial layout/number placement, (2) distinct shader/SpriteFX treatment, (3) shifting color temperature/ignition energy (`cold boot → warm surge → crimson overload`), and (4) mechanical buildup toward the launch/drop—never flat repetition!

### C. Bespoke Editorial End-Credits (Never Stiff Cookie-Cutter Boxes)
Design closing credits that belong uniquely to the film's aesthetic (3.0–4.5 s serene hold):
- **Option 1 — Symmetrical Swiss 2-Column Plumb Grid**: Centered upper focal emblem, optically centered hero title, vertical center spine, fixed-X tabular columns with straight vertical `·` dots (`01 // ORIGINAL TRACK CREDITS` vs `02 // MV DIRECTION & SYNTHESIS`), bottom technical colophon.
- **Option 2 — Asymmetric 3-Zone Editorial / Code-Manifest**: Dramatic left-aligned typographic monument + crisp metadata manifesto + right-aligned architectural spec seal dynamically reflecting the actual rendered spec (`4K·60`, `4K·120`, `4K·300`, `FLAC`).
- **Authentic Multi-State Transitions (e.g., Broadcast CRT Flicker)**: If closing through an old-TV/signal-loss sequence, vary signal states organically (cobalt scan flicker → red/blue crosstalk tear → static snow pulse → crisp collapse) rather than monotone single-color flashing.
- Always render the end-credits frame solo at full resolution and visually inspect every margin, dot alignment, and contrast ratio before final export.

---

## 5. Twenty Anti-Slop Failure Modes (Mandatory Pre-Handoff Self-Audit)

| # | Failure Mode | Required Fix |
|---|---|---|
| 1 | Naked horizontal waist/chest chop floating mid-frame | Enable `bottomDissolve: 'scanlines' \| 'gradient'` or use full-body / edge-anchored cutout |
| 2 | Flat single-color void behind a character | Layer GPU shader atmosphere + architectural/3D depth + rim light + subtle grain |
| 3 | Full-frame opaque AI wallpaper inertia on every shot | Switch to native transparent RGBA cutouts layered freely inside WebGL2 / 3D scenes |
| 4 | Raw painterly album art pasted full-screen over cel art | Convert into 3D starlight point cloud, inlaid glass prism, or traced vector blueprint |
| 5 | Repetitive bottom-center subtitle box across the whole MV | Replace with diegetic lyrics (`drawArcLyric`, scene-anchored labels, varied editorial layouts) |
| 6 | Monotonous camera wobble or kick-drum zoom bounce ("梆梆梆") on every shot | Switch to 10-style bespoke camera choreography (`drift = 0` default); reserve punch zooms for true drops |
| 7 | Oversized camera sway/zoom cropping heads or lyrics | Cap `entryZoom`, damp foreground parallax, and lock clean safe margins |
| 8 | Previous-frame pixels or black edge slivers leaking during rotated transitions | Clear `ctxA`/`ctxB` explicitly before every pass + apply exact trigonometric `minBgScale` overscan |
| 9 | Giant opaque black glitch blocks suffocating the image | Keep glitch accents razor-thin, multi-state, and proportional—never cover 40% of the frame in black bricks |
| 10 | Clumsy Voronoi/dark shards landing directly on a character's forehead/crown | Replace with clean diagonal optical prism blades or mask-aware framing outside the head silhouette |
| 11 | Shaved-off flat top hair crown or flat side hair edge exposed inside viewport | Keep edge-anchored `>= 100%` OR pad headroom/sides and reconstruct tangent-continuous hair curves |
| 12 | Tacky AI-generated screaming faces or blown-out white overexposed hair | Reject and reference-reroll with locked character sheet immediately; never mask bad art with filters |
| 13 | Counting/repeating sequence (`1..6`) reusing one identical layout | Keep a unifying anchor while uniquely evolving layout, FX, and energy step-by-step |
| 14 | Fixed-angle arc text making narrow letters gappy and wide letters overlap | Advance angle strictly by proportional glyph width (`measureText(ch).width / r`) |
| 15 | Off-center radial zoom / star glint missing the actual pupil | Calibrate exact normalized `[0..1]` focal coordinates (`cx + (nx - 0.5) * heroW`) |
| 16 | Clumsy 3D Blender geometry forced into a crisp 2D graphic-editorial MV | Respect Medium Routing: use pure WebGL2/2.5D for graphic MVs; reserve Blender 3D for lyrical spatial films |
| 17 | Flat mound-like ground blobs, stone clipping, or jittery light ribbons in Blender 3D | Sculpt organic terrain + collision-check near-camera props + smooth analytical Bezier spline rails |
| 18 | Non-stop 100% clutter with zero quiet breathing room | Carve out serene negative-space / letterbox bridges so choruses hit with double physical weight |
| 19 | Zig-zagging metadata dots or cookie-cutter end-credits text | Lock fixed-X columns or asymmetric 3-zone grid + dynamic live spec seal + solo full-res audit |
| 20 | Boring standing-portrait frame lazily extracted as MP4 cover | Design 3 bespoke 4K theatrical cover concepts via Cover Studio, self-audit, and let user choose |
