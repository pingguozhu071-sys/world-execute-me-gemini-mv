# Bespoke Camera Choreography, Zero-Bleed Overscan & Blender 3D Hybrid Guide (v3.0)

Master manual for **motion feel**—covering the 10-style 2.5D cinema camera rig, exact trigonometric overscan geometry (killing edge-bleed permanently), and Route B (**Native Blender 3D Toon/Watercolor + 2.5D Cutout Hybrid**) production craft.

---

## 1. Kill Monotonous Wobble & Kick-Zoom Spam (10-Style Cinema Camera Grammar)

Nothing cheapens a code-driven MV faster than slapping the same slow sinusoidal wobble (`drift`) or repetitive bass-kick zoom bounce ("梆梆梆") onto every shot. Motion must **serve the phrasing of the song**, alternating stillness, glides, cleaves, and deliberate inertia.

Build a central `cinema_rig.js` where **`drift` defaults strictly to `0.0`** and every shot explicitly selects a camera style suited to its lyric and musical beat:

| Style | Motion Profile | Ideal Musical / Narrative Role |
|---|---|---|
| `locked` | Zero camera sway (`scale=1, rot=0, tx=0, ty=0`); only micro-element motion inside the frame | Stark tension, surgical mathematical clarity, quiet tragic stillness, end credits |
| `glideIn` | Smooth monotonic push-in (`easeOutCubic`, subtle `+4%..+8%` zoom) | Drawing the viewer gently into a confession, memory, or rising pre-chorus |
| `glideOut` | Smooth monotonic pull-back revealing architectural scale | Revealing a larger cosmos, liberation, bitter emotional distance |
| `panR` / `panL` | Clean lateral tracking dolly along X with damped depth parallax | Panorama reveals, chronological epoch progression, side-profile contemplation |
| `tiltUp` / `tiltDown` | Vertical crane reveal along Y | Ascending to the sky, sinking underwater, architectural monumentality |
| `snapZoom` | Single crisp fast-attack / exponential-decay downbeat punch (fired **once** on entry, never bouncing repeatedly!) | Chorus downbeat arrival, sudden realization, dramatic title smash |
| `cleaveR` / `cleaveL` | Escalating asymmetric slash-roll + lateral impulse with **distinct amplitude per paired cut** | Rapid alternating paired lyrics (e.g., cut/slice motifs—make the second cut meaningfully stronger and opposite in angle, never identical twins!) |
| `pendulum` | Ultra-restrained hypnotic arc (`≤ 1.2°`, slow phase) | Dreamy lullaby verses, ticking clockwork, suspended zero-G hypnosis |
| `horizonRoll` | Slow continuous Dutch tilt (`2°–5°`) paired with subtle drift | Disorientation, breaking gravity, reality distortion |
| `whipSnapL` / `whipSnapR` | High-velocity horizontal whip into or out of a GPU match-cut boundary | Energetic transitions between tightly linked rapid cuts |

### Strict Anti-Crop & Parallax Damping Rules
1. **Cap `entryZoom`**: Keep camera entry zoom strictly modest (`≤ 1.06` on portrait shots) so hair crowns, shoulders, and top/bottom typography never get pushed off-screen.
2. **Damp Foreground Parallax**: When using layered depth (`withParallax(ctx, cam, depth)`), apply higher shift to far backgrounds (`depth ≈ 0.25–0.40`) and sharply damped shift (`depth ≤ 0.12`) to foreground portraits and lyrics—eliminating erratic "floating sticker" drift and framing cuts.
3. **Never Multiply Wobble on Top of Wobble**: If a character sprite already has breathing scale or kinetic slicing, keep the shot camera `locked` or `glideIn` so the viewer's eyes have a stable anchor.

---

## 2. Exact Trigonometric Geometric Overscan Law (Zero Edge-Bleed Forever)

When a scene renders a `1920×1080` logical backdrop (such as an offscreen WebGL2 shader canvas) inside a rotated (`θ`) or translated (`tx, ty`) camera transform, the corners of the rotated rectangle pull inward—exposing either black triangles OR **stale pixels left behind from the previous scene** during a cross-transition!

Enforce BOTH of these structural invariants in every render engine:

### Invariant A — Mandatory Full-Frame Pre-Pass Clear
At the very top of `renderScenePass(ctx, ...)`—**BEFORE** applying any camera transform or calling any scene—explicitly clear and base-fill the full logical canvas:
```js
ctx.setTransform(1, 0, 0, 1, 0, 0);
ctx.clearRect(0, 0, TARGET_W, TARGET_H);
ctx.scale(TARGET_W / 1920, TARGET_H / 1080);
ctx.fillStyle = '#04050B';
ctx.fillRect(0, 0, 1920, 1080);
```
Never assume `ctx.drawImage(glCanvas, 0, 0, 1920, 1080)` inside a camera rig will cover all four corners!

### Invariant B — Exact Minimum Backdrop Overscan (`minBgScale`)
Inside `withParallax` / `withCamera`, whenever drawing full-frame backgrounds (`isBackdrop = true`) with rotation `rot` (radians) and effective translation `(ox, oy)` inside logical `W = 1920, H = 1080`, enforce:
```js
const absSin = Math.abs(Math.sin(rot));
const absCos = Math.abs(Math.cos(rot));
const reqX = absCos + (1080 / 1920) * absSin + (2 * Math.abs(ox)) / 1920;
const reqY = absCos + (1920 / 1080) * absSin + (2 * Math.abs(oy)) / 1080;
const minBgScale = Math.max(1.0, reqX, reqY) + 0.015;
const safeScale = Math.max(effectiveScale, minBgScale);
```
This mathematically guarantees that every pixel of all four viewport corners stays 100% covered at every frame and every transition angle—**zero edge-bleed, zero guesswork magic numbers, zero excessive crop on calm shots!**

---

## 3. Route B: Native Blender 3D (Toon / Watercolor) + 2.5D Cutout Hybrid

### When to Choose Route B (and When NOT To)
- **Choose Route B** when the song is lyrical, atmospheric, cinematic-anime, or driven by sweeping spatial flythroughs (opening a doorway into blooming sakura corridors, climbing sunlit steps toward the sky, gliding across reflective water or floating lantern streets).
- **NEVER force Blender 3D** onto stark 2D graphic-editorial / code-math / Risograph MVs (like `world.execute(me);`)—mixing blocky 3D architecture into crisp 2D graphic design breaks stylistic unity instantly. Stay in Route A (WebGL2 + 2.5D analytical geometry) for those tracks!

### Five Core Craft Laws for Blender 3D MVs (EEVEE Next / Headless Python)

1. **Analytical Spline Camera Rails & Ribbons (Zero Jitter!)**
   - Drive both the camera location AND its look-at target (or `Track To` empty) along continuous **analytical Bezier / Catmull-Rom splines** parameterized smoothly by normalized shot progress `u ∈ [0, 1]`.
   - **CRITICAL LESSON**: Never attach high-frequency unsmoothed random/audio noise directly to glowing light-ribbon paths or camera rotation—it creates ugly trembling strobing in motion! Let light ribbons sweep smoothly along the **same guiding spline flow** as the camera, pulsing gently in emission thickness/brightness rather than shaking in XYZ space.
   - Keep beat-linked camera FOV pulses subtle and musical (gentle breathing `±0.5–1.2 mm` on tender ballads—never violent "梆梆梆" pumping!).

2. **True 3-Render-2 (Cel / Watercolor) Shader Craft — Rich Yet Painterly**
   - Avoid default shiny plastic PBR Principled BSDF materials AND avoid overly flat unlit cartoon colors.
   - Build a balanced **3-Render-2 Watercolor/Cel Node Group**:
     - `Diffuse BSDF` → `Shader to RGB` → soft multi-stop `ColorRamp` (2–3 harmonious shadow-to-lit watercolor stops tinted toward the album cover's sky/shadow hue, never muddy black shadows!).
     - Layer subtle procedural paper/brush bump texture (`Noise Texture` high detail, tiny factor) + `Layer Weight (Fresnel)` luminous rim backlight + soft volumetric mist / EEVEE Bloom & Glare so every frame feels hand-painted yet physically volumetric.
   - **Botanical & Terrain Quality Guardrail**: Never model flanking hills/flowerbeds as bare smooth dome spheres ("steamed buns / 馒头"!)—break silhouettes with terraced stone borders, layered branching blossom canopies, varied petal clusters, stepped elevation noise, and atmospheric haze. Always verify near-camera foreground rocks/rails for zero clipping/interpenetration (`穿模`)!

3. **Native Transparent 2.5D Cutout Figures Inside 3D Space (Kill Stiff Mannequins!)**
   - Procedural 3D anime characters built from raw primitives look uncanny and break immersion up close.
   - Instead, generate or extract a **native transparent-background (RGBA) 2.5D anime cutout** (matching the album cover's exact art style, e.g., a girl's back silhouette holding a parasol) using reference-guided image generation (`Nano Banana` native alpha).
   - Mount the cutout as a high-res transparent plane anchored physically in the 3D scene with **world-matched lighting** (soft translucent/emission mix so it's never a dead pitch-black cutout AND never a glowing pasted sticker!), warm backlit rim edge, subtle depth-of-field / mist integration, and natural camera distance so it blends seamlessly like a Makoto Shinkai anime film!

4. **Bookend Continuity & Cohesive Ending**
   - Never end a lush 3D anime film by cutting abruptly to a flat, bare cartoon card that clashes with the preceding 3D world.
   - Build a **bookend spatial echo** (returning to the iconic opening doorway, stairway, or album-cover vista bathed in richer drifting petals and golden-cerulean dawn light), letting the camera settle serenely right into that living 3D painting while editorial credits fade gently into clean sky negative space!

5. **Native 4K30 Render + Optional AI 2× Frame-Gen Delivery Pipeline**
   - On a single laptop GPU (e.g., RTX 5060 / 4070 Laptop), native **4K30 (`3840×2160 @ 30fps`)** via EEVEE Next GPU renders cleanly in reasonable time while preserving razor-sharp 4K painterly foliage and zero upscaling blur.
   - Always render clean **scene-integrated typography** (varied spatial placement respecting negative space—never dumping every line mechanically at the bottom edge!).
   - When the user wants external 2× super-frame interpolation (`4K30 → 4K60` via NVIDIA / RIFE / Topaz), export a clean **Video-Only NoAudio Intermediate** (`-c:v copy -an -dn -sn`, zero cover stream) since many GPU upscalers reject FLAC-in-MP4, then remux the original bit-exact FLAC master + Social AAC edition right back onto the interpolated output!
