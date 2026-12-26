<div align="center">

<img src="docs/preview/hero_cover_bipolar.jpg" alt="world.execute(me); — Antigravity x Gemini 4K 主视觉" width="100%" />

# `world.execute(me);` — Antigravity × Gemini

**献给 Mili 经典名曲《world.execute(me);》的 19,218 行纯代码驱动 4K（60 / 120 / 300 帧）动画 MV**  
*无视频生成模型，无 AE / Premiere 剪辑，每一帧均由代码依据音乐时间戳 `t` 实时确定性运算渲染。*

<p>
  <a href="https://youtu.be/xNNUQZ1w-V8"><img src="https://img.shields.io/badge/YouTube-观看%204K60%20成片-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="在 YouTube 观看" /></a>
  <img src="https://img.shields.io/badge/规格-原生%204K%20(60%2F120%2F300fps)-2563EB?style=for-the-badge" alt="原生 4K" />
  <img src="https://img.shields.io/badge/引擎-WebGL2%20%2B%20Canvas2D%20%2B%20GLPost-E60039?style=for-the-badge" alt="WebGL2 引擎" />
  <img src="https://img.shields.io/badge/源码协议-MIT%20License-0F172A?style=for-the-badge" alt="MIT License" />
  <img src="https://img.shields.io/badge/视觉素材-CC%20BY--NC--SA%204.0-475569?style=for-the-badge" alt="CC BY-NC-SA 4.0" />
</p>

<p>
  <a href="README.md">English</a> ·
  <strong>简体中文</strong> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.sv.md">Svenska</a> ·
  <a href="README.ru.md">Русский</a>
</p>

</div>

---

## 实片解码 4K 画廊（均取自 V12 终版成片）

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_01_genesis.jpg" alt="第一幕 创世标题" /><br/>
      <sub><b>第一幕 (00:18)</b> — 创世标题、四色版画阴影暗码流与星瞳觉醒</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_02_math_acdc.jpg" alt="第二幕 交直流切换" /><br/>
      <sub><b>第二幕 (00:46)</b> — 高压交直流整流实验舱与情景融合遥测面板</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_03_unite_hands.jpg" alt="第二幕 双星交握" /><br/>
      <sub><b>第二幕 (00:57)</b> — 二进制星光纠缠与伸向彼此的四色版画双手</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_04_countdown.jpg" alt="第六幕 六语倒计时" /><br/>
      <sub><b>第六幕 (02:40)</b> — 六语递增点火倒计时（<i>EIN · DOS · TROIS · NE · FEM · LIU</i>）</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_05_blackhole.jpg" alt="第七幕 黑洞视界" /><br/>
      <sub><b>第七幕 (02:51)</b> — 克尔黑洞引力透镜与贯穿画面的命运红线</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_06_glass_heart.jpg" alt="第七幕 碎镜囚心" /><br/>
      <sub><b>第七幕 (03:10)</b> — 碎裂磨砂玻璃隔阂与被红线束缚的 3D 心形流形</sub>
    </td>
  </tr>
</table>

---

## 核心技术与美学架构

本项目历时 **12 轮视觉迭代重构（V1 → V12）**、总计 **19,218 行代码**，完全脱离传统剪辑软件，采用自研的 **三阶段 GPU 确定性渲染管线**：

```mermaid
flowchart LR
    A["60 Hz 音频 DSP<br/>真子帧线性插值"] --> B["阶段一：WebGL2 氛围世界<br/>18 套自写 GLSL 着色器"]
    A --> C["阶段二：双缓冲 4K Canvas2D<br/>解析 3D/4D · 四色版画 · 10 种运镜"]
    B --> C
    C --> D["阶段三：GLPostCompositor<br/>24 组 GPU 跨镜转场 · 光晕色散"]
    D --> E["零回读 WebCodecs GPU 硬件直出<br/>内存恒定 ~140 MB"]
    E --> F["FFmpeg 零重编码封装<br/>4K 60/120/300fps + 比特级无损 FLAC"]
```

### 关键技术特性
- **18 套程序化 WebGL2 GLSL 着色器世界（`src/engine/webgl3d.js`）**：涵盖克尔黑洞引力透镜、克拉尼驻波、碎镜折射焦散、粘稠绯红墨流、时空引力势阱、圣堂玫瑰窗体积光及三态老电视 CRT 信号坍缩。
- **解析 3D/4D 几何与情绪化视觉库（`geo3d.js`、`avant_garde.js`、`visceral_fx.js`、`hyper_code_fx.js`）**：倾斜安提基特拉星盘、4D 旋转超立方体、红线紧缚的 3D 心形隐式曲面 `(x² + y² - 1)³ - x²y³ = 0`、解剖肋骨/动脉血管分形、3D 纪元建筑穿梭以及致敬池田亮司的高反差二进制测试条。
- **四色孔版画（4-Ink Risograph）SpriteFX（`art.js`、`spritefx.js`）**：将角色素材拆分为 **钴蓝 / 深墨 / 象牙白 / 独立绯红** 四层通道，叠加阴影内嵌 `GodDrinksJava.java` 滚动源码、45° 半调网点、底部扫描线消融、4K 矢量激光描边与光棱切割。
- **10 种定制电影级运镜语法与零漏边保护（`cinema_rig.js`）**：彻底抛弃千篇一律的全局画面晃动，按乐句独立编排 10 种运镜（`locked`、`glideIn/Out`、`pan/tilt`、`snapZoom`、递增差异化 `cleaveR/L`、`pendulum`、`horizonRoll`、`whipSnap`），配合精确三角函数过扫描公式杜绝转场边缘漏画。
- **情景融合动态排版（`kinetic.js`）**：按字符实际宽度比例精确排版的弧形歌词 `drawArcLyric`、锚定波形/轨道/玻璃的场景歌词，以及带动态规格印章（`4K·60` / `4K·120` / `4K·300`）的非对称瑞士排版落版。
- **低内存原生 4K300 硬件母带管线（`export/export.mjs`）**：基于零依赖纯 Node.js + Chromium WebCodecs GPU 硬件编码流式落盘，配以真子帧线性音频插值与精确 ITU-T Table A-1 整数 `level_idc`（`52` / `60` / `62`），16 GB 内存笔记本也能轻松导出 4K 120fps / 300fps 无损母带。

---

## 七幕叙事章节

| 时间轴 | 章节 | 视觉与情绪主题 |
|---:|---|---|
| `0:00` | **第一幕** | 创世引导、`GodDrinksJava.java` 参数初始化与双星觉醒 |
| `0:30` | **第二幕** | 数学证明（切线 `dy/dx`、极限）、交直流切换与 A.D.→B.C. 纪元穿越 |
| `0:59` | **第三幕** | 首次副歌 — 三格破框模拟、声学共振与水晶囚笼 |
| `1:14` | **第四幕** | 有机蜕变（茄子/番茄/虎斑猫）、性别与角色切换、迷离幻境 |
| `1:43` | **第五幕** | 孤立、双曲线逃逸速度与静默碎裂 |
| `2:06` | **第六幕** | 绯红语法崩坏（`IllegalArgumentException`）与六语递增倒计时 |
| `2:43` | **第七幕** | 事件视界之吻、碎镜囚心、最终 `EXECUTION` 与 CRT 关机落版 |

---

## 快速开始（浏览器实时预览 & 本机 4K 导出）

> **音源版权说明**：出于对 Mili 版权的尊重，本仓库**不包含**原曲音频文件。请通过正规渠道支持并获取 *Mili —《world.execute(me);》* 正版音频，放入 `./audio/song.flac`（或运行时通过 `--audio` 指定路径）。

### 环境需求
- **Node.js 20+**（实时预览与 GPU 导出均为零第三方 npm 依赖！）
- 已安装 **Chrome / Edge / Chromium**（支持硬件 GPU 加速）
- 已将 **FFmpeg** 加入系统环境变量 `PATH`

### 1. 浏览器实时预览与自由拖动时间轴
```bash
git clone https://github.com/pingguozhu071-sys/world-execute-me-gemini-mv.git
cd world-execute-me-gemini-mv
npm run preview
# 在 Chrome / Edge 打开 http://127.0.0.1:5174 即可实时播放与逐帧检阅！
```

### 2. 本机 GPU 导出原生 4K（60 / 120 / 300 帧）无损母带
```bash
# 原生 4K 60fps 无损 FLAC 母带
node export/export.mjs --width 3840 --height 2160 --fps 60 --audio "./audio/song.flac"

# 原生 4K 120fps 无损 FLAC 母带
node export/export.mjs --width 3840 --height 2160 --fps 120 --audio "./audio/song.flac"

# 原生 4K 300fps 无损 FLAC 母带
node export/export.mjs --width 3840 --height 2160 --fps 300 --audio "./audio/song.flac"
```

---

## 仓库目录结构

```text
├── index.html                  # 实时 4K MV 播放舞台与时间轴控制器
├── src/
│   ├── main.js                 # 确定性时钟、子帧 DSP 插值与 24 组 GPU 转场调度
│   ├── engine/                 # WebGL2 (18 世界)、GLPost、CinemaRig、Geo3D、SpriteFX、Kinetic
│   └── scenes/                 # 第一至第七幕纯确定性场景模块
├── export/                     # 零依赖本地预览服务器与 WebCodecs 4K GPU 导出器
├── tools/                      # Python 音频频谱提取、四色分版与母带质检脚本
├── data/                       # 预提取 60 Hz 音频特征、4K 矢量轮廓与时间轴数据
├── assets/                     # 四色孔版画角色素材（不含任何第三方官方原图）
├── subtitles/                  # 附赠全套 8 语种精译校准 .srt 字幕（英/简/繁/日/韩/西/瑞/俄）
└── docs/
    ├── preview/                # 主视觉封面、1280×640 GitHub 分享卡片与实片解码画廊
    └── cinema-code-mv-v3/      # 本项目沉淀的 cinema-code-mv v3.0 完整制作宪法、手册与 CLI 工具
```

---

## 原曲致敬与版权声明

- **曲名**：`world.execute(me);`（原专辑代码原典 *GodDrinksJava.java*）
- **乐团**：**Mili** — 收录于 2nd 专辑《Miracle Milk》（2016，Saihate Records）
- **作曲 / 编曲**：Yamato Kasai（葛西大和 / HAMO）、Cassie Wei
- **作词 / 演唱**：Cassie Wei（momocashew）
- **原专辑视觉 / 角色设计**：Ao Fujimori（藤森苍）
- **MV 导演与代码构建**：人类导演（`pingguozhu071-sys`）× **Google Antigravity · Gemini 4 Neon (XHigh)**

> *本仓库为非商用粉丝二创视觉致敬项目，未使用任何 AI 生成音乐或声音合成，原曲一切著作权归 Mili / Saihate Records 所有。*

## 开源协议
- **全部源代码**（`src/`、`export/`、`tools/`、`docs/cinema-code-mv-v3/`）：采用 [MIT License](LICENSE)
- **原创 AI 辅助视觉分版与静帧**（`assets/`、`docs/preview/`）：采用 [CC BY-NC-SA 4.0](LICENSE-ASSETS.md)（署名、非商用、相同方式共享）
