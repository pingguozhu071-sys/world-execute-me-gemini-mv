# 3-Stage WebGL2 Shaders, GLPost & Analytical 3D Geometry Cookbook (v3.0)

Architectural blueprint for combining real-time GPU fragment shaders (`WebGL2`), razor-sharp 4K analytical 3D line/surface rendering (`Canvas2D` dual buffers), and a real-time **WebGL2 Cinema Post-Compositor (`GLPostCompositor`)** so every frame achieves both theatrical atmospheric depth and print-grade vector precision—even at **4K120 and 4K300**.

---

## 1. The 3-Stage GPU-Accelerated Hybrid Architecture

Upgrading from a basic 2-stage pipeline to a **3-Stage GPU Pipeline** unlocks true GPU cross-scene transitions, optical film halation, and zero-artifact composition:

1. **Stage 1 — Offscreen WebGL2 World Shader Engine (`gl3d`, `2560×1440` for 4K delivery)**
   - Runs a unified shader program (or modular shader registry) with standardized uniforms:
     - `u_time`, `u_res`, `u_mode` (16–20 distinct GLSL worlds), `u_bass`, `u_beat`, `u_intensity`, `u_param1`, `u_param2`, `u_bg`, `u_accent`, `u_accent2`.
   - `2560×1440` internal resolution gives silky 4K detail (zero blocky gradients, star halos, or lensing rings) while maintaining low VRAM footprint and blazing frame rates on laptop GPUs.
2. **Stage 2 — Dual-Buffer Master 4K Canvas2D Precision Stage (`ctxA` + `ctxB`, `3840×2160` physical / `1920×1080` logical)**
   - Draws analytical 3D/4D wireframes, SpriteFX 3/4-ink plates, visceral organic branching, vector blueprints, diegetic typography, and HUD telemetry at **native 4K vector crispness**.
   - **Dual Buffers Enable Real GPU Transitions**: During a transition window (`transProg ∈ (0, 1)`), render outgoing shot into `sceneA` and incoming shot into `sceneB` (always executing an explicit full-frame `clearRect` + solid base fill at the start of every `renderScenePass` to prevent edge-bleed!).
3. **Stage 3 — Real-Time WebGL2 Cinema Post-Compositor (`GLPostCompositor`)**
   - Uploads `sceneA` (and `sceneB` during transitions) as GPU textures and performs final-pass grading & transitions in a single fragment pass:
     - **True GPU Cross-Scene Transitions (`transType`)**: prismatic chromatic wipe, RGB directional lens shear, radial iris bloom, spacetime gravity warp, crystal shard split, VHS scanline tear, CRT phosphor collapse.
     - **Tactile Cinema Finishing**: subtle warm/cool film halation (`bloom`), optical radial chromatic aberration (`ca` strongest near corners, clean in center), visceral pulse tint (`crimsonPulse`), soft film grain, and breathing cinema vignette.

### True Sub-Frame Linear DSP Interpolation (Mandatory for 120 fps & 300 fps!)
When rendering `120 fps` or `300 fps` from a 60 Hz pre-extracted `audio.json`, **never** index with `Math.floor(t * 60)`—that quantizes audio-reactive shaders and curves into visible 60 Hz steps! Always compute fractional index `f = t * 60`, `i0 = Math.floor(f)`, `i1 = Math.min(len - 1, i0 + 1)`, `frac = f - i0`, and linearly interpolate every scalar (`rms`, `bass`, `mid`, `high`, `vocal`, `onset`, `beat_pulse`) and waveform/chroma bin (`a[i0] + (a[i1] - a[i0]) * frac`).

---

## 2. Archetypal GPU Fragment Shader Worlds (`u_mode` Library)

Build a rich vocabulary of shader worlds tuned to distinct emotional temperatures—never recycle one nebula with swapped colors across an entire MV:

| World Archetype | Visual Mechanics (GLSL) | Ideal Musical / Narrative Role |
|---|---|---|
| **Deep Starfield & Nebula Ribbon** | Multi-octave domain-warped FBM aurora + parallax hash starfield with diffraction spikes | Calm intros, zero-G floating, reflective verses |
| **Gargantua Kerr Black Hole** | Schwarzschild gravitational lensing (`r_bend = rs / r`), Doppler-shifted relativistic accretion disk, razor Einstein photon crescent | Catastrophic climax, singularity, intense solo |
| **Atmospheric Solar Eclipse** | Ray-cast lunar occultation disc, turbulent solar corona filaments, diamond-ring & Bailey's Beads flares, twilight gradient | Day-to-night transitions, cosmic longing, time passage |
| **Hyperbolic Crystal Kaleidoscope** | Polar fold symmetry, smooth logarithmic tunnel depth, **strictly 2–3 jewel harmonics** (zero rainbow confetti) | Trance drops, hypnotic arpeggios, surreal shifts |
| **Chladni Standing-Wave Cymatics** | Exact 2D nodal equation `cos(nπx)cos(mπy) - cos(mπx)cos(nπy)` modulated by `u_bass` | Acoustic/frequency lyrics, resonance, vibration motifs |
| **Refractive Glass Caustics** | Dual-layer Voronoi/interference refractive caustic webs with RGB phase dispersion | Trapped behind glass, underwater isolation, crystalline tension |
| **Viscous Arterial Fluid Ink** | Layered domain-warped dark crimson/obsidian fluid advection with glossy specular ridges | Heartbreak, binding obsession, visceral climax |
| **Shinkai Dawn Sky & Cumulus** | Rayleigh/Mie atmospheric sky gradient, volumetric rim-lit cumulus silhouettes, radial god-rays, drifting dust motes | Freedom, catharsis, sunrise finale |
| **Warped 3D Spacetime Potential Well** | Polar grid projected onto an inverse-radius funnel `z = -k / (r + eps)` with pulsing orbital rings & hyperbolic escape wake | Escape velocity, severed orbits, fate & gravity |
| **Cathedral Rose Window & God-Rays** | Radial stained-glass tracery with volumetric radial light shafts pulsing subtly on downbeats | Transcendent chorus, divinity/sanctuary motifs |
| **Recursive Droste Corridor** | Raymarched infinite rectangular portals with subtle roll and depth fog | Endless loops, recursion, system boot dive |
| **Multi-State Broadcast CRT Collapse** | Organic 3-state analog interference (cobalt scan flicker → red/blue crosstalk tear → static pulse) collapsing to a razor horizontal phosphor line & lone star | Final termination, power-down, segue into editorial credits |

### GLSL Cleanliness Rules
- Inject tiny screen-space triangular dither (`(hash(gl_FragCoord.xy) - 0.5) / 255.0`) at the end of every dark gradient fragment shader to prevent 8-bit H.264 banding in 4K night skies.
- Apply gentle Reinhard/ACES filmic tonemapping (`col = col / (1.0 + col)`) so specular bloom never clips into flat neon blotches.

---

## 3. Analytical 3D/4D Geometry & Procedural FX Modules (`Canvas2D`)

Crisp 4K analytical strokes paired over lush WebGL2 atmospheres deliver unmistakable graphic-cinema authority:

1. **Core Perspective Engine**: Right-handed Euler/axis rotation (`rx, ry, rz`), perspective `k = fov / (fov + z)`, back-to-front depth sorting, and smooth depth-based opacity/line-width attenuation.
2. **Signature Analytical & Organic Modules**:
   - **Tilted Antikythera Astrolabe & 3D Watchmaker Gears (`geo3d.js` / `hyper_code_fx.js`)**: Nested inclined orbital rings with degree ticks, meshing interlocking gear teeth, orbiting stars, and dashed sighting tangents.
   - **4D Rotating Tesseract (`R⁴ → R³ → R²`)**: 16 vertices, 32 edges rotated in `XW`/`YW` hyperplanes for dimensional/mathematical motifs.
   - **Volumetric Multi-Shell 3D Implicit Heart Manifold + Tight 3D Binding Cords (`赤い糸`)**: 9–13 concentric parametric shells wrapped tightly around the 3D curvature with back-face depth-cued crimson silk cords and a taut bow-knot tethering straight across glass cracks toward the character's fingers!
   - **3D Orbital N-Body Field & Optical Prism Caustic Rings (`avant_garde.js`)**: Gravitational particle trajectories, Hilbert space-filling memory grids, Ikeda high-contrast binary test bars, and chromatic dispersion rings.
   - **Visceral Organic FX (`visceral_fx.js`)**: Analytical anatomical heart ribcage opening on beat, recursive arterial vascular trees growing organically from fracture points, live cardiac EKG blades transitioning to flatline, and controlled directional crimson ink splatters (avoiding face center via `avoidCenterR`).
   - **3D Perspective Architectural Epoch Stages**: True vanishing-point floor grids + extruded 3D monuments (cyber megastructures, Gothic cathedrals, Greek colonnades, golden pyramids) morphing cleanly along Z for chronological time-travel sequences.

---

## 4. Meaning-Driven Showmanship Matrix ("Maximum Craft, Zero Mindless Clutter")

Every high-tech shader or 3D structure must justify itself directly through the lyric and emotional beat:

- **Boot / Initialization / System** → Vector laser blueprint draw-on, Hilbert memory grid, radar polygons, recursive terminal dive.
- **Math / Physics / Proofs** → Exact plotted formula + live interactive proof (sliding tangent `dy/dx`, Cauchy asymptote convergence, AC/DC oscilloscope bridge, 4D tesseract, implicit heart manifold).
- **Time / Epochs / Transformation** → Solar eclipse arc (`AM → PM`), watchmaker gears, 3D chronological monument flythrough.
- **Love / Entanglement / Obsession** → Kerr black hole + reaching hands across event horizon, 3D heart tightly bound in crimson silk shackles, arterial tendrils spreading across shattered frosted glass.
- **Solitude / Departure / Silence** → Strip back noise intentionally! Spacetime potential well with lone escaping hyperbolic trajectory, widescreen letterbox, subtle rain, decaying EKG flatline—so silence hurts as much as the climax!
- **Climax / Overload / Execution** → Controlled maximum density: dual-world diagonal crystal rift, 6-stage progressively escalating countdown launch, kinetic horizontal sprite slicing, multi-state broadcast flicker.
