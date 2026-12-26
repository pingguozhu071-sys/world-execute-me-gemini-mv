<div align="center">

<img src="docs/preview/hero_cover_bipolar.jpg" alt="world.execute(me); — Antigravity x Gemini 4K Ключевой Арт" width="100%" />

# `world.execute(me);` — Antigravity × Gemini

**Анимационный клип в нативном 4K (60 / 120 / 300 FPS) из 19 218 строк кода на культовую песню Mili — *«world.execute(me);»***  
*Без видеогенеративных нейросетей. Без After Effects и Premiere. Каждый кадр детерминированно вычисляется в реальном времени по временной метке `t`.*

<p>
  <a href="https://youtu.be/xNNUQZ1w-V8"><img src="https://img.shields.io/badge/YouTube-Смотреть%20в%204K60-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="Смотреть на YouTube" /></a>
  <img src="https://img.shields.io/badge/Разрешение-Нативное%204K%20(60%2F120%2F300fps)-2563EB?style=for-the-badge" alt="Нативное 4K" />
  <img src="https://img.shields.io/badge/Движок-WebGL2%20%2B%20Canvas2D%20%2B%20GLPost-E60039?style=for-the-badge" alt="Движок WebGL2" />
  <img src="https://img.shields.io/badge/Код-MIT%20License-0F172A?style=for-the-badge" alt="MIT License" />
  <img src="https://img.shields.io/badge/Арт-CC%20BY--NC--SA%204.0-475569?style=for-the-badge" alt="CC BY-NC-SA 4.0" />
</p>

<p>
  <a href="README.md">English</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.sv.md">Svenska</a> ·
  <strong>Русский</strong>
</p>

</div>

---

## Визуальная галерея (Реальные декодированные 4K-кадры из мастера V12)

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_01_genesis.jpg" alt="Акт I Заголовок Генезис" /><br/>
      <sub><b>Акт I (00:18)</b> — Заголовок Генезис, 4-цветный код в тенях и пробуждение звёздного взгляда</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_02_math_acdc.jpg" alt="Акт II AC/DC Выпрямитель" /><br/>
      <sub><b>Акт II (00:46)</b> — Высоковольтная камера выпрямителя AC/DC и диегетическая телеметрия</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_03_unite_hands.jpg" alt="Акт II Слияние рук" /><br/>
      <sub><b>Акт II (00:57)</b> — Бинарная звёздная запутанность и тянущиеся руки в 4-цветной ризографии</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_04_countdown.jpg" alt="Акт VI Отсчёт на 6 языках" /><br/>
      <sub><b>Акт VI (02:40)</b> — Нарастающий отсчёт на 6 языках (<i>EIN · DOS · TROIS · NE · FEM · LIU</i>)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_05_blackhole.jpg" alt="Акт VII Горизонт Событий" /><br/>
      <sub><b>Акт VII (02:51)</b> — Гравитационное линзирование чёрной дыры Керра и алые нити судьбы</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_06_glass_heart.jpg" alt="Акт VII В плену за стеклом" /><br/>
      <sub><b>Акт VII (03:10)</b> — Треснувшее матовое стекло и 3D-сердце, связанное багровыми нитями</sub>
    </td>
  </tr>
</table>

---

## Инженерная и художественная архитектура

Созданный за **12 режиссёрских итераций (V1 → V12)** и **19 218 строк кода**, проект заменяет классические видеоредакторы детерминированным **3-ступенчатым GPU-конвейером**:

```mermaid
flowchart LR
    A["Аудио DSP 60 Гц<br/>Субкадровая линейная интерполяция"] --> B["Этап 1: Фон WebGL2<br/>18 авторских GLSL-миров"]
    A --> C["Этап 2: Двойной 4K Canvas2D<br/>3D/4D-геометрия · 4-Ink SpriteFX · 10 камер"]
    B --> C
    C --> D["Этап 3: GLPostCompositor<br/>24 GPU-перехода · Гало · Хром. аберрация"]
    D --> E["WebCodecs GPU без readback<br/>Поток NVENC Annex-B (~140 МБ ОЗУ)"]
    E --> F["Сборка FFmpeg без перекодирования<br/>4K 60/120/300fps + Bit-Exact FLAC"]
```

### Ключевые технические особенности
- **18 процедурных миров WebGL2 GLSL (`src/engine/webgl3d.js`)**: гравитационное линзирование чёрной дыры Керра, фигуры Хладни, рефракционная каустика стекла, вязкие багровые чернила, гравитационная воронка пространства-времени, соборные лучи света и 3-фазный аналоговый сбой ЭЛТ (CRT).
- **Аналитическая 3D/4D-геометрия и органические FX (`geo3d.js`, `avant_garde.js`, `visceral_fx.js`, `hyper_code_fx.js`)**: астролябия Антикитеры, вращающийся 4D-тессеракт, 3D-поверхность сердца `(x² + y² - 1)³ - x²y³ = 0`, туго перевязанная алыми нитями, анатомическая грудная клетка и сосудистое ветвление, 3D-пролёт сквозь эпохи и бинарные шкалы в духе Рёдзи Икэды.
- **4-цветная ризография SpriteFX (`art.js`, `spritefx.js`)**: разделение слоёв персонажа на **кобальт / обсидиан / слоновую кость / независимый багрянец** со скроллингом кода `GodDrinksJava.java` внутри теней, растровой сеткой 45°, сканлайн-растворением, 4K-векторной лазерной отрисовкой и оптическими призмами.
- **10 кинематографичных стилей камеры и защита от засветки краёв (`cinema_rig.js`)**: отказ от однообразного покачивания в пользу 10 осмысленных приёмов (`locked`, `glideIn/Out`, `pan/tilt`, `snapZoom`, нарастающие `cleaveR/L`, `pendulum`, `horizonRoll`, `whipSnap`) с точным тригонометрическим оверсканом.
- **Диегетическая типографика (`kinetic.js`)**: дуговой текст с пропорциональным кернингом (`drawArcLyric`) вдоль волн и орбит, привязанная к сцене телеметрия и асимметричные швейцарские титры с динамической печатью формата (`4K·60` / `4K·120` / `4K·300`).
- **GPU-мастеринг до 4K300 при минимальном потреблении ОЗУ (`export/export.mjs`)**: чистый Node.js без сторонних пакетов + Chromium WebCodecs NVENC (~150 МБ ОЗУ), субкадровая интерполяция DSP и корректные целочисленные `level_idc` по ITU-T Table A-1 (`52` / `60` / `62`).

---

## 7 актов повествования

| Таймкод | Акт | Визуальная и сюжетная тема |
|---:|---|---|
| `0:00` | **Акт I** | Инициализация Генезиса, запуск `GodDrinksJava.java` и пробуждение двойной звезды |
| `0:30` | **Акт II** | Математические доказательства (`dy/dx`, пределы), выпрямитель AC/DC и путешествие во времени |
| `0:59` | **Акт III** | Первый припев — триптих-симуляция, резонанс и кристаллическая клетка |
| `1:14` | **Акт IV** | Органическая метаморфоза (баклажан/томат/кот), смена пола и ролей, транс |
| `1:43` | **Акт V** | Изоляция, гиперболическая скорость убегания и тихий разлом |
| `2:06` | **Акт VI** | Багровый сбой синтаксиса (`IllegalArgumentException`) и отсчёт на 6 языках |
| `2:43` | **Акт VII** | Горизонт событий, плен любви, финальное `EXECUTION` и выключение ЭЛТ |

---

## Быстрый старт (Просмотр в браузере и локальный 4K-рендер)

> **Примечание об аудио**: Из уважения к авторским правам Mili оригинальный аудиотрек **не** включён в репозиторий. Пожалуйста, используйте легально приобретённую копию *Mili — «world.execute(me);»* и поместите её в `./audio/song.flac` (или передайте через `--audio`).

### Требования
- **Node.js 20+** (нулевые сторонние npm-зависимости для просмотра и рендера!)
- **Chrome / Edge / Chromium** с аппаратным ускорением GPU
- **FFmpeg** в системном `PATH`

### 1. Интерактивный просмотр в браузере
```bash
git clone https://github.com/pingguozhu071-sys/world-execute-me-gemini-mv.git
cd world-execute-me-gemini-mv
npm run preview
# Откройте http://127.0.0.1:5174 в Chrome/Edge для просмотра и покадровой перемотки
```

### 2. Локальный GPU-мастеринг в нативном 4K (60 / 120 / 300 FPS)
```bash
node export/export.mjs --width 3840 --height 2160 --fps 60 --audio "./audio/song.flac"
node export/export.mjs --width 3840 --height 2160 --fps 120 --audio "./audio/song.flac"
node export/export.mjs --width 3840 --height 2160 --fps 300 --audio "./audio/song.flac"
```

---

## Структура репозитория

```text
├── index.html                  # 4K MV-сцена в реальном времени и интерактивный скраббер
├── src/                        # Движок WebGL2 (18 миров), GLPost, CinemaRig, Geo3D, SpriteFX и 7 актов
├── export/                     # Сервер предпросмотра без зависимостей и WebCodecs 4K GPU-экспортёр
├── tools/                      # Python-скрипты DSP-анализа, 4-цветного разделения и проверки качества
├── data/                       # Предрассчитанные DSP-признаки 60 Гц, 4K-векторы и синхронные тексты
├── assets/                     # 4-цветные ризографические слои (без официальных обложек третьих лиц)
├── subtitles/                  # Синхронные субтитры .srt на 8 языках (EN, ZH-CN, ZH-TW, JA, KO, ES, SV, RU)
└── docs/
    ├── preview/                # Обложка, карточка соцсетей 1280×640 и реальные 4K-кадры
    └── cinema-code-mv-v3/      # Выработанная методология cinema-code-mv v3.0, руководства и CLI-утилиты
```

---

## Авторы оригинального трека и правовое уведомление

- **Трек**: `world.execute(me);` (*GodDrinksJava.java*)
- **Исполнитель**: **Mili** — альбом *Miracle Milk* (2016, Saihate Records)
- **Музыка и аранжировка**: Yamato Kasai (HAMO), Cassie Wei
- **Текст и вокал**: Cassie Wei (momocashew)
- **Оригинальный арт и дизайн персонажей**: Ao Fujimori
- **Режиссура и синтез кода**: Человек-режиссёр (`pingguozhu071-sys`) × **Google Antigravity · Gemini 4 Neon (XHigh)**

> *Некоммерческий фанатский визуальный трибьют. ИИ-генерация музыки или голоса не использовалась. Все права на музыку принадлежат Mili / Saihate Records.*

## Лицензия
- **Исходный код** (`src/`, `export/`, `tools/`, `docs/cinema-code-mv-v3/`): [MIT License](LICENSE)
- **Визуальные слои, созданные с помощью ИИ, и кадры** (`assets/`, `docs/preview/`): [CC BY-NC-SA 4.0](LICENSE-ASSETS.md)
