<div align="center">

<img src="docs/preview/hero_cover_bipolar.jpg" alt="world.execute(me); — Antigravity x Gemini 4K Key Visual" width="100%" />

# `world.execute(me);` — Antigravity × Gemini

**A 19,218-line, code-driven 4K (60 / 120 / 300 FPS) animated music video for Mili's *"world.execute(me);"***  
*No video-generation AI. No After Effects / Premiere. Every single frame is deterministically computed in real time from song timestamp `t`.*

<p>
  <a href="https://youtu.be/xNNUQZ1w-V8"><img src="https://img.shields.io/badge/YouTube-Watch%20in%204K60-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="Watch on YouTube" /></a>
  <img src="https://img.shields.io/badge/Resolution-Native%204K%20(60%2F120%2F300fps)-2563EB?style=for-the-badge" alt="Native 4K" />
  <img src="https://img.shields.io/badge/Engine-WebGL2%20%2B%20Canvas2D%20%2B%20GLPost-E60039?style=for-the-badge" alt="WebGL2 Engine" />
  <img src="https://img.shields.io/badge/Code-MIT%20License-0F172A?style=for-the-badge" alt="MIT License" />
  <img src="https://img.shields.io/badge/Art%20Plates-CC%20BY--NC--SA%204.0-475569?style=for-the-badge" alt="CC BY-NC-SA 4.0" />
</p>

<p>
  <strong>English</strong> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.sv.md">Svenska</a> ·
  <a href="README.ru.md">Русский</a>
</p>

</div>

---

## Visual Showcase (Real Decoded 4K Frames)

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_01_genesis.jpg" alt="Act I Genesis Title" /><br/>
      <sub><b>Act I (00:18)</b> — Genesis Title, 4-Ink Code-in-Shadow & Star-Eye Awakening</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_02_math_acdc.jpg" alt="Act II AC to DC Oscilloscope" /><br/>
      <sub><b>Act II (00:46)</b> — High-Voltage AC/DC Rectifier Chamber & Diegetic Telemetry</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_03_unite_hands.jpg" alt="Act II Unite Hands" /><br/>
      <sub><b>Act II (00:57)</b> — Binary Starlight Entanglement & Reaching 4-Ink Hands</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_04_countdown.jpg" alt="Act VI 6-Stage Countdown" /><br/>
      <sub><b>Act VI (02:40)</b> — 6-Language Progressive Countdown (<i>EIN · DOS · TROIS · NE · FEM · LIU</i>)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_05_blackhole.jpg" alt="Act VII Event Horizon" /><br/>
      <sub><b>Act VII (02:51)</b> — Kerr Black Hole Gravitational Lensing & Crimson Fate Threads</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_06_glass_heart.jpg" alt="Act VII Trapped Behind Glass" /><br/>
      <sub><b>Act VII (03:10)</b> — Shattered Glass Barrier & 3D Crimson-Bound Heart Manifold</sub>
    </td>
  </tr>
</table>

---

## Engineering & Artistic Architecture

Built across **12 directorial iterations** (V1 → V12) and **19,218 lines of code**, this project replaces timeline video editors with a deterministic, GPU-accelerated **3-Stage Rendering Pipeline**:

```mermaid
flowchart LR
    A["60 Hz Audio DSP<br/>Sub-Frame Linear Lerp"] --> B["Stage 1: WebGL2 Backdrop<br/>18 Custom GLSL Worlds"]
    A --> C["Stage 2: Dual-Buffer 4K Canvas2D<br/>3D/4D Geo · 4-Ink SpriteFX · 10-Style Camera"]
    B --> C
    C --> D["Stage 3: GLPostCompositor<br/>24 GPU Transitions · Halation · CA"]
    D --> E["Zero-Readback WebCodecs GPU<br/>NVENC Annex-B Stream (~140 MB RAM)"]
    E --> F["FFmpeg Zero-Reencode Mux<br/>4K 60/120/300fps + Bit-Exact FLAC"]
```

### Core Technical Highlights
- **18 Procedural WebGL2 GLSL Worlds (`src/engine/webgl3d.js`)**: Gargantua Kerr black hole lensing, Chladni standing-wave cymatics, refractive crystal caustics, viscous arterial ink advection, spacetime gravity wells, cathedral god-rays, and 3-state vintage CRT signal collapse.
- **Analytical 3D/4D Geometry & Visceral FX (`geo3d.js`, `avant_garde.js`, `visceral_fx.js`, `hyper_code_fx.js`)**: Tilted Antikythera astrolabe, 4D rotating tesseract, 3D heart manifold `(x² + y² - 1)³ - x²y³ = 0` tightly bound in crimson threads (`赤い糸`), anatomical ribcage/vascular branching, 3D chronological monument flythroughs, and Ikeda binary test patterns.
- **4-Ink Risograph SpriteFX (`art.js`, `spritefx.js`)**: Separates character plates into independent **Cobalt / Obsidian / Ivory / Crimson** channels with live `GodDrinksJava.java` code-in-shadow clipping, 45° Ben-Day halftone, scanline bottom dissolution, 4K vector laser draw-on, and optical prism blades.
- **10-Style Bespoke Camera Grammar & Zero Edge-Bleed (`cinema_rig.js`)**: Replaces monotonous global wobble with 10 intentional camera profiles (`locked`, `glideIn/Out`, `pan/tilt`, `snapZoom`, escalating `cleaveR/L`, `pendulum`, `horizonRoll`, `whipSnap`) backed by exact trigonometric geometric overscan.
- **Diegetic Scene-Integrated Typography (`kinetic.js`)**: Proportional glyph-width arc text (`drawArcLyric`) curving along waveforms and orbits, scene-anchored telemetry, and asymmetric editorial end-credits with dynamic format seals (`4K·60` / `4K·120` / `4K·300`).
- **Low-RAM GPU Mastering up to 4K300 (`export/export.mjs`)**: Streams GPU-encoded H.264 directly over local HTTP/WebCodecs at ~150 MB RAM with true sub-frame DSP interpolation and exact ITU-T Table A-1 H.264 `level_idc` (`52` / `60` / `62`).

---

## 7-Act Narrative Chapters

| Timestamp | Act | Visual & Narrative Theme |
|---:|---|---|
| `0:00` | **Act I** | Genesis Boot, `GodDrinksJava.java` Initialization & Twin-Star Awakening |
| `0:30` | **Act II** | Mathematical Proofs (`dy/dx`, Limits), AC/DC Rectifier & A.D.→B.C. Time Travel |
| `0:59` | **Act III** | First Chorus — 3-Panel Simulation, Resonance & Crystalline Cage |
| `1:14` | **Act IV** | Organic Metamorphosis (Eggplant/Tomato/Cat), Gender/Role Switches & Trance |
| `1:43` | **Act V** | Isolation, Hyperbolic Gravity Escape & Silent Fracture |
| `2:06` | **Act VI** | Crimson Syntax Breach (`IllegalArgumentException`) & 6-Language Countdown |
| `2:43` | **Act VII** | Event Horizon Kiss, Trapped Behind Glass, Final `EXECUTION` & CRT Shutdown |

---

## Quickstart (Preview & Local 4K Render)

> **Audio Notice**: To respect Mili's copyright, the original song audio is **not** included in this repository. Please obtain a legal copy of *Mili — "world.execute(me);"* and place it at `./audio/song.flac` (or pass `--audio "<path>"`).

### Prerequisites
- **Node.js 20+** (zero third-party npm packages required for preview or export!)
- **Chrome / Edge / Chromium** with hardware GPU acceleration
- **FFmpeg** on `PATH` (for lossless FLAC muxing)

### 1. Live Interactive Browser Preview
```bash
git clone https://github.com/pingguozhu071-sys/world-execute-me-gemini-mv.git
cd world-execute-me-gemini-mv
npm run preview
# Open http://127.0.0.1:5174 in Chrome/Edge to scrub & watch live!
```

### 2. Offline GPU 4K Mastering (60 / 120 / 300 FPS)
```bash
# Native 4K 60fps Lossless FLAC Master
node export/export.mjs --width 3840 --height 2160 --fps 60 --audio "./audio/song.flac"

# Native 4K 120fps Lossless FLAC Master
node export/export.mjs --width 3840 --height 2160 --fps 120 --audio "./audio/song.flac"

# Native 4K 300fps Lossless FLAC Master
node export/export.mjs --width 3840 --height 2160 --fps 300 --audio "./audio/song.flac"
```

---

## Repository Structure

```text
├── index.html                  # Real-time MV stage & interactive timeline scrubber
├── src/
│   ├── main.js                 # Deterministic clock, sub-frame DSP lerp & 24 GPU transitions
│   ├── engine/                 # WebGL2 (18 worlds), GLPost, CinemaRig, Geo3D, SpriteFX, Kinetic
│   └── scenes/                 # Act I – Act VII pure deterministic scene modules
├── export/                     # Zero-dependency local preview server & WebCodecs 4K GPU exporter
├── tools/                      # Python DSP extraction, 4-ink plate separation & master QA scripts
├── data/                       # Deterministic 60 Hz DSP features, traced 4K vectors & lyrics
├── assets/                     # 4-Ink Risograph plates (zero third-party copyrighted art)
├── subtitles/                  # Synced .srt subtitles in 8 languages (EN, ZH-CN, ZH-TW, JA, KO, ES, SV, RU)
└── docs/
    ├── preview/                # Hero cover, 1280×640 GitHub social card & decoded 4K stills
    └── cinema-code-mv-v3/      # Full v3.0 directorial constitution, craft manuals & reusable CLI tools
```

---

## Original Track Credits & Legal Notice

- **Song**: `world.execute(me);` (*GodDrinksJava.java*)
- **Artist**: **Mili** — Album *Miracle Milk* (2016, Saihate Records)
- **Composition & Arrangement**: Yamato Kasai (HAMO), Cassie Wei
- **Lyrics & Vocals**: Cassie Wei (momocashew)
- **Original Album Artwork / Character Design**: Ao Fujimori
- **MV Direction & Code Synthesis**: Human Director (`pingguozhu071-sys`) × **Google Antigravity · Gemini 4 Neon (XHigh)**

> *Non-commercial fan-made visual tribute. No AI-generated music or voice synthesis is used. All musical rights belong to Mili / Saihate Records.*

## License
- **Source Code** (`src/`, `export/`, `tools/`, `docs/cinema-code-mv-v3/`): [MIT License](LICENSE)
- **Original AI-Assisted Visual Plates & Stills** (`assets/`, `docs/preview/`): [CC BY-NC-SA 4.0](LICENSE-ASSETS.md)
