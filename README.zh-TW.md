<div align="center">

<img src="docs/preview/hero_cover_bipolar.jpg" alt="world.execute(me); — Antigravity x Gemini 4K 主視覺" width="100%" />

# `world.execute(me);` — Antigravity × Gemini

**獻給 Mili 經典名曲《world.execute(me);》的 19,218 行純程式驅動 4K（60 / 120 / 300 FPS）動畫 MV**  
*未使用影片生成 AI，未使用 AE / Premiere 剪輯，每一格畫面皆由程式碼依據音樂時間戳 `t` 即時確定性運算繪製。*

<p>
  <a href="https://youtu.be/xNNUQZ1w-V8"><img src="https://img.shields.io/badge/YouTube-觀看%204K60%20成片-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="在 YouTube 觀看" /></a>
  <img src="https://img.shields.io/badge/規格-原生%204K%20(60%2F120%2F300fps)-2563EB?style=for-the-badge" alt="原生 4K" />
  <img src="https://img.shields.io/badge/引擎-WebGL2%20%2B%20Canvas2D%20%2B%20GLPost-E60039?style=for-the-badge" alt="WebGL2 引擎" />
  <img src="https://img.shields.io/badge/程式碼授權-MIT%20License-0F172A?style=for-the-badge" alt="MIT License" />
  <img src="https://img.shields.io/badge/視覺素材-CC%20BY--NC--SA%204.0-475569?style=for-the-badge" alt="CC BY-NC-SA 4.0" />
</p>

<p>
  <a href="README.md">English</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <strong>繁體中文</strong> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.sv.md">Svenska</a> ·
  <a href="README.ru.md">Русский</a>
</p>

</div>

---

## 實片解碼 4K 畫廊（全數擷取自 V12 終版母帶）

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_01_genesis.jpg" alt="第一幕 創世標題" /><br/>
      <sub><b>第一幕 (00:18)</b> — 創世標題、四色孔版畫陰影暗碼流與星瞳覺醒</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_02_math_acdc.jpg" alt="第二幕 交直流切換" /><br/>
      <sub><b>第二幕 (00:46)</b> — 高壓交直流整流實驗艙與情景融合遙測儀表</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_03_unite_hands.jpg" alt="第二幕 雙星交握" /><br/>
      <sub><b>第二幕 (00:57)</b> — 二進位星光糾纏與伸向彼此的四色版畫雙手</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_04_countdown.jpg" alt="第六幕 六語倒數" /><br/>
      <sub><b>第六幕 (02:40)</b> — 六語遞增點火倒數（<i>EIN · DOS · TROIS · NE · FEM · LIU</i>）</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_05_blackhole.jpg" alt="第七幕 黑洞視界" /><br/>
      <sub><b>第七幕 (02:51)</b> — 克爾黑洞重力透鏡與貫穿畫面的命運紅線</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_06_glass_heart.jpg" alt="第七幕 碎鏡囚心" /><br/>
      <sub><b>第七幕 (03:10)</b> — 碎裂霧面玻璃隔閡與被紅線緊縛的 3D 心形流形</sub>
    </td>
  </tr>
</table>

---

## 核心技術與美學架構

本專案歷經 **12 輪視覺迭代重構（V1 → V12）**、累計 **19,218 行程式碼**，完全脫離傳統非線性剪輯軟體，以自研的 **三階段 GPU 確定性渲染管線** 即時驅動全片：

```mermaid
flowchart LR
    A["60 Hz 音訊 DSP<br/>真子格線性插值"] --> B["階段一：WebGL2 氛圍世界<br/>18 套自寫 GLSL 著色器"]
    A --> C["階段二：雙緩衝 4K Canvas2D<br/>解析 3D/4D · 四色版畫 · 10 種運鏡"]
    B --> C
    C --> D["階段三：GLPostCompositor<br/>24 組 GPU 跨鏡轉場 · 光暈色散"]
    D --> E["零回讀 WebCodecs GPU 硬體直出<br/>記憶體恆定 ~140 MB"]
    E --> F["FFmpeg 零重編碼封裝<br/>4K 60/120/300fps + 位元級無損 FLAC"]
```

### 關鍵技術亮點
- **18 套程序化 WebGL2 GLSL 著色器空間（`src/engine/webgl3d.js`）**：克爾黑洞重力透鏡、克拉尼駐波、碎鏡折射焦散、深紅流動墨水、時空重力勢井、聖堂玫瑰窗體積光，以及三態類比 CRT 訊號坍縮。
- **解析 3D/4D 幾何與情緒化視覺模組（`geo3d.js`、`avant_garde.js`、`visceral_fx.js`、`hyper_code_fx.js`）**：傾斜安提基特拉星盤、4D 旋轉超立方體、紅線緊縛的 3D 心形隱式曲面 `(x² + y² - 1)³ - x²y³ = 0`、解剖肋骨與動脈血管分形、3D 紀元建築穿越，以及致敬池田亮司的高對比二進位測試條。
- **四色孔版畫（4-Ink Risograph）SpriteFX（`art.js`、`spritefx.js`）**：將角色立繪分離為 **鈷藍 / 深墨 / 象牙白 / 獨立緋紅** 四道色版，結合陰影內嵌 `GodDrinksJava.java` 捲動原始碼、45° 半調網點、底部掃描線消融、4K 向量雷射描邊與光稜切割。
- **10 種客製電影級運鏡語法與零漏邊防護（`cinema_rig.js`）**：告別單調的全域畫面晃動，依樂句獨立編排 10 種運鏡（`locked`、`glideIn/Out`、`pan/tilt`、`snapZoom`、遞增差異化 `cleaveR/L`、`pendulum`、`horizonRoll`、`whipSnap`），並以精確三角函數過掃描公式徹底杜絕轉場邊緣漏畫。
- **融入場景的動態排版（`kinetic.js`）**：依字元寬度比例精準排版的弧形歌詞 `drawArcLyric`、錨定波形／軌道／玻璃的場景歌詞，以及附帶動態規格印章（`4K·60` / `4K·120` / `4K·300`）的非對稱瑞士排版落版。
- **低記憶體原生 4K300 硬體母帶管線（`export/export.mjs`）**：以零相依純 Node.js + Chromium WebCodecs GPU 硬體編碼串流寫入磁碟，搭配真子格線性音訊插值與精確 ITU-T Table A-1 整數 `level_idc`（`52` / `60` / `62`），16 GB 記憶體筆電也能順暢產出 4K 120fps / 300fps 無損母帶。

---

## 七幕敘事章節

| 時間軸 | 章節 | 視覺與情緒主題 |
|---:|---|---|
| `0:00` | **第一幕** | 創世引導、`GodDrinksJava.java` 參數初始化與雙星覺醒 |
| `0:30` | **第二幕** | 數學證明（切線 `dy/dx`、極限）、交直流切換與西元後→西元前時空穿越 |
| `0:59` | **第三幕** | 首次副歌 — 三格破框模擬、聲學共振與水晶囚籠 |
| `1:14` | **第四幕** | 有機蛻變（茄子／番茄／虎斑貓）、性別與角色切換、迷離幻境 |
| `1:43` | **第五幕** | 孤立、雙曲線逃逸速度與靜默碎裂 |
| `2:06` | **第六幕** | 緋紅語法崩壞（`IllegalArgumentException`）與六語遞增倒數 |
| `2:43` | **第七幕** | 事件視界之吻、碎鏡囚心、最終 `EXECUTION` 與 CRT 關機落版 |

---

## 快速開始（瀏覽器即時預覽 ＆ 本機 4K 匯出）

> **音源版權說明**：基於對 Mili 版權的尊重，本儲存庫**未包含**原曲音訊檔案。請透過合法管道支持並取得 *Mili —《world.execute(me);》* 正版音檔，置於 `./audio/song.flac`（或執行時以 `--audio` 指定路徑）。

### 系統需求
- **Node.js 20+**（預覽與 GPU 匯出皆為零第三方 npm 套件相依！）
- 本機安裝 **Chrome / Edge / Chromium**（啟用 GPU 硬體加速）
- 系統環境變數 `PATH` 已配置 **FFmpeg**

### 1. 瀏覽器即時預覽與時間軸檢閱
```bash
git clone https://github.com/pingguozhu071-sys/world-execute-me-gemini-mv.git
cd world-execute-me-gemini-mv
npm run preview
# 以 Chrome / Edge 開啟 http://127.0.0.1:5174 即可即時播放與拖動檢視！
```

### 2. 本機 GPU 匯出原生 4K（60 / 120 / 300 FPS）無損母帶
```bash
# 原生 4K 60fps 無損 FLAC 母帶
node export/export.mjs --width 3840 --height 2160 --fps 60 --audio "./audio/song.flac"

# 原生 4K 120fps 無損 FLAC 母帶
node export/export.mjs --width 3840 --height 2160 --fps 120 --audio "./audio/song.flac"

# 原生 4K 300fps 無損 FLAC 母帶
node export/export.mjs --width 3840 --height 2160 --fps 300 --audio "./audio/song.flac"
```

---

## 儲存庫目錄架構

```text
├── index.html                  # 即時 4K MV 播放舞台與時間軸控制器
├── src/
│   ├── main.js                 # 確定性時鐘、子格 DSP 插值與 24 組 GPU 轉場排程
│   ├── engine/                 # WebGL2 (18 世界)、GLPost、CinemaRig、Geo3D、SpriteFX、Kinetic
│   └── scenes/                 # 第一至第七幕純確定性場景模組
├── export/                     # 零相依本機預覽伺服器與 WebCodecs 4K GPU 匯出器
├── tools/                      # Python 音訊頻譜擷取、四色分版與母帶品檢腳本
├── data/                       # 預擷取 60 Hz 音訊特徵、4K 向量輪廓與歌詞時間軸
├── assets/                     # 四色孔版畫角色素材（不含任何第三方官方原圖）
├── subtitles/                  # 附贈全套 8 語種精譯校準 .srt 字幕（英/簡/繁/日/韓/西/瑞/俄）
└── docs/
    ├── preview/                # 主視覺封面、1280×640 GitHub 分享卡片與實片解碼畫廊
    └── cinema-code-mv-v3/      # 本專案沉澱之 cinema-code-mv v3.0 完整製作憲法、手冊與 CLI 工具
```

---

## 原曲致敬與版權聲明

- **曲名**：`world.execute(me);`（專輯歌詞本原典 *GodDrinksJava.java*）
- **樂團**：**Mili** — 收錄於第 2 張專輯《Miracle Milk》（2016，Saihate Records）
- **作曲 / 編曲**：Yamato Kasai（葛西大和 / HAMO）、Cassie Wei
- **作詞 / 演唱**：Cassie Wei（momocashew）
- **原專輯視覺 / 角色設計**：Ao Fujimori（藤森蒼）
- **MV 導演與程式建構**：人類導演（`pingguozhu071-sys`）× **Google Antigravity · Gemini 4 Neon (XHigh)**

> *本儲存庫為非商業粉絲二創視覺致敬作品，未使用任何 AI 生成音樂或語音合成，原曲一切著作權歸 Mili / Saihate Records 所有。*

## 開源授權條款
- **全部原始碼**（`src/`、`export/`、`tools/`、`docs/cinema-code-mv-v3/`）：[MIT License](LICENSE)
- **原創 AI 輔助視覺分版與靜幀**（`assets/`、`docs/preview/`）：[CC BY-NC-SA 4.0](LICENSE-ASSETS.md)（姓名標示、非商業性、相同方式分享）
