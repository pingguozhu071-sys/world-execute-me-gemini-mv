<div align="center">

<img src="docs/preview/hero_cover_bipolar.jpg" alt="world.execute(me); — Antigravity x Gemini 4K Nyckelbild" width="100%" />

# `world.execute(me);` — Antigravity × Gemini

**En koddriven 4K-animerad musikvideo (60 / 120 / 300 FPS) i 19 218 rader kod till Milis *"world.execute(me);"***  
*Ingen videogenererande AI. Ingen After Effects eller Premiere. Varje bildruta beräknas deterministiskt i realtid direkt ur låtens tidsstämpel `t`.*

<p>
  <a href="https://youtu.be/xNNUQZ1w-V8"><img src="https://img.shields.io/badge/YouTube-Se%20i%204K60-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="Se på YouTube" /></a>
  <img src="https://img.shields.io/badge/Uppl%C3%B6sning-Nativ%204K%20(60%2F120%2F300fps)-2563EB?style=for-the-badge" alt="Nativ 4K" />
  <img src="https://img.shields.io/badge/Motor-WebGL2%20%2B%20Canvas2D%20%2B%20GLPost-E60039?style=for-the-badge" alt="WebGL2-motor" />
  <img src="https://img.shields.io/badge/Kod-MIT%20License-0F172A?style=for-the-badge" alt="MIT License" />
  <img src="https://img.shields.io/badge/Bildmaterial-CC%20BY--NC--SA%204.0-475569?style=for-the-badge" alt="CC BY-NC-SA 4.0" />
</p>

<p>
  <a href="README.md">English</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.es.md">Español</a> ·
  <strong>Svenska</strong> ·
  <a href="README.ru.md">Русский</a>
</p>

</div>

---

## Bildgalleri (Äkta avkodade 4K-bildrutor från V12-mastern)

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_01_genesis.jpg" alt="Akt I Genesis-titel" /><br/>
      <sub><b>Akt I (00:18)</b> — Genesis-titel, 4-färgs kod-i-skugga & stjärnöga</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_02_math_acdc.jpg" alt="Akt II AC/DC-likriktare" /><br/>
      <sub><b>Akt II (00:46)</b> — Högspännings AC/DC-likriktare & diegetisk telemetri</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_03_unite_hands.jpg" alt="Akt II Förenade händer" /><br/>
      <sub><b>Akt II (00:57)</b> — Binär stjärnljus-sammanflätning & 4-färgs risografihänder</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_04_countdown.jpg" alt="Akt VI Nedräkning FEM" /><br/>
      <sub><b>Akt VI (02:40)</b> — Nedräkning på 6 språk inkl. svenska <b>FEM</b> (<i>EIN · DOS · TROIS · NE · FEM · LIU</i>)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_05_blackhole.jpg" alt="Akt VII Händelsehorisont" /><br/>
      <sub><b>Akt VII (02:51)</b> — Kerr-svart hål med gravitationslins & röda ödestrådar</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_06_glass_heart.jpg" alt="Akt VII Fångad bakom glas" /><br/>
      <sub><b>Akt VII (03:10)</b> — Krossad glasbarriär & 3D-hjärta bundet i karmosinröda trådar</sub>
    </td>
  </tr>
</table>

---

## Teknisk & Konstnärlig Arkitektur

Utvecklad över **12 regi-iterationer (V1 → V12)** och **19 218 rader kod** med en deterministisk **3-stegs GPU-renderingspipeline**:

```mermaid
flowchart LR
    A["60 Hz Ljud-DSP<br/>Linjär sub-frame-interpolation"] --> B["Steg 1: WebGL2-bakgrund<br/>18 egna GLSL-världar"]
    A --> C["Steg 2: Dubbelbuffrad 4K Canvas2D<br/>3D/4D-geo · 4-färgs SpriteFX · 10 kamerastilar"]
    B --> C
    C --> D["Steg 3: GLPostCompositor<br/>24 GPU-övergångar · Halation · CA"]
    D --> E["Zero-Readback WebCodecs GPU<br/>NVENC-ström (~140 MB RAM)"]
    E --> F["FFmpeg Zero-Reencode Mux<br/>4K 60/120/300fps + Bit-exakt FLAC"]
```

### Tekniska Höjdpunkter
- **18 procedurella WebGL2 GLSL-världar (`src/engine/webgl3d.js`)**: Kerr-svart hål, Chladni-ståendevågor, glaskaustik, trögflytande karmosinrött bläck, gravitationsbrunn, katedral-ljusstrålar och analog 3-stegs CRT-kollaps.
- **Analytisk 3D/4D-geometri & organisk grafik (`geo3d.js`, `avant_garde.js`, `visceral_fx.js`, `hyper_code_fx.js`)**: Antikythera-astrolabium, roterande 4D-tesserakt, implicit 3D-hjärtyta `(x² + y² - 1)³ - x²y³ = 0` hårt lindad i röda trådar, anatomisk bröstkorg/kärlförgrening, 3D-tidsresa genom epoker och Ikeda-inspirerade testmönster.
- **4-färgs Risografi SpriteFX (`art.js`, `spritefx.js`)**: Separerar karaktärsplattor i **kobolt / obsidian / elfenben / karmosin** med rullande `GodDrinksJava.java`-kod i skuggorna, 45° rasterpunkter, scanline-upplösning, 4K-vektorlaser och optiska prismor.
- **10 filmiska kamerastilar & exakt geometrisk overscan (`cinema_rig.js`)**: Ersätter ensidigt gungande med 10 avsiktliga kamerarörelser (`locked`, `glideIn/Out`, `pan/tilt`, `snapZoom`, eskalerande `cleaveR/L`, `pendulum`, `horizonRoll`, `whipSnap`) och exakt trigonometrisk overscan utan kantläckage.
- **Diegetisk typografi (`kinetic.js`)**: Bågformad text med proportionell bokstavsbredd (`drawArcLyric`), scenförankrad telemetri och asymmetriska schweiziska eftertexter med dynamisk formatstämpel (`4K·60` / `4K·120` / `4K·300`).
- **Minnessnål GPU-mastering upp till 4K300 (`export/export.mjs`)**: Beroendefri Node.js + Chromium WebCodecs NVENC (~150 MB RAM), äkta sub-frame DSP-interpolation och korrekta ITU-T H.264 `level_idc`-heltal (`52` / `60` / `62`).

---

## 7 Akter & Kapitel

| Tid | Akt | Visuellt & Berättarmässigt Tema |
|---:|---|---|
| `0:00` | **Akt I** | Genesis-start, `GodDrinksJava.java`-initialisering & Stjärnuppvaknande |
| `0:30` | **Akt II** | Matematiska bevis (`dy/dx`, gränsvärden), AC/DC-likriktare & e.Kr.→f.Kr. tidsresa |
| `0:59` | **Akt III** | Första refrängen — Triptyk-simulering, Resonans & Kristallbur |
| `1:14` | **Akt IV** | Organisk metamorfos (Aubergine/Tomat/Katt), Köns-/Rollskiften & Trans |
| `1:43` | **Akt V** | Isolering, Hyperbolisk flykthastighet & Tyst spricka |
| `2:06` | **Akt VI** | Karmosinrött syntaxbrott (`IllegalArgumentException`) & Nedräkning på 6 språk |
| `2:43` | **Akt VII** | Händelsehorisonten, Fångad i kärlek, Slutlig `EXECUTION` & CRT-avstängning |

---

## Snabbstart (Förhandsvisning & Lokal 4K-export)

> **Om ljudfilen**: Av respekt för Milis upphovsrätt ingår **inte** originallåten i detta repo. Använd din egen lagligt inköpta kopia av *Mili — "world.execute(me);"* och placera den i `./audio/song.flac` (eller ange `--audio`).

### Förutsättningar
- **Node.js 20+** (inga externa npm-paket krävs!)
- **Chrome / Edge / Chromium** med GPU-acceleration
- **FFmpeg** i `PATH`

### 1. Live-förhandsvisning i webbläsaren
```bash
git clone https://github.com/pingguozhu071-sys/world-execute-me-gemini-mv.git
cd world-execute-me-gemini-mv
npm run preview
# Öppna http://127.0.0.1:5174 i Chrome/Edge för realtidsvisning och tidslinjespolning
```

### 2. Lokal GPU-export i Nativ 4K (60 / 120 / 300 FPS)
```bash
node export/export.mjs --width 3840 --height 2160 --fps 60 --audio "./audio/song.flac"
node export/export.mjs --width 3840 --height 2160 --fps 120 --audio "./audio/song.flac"
node export/export.mjs --width 3840 --height 2160 --fps 300 --audio "./audio/song.flac"
```

---

## Projektstruktur

```text
├── index.html                  # Realtids 4K MV-scen & interaktiv tidslinje
├── src/                        # WebGL2 (18 världar), GLPost, CinemaRig, Geo3D, SpriteFX & 7 akter
├── export/                     # Beroendefri förhandsvisningsserver & WebCodecs 4K GPU-exportör
├── tools/                      # Python-verktyg för ljud-DSP, 4-färgsseparation & master-QA
├── data/                       # Förberäknade 60 Hz ljuddata, 4K-vektorer & synkade texter
├── assets/                     # 4-färgs risografiplattor (inga upphovsrättsskyddade originalomslag)
├── subtitles/                  # Synkade .srt-undertexter på 8 språk (EN, ZH-CN, ZH-TW, JA, KO, ES, SV, RU)
└── docs/
    ├── preview/                # Omslag, 1280×640 GitHub-kort & äkta 4K-stillbilder
    └── cinema-code-mv-v3/      # Vår metodik cinema-code-mv v3.0, handböcker & CLI-verktyg
```

---

## Originallåt & Rättigheter

- **Låt**: `world.execute(me);` (*GodDrinksJava.java*)
- **Artist**: **Mili** — Album *Miracle Milk* (2016, Saihate Records)
- **Musik & Arrangemang**: Yamato Kasai (HAMO), Cassie Wei
- **Text & Sång**: Cassie Wei (momocashew)
- **Originalillustration & Karaktärsdesign**: Ao Fujimori
- **MV-regi & Kodsyntes**: Mänsklig regissör (`pingguozhu071-sys`) × **Google Antigravity · Gemini 4 Neon (XHigh)**

> *Icke-kommersiell fan-hyllning. Ingen AI-genererad musik eller röstsyntes används. Alla musikrättigheter tillhör Mili / Saihate Records.*

## Licens
- **Källkod** (`src/`, `export/`, `tools/`, `docs/cinema-code-mv-v3/`): [MIT License](LICENSE)
- **AI-assisterade bildplattor & stillbilder** (`assets/`, `docs/preview/`): [CC BY-NC-SA 4.0](LICENSE-ASSETS.md)
