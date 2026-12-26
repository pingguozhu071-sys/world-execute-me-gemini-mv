<div align="center">

<img src="docs/preview/hero_cover_bipolar.jpg" alt="world.execute(me); — Antigravity x Gemini 4K キービジュアル" width="100%" />

# `world.execute(me);` — Antigravity × Gemini

**Mili の名曲『world.execute(me);』へ捧ぐ、総計 19,218 行のコード駆動 4K（60 / 120 / 300 FPS）アニメーション MV**  
*動画生成 AI や従来の映像編集ソフト（AE / Premiere）は一切不使用。楽曲タイムスタンプ `t` のみから全フレームをリアルタイム決定論的に演算・描画しています。*

<p>
  <a href="https://youtu.be/xNNUQZ1w-V8"><img src="https://img.shields.io/badge/YouTube-4K60%20本編を観る-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="YouTube で観る" /></a>
  <img src="https://img.shields.io/badge/出力規格-ネイティブ%204K%20(60%2F120%2F300fps)-2563EB?style=for-the-badge" alt="ネイティブ 4K" />
  <img src="https://img.shields.io/badge/エンジン-WebGL2%20%2B%20Canvas2D%20%2B%20GLPost-E60039?style=for-the-badge" alt="WebGL2 エンジン" />
  <img src="https://img.shields.io/badge/コード-MIT%20License-0F172A?style=for-the-badge" alt="MIT License" />
  <img src="https://img.shields.io/badge/アート素材-CC%20BY--NC--SA%204.0-475569?style=for-the-badge" alt="CC BY-NC-SA 4.0" />
</p>

<p>
  <a href="README.md">English</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <strong>日本語</strong> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.sv.md">Svenska</a> ·
  <a href="README.ru.md">Русский</a>
</p>

</div>

---

## 本編 4K デコード・ギャラリー（V12 マスターより抜粋）

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_01_genesis.jpg" alt="Act I 創世タイトル" /><br/>
      <sub><b>Act I (00:18)</b> — 創世タイトル、4色リソグラフ影内コード流＆星瞳の覚醒</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_02_math_acdc.jpg" alt="Act II 交直流切替" /><br/>
      <sub><b>Act II (00:46)</b> — 高圧 AC/DC 整流実験室＆空間統合テレメトリ</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_03_unite_hands.jpg" alt="Act II 双星の交わり" /><br/>
      <sub><b>Act II (00:57)</b> — バイナリ星光の量子もつれ＆差し伸べられる4色版画の手</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_04_countdown.jpg" alt="Act VI 6言語カウントダウン" /><br/>
      <sub><b>Act VI (02:40)</b> — 6言語段階点火カウントダウン（<i>EIN · DOS · TROIS · NE · FEM · LIU</i>）</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_05_blackhole.jpg" alt="Act VII 事象の地平線" /><br/>
      <sub><b>Act VII (02:51)</b> — カー・ブラックホール重力レンズ＆運命の赤い糸</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_06_glass_heart.jpg" alt="Act VII ガラス越しの囚われ" /><br/>
      <sub><b>Act VII (03:10)</b> — ひび割れた磨りガラス＆赤い糸に縛られた 3D ハート曲面</sub>
    </td>
  </tr>
</table>

---

## 技術・美学アーキテクチャ

全 **12 回のビジュアル刷新（V1 → V12）**・総計 **19,218 行のコード**によって設計された、完全決定論的 **3 ステージ GPU レンダリングパイプライン**：

```mermaid
flowchart LR
    A["60 Hz 音響 DSP<br/>サブフレーム線形補間"] --> B["Stage 1: WebGL2 背景空間<br/>18種の自作 GLSL シェーダー"]
    A --> C["Stage 2: デュアル 4K Canvas2D<br/>解析3D/4D · 4色 SpriteFX · 10種カメラ"]
    B --> C
    C --> D["Stage 3: GLPostCompositor<br/>24箇所の GPU トランジション・ハレーション"]
    D --> E["ゼロリードバック WebCodecs GPU<br/>NVENC ストリーム出力 (~140 MB RAM)"]
    E --> F["FFmpeg 無劣化コンテナ化<br/>4K 60/120/300fps + ビット完全一致 FLAC"]
```

### 主な技術的ハイライト
- **18 種類のプロシージャル WebGL2 GLSL シェーダー空間（`src/engine/webgl3d.js`）**：カー・ブラックホール重力レンズ、クラドニ図形、ガラス屈折コースティクス、深紅インク流体、時空ポテンシャル井戸、大聖堂ゴッドレイ、3状態アナログ CRT 崩壊。
- **解析的 3D/4D ジオメトリ＆感情演出ライブラリ（`geo3d.js`、`avant_garde.js`、`visceral_fx.js`、`hyper_code_fx.js`）**：アンティキティラ星盤、4次元テッセラクト、赤い糸で縛られた 3D ハート陰関数曲面 `(x² + y² - 1)³ - x²y³ = 0`、解剖学的肋骨／血管フラクタル、3D 時代建築フライスルー、池田亮司オマージュのバイナリテストパターン。
- **4色リソグラフ調 SpriteFX（`art.js`、`spritefx.js`）**：キャラクターを **コバルト／漆黒／アイボリー／独立クリムゾン** の 4 版へ分離し、影内部にスクロールする `GodDrinksJava.java` ソースコード、45° ハーフトーン網点、スキャンライン境界溶解、4K ベクターレーザー描画、光学プリズム分割をリアルタイム合成。
- **10 種類のシネマティック・カメラワーク＆ゼロ端漏れ幾何保護（`cinema_rig.js`）**：単調な画面揺れを廃し、`locked` / `glideIn・Out` / `pan・tilt` / `snapZoom` / 段階的 `cleaveR・L` / `pendulum` / `horizonRoll` / `whipSnap` の 10 系統を使い分け、厳密な三角関数オーバースキャン計算で回転時の端漏れを完全に防止。
- **空間統合型ディエジェティック歌詞演出（`kinetic.js`）**：文字幅比例カーニング対応の曲線テキスト `drawArcLyric`、波形・軌道・ガラスに溶け込む歌詞配置、出力規格を動的に刻む（`4K·60` / `4K·120` / `4K·300`）非対称スイス・タイポグラフィ終幕クレジット。
- **省メモリ 4K300 対応 GPU マスタリング（`export/export.mjs`）**：依存パッケージゼロの純 Node.js ＋ Chromium WebCodecs によりメモリ ~150 MB 一定で高速出力。サブフレーム線形 DSP 補間と厳密な ITU-T Table A-1 整数 `level_idc`（`52` / `60` / `62`）を実装。

---

## 全 7 幕チャプター構成

| タイムコード | 幕 | ビジュアル＆物語テーマ |
|---:|---|---|
| `0:00` | **Act I** | 創世ブート、`GodDrinksJava.java` 初期化と双星の覚醒 |
| `0:30` | **Act II** | 数学的証明（接線 `dy/dx`・極限）、交直流切替と A.D.→B.C. タイムトラベル |
| `0:59` | **Act III** | 1番サビ — 3分割パネルのシミュレーション、共鳴と結晶の檻 |
| `1:14` | **Act IV** | 有機変容（ナス／トマト／トラ猫）、性別・役割切替と深いトランス |
| `1:43` | **Act V** | 孤立、双曲線脱出速度と静寂の亀裂 |
| `2:06` | **Act VI** | 深紅の構文崩壊（`IllegalArgumentException`）と 6 言語カウントダウン |
| `2:43` | **Act VII** | 事象の地平線の接吻、ガラス越しの愛、最終 `EXECUTION` と CRT 終幕 |

---

## クイックスタート（ブラウザ再生 ＆ ローカル 4K 出力）

> **音源に関する注意**：Mili の著作権を尊重し、本リポジトリには楽曲の音声ファイルを**含めていません**。公式に購入・入手した *Mili「world.execute(me);」* の音源を `./audio/song.flac` に配置（または `--audio` で指定）してご利用ください。

### 動作要件
- **Node.js 20 以上**（プレビュー・GPU 出力ともに外部 npm 依存ゼロ！）
- ハードウェア GPU アクセラレーション有効の **Chrome / Edge / Chromium**
- パスが通った **FFmpeg**

### 1. ブラウザでのリアルタイム再生・シーク
```bash
git clone https://github.com/pingguozhu071-sys/world-execute-me-gemini-mv.git
cd world-execute-me-gemini-mv
npm run preview
# Chrome / Edge で http://127.0.0.1:5174 を開くとリアルタイム再生・シークが可能です！
```

### 2. ローカル GPU でのネイティブ 4K（60 / 120 / 300 FPS）出力
```bash
# ネイティブ 4K 60fps 無劣化 FLAC マスター
node export/export.mjs --width 3840 --height 2160 --fps 60 --audio "./audio/song.flac"

# ネイティブ 4K 120fps 無劣化 FLAC マスター
node export/export.mjs --width 3840 --height 2160 --fps 120 --audio "./audio/song.flac"

# ネイティブ 4K 300fps 無劣化 FLAC マスター
node export/export.mjs --width 3840 --height 2160 --fps 300 --audio "./audio/song.flac"
```

---

## ディレクトリ構成

```text
├── index.html                  # リアルタイム 4K MV ステージ＆タイムライン操作 UI
├── src/
│   ├── main.js                 # 決定論クロック、サブフレーム DSP 補間＆24箇所の GPU トランジション
│   ├── engine/                 # WebGL2 (18世界)・GLPost・CinemaRig・Geo3D・SpriteFX・Kinetic
│   └── scenes/                 # Act I ～ Act VII 決定論シーンモジュール
├── export/                     # 依存ゼロのローカルサーバー＆WebCodecs 4K GPU エクスポーター
├── tools/                      # Python 音響解析・4色分版・マスター品質検証スクリプト
├── data/                       # 事前抽出 60 Hz 音響特徴、4K ベクター輪郭、歌詞データ
├── assets/                     # 4色リソグラフ分版キャラクター素材（公式原画は含みません）
├── subtitles/                  # 全 8 言語の精密同期済み .srt 字幕（英/簡/繁/日/韓/西/典/露）
└── docs/
    ├── preview/                # キービジュアル、1280×640 ソーシャルカード＆本編 4K ギャラリー
    └── cinema-code-mv-v3/      # 本制作で体系化した cinema-code-mv v3.0 制作憲法・マニュアル・CLI 群
```

---

## 原曲クレジット＆権利表記

- **楽曲**：`world.execute(me);`（ブックレット原典 *GodDrinksJava.java*）
- **アーティスト**：**Mili** — 2nd アルバム『Miracle Milk』（2016年・Saihate Records）
- **作曲・編曲**：Yamato Kasai (HAMO)、Cassie Wei
- **作詞・ボーカル**：Cassie Wei (momocashew)
- **オリジナルアートワーク・キャラクターデザイン**：Ao Fujimori
- **MV ディレクション・コード設計**：人間ディレクター（`pingguozhu071-sys`）× **Google Antigravity · Gemini 4 Neon (XHigh)**

> *本リポジトリは非営利のファンメイド映像トリビュートです。AI 生成音楽・音声合成は一切使用しておらず、楽曲に関する一切の権利は Mili / Saihate Records に帰属します。*

## ライセンス
- **ソースコード**（`src/`、`export/`、`tools/`、`docs/cinema-code-mv-v3/`）：[MIT License](LICENSE)
- **オリジナル AI 補助ビジュアル素材・スチル**（`assets/`、`docs/preview/`）：[CC BY-NC-SA 4.0](LICENSE-ASSETS.md)
