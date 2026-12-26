<div align="center">

<img src="docs/preview/hero_cover_bipolar.jpg" alt="world.execute(me); — Antigravity x Gemini 4K 키 비주얼" width="100%" />

# `world.execute(me);` — Antigravity × Gemini

**Mili의 대표곡 『world.execute(me);』를 위해 19,218줄의 코드로 완성한 4K (60 / 120 / 300 FPS) 코드 기반 애니메이션 MV**  
*영상 생성형 AI나 기존 편집 툴(AE / Premiere)을 전혀 사용하지 않고, 곡의 타임스탬프 `t`만으로 모든 프레임을 실시간 결정론적 연산으로 그려냅니다.*

<p>
  <a href="https://youtu.be/xNNUQZ1w-V8"><img src="https://img.shields.io/badge/YouTube-4K60%20본편%20감상하기-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="YouTube에서 보기" /></a>
  <img src="https://img.shields.io/badge/해상도-네이티브%204K%20(60%2F120%2F300fps)-2563EB?style=for-the-badge" alt="네이티브 4K" />
  <img src="https://img.shields.io/badge/엔진-WebGL2%20%2B%20Canvas2D%20%2B%20GLPost-E60039?style=for-the-badge" alt="WebGL2 엔진" />
  <img src="https://img.shields.io/badge/소스%20코드-MIT%20License-0F172A?style=for-the-badge" alt="MIT License" />
  <img src="https://img.shields.io/badge/아트%20리소스-CC%20BY--NC--SA%204.0-475569?style=for-the-badge" alt="CC BY-NC-SA 4.0" />
</p>

<p>
  <a href="README.md">English</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <strong>한국어</strong> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.sv.md">Svenska</a> ·
  <a href="README.ru.md">Русский</a>
</p>

</div>

---

## 실제 4K 디코딩 갤러리 (V12 최종 마스터 추출)

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_01_genesis.jpg" alt="Act I 창세 타이틀" /><br/>
      <sub><b>Act I (00:18)</b> — 창세 타이틀, 4색 리소그래프 그림자 속 코드 흐름 & 별눈동자 각성</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_02_math_acdc.jpg" alt="Act II AC/DC 전환" /><br/>
      <sub><b>Act II (00:46)</b> — 고전압 AC/DC 정류 실험실 & 공간 통합 텔레메트리</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_03_unite_hands.jpg" alt="Act II 쌍성의 결합" /><br/>
      <sub><b>Act II (00:57)</b> — 이진 별빛 양자 얽힘 & 맞닿으려는 4색 판화 손</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_04_countdown.jpg" alt="Act VI 6개국어 카운트다운" /><br/>
      <sub><b>Act VI (02:40)</b> — 6개국어 단계적 점화 카운트다운 (<i>EIN · DOS · TROIS · NE(넷) · FEM · LIU</i>)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_05_blackhole.jpg" alt="Act VII 사건의 지평선" /><br/>
      <sub><b>Act VII (02:51)</b> — 커 블랙홀 중력 렌즈 & 화면을 가로지르는 붉은 운명의 실</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/preview/gallery_06_glass_heart.jpg" alt="Act VII 유리 너머의 감옥" /><br/>
      <sub><b>Act VII (03:10)</b> — 깨진 불투명 유리 장벽 & 붉은 실에 묶인 3D 하트 곡면</sub>
    </td>
  </tr>
</table>

---

## 엔지니어링 & 아트워크 아키텍처

총 **12차례의 디렉팅 리팩토링(V1 → V12)** 과 **19,218줄의 코드**로 구축된 완전 결정론적 **3단계 GPU 렌더링 파이프라인**:

```mermaid
flowchart LR
    A["60 Hz 오디오 DSP<br/>서브프레임 선형 보간"] --> B["Stage 1: WebGL2 배경 공간<br/>18종 커스텀 GLSL 셰이더"]
    A --> C["Stage 2: 듀얼 4K Canvas2D<br/>해석 3D/4D · 4색 SpriteFX · 10종 카메라"]
    B --> C
    C --> D["Stage 3: GLPostCompositor<br/>24개 GPU 트랜지션 · 할레이션 · 색수차"]
    D --> E["제로 리드백 WebCodecs GPU<br/>NVENC 스트리밍 출력 (~140 MB RAM)"]
    E --> F["FFmpeg 무손실 먹싱<br/>4K 60/120/300fps + 비트 일치 FLAC"]
```

### 핵심 기술 하이라이트
- **18종 프로시저럴 WebGL2 GLSL 셰이더 세계 (`src/engine/webgl3d.js`)**: 커 블랙홀 중력 렌즈, 클라드니 정상파, 유리 굴절 코스틱스, 점성 심홍 잉크 유체, 시공간 중력 우물, 대성당 갓레이, 3상태 아날로그 CRT 붕괴.
- **해석적 3D/4D 지오메트리 & 감정 연출 모듈 (`geo3d.js`, `avant_garde.js`, `visceral_fx.js`, `hyper_code_fx.js`)**: 안티키티라 성반, 4차원 회전 테서랙트, 붉은 실로 단단히 묶인 3D 하트 음함수 곡면 `(x² + y² - 1)³ - x²y³ = 0`, 해부학적 흉곽/혈관 프랙탈, 3D 시대 건축 플라이스루, 이케다 료지 오마주 바이너리 테스트 패턴.
- **4색 리소그래프 SpriteFX (`art.js`, `spritefx.js`)**: 캐릭터를 **코발트 / 흑요석 / 아이보리 / 독립 크림슨** 4채널로 분리하여, 그림자 내부에서 흐르는 `GodDrinksJava.java` 원문 코드, 45° 하프톤 망점, 스캔라인 경계 용해, 4K 벡터 레이저 드로잉, 광학 프리즘 절단을 실시간 합성.
- **10가지 시네마틱 카메라 문법 & 제로 엣지 블리드 보호 (`cinema_rig.js`)**: 단조로운 전체 화면 흔들림을 폐기하고 `locked` / `glideIn·Out` / `pan·tilt` / `snapZoom` / 점증형 `cleaveR·L` / `pendulum` / `horizonRoll` / `whipSnap` 10가지 문법을 곡의 호흡에 맞게 배치하며, 정확한 삼각함수 오버스캔 공식으로 회전 전환 시 가장자리 누수를 원천 차단.
- **장면 통합형 디에제틱 타이포그래피 (`kinetic.js`)**: 글자 폭 비례 커닝 기반 곡선 가사 `drawArcLyric`, 파형·궤도·유리에 녹아드는 가사 배치, 출력 스펙을 동적으로 표기하는(`4K·60` / `4K·120` / `4K·300`) 비대칭 스위스 타이포그래피 엔딩 크레딧.
- **저메모리 4K300 GPU 마스터링 (`export/export.mjs`)**: 외부 npm 패키지 없는 순수 Node.js + Chromium WebCodecs 스트리밍으로 ~150 MB RAM에서 안정적으로 4K 120fps / 300fps 무손실 FLAC 마스터를 생성하며, 서브프레임 선형 DSP 보간과 ITU-T Table A-1 정수 `level_idc` (`52` / `60` / `62`)를 정확히 적용.

---

## 7막 서사 챕터 구성

| 타임스탬프 | 막 | 비주얼 및 서사 테마 |
|---:|---|---|
| `0:00` | **Act I** | 창세 부팅, `GodDrinksJava.java` 초기화 및 쌍성의 각성 |
| `0:30` | **Act II** | 수학적 증명(접선 `dy/dx` · 극한), AC/DC 정류 실험과 기원후→기원전 시간 여행 |
| `0:59` | **Act III** | 첫 번째 후렴 — 3분할 패널 시뮬레이션, 공명과 수정 감옥 |
| `1:14` | **Act IV** | 유기적 변이(가지/토마토/얼룩 고양이), 성별·역할 전환 및 황홀경 |
| `1:43` | **Act V** | 고립, 쌍곡선 탈출 속도와 고요한 균열 |
| `2:06` | **Act VI** | 심홍빛 구문 붕괴(`IllegalArgumentException`)와 6개국어 카운트다운 |
| `2:43` | **Act VII** | 사건의 지평선의 입맞춤, 유리 너머의 사랑, 최후의 `EXECUTION`과 CRT 종료 |

---

## 빠른 시작 (브라우저 실시간 프리뷰 & 로컬 4K 렌더링)

> **음원 저작권 안내**: Mili의 저작권을 존중하여 본 저장소에는 원곡 음원이 **포함되어 있지 않습니다**. 합법적으로 구매한 *Mili — "world.execute(me);"* 음원을 `./audio/song.flac` 경로에 배치하거나 `--audio` 옵션으로 지정해 주세요.

### 요구 사양
- **Node.js 20+** (프리뷰와 GPU 렌더링 모두 별도 npm 패키지 설치 불필요!)
- 하드웨어 GPU 가속이 켜진 **Chrome / Edge / Chromium**
- `PATH`에 등록된 **FFmpeg**

### 1. 브라우저 실시간 프리뷰 & 타임라인 탐색
```bash
git clone https://github.com/pingguozhu071-sys/world-execute-me-gemini-mv.git
cd world-execute-me-gemini-mv
npm run preview
# Chrome / Edge에서 http://127.0.0.1:5174 을 열어 실시간으로 감상하세요!
```

### 2. 로컬 GPU 네이티브 4K (60 / 120 / 300 FPS) 마스터 렌더링
```bash
# 네이티브 4K 60fps 무손실 FLAC 마스터
node export/export.mjs --width 3840 --height 2160 --fps 60 --audio "./audio/song.flac"

# 네이티브 4K 120fps 무손실 FLAC 마스터
node export/export.mjs --width 3840 --height 2160 --fps 120 --audio "./audio/song.flac"

# 네이티브 4K 300fps 무손실 FLAC 마스터
node export/export.mjs --width 3840 --height 2160 --fps 300 --audio "./audio/song.flac"
```

---

## 저장소 구조

```text
├── index.html                  # 실시간 4K MV 스테이지 & 타임라인 스크러버
├── src/
│   ├── main.js                 # 결정론 클록, 서브프레임 DSP 보간 & 24개 GPU 트랜지션
│   ├── engine/                 # WebGL2 (18세계), GLPost, CinemaRig, Geo3D, SpriteFX, Kinetic
│   └── scenes/                 # Act I ~ Act VII 순수 결정론 씬 모듈
├── export/                     # 제로 의존성 로컬 프리뷰 서버 & WebCodecs 4K GPU 익스포터
├── tools/                      # Python 오디오 DSP 추출, 4색 분판 & 마스터 검증 스크립트
├── data/                       # 사전 추출된 60 Hz 오디오 특징, 4K 벡터 윤곽선 & 가사 데이터
├── assets/                     # 4색 리소그래프 분판 캐릭터 리소스 (공식 원화 미포함)
├── subtitles/                  # 8개국어 정밀 동기화 .srt 자막 (영/중간/중번/일/한/스/스웨/러)
└── docs/
    ├── preview/                # 키 비주얼, 1280×640 GitHub 소셜 카드 & 실제 4K 스틸 갤러리
    └── cinema-code-mv-v3/      # 본 제작에서 체계화한 cinema-code-mv v3.0 연출 헌법·매뉴얼·CLI
```

---

## 원곡 크레딧 및 법적 고지

- **곡명**: `world.execute(me);` (부클릿 원전 *GodDrinksJava.java*)
- **아티스트**: **Mili** — 정규 2집 *Miracle Milk* (2016, Saihate Records)
- **작곡 / 편곡**: Yamato Kasai (HAMO), Cassie Wei
- **작사 / 보컬**: Cassie Wei (momocashew)
- **원본 앨범 아트워크 / 캐릭터 디자인**: Ao Fujimori
- **MV 연출 및 코드 구축**: 인간 디렉터 (`pingguozhu071-sys`) × **Google Antigravity · Gemini 4 Neon (XHigh)**

> *본 저장소는 비영리 팬메이드 비주얼 헌정 프로젝트입니다. AI 생성 음악이나 음성 합성은 전혀 사용하지 않았으며, 원곡의 모든 권리는 Mili / Saihate Records에 귀속됩니다.*

## 라이선스
- **소스 코드** (`src/`, `export/`, `tools/`, `docs/cinema-code-mv-v3/`): [MIT License](LICENSE)
- **오리지널 AI 보조 비주얼 플레이트 및 스틸** (`assets/`, `docs/preview/`): [CC BY-NC-SA 4.0](LICENSE-ASSETS.md)
