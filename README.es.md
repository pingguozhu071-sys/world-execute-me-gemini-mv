<div align="center">

<img src="docs/preview/hero_cover_bipolar.jpg" alt="world.execute(me); — Antigravity x Gemini Arte Clave 4K" width="100%" />

# `world.execute(me);` — Antigravity × Gemini

**Un MV animado en 4K (60 / 120 / 300 FPS) impulsado por 19,218 líneas de código en homenaje a *"world.execute(me);"* de Mili**  
*Sin IA generadora de video. Sin After Effects ni Premiere. Cada fotograma se calcula de forma determinista en tiempo real a partir del instante `t` de la canción.*

<p>
  <a href="https://youtu.be/xNNUQZ1w-V8"><img src="https://img.shields.io/badge/YouTube-Ver%20en%204K60-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="Ver en YouTube" /></a>
  <img src="https://img.shields.io/badge/Resoluci%C3%B3n-4K%20Nativo%20(60%2F120%2F300fps)-2563EB?style=for-the-badge" alt="4K Nativo" />
  <img src="https://img.shields.io/badge/Motor-WebGL2%20%2B%20Canvas2D%20%2B%20GLPost-E60039?style=for-the-badge" alt="Motor WebGL2" />
  <img src="https://img.shields.io/badge/C%C3%B3digo-MIT%20License-0F172A?style=for-the-badge" alt="MIT License" />
  <img src="https://img.shields.io/badge/Arte-CC%20BY--NC--SA%204.0-475569?style=for-the-badge" alt="CC BY-NC-SA 4.0" />
</p>

<p>
  <a href="README.md">English</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <strong>Español</strong> ·
  <a href="README.sv.md">Svenska</a> ·
  <a href="README.ru.md">Русский</a>
</p>

</div>

---

## Galería Visual (Fotogramas Reales Decodificados en 4K)

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_01_genesis.jpg" alt="Acto I Título Génesis" /><br/>
      <sub><b>Acto I (00:18)</b> — Título Génesis, Código en Sombras 4-Tintas y Despertar Estelar</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_02_math_acdc.jpg" alt="Acto II Osciloscopio CA/CC" /><br/>
      <sub><b>Acto II (00:46)</b> — Cámara Rectificadora de Alto Voltaje CA/CC y Telemetría Diegética</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_03_unite_hands.jpg" alt="Acto II Manos Unidas" /><br/>
      <sub><b>Acto II (00:57)</b> — Entrelazamiento Estelar Binario y Manos en Risografía 4-Tintas</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_04_countdown.jpg" alt="Acto VI Cuenta Regresiva" /><br/>
      <sub><b>Acto VI (02:40)</b> — Cuenta Regresiva Progresiva en 6 Idiomas (<i>EIN · DOS · TROIS · NE · FEM · LIU</i>)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_05_blackhole.jpg" alt="Acto VII Horizonte de Sucesos" /><br/>
      <sub><b>Acto VII (02:51)</b> — Lente Gravitacional de Agujero Negro Kerr e Hilos Rojos del Destino</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_06_glass_heart.jpg" alt="Acto VII Atrapada tras el Cristal" /><br/>
      <sub><b>Acto VII (03:10)</b> — Barrera de Cristal Roto y Corazón 3D Atado en Hilos Carmesí</sub>
    </td>
  </tr>
</table>

---

## Arquitectura Técnica y Artística

Refinado a lo largo de **12 iteraciones de dirección (V1 → V12)** y **19,218 líneas de código**, este proyecto sustituye los editores de video tradicionales por un **Pipeline GPU Determinista de 3 Etapas**:

```mermaid
flowchart LR
    A["DSP de Audio 60 Hz<br/>Interpolación Lineal Sub-frame"] --> B["Etapa 1: Fondo WebGL2<br/>18 Mundos GLSL Propios"]
    A --> C["Etapa 2: Doble Búfer 4K Canvas2D<br/>Geo 3D/4D · SpriteFX 4-Tintas · 10 Cámaras"]
    B --> C
    C --> D["Etapa 3: GLPostCompositor<br/>24 Transiciones GPU · Halación · CA"]
    D --> E["WebCodecs GPU Sin Readback<br/>Flujo NVENC Annex-B (~140 MB RAM)"]
    E --> F["Mux FFmpeg Sin Recodificar<br/>4K 60/120/300fps + FLAC Exacto"]
```

### Aspectos Técnicos Clave
- **18 Mundos Procedurales WebGL2 GLSL (`src/engine/webgl3d.js`)**: Agujero negro de Kerr con lente gravitacional, cimática de Chladni, cáusticas refractivas de cristal, tinta arterial viscosa, pozos gravitacionales, rayos de catedral y colapso CRT analógico de 3 estados.
- **Geometría Analítica 3D/4D y FX Viscerales (`geo3d.js`, `avant_garde.js`, `visceral_fx.js`, `hyper_code_fx.js`)**: Astrolabio de Anticitera, teseracto 4D rotatorio, superficie implícita de corazón 3D `(x² + y² - 1)³ - x²y³ = 0` atada con hilos rojos, caja torácica/ramificación vascular anatómica, vuelo arquitectónico cronológico 3D y patrones binarios estilo Ryoji Ikeda.
- **SpriteFX Risográfico de 4 Tintas (`art.js`, `spritefx.js`)**: Separa las láminas de personaje en canales independientes (**Cobalto / Obsidiana / Marfil / Carmesí**) con código `GodDrinksJava.java` desplazándose dentro de las sombras, trama Ben-Day a 45°, disolución por líneas de escaneo, trazado láser vectorial 4K y prismas ópticos.
- **Gramática de 10 Estilos de Cámara y Cero Fugas de Borde (`cinema_rig.js`)**: Elimina el balanceo repetitivo mediante 10 estilos cinematográficos intencionales (`locked`, `glideIn/Out`, `pan/tilt`, `snapZoom`, `cleaveR/L` escalonados, `pendulum`, `horizonRoll`, `whipSnap`) protegidos con sobrescaneo trigonométrico exacto.
- **Tipografía Diegética Integrada en la Escena (`kinetic.js`)**: Texto en arco con kerning proporcional (`drawArcLyric`) siguiendo ondas y órbitas, telemetría anclada a los objetos y créditos finales asimétricos de diseño suizo con sellos dinámicos (`4K·60` / `4K·120` / `4K·300`).
- **Masterización GPU de Bajo Consumo de RAM hasta 4K300 (`export/export.mjs`)**: Node.js puro sin dependencias externas + Chromium WebCodecs NVENC (~150 MB de RAM constante), interpolación DSP sub-frame y niveles exactos ITU-T H.264 `level_idc` (`52` / `60` / `62`).

---

## Capítulos Narrativos (7 Actos)

| Tiempo | Acto | Tema Visual y Narrativo |
|---:|---|---|
| `0:00` | **Acto I** | Arranque del Génesis, Inicialización de `GodDrinksJava.java` y Despertar Estelar |
| `0:30` | **Acto II** | Pruebas Matemáticas (`dy/dx`, Límites), Rectificador CA/CC y Viaje d. C.→a. C. |
| `0:59` | **Acto III** | Primer Estribillo — Simulación en Tríptico, Resonancia y Jaula Cristalina |
| `1:14` | **Acto IV** | Metamorfosis Orgánica (Berenjena/Tomate/Gato), Cambios de Género/Rol y Trance |
| `1:43` | **Acto V** | Aislamiento, Velocidad de Escape Hiperbólica y Fractura Silenciosa |
| `2:06` | **Acto VI** | Brecha Carmesí (`IllegalArgumentException`) y Cuenta Regresiva en 6 Idiomas |
| `2:43` | **Acto VII** | Beso en el Horizonte de Sucesos, Atrapada en el Amor, `EXECUTION` Final y Apagado CRT |

---

## Inicio Rápido (Vista Previa en Navegador y Render 4K Local)

> **Aviso sobre el Audio**: Por respeto a los derechos de autor de Mili, el audio original **no** está incluido en este repositorio. Consigue una copia legal de *Mili — "world.execute(me);"* y colócala en `./audio/song.flac` (o pásala con `--audio`).

### Requisitos
- **Node.js 20+** (¡cero paquetes npm de terceros necesarios para previsualizar o exportar!)
- **Chrome / Edge / Chromium** con aceleración GPU
- **FFmpeg** disponible en el `PATH`

### 1. Vista Previa Interactiva en Vivo
```bash
git clone https://github.com/pingguozhu071-sys/world-execute-me-gemini-mv.git
cd world-execute-me-gemini-mv
npm run preview
# Abre http://127.0.0.1:5174 en Chrome/Edge para reproducir y explorar fotograma a fotograma
```

### 2. Exportación GPU Nativa en 4K (60 / 120 / 300 FPS)
```bash
node export/export.mjs --width 3840 --height 2160 --fps 60 --audio "./audio/song.flac"
node export/export.mjs --width 3840 --height 2160 --fps 120 --audio "./audio/song.flac"
node export/export.mjs --width 3840 --height 2160 --fps 300 --audio "./audio/song.flac"
```

---

## Estructura del Repositorio

```text
├── index.html                  # Escenario MV 4K en tiempo real y barra de tiempo interactiva
├── src/                        # Motor WebGL2 (18 mundos), GLPost, CinemaRig, Geo3D, SpriteFX y 7 Actos
├── export/                     # Servidor de vista previa y exportador GPU 4K WebCodecs sin dependencias
├── tools/                      # Scripts Python de análisis DSP, separación en 4 tintas y verificación QA
├── data/                       # Características DSP 60 Hz, contornos vectoriales 4K y letras sincronizadas
├── assets/                     # Láminas risográficas en 4 tintas (sin arte oficial de terceros)
├── subtitles/                  # Subtítulos .srt sincronizados en 8 idiomas (EN, ZH-CN, ZH-TW, JA, KO, ES, SV, RU)
└── docs/
    ├── preview/                # Portada clave, tarjeta social 1280×640 y galería real en 4K
    └── cinema-code-mv-v3/      # Constitución de dirección cinema-code-mv v3.0, manuales y herramientas CLI
```

---

## Créditos de la Canción Original y Aviso Legal

- **Canción**: `world.execute(me);` (*GodDrinksJava.java*)
- **Artista**: **Mili** — Álbum *Miracle Milk* (2016, Saihate Records)
- **Composición y Arreglos**: Yamato Kasai (HAMO), Cassie Wei
- **Letra y Voz**: Cassie Wei (momocashew)
- **Arte Original y Diseño de Personajes**: Ao Fujimori
- **Dirección y Síntesis de Código**: Director Humano (`pingguozhu071-sys`) × **Google Antigravity · Gemini 4 Neon (XHigh)**

> *Tributo visual fan-made sin fines comerciales. No se empleó música ni voz generada por IA. Todos los derechos musicales pertenecen a Mili / Saihate Records.*

## Licencias
- **Código Fuente** (`src/`, `export/`, `tools/`, `docs/cinema-code-mv-v3/`): [MIT License](LICENSE)
- **Láminas Visuales Asistidas por IA y Fotogramas** (`assets/`, `docs/preview/`): [CC BY-NC-SA 4.0](LICENSE-ASSETS.md)
