/**
 * Antigravity x Gemini 4K60 Pure-Code Dynamic Graphics Master Engine (V7 Hyper-Tech Director's Cut)
 *
 * Upgraded V7 GPU Architecture:
 *  1. Real-Time Binary DSP (`/data/audio_dsp_v7.bin`): 64-sample lossless FLAC PCM waveforms,
 *     HPSS Harmonic vs Percussive separation, Spectral Centroid, Flux, and 12-semitone Chroma!
 *  2. True Dual-Buffer GPU WebGL2 Transition & Film-Optics Compositor (`gl_post.js`):
 *     Renders Outgoing Scene A & Incoming Scene B across 24 choreographed cut boundaries and
 *     blends them live on RTX 5060 via 7 GLSL 300 es shaders (Slit-Scan, Voronoi Glass Shatter,
 *     Viscous Crimson Blood-Ink Luma Dissolve, Kerr Black-Hole Wormhole, 10-Tap Hyper-Zoom,
 *     Datamosh Tear, and Anamorphic Aperture Match-Cut) + Always-On Film Halation & Bloom!
 *  3. Zero CPU-GPU Readback: WebCodecs VideoFrame reads straight from the WebGL2 `#stage` canvas!
 */

import { ArtBank } from './engine/art.js';
import { drawGlobalCutTransitions } from './engine/cinema_rig.js';
import { drawDirectorTelemetryOverlay } from './engine/easter_eggs.js';
import { GLPostCompositor, TRANSITION_TYPE } from './engine/gl_post.js';
import { clamp, easeInOutCubic, smoothstep } from './engine/math.js';
import { paletteAt } from './engine/palette.js';
import { PostProcessor } from './engine/post.js';
import { SpriteFX } from './engine/spritefx.js';
import { WebGL3DBackdrop } from './engine/webgl3d.js';
import { renderAct1 } from './scenes/act1_boot.js';
import { renderAct2 } from './scenes/act2_math_ui.js';
import { renderAct3 } from './scenes/act3_chorus1.js';
import { renderAct4 } from './scenes/act4_meta.js';
import { renderAct5 } from './scenes/act5_isolation.js';
import { renderAct6 } from './scenes/act6_collapse.js';
import { renderAct7 } from './scenes/act7_climax_end.js';

const params = new URLSearchParams(location.search);
const EXPORT_MODE = params.get('export') === '1';
const STILL_MODE = params.get('stills') === '1';
const TARGET_W = Number(params.get('w') || 1920);
const TARGET_H = Number(params.get('h') || 1080);
const TARGET_FPS = Number(params.get('fps') || 120);

const stageCanvas = document.getElementById('stage');
stageCanvas.width = TARGET_W;
stageCanvas.height = TARGET_H;

// GPU WebGL2 Master Output Compositor (falls back seamlessly to direct Canvas2D if WebGL2 unavailable)
const glPost = new GLPostCompositor(stageCanvas);

// Offscreen Dual Scene Buffers (Canvas B is ONLY drawn during active 0.30s transition windows!)
const canvasA = glPost.ok ? document.createElement('canvas') : stageCanvas;
canvasA.width = TARGET_W;
canvasA.height = TARGET_H;
const ctxA = canvasA.getContext('2d', { alpha: false });

const canvasB = document.createElement('canvas');
canvasB.width = TARGET_W;
canvasB.height = TARGET_H;
const ctxB = canvasB.getContext('2d', { alpha: false });

const art = new ArtBank();
const post = new PostProcessor();
const fx = new SpriteFX();
const gl3d = new WebGL3DBackdrop(Math.min(TARGET_W, 2560), Math.min(TARGET_H, 1440));

let features = null;
let dspV7 = null; // Uint8Array (n_frames * 80 bytes: wave64[i8], harm, perc, centroid, flux, chroma12)
let dspFrames = 0;
let lyrics = null;

// 24 Choreographed True Scene-A -> Scene-B GPU WebGL2 Shader Transitions across all 7 Acts!
// Each spans [t - half, t + half] smoothly morphing Outgoing Scene A into Incoming Scene B!
const GL_TRANSITIONS = [
  { t: 7.446,   half: 0.16, type: TRANSITION_TYPE.slitScan,       dir:  1 },
  { t: 11.095,  half: 0.17, type: TRANSITION_TYPE.irisMatch,      dir:  1 },
  { t: 16.000,  half: 0.18, type: TRANSITION_TYPE.hyperZoom,      dir:  1 },
  { t: 25.100,  half: 0.16, type: TRANSITION_TYPE.slitScan,       dir: -1 },
  { t: 29.709,  half: 0.17, type: TRANSITION_TYPE.kerrPortal,     dir:  1 }, // Act 1 -> Act 2
  { t: 37.067,  half: 0.16, type: TRANSITION_TYPE.irisMatch,      dir:  1 },
  { t: 44.452,  half: 0.17, type: TRANSITION_TYPE.datamoshTear,   dir:  1 }, // -> #15 HV Chamber
  { t: 47.672,  half: 0.18, type: TRANSITION_TYPE.hyperZoom,      dir:  1 }, // -> #16 Dizzy Vortex
  { t: 51.363,  half: 0.20, type: TRANSITION_TYPE.slitScan,       dir: -1 }, // -> #17 A.D. -> B.C.!
  { t: 55.083,  half: 0.18, type: TRANSITION_TYPE.kerrPortal,     dir:  1 }, // -> #18 Unite Hands
  { t: 59.223,  half: 0.18, type: TRANSITION_TYPE.voronoiShatter, dir:  1 }, // Act 2 -> Act 3 Chorus!
  { t: 74.045,  half: 0.16, type: TRANSITION_TYPE.slitScan,       dir:  1 }, // Act 3 -> Act 4
  { t: 85.078,  half: 0.18, type: TRANSITION_TYPE.irisMatch,      dir:  1 }, // -> Cathedral Rose
  { t: 95.465,  half: 0.16, type: TRANSITION_TYPE.hyperZoom,      dir:  1 },
  { t: 103.489, half: 0.18, type: TRANSITION_TYPE.kerrPortal,     dir:  1 }, // Act 4 -> Act 5
  { t: 110.900, half: 0.18, type: TRANSITION_TYPE.datamoshTear,   dir: -1 }, // -> Gravity Severance
  { t: 118.333, half: 0.20, type: TRANSITION_TYPE.voronoiShatter, dir:  1 }, // -> Erase Fragments
  { t: 125.708, half: 0.20, type: TRANSITION_TYPE.crimsonBleed,   dir:  1 }, // Act 5 -> Act 6 Crimson Breach!
  { t: 135.500, half: 0.17, type: TRANSITION_TYPE.voronoiShatter, dir: -1 }, // -> Voronoi Slash Montage
  { t: 139.800, half: 0.19, type: TRANSITION_TYPE.kerrPortal,     dir:  1 }, // -> Gargantua Cathedral
  { t: 147.660, half: 0.16, type: TRANSITION_TYPE.crimsonBleed,   dir:  1 }, // -> EXECUTION x 12!
  { t: 162.632, half: 0.19, type: TRANSITION_TYPE.voronoiShatter, dir:  1 }, // Act 6 -> Act 7 Climax!
  { t: 169.824, half: 0.18, type: TRANSITION_TYPE.kerrPortal,     dir:  1 }, // -> Climax Quantum Hands
  { t: 173.643, half: 0.18, type: TRANSITION_TYPE.hyperZoom,      dir:  1 }, // -> Droste Corridor
  { t: 191.356, half: 0.24, type: TRANSITION_TYPE.crimsonBleed,   dir:  1 }, // -> #51 Trapped in Crimson Love!
  { t: 198.200, half: 0.26, type: TRANSITION_TYPE.voronoiShatter, dir: -1 }, // -> #52 Anatomical Self-Execution!
  { t: 205.811, half: 0.16, type: TRANSITION_TYPE.crimsonBleed,   dir:  1 }, // -> #53 Final Guillotine EXECUTION!
];

function findActiveTransition(t) {
  for (let i = 0; i < GL_TRANSITIONS.length; i++) {
    const tr = GL_TRANSITIONS[i];
    if (t >= tr.t - tr.half && t <= tr.t + tr.half) {
      return tr;
    }
  }
  return null;
}

const _waveBuf = new Float32Array(64);
const _chromaBuf = new Float32Array(12);

function sampleAudio(t) {
  // V11 SUB-FRAME 120HZ LINEAR DSP INTERPOLATION: silky-smooth audio curves at 60fps, 120fps & arbitrary rates!
  const fps = features.meta.fps;
  const fPos = clamp(t * fps, 0, features.meta.n_frames - 1);
  const idx0 = Math.floor(fPos);
  const idx1 = Math.min(features.meta.n_frames - 1, idx0 + 1);
  const frac = fPos - idx0;
  const lerpArr = (arr) => (arr[idx0] + (arr[idx1] - arr[idx0]) * frac) / 200;

  let mel = null;
  if (features.mel32_30hz && features.mel32_30hz.length > 0) {
    const mPos = clamp(fPos * 0.5, 0, features.mel32_30hz.length - 1);
    const m0 = Math.floor(mPos);
    const m1 = Math.min(features.mel32_30hz.length - 1, m0 + 1);
    const mf = mPos - m0;
    const r0 = features.mel32_30hz[m0];
    const r1 = features.mel32_30hz[m1];
    mel = r0.map((v, i) => (v + (r1[i] - v) * mf) / 255);
  }

  let harm = lerpArr(features.mid);
  let perc = lerpArr(features.onset);
  let centroid = lerpArr(features.high);
  let flux = lerpArr(features.onset);
  let wave64 = null;
  let chroma = null;

  if (dspV7 && dspFrames > 0) {
    const f0 = clamp(idx0, 0, dspFrames - 1);
    const f1 = clamp(idx1, 0, dspFrames - 1);
    const b0 = f0 * 80;
    const b1 = f1 * 80;
    for (let i = 0; i < 64; i++) {
      const v0 = dspV7[b0 + i]; const s0 = (v0 > 127 ? v0 - 256 : v0) / 127.0;
      const v1 = dspV7[b1 + i]; const s1 = (v1 > 127 ? v1 - 256 : v1) / 127.0;
      _waveBuf[i] = s0 + (s1 - s0) * frac;
    }
    harm = (dspV7[b0 + 64] + (dspV7[b1 + 64] - dspV7[b0 + 64]) * frac) / 255.0;
    perc = (dspV7[b0 + 65] + (dspV7[b1 + 65] - dspV7[b0 + 65]) * frac) / 255.0;
    centroid = (dspV7[b0 + 66] + (dspV7[b1 + 66] - dspV7[b0 + 66]) * frac) / 255.0;
    flux = (dspV7[b0 + 67] + (dspV7[b1 + 67] - dspV7[b0 + 67]) * frac) / 255.0;
    for (let c = 0; c < 12; c++) {
      _chromaBuf[c] = (dspV7[b0 + 68 + c] + (dspV7[b1 + 68 + c] - dspV7[b0 + 68 + c]) * frac) / 255.0;
    }
    wave64 = _waveBuf;
    chroma = _chromaBuf;
  }

  return {
    bass:  lerpArr(features.bass),
    mid:   lerpArr(features.mid),
    high:  lerpArr(features.high),
    vocal: lerpArr(features.vocal),
    rms:   lerpArr(features.rms),
    onset: lerpArr(features.onset),
    beat:  lerpArr(features.beat_pulse),
    mel,
    wave64,
    harm,
    perc,
    centroid,
    flux,
    chroma,
  };
}

/**
 * Renders a single scene pass into target 2D context at exact song time `t`.
 */
function renderScenePass(targetCtx, t, audio) {
  const pal = paletteAt(t);
  const env = { pal, art, post, fx, gl3d, audio, lyrics, fps: TARGET_FPS };

  targetCtx.save();
  targetCtx.scale(TARGET_W / 1920, TARGET_H / 1080);
  // V12 ZERO-EDGE-BLEED GUARANTEE: Always clear full 1920x1080 scene buffer before drawing so ZERO stale pixels from a previous shot can EVER leak at viewport edges!
  targetCtx.fillStyle = '#03050B';
  targetCtx.fillRect(0, 0, 1920, 1080);
  targetCtx.imageSmoothingEnabled = true;
  targetCtx.imageSmoothingQuality = 'high';

  if (t < 29.709) {
    renderAct1(targetCtx, t, env);
  } else if (t < 59.223) {
    renderAct2(targetCtx, t, env);
  } else if (t < 74.045) {
    renderAct3(targetCtx, t, env);
  } else if (t < 103.489) {
    renderAct4(targetCtx, t, env);
  } else if (t < 125.708) {
    renderAct5(targetCtx, t, env);
  } else if (t < 162.632) {
    renderAct6(targetCtx, t, env);
  } else {
    renderAct7(targetCtx, t, env);
  }

  // Subtle 4K film-gate vernier, authentic Mili GodDrinksJava call-stack, 16-band micro-EQ & Morse beacon
  drawDirectorTelemetryOverlay(targetCtx, t, { audio, pal });
  targetCtx.restore();
}

/**
 * Pure deterministic frame render at exact song time t (seconds).
 * Executes Dual-Scene GPU Transition Shaders when inside a transition window,
 * plus always-on 10-tap Film Halation, Optical Chromatic Aberration & Visceral Heartbeat Vignette!
 */
function renderFrame(t) {
  const audio = sampleAudio(t);
  const tr = glPost.ok ? findActiveTransition(t) : null;

  // Dynamic optical & visceral horror modulation across the narrative arc
  const isCrimsonArc = t >= 125.708 && t < 208.15;
  const crimsonBase = isCrimsonArc
    ? (t >= 191.356 ? 0.85 : (t >= 147.66 ? 0.72 : 0.48))
    : (t >= 110.90 && t < 125.708 ? smoothstep(118.0, 125.708, t) * 0.28 : 0.0);
  const crimsonPulse = crimsonBase * (0.72 + 0.28 * Math.min(1, audio.perc * 1.1 + audio.beat * 0.6));
  const bloom = t >= 208.15 ? 0.34 : (0.44 + audio.rms * 0.22 + audio.perc * 0.16);
  const ca = t >= 208.15 ? 0.002 : (0.0055 + audio.flux * 0.009 + (isCrimsonArc ? 0.004 : 0));
  const tear = (t >= 125.71 && t <= 162.63) ? (0.28 + 0.48 * audio.perc) : 0;
  const crt = (t >= 207.35 && t < 208.15) ? smoothstep(207.35, 208.10, t) : 0;
  const fadeBlack = t < 0.28 ? (1 - smoothstep(0, 0.28, t)) : 0;

  if (tr) {
    // True Dual-Scene GPU Morph! Outgoing Scene A stays strictly on left side of cut; Incoming Scene B on right!
    const tA = Math.min(t, tr.t - 0.002);
    const tB = Math.max(t, tr.t + 0.002);
    renderScenePass(ctxA, tA, audio);
    renderScenePass(ctxB, tB, audio);
    const u = clamp((t - (tr.t - tr.half)) / (tr.half * 2), 0, 1);
    glPost.composite(canvasA, canvasB, {
      transType: tr.type,
      transProg: easeInOutCubic(u),
      transDir: tr.dir,
      t, bloom: bloom * 1.15, ca: ca * 1.3, crimsonPulse, tear,
      vignette: 0.26, crtCollapse: crt, fadeBlack,
    });
    return;
  }

  renderScenePass(ctxA, t, audio);
  // Keep Shaft subliminal flash cards & crisp non-GPU secondary accents on top of Canvas A
  ctxA.save();
  ctxA.scale(TARGET_W / 1920, TARGET_H / 1080);
  drawGlobalCutTransitions(ctxA, t, audio);
  ctxA.restore();

  if (glPost.ok) {
    glPost.composite(canvasA, null, {
      transType: 0, transProg: 0, transDir: 1,
      t, bloom, ca, crimsonPulse, tear,
      vignette: t >= 208.15 ? 0.20 : 0.26,
      crtCollapse: crt, fadeBlack,
    });
  } else {
    const pal = paletteAt(t);
    ctxA.save();
    ctxA.scale(TARGET_W / 1920, TARGET_H / 1080);
    post.applyFinal(ctxA, 1920, 1080, {
      t, pal, tear, vignette: t >= 208.15 ? 0.22 : 0.30, crtCollapse: crt, fadeBlack,
    });
    ctxA.restore();
  }
}

async function boot() {
  const [fRes, lRes, dspRes] = await Promise.all([
    fetch('/data/audio_features.json'),
    fetch('/data/lyrics.json'),
    fetch('/data/audio_dsp_v7.bin').catch(() => null),
    art.loadAll(),
  ]);
  features = await fRes.json();
  lyrics = await lRes.json();
  if (dspRes && dspRes.ok) {
    const ab = await dspRes.arrayBuffer();
    dspV7 = new Uint8Array(ab);
    dspFrames = Math.floor(dspV7.byteLength / 80);
  }

  let gpu = glPost.ok ? 'WebGL2-GLPost' : 'Canvas2D';
  try {
    const gl = glPost.gl || document.createElement('canvas').getContext('webgl2');
    const dbg = gl && gl.getExtension('WEBGL_debug_renderer_info');
    if (dbg) gpu = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) + (glPost.ok ? ' [GLPost-DualBuf]' : '');
  } catch {}

  // ---- Headless Still Audit / Direct CDP Export Mode ----
  if (STILL_MODE) {
    document.getElementById('controls')?.classList.add('hidden');
    window.__mv = {
      ready: true,
      gpu,
      duration: features.meta.duration,
      canvas: stageCanvas,
      renderFrame,
      renderStillDataUrl(t) {
        renderFrame(t);
        return stageCanvas.toDataURL('image/png');
      },
    };
    return;
  }

  // ---- Headless Export Mode ----
  if (EXPORT_MODE) {
    document.getElementById('controls')?.classList.add('hidden');
    const ws = new WebSocket(`ws://${location.host}/ws`);
    ws.binaryType = 'arraybuffer';
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    function sendAndAck(buf) {
      return new Promise((res, rej) => {
        ws.onmessage = () => res();
        ws.onerror = rej;
        ws.send(buf);
      });
    }
    window.__mv = {
      ready: true,
      gpu,
      canvas: stageCanvas,
      renderFrame,
      async finishH264() { await sendAndAck('eof'); },
    };
    return;
  }

  // ---- Interactive Live Browser Preview Mode ----
  const audioEl = new Audio('/audio/master.flac');
  const playBtn = document.getElementById('playBtn');
  const scrub = document.getElementById('scrub');
  const label = document.getElementById('timeLabel');
  scrub.max = String(features.meta.duration);

  let playing = false;
  playBtn.onclick = () => {
    if (!playing) { audioEl.play(); playing = true; playBtn.textContent = 'Pause'; }
    else { audioEl.pause(); playing = false; playBtn.textContent = 'Play'; }
  };
  scrub.oninput = () => {
    audioEl.currentTime = Number(scrub.value);
    if (!playing) renderFrame(audioEl.currentTime);
  };

  function tick() {
    const t = audioEl.currentTime || 0;
    scrub.value = String(t);
    const mm = String(Math.floor(t / 60)).padStart(2, '0');
    const ss = (t % 60).toFixed(2).padStart(5, '0');
    label.textContent = `${mm}:${ss} / 03:31.91`;
    renderFrame(t);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

boot().catch((err) => console.error('Boot error:', err));
