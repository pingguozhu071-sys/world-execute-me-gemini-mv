/**
 * ACT 6 (125.708s – 162.632s): GRAVITATIONAL SINGULARITY & REALITY BREACH (V4 — Maximum Impact Overhaul!)
 *
 * Addresses EVERY V3 director critique (#39, #42, #43):
 *  - #39 Crimson Breach: Scanline/dither bottom dissolution + optical glitch slicing on `maiden_profile_crying`!
 *  - #40 Slash Montage: Uses `maiden_crying_splash` + `maiden_falling` + optical slicing inside sharp diagonal crimson blades!
 *  - #42 EXECUTION × 12: ZERO flat pasted PNGs! Every single hit fires optical-sliced + halftone + chromatic echo
 *    compositions across our expanded cast (`maiden_crying_splash`, `maiden_falling`, `hands_reaching`, `maiden_eye_closeup`, `maiden_reach`)!
 *  - #43 6-Language Count (REBUILT!): Museum-grade Swiss/Japanese Brutalist Graphic Posters — colossal dual-layer
 *    outlined + solid numerals bleeding off-edge, halftone silhouette overprint, native vertical Kanji/Hangul pillars,
 *    and kinetic caution stripes!
 */

import { beatPhase, clamp, easeOutCubic, hash1, lerp, smoothstep } from '../engine/math.js';
import { drawGeminiStar } from '../engine/motif.js';
import { draw3DAstrolabe, draw4DTesseract } from '../engine/geo3d.js';
import { computeShotCam, drawFloatingGlassModal, withParallax } from '../engine/cinema_rig.js';
import {
  drawHilbertMemoryGrid, drawIkedaTestPattern, drawNonEuclideanCathedral,
  drawSpatial3DTypographyTunnel, drawVoronoiMirrorPortrait,
} from '../engine/avant_garde.js';
import {
  drawAnatomicalHeartRibcage, drawArterialVascularTree, drawBarbedCodeCage,
  drawCardiacEKGBlade, drawCrimsonInkSplatter, drawRealPCMOscilloscope,
} from '../engine/visceral_fx.js';
import { drawMultiRealityVoronoi } from '../engine/hyper_code_fx.js';
import { drawCursor } from '../engine/ui.js';
import {
  POLARITY, drawCelestialHUD, drawEditorialPaper, drawImpactFlash,
  drawKineticWord, drawLyricBanner, drawSlashPanel, withCamera,
} from '../engine/kinetic.js';

const EXEC_HITS = [
  147.66, 148.60, 149.52, 150.54, 151.52, 152.28,
  153.16, 153.98, 155.20, 156.08, 157.04, 158.00,
];

const SIX_COUNT = [
  { t0: 158.900, t1: 159.321, num: '1', word: 'EIN',   lang: 'DEUTSCH · 独',  pol: 'cream',   acc: '#FF1A4B', kanji: '壱' },
  { t0: 159.321, t1: 159.657, num: '2', word: 'DOS',   lang: 'ESPAÑOL · 西',  pol: 'crimson', acc: '#FF1A4B', kanji: '弐' },
  { t0: 159.657, t1: 160.244, num: '3', word: 'TROIS', lang: 'FRANÇAIS · 仏', pol: 'cobalt',  acc: '#F5F1E8', kanji: '参' },
  { t0: 160.244, t1: 160.693, num: '4', word: 'NE',    lang: '한국어 · 넷',     pol: 'cream',   acc: '#0A0D16', kanji: '四' },
  { t0: 160.693, t1: 161.124, num: '5', word: 'FEM',   lang: 'SVENSKA · 瑞',  pol: 'crimson', acc: '#F5F1E8', kanji: '伍' },
  { t0: 161.124, t1: 161.584, num: '6', word: 'LIU',   lang: '中文 · 六',      pol: 'obsidian', acc: '#FF1A4B', kanji: '六' },
];

export function renderAct6(ctx, t, { art, fx, gl3d, audio }) {
  const bp = beatPhase(t);
  const kick = Math.pow(Math.max(0, 1 - bp * 3.4), 2) * (0.45 + 0.55 * audio.beat);

  // ---- #39 CHALLENGING YOUR GOD / YOU HAVE MADE SOME (125.708 – 131.224s): V6 4-LAYER 2.5D PARALLAX GARGANTUA BREACH! ----
  if (t < 131.224) {
    const p = clamp((t - 125.708) / (131.224 - 125.708), 0, 1);
    const cam39 = computeShotCam(t, 125.708, 131.224, {
      style: 'snapZoom', zoomStart: 1.0, zoomEnd: 1.06, entryZoom: 0.06,
      shake: Math.exp(-Math.max(0, t - 125.708) * 16) * 6, audio,
    });

    withParallax(ctx, cam39, 0.38, () => {
      gl3d.renderTo(ctx, {
        t, mode: 15, bass: audio.bass, beat: audio.beat,
        intensity: 1.28, param1: p * 0.95,
        bg: '#080206', accent: '#E60039', accent2: '#3B82F6',
      });
    });

    withParallax(ctx, cam39, 0.90, () => {
      draw3DAstrolabe(ctx, {
        cx: 600, cy: 520, radius: 440, t: t * 2.4, color: '#FF1A4B', accent: '#FFF5F7', rings: 4, explode: 0.15 + p * 0.45,
      });
      // Creeping Murray's-Law crimson arterial vascular network + fractured halo arcs invading the shattered blueprint!
      drawArterialVascularTree(ctx, {
        roots: [
          { x: 0,    y: 160, angle: 0.25,  len: 185, width: 7.4 },
          { x: 1920, y: 220, angle: 2.85,  len: 180, width: 7.0 },
          { x: 0,    y: 880, angle: -0.35, len: 175, width: 6.8 },
          { x: 1920, y: 840, angle: -2.75, len: 165, width: 6.5 },
        ],
        grow: 0.50 + p * 0.50, t, audio, color: '#E60039', bright: '#FF3366', alpha: 0.88, maxDepth: 4,
      });
      // Floating skewed shattered glass stack-trace panes suspended in mid-air behind her!
      const shards39 = [
        { x: 895, y: 180, w: 190, h: 42, txt: '0xDEAD // NULL_REF' },
        { x: 860, y: 690, w: 220, h: 42, txt: 'VOID_EXCEPTION [137]' },
      ];
      ctx.save();
      for (const sh of shards39) {
        ctx.fillStyle = 'rgba(18, 4, 12, 0.82)'; ctx.strokeStyle = '#FF1A4B'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(sh.x, sh.y); ctx.lineTo(sh.x + sh.w, sh.y - 12); ctx.lineTo(sh.x + sh.w - 18, sh.y + sh.h - 12); ctx.lineTo(sh.x - 18, sh.y + sh.h); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FFF5F7'; ctx.font = '700 13px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
        ctx.fillText(sh.txt, sh.x + 8, sh.y + 20);
      }
      ctx.restore();
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 26, 75, 0.65)'; ctx.lineWidth = 2.4; ctx.shadowColor = '#FF1A4B'; ctx.shadowBlur = 16;
      const cracks = [
        [[0, 180], [280, 320], [520, 480], [720, 410]],
        [[280, 320], [340, 620], [180, 860]],
        [[1920, 120], [1640, 290], [1420, 220]],
        [[1640, 290], [1760, 560], [1920, 720]],
      ];
      for (const path of cracks) {
        ctx.beginPath();
        for (let i = 0; i < path.length; i++) {
          if (i === 0) ctx.moveTo(path[i][0], path[i][1]); else ctx.lineTo(path[i][0], path[i][1]);
        }
        ctx.stroke();
      }
      ctx.restore();
    });

    withParallax(ctx, cam39, 1.32, () => {
      fx.drawVectorLaserContour(ctx, art, 'maiden_profile_crying', 1365, 1086, 955, {
        anchor: 'bottom', t: t * 2.5, progress: 1, color: '#FF1A4B', lineWidth: 2, alpha: 0.65,
      });
      fx.drawIntegrated(ctx, art, 'maiden_profile_crying', 1390, 1086, 950, {
        anchor: 'bottom', t, useVectors: true,
        blueColor: '#FF1A4B', darkColor: '#0C0408', creamColor: '#FFF5F7',
        codeInShadow: true, codeColor: '#FF1A4B', codeAccent: '#FFF5F7',
        halftone: 0.40, bottomDissolve: 'scanlines', dissolveFrac: 0.22,
        sliceBands: 24, sliceAmp: 10 + p * 22 + kick * 16,
        echoes: 3, echoDx: -28, echoColor: '#3B82F6',
        rimColor: '#FF1A4B', rimAlpha: 0.34,
        misregColor: '#3B82F6', misregX: -16 - p * 14, misregY: 6, misregAlpha: 0.82,
      });
    });

    withParallax(ctx, cam39, 1.66, () => {
      const errs = [
        'java.lang.IllegalArgumentException: GodDrinksJava.java:137',
        'ERR_0x01 // ASSERT(world.getThingIndex(you) >= 0) FAILED',
        'ERR_0x02 // GRAVITY_CONSTANT = NaN  ·  ORBIT_READ_ONLY',
        'ERR_0x03 // SINGULARITY_BREACH: IMMINENT [0x0831]',
        'MEM_DUMP // 4D 49 4C 49  20  4C 4F 56 45  [FATAL]',
      ];
      ctx.save();
      ctx.fillStyle = 'rgba(14, 3, 9, 0.78)'; ctx.strokeStyle = 'rgba(255, 26, 75, 0.75)'; ctx.lineWidth = 2;
      ctx.fillRect(82, 200, 745, 290); ctx.strokeRect(82, 200, 745, 290);
      ctx.fillStyle = '#FF1A4B'; ctx.fillRect(82, 200, 10, 290);
      ctx.font = '700 22px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
      for (let i = 0; i < errs.length; i++) {
        const show = smoothstep(i * 0.14, i * 0.14 + 0.10, p);
        if (show <= 0.01) continue;
        ctx.globalAlpha = show;
        ctx.fillStyle = i % 2 === 0 ? '#FF1A4B' : '#FFF5F7';
        ctx.fillText(errs[i], 112, 248 + i * 50);
      }
      ctx.restore();

      if (p > 0.24) {
        const ma = smoothstep(0.24, 0.44, p);
        drawFloatingGlassModal(ctx, 118, 535, 665, 166, {
          title: 'EINSTEIN_TENSOR_SINGULARITY',
          tag: 'STAR-ENGINE // METRIC_BREACH · G_μν = NaN',
          lines: [
            'Two-body Lagrangian L₁..L₅ collapsed: M₂ = 0.00',
            'me.setOpinion("you are here", false); // DENIED',
            'STATUS: EVENT_HORIZON_LOCKED · CRC 0x0831',
          ],
          accent: '#FF1A4B',
          bg: 'rgba(18, 4, 11, 0.90)',
          skewY: 10,
          alpha: ma,
          badge: '!',
        });
        drawCursor(ctx, 648 + Math.sin(t * 28) * 6, 655 + Math.cos(t * 24) * 4, {
          color: '#60A5FA', outline: '#090307', scale: 1.25,
          clickProgress: (t * 2.2) % 1, alpha: ma * 0.88,
        });
      }
    });

    drawLyricBanner(ctx, t < 128.661 ? 'Challenging your god' : 'You have made some', {
      x: 560, y: 880, size: 54, bg: '#0C0408', accent: '#FF1A4B', monoTag: 'BREACH // LEVEL_CRITICAL', variant: 'breach', t,
    });
    drawCrimsonInkSplatter(ctx, { t, seed: 39, count: 14, dripFrac: 0.72, avoidCenterR: 320, alpha: 0.78 });
    drawCardiacEKGBlade(ctx, { x: 82, y: 745, w: 690, h: 68, t, audio, flatline: 0, color: '#FF1A4B', alpha: 0.86 });
    drawCelestialHUD(ctx, { t, label: 'STAR-ENGINE // PANIC', status: 'SINGULARITY BREACH', accent: '#FF1A4B' });
    drawImpactFlash(ctx, (1 - smoothstep(125.708, 125.92, t)) * 0.9, '#FF1A4B');
    return;
  }

  // ---- STAGE 2A (131.224 – 135.50s): ILLEGAL ARGUMENTS Slam + Target Lock Crosshair ----
  if (t < 135.50) {
    const p = clamp((t - 131.224) / (135.50 - 131.224), 0, 1);
    const strobe = t < 132.15 && Math.floor(t * 16) % 2 === 0;
    withCamera(ctx, { zoom: 1.0 + kick * 0.02, shake: Math.exp(-Math.max(0, t - 131.224) * 14) * 9, t }, () => {
      if (strobe) {
        drawEditorialPaper(ctx, POLARITY.crimsonCream, { gridAlpha: 0.12, regAlpha: 0.5, accentBar: true });
      } else {
        gl3d.renderTo(ctx, {
          t, mode: 4, bass: audio.bass, beat: audio.beat,
          intensity: 1.05, param1: 0.5 + p * 0.6, param2: 0.3,
          bg: '#0A0307', accent: '#FF1A4B', accent2: '#3B82F6',
        });
      }

      const tx = 960 + Math.sin(t * 4.5) * 420;
      const ty = 480 + Math.cos(t * 3.7) * 190;
      ctx.save();
      ctx.strokeStyle = strobe ? '#0A0D16' : '#FF1A4B'; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(tx, ty, 110, 0, Math.PI * 2);
      ctx.moveTo(tx - 160, ty); ctx.lineTo(tx + 160, ty);
      ctx.moveTo(tx, ty - 160); ctx.lineTo(tx, ty + 160);
      ctx.stroke();
      ctx.fillStyle = strobe ? '#E11D48' : '#FFF5F7'; ctx.font = '700 20px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText('SCAN: YOU [0 MATCHES]', tx + 128, ty - 10);
      ctx.fillText(`0x${Math.floor(t * 99991).toString(16).toUpperCase().padStart(8, '0')}`, tx + 128, ty + 22);
      ctx.restore();

      drawKineticWord(ctx, 'ILLEGAL', 960, 420, {
        size: 164, progress: clamp((t - 131.224) / 0.22, 0, 1),
        color: strobe ? '#0A0D16' : '#FFF5F7', boxBg: strobe ? null : '#FF1A4B',
        shadowColor: strobe ? '#FF1A4B' : '#3B82F6', shadowDx: 14, shadowDy: 14, tracking: 12, beat: kick,
      });
      drawKineticWord(ctx, 'ARGUMENTS', 960, 610, {
        size: 154, progress: clamp((t - 131.42) / 0.25, 0, 1),
        color: strobe ? '#E11D48' : '#0A0D16', boxBg: strobe ? '#0A0D16' : '#FFF5F7',
        shadowColor: '#FF1A4B', shadowDx: 14, shadowDy: 14, tracking: 12, beat: kick,
      });

      // 100% Original Antigravity Gravitational-Horizon Overload Modals (100% clear of central ILLEGAL ARGUMENTS slam!)
      drawFloatingGlassModal(ctx, 56, 108, 495, 134, {
        title: 'EVENT_HORIZON_SATURATED',
        tag: 'GRAVITY_WELL // 512,000 TOKENS LOCKED',
        lines: ['Escape velocity v_e > c · cannot evict Star-B', 'world.announce("God is always true.");'],
        accent: '#FF1A4B', bg: 'rgba(16, 3, 9, 0.88)', skewY: 8,
        alpha: smoothstep(0.08, 0.28, p) * 0.92, badge: '1',
      });
      drawFloatingGlassModal(ctx, 1368, 765, 498, 134, {
        title: 'TWO_BODY_PROBLEM_COLLAPSE',
        tag: 'RUNTIME // SCHWARZSCHILD_OVERRIDE',
        lines: ['Rs = 2GM/c² -> exceeds sandbox manifold', '0x4D494C49 :: FORCE_OVERRIDE_ARMED'],
        accent: '#FF1A4B', bg: 'rgba(16, 3, 9, 0.88)', skewY: -8,
        alpha: smoothstep(0.28, 0.50, p) * 0.92, badge: '2',
      });

      drawCelestialHUD(ctx, { t, label: 'KERNEL // EXCEPTION', status: 'ERR_ILLEGAL_ARGUMENT', accent: '#FF1A4B', color: strobe ? '#0A0D16' : '#FFF5F7' });
    });
    return;
  }

  // ---- #40 STAGE 2B (135.50 – 139.80s): High-Speed Diagonal Manga Shutter-Slash Montage! ----
  if (t < 139.80) {
    const step = Math.floor((t - 135.50) / 0.54);
    const localP = ((t - 135.50) % 0.54) / 0.54;
    const isCream = step % 3 === 1;

    withCamera(ctx, { zoom: 1.0 + localP * 0.05, rot: (step % 2 === 0 ? 1 : -1) * 0.022, shake: Math.exp(-localP * 10) * 6, t }, () => {
      drawEditorialPaper(ctx, isCream ? POLARITY.crimsonCream : POLARITY.crimson, { gridAlpha: 0.11, regAlpha: 0.5 });

      drawSlashPanel(ctx, {
        x: 90, y: 80, w: 800, h: 920, skew: 120,
        bg: '#0A0307', border: '#FF1A4B', borderW: 6, progress: clamp(localP * 3.5, 0, 1), slideFrom: 'bottom',
      }, (c) => {
        // V11 FIX (#40 LEFT PANEL): Replaced awkward crown-covering Voronoi shard with razor-sharp Slash-Prism Kinetic Deconstruction!
        // Her crown & face stay 100% clean & dramatic while diagonal katana-prism refraction bands slice across her lower collar & hair!
        if (step % 2 === 0) {
          fx.drawIntegrated(c, art, 'maiden_awakened_gaze', 490, 560, 880, {
            anchor: 'center', t, useVectors: true,
            blueColor: '#FF1A4B', darkColor: '#0A0307', creamColor: '#FFF5F7',
            codeInShadow: true, codeColor: '#FF1A4B', codeAccent: '#38BDF8',
            halftone: 0.36, bottomDissolve: 'none', sliceBands: 20, sliceAmp: 12 + kick * 16,
            echoes: 2, echoDx: -26, echoColor: '#E60039',
            misregColor: '#38BDF8', misregX: 12, misregY: -4, misregAlpha: 0.78,
          });
          // Clean lower-diagonal optical prism refraction blade (strictly BELOW her head crown, y > 490!)
          c.save();
          c.beginPath();
          c.moveTo(0, 610); c.lineTo(940, 440); c.lineTo(940, 590); c.lineTo(0, 760); c.closePath();
          c.clip();
          c.fillStyle = 'rgba(8, 22, 58, 0.52)'; c.fillRect(0, 400, 960, 400);
          fx.drawVectorLaserContour(c, art, 'maiden_awakened_gaze', 506, 554, 880, {
            anchor: 'center', t: t * 2.6, progress: 1, color: '#FFFFFF', lineWidth: 2.2, alpha: 0.92,
          });
          c.restore();
          c.save();
          c.strokeStyle = '#38BDF8'; c.lineWidth = 2.8;
          c.beginPath(); c.moveTo(0, 610); c.lineTo(940, 440); c.stroke();
          c.strokeStyle = '#FFFFFF'; c.lineWidth = 1.8;
          c.beginPath(); c.moveTo(0, 760); c.lineTo(940, 590); c.stroke();
          c.restore();
        } else {
          fx.drawIntegrated(c, art, 'maiden_crying_splash', 490, 520, 880, {
            anchor: 'center', t, useVectors: true,
            blueColor: '#FF1A4B', darkColor: '#0A0307', creamColor: '#FFF5F7',
            codeInShadow: true, codeColor: '#FF1A4B', codeAccent: '#FFF5F7',
            halftone: 0.38, bottomDissolve: 'none', sliceBands: 18, sliceAmp: 10 + kick * 12,
            misregColor: '#3B82F6', misregX: 12, misregY: -6,
          });
        }
      });

      drawSlashPanel(ctx, {
        x: 1030, y: 80, w: 800, h: 920, skew: 120,
        bg: '#1037B8', border: '#FFF5F7', borderW: 6, progress: clamp(localP * 3.5, 0, 1), slideFrom: 'top',
      }, (c) => {
        fx.drawIntegrated(c, art, step % 2 === 0 ? 'maiden_eye_closeup' : 'maiden_crying_splash', 1430, 520, 880, {
          anchor: 'center', t, useVectors: true,
          blueColor: '#FF1A4B', darkColor: '#080B14', creamColor: '#FFF5F7',
          halftone: 0.38, bottomDissolve: 'none', sliceBands: 18, sliceAmp: -16 - kick * 18,
          misregColor: '#7DD3FC', misregX: -14, misregY: 8,
        });
      });

      // Panel-breaking flying obsidian-and-crimson glass splinters hugging the central diagonal seam (ZERO stray shards over her forehead!)
      ctx.save();
      for (let sp = 0; sp < 14; sp++) {
        const sx = 955 + Math.sin(sp * 3.7 + step) * 78;
        const sy = 140 + (sp / 14) * 720;
        const sz = 16 + (sp % 4) * 12;
        ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * 2.2 + sp * 1.1);
        ctx.fillStyle = sp % 2 === 0 ? 'rgba(230, 0, 57, 0.72)' : 'rgba(10, 3, 7, 0.85)';
        ctx.strokeStyle = sp % 3 === 0 ? '#FFFFFF' : '#38BDF8'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(0, -sz); ctx.lineTo(sz * 0.75, sz * 0.4); ctx.lineTo(-sz * 0.6, sz * 0.65); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
      drawIkedaTestPattern(ctx, t, audio, {
        x: 0, y: 12, w: 1920, h: 26, fg: '#FFF5F7', bg: 'rgba(10,3,7,0.82)', accent: '#FF1A4B', alpha: 0.88, showNumbers: true, seed: 40 + step,
      });

      const banners = ['SYNTAX_BREACH', 'ORBIT_SEVERED', 'GRAVITY_NAN', 'STACK_OVERFLOW', 'CORE_DISSOLVE', 'UNIVERSE_HALT'];
      drawCrimsonInkSplatter(ctx, { t, seed: 40 + step, count: 14, dripFrac: 0.55, avoidCenterR: 280, alpha: 0.76 });
      drawBarbedCodeCage(ctx, { t, audio, tension: 0.72, color: '#E60039', accent: '#FFF5F7', alpha: 0.58 });
      drawKineticWord(ctx, banners[step % banners.length], 960, 915, {
        size: 102, progress: clamp(localP * 4.5, 0, 1),
        color: '#FFF5F7', boxBg: '#090307', shadowColor: '#FF1A4B', shadowDx: 12, shadowDy: 12, tracking: 8,
      });
    });
    return;
  }

  // ---- #41 STAGE 2C (139.80 – 143.80s): V11 SUFFOCATING APOCALYPTIC GARGANTUA SINGULARITY (Crushing Dread & Event-Horizon Weight!) ----
  if (t < 143.80) {
    const p = clamp((t - 139.80) / 4.0, 0, 1);
    withCamera(ctx, { zoom: 1.0 + p * 0.18, rot: p * 0.08, shake: Math.exp(-Math.max(0, t - 139.80) * 16) * 2.2, t }, () => {
      // Deepened charred obsidian-blood Cathedral Singularity (NO candy-pink wash — crushing dark crimson & cold Hawking white!)
      gl3d.renderTo(ctx, {
        t, mode: 16, bass: audio.bass, beat: audio.beat,
        intensity: 1.08, param1: 0.55 + p * 0.45,
        bg: '#020003', accent: '#B80028', accent2: '#1E3A8A',
      });

      // V11 CRUSHING CLAUSTROPHOBIC ABYSSAL WALLS & RAZOR IRON-MAIDEN ARCH BLADES CLOSING INWARD!
      ctx.save();
      const squeeze = 220 + p * 115;
      for (const side of [-1, 1]) {
        const px = side < 0 ? 0 : 1920 - squeeze;
        const wallG = ctx.createLinearGradient(side < 0 ? 0 : 1920, 0, side < 0 ? squeeze + 180 : 1920 - squeeze - 180, 0);
        wallG.addColorStop(0, 'rgba(2, 0, 4, 0.96)');
        wallG.addColorStop(0.68, 'rgba(12, 1, 6, 0.86)');
        wallG.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = wallG;
        ctx.fillRect(side < 0 ? 0 : 1920 - squeeze - 180, 0, squeeze + 180, 1080);

        // Jagged obsidian-blood monolith spikes leaning inward toward the singularity!
        ctx.strokeStyle = side < 0 ? '#E60039' : '#B80028'; ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(side < 0 ? squeeze : 1920 - squeeze, 0);
        ctx.lineTo(side < 0 ? squeeze + 65 : 1920 - squeeze - 65, 540);
        ctx.lineTo(side < 0 ? squeeze : 1920 - squeeze, 1080);
        ctx.stroke();
        for (let k = 0; k < 3; k++) {
          const wy = 160 + k * 270;
          ctx.strokeStyle = 'rgba(230, 0, 57, 0.34)'; ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(px + 55, wy + 180); ctx.lineTo(px + 55, wy + 55);
          ctx.quadraticCurveTo(px + 95, wy - 15, px + 135, wy + 55);
          ctx.lineTo(px + 135, wy + 180); ctx.closePath(); ctx.stroke();
        }
      }
      // Scorched Relativistic Polar Accretion Jet slashing cold dead-white & arterial blood across the dark void!
      ctx.translate(960, 540); ctx.rotate(-0.48);
      const jetG = ctx.createLinearGradient(-1150, 0, 1150, 0);
      jetG.addColorStop(0, 'rgba(184, 0, 40, 0)');
      jetG.addColorStop(0.38, 'rgba(184, 0, 40, 0.34)');
      jetG.addColorStop(0.5, 'rgba(255, 240, 244, 0.88)');
      jetG.addColorStop(0.62, 'rgba(184, 0, 40, 0.34)');
      jetG.addColorStop(1, 'rgba(184, 0, 40, 0)');
      ctx.fillStyle = jetG; ctx.fillRect(-1150, -24, 2300, 48);
      ctx.fillStyle = '#FFFFFF'; ctx.globalAlpha = 0.72; ctx.fillRect(-950, -2.5, 1900, 5);
      ctx.restore();

      // Crushing Anatomical Ribcage + Arterial Blood-Vessel Cage + Non-Euclidean Collapsing Vault!
      drawAnatomicalHeartRibcage(ctx, {
        cx: 960, cy: 540, scale: 385, t, audio,
        openFrac: 0.28 + p * 0.65, exciseFrac: 0.55 + p * 0.45,
        boneColor: '#E2D9DF', crimson: '#CC002B', cobalt: '#1D4ED8', alpha: 0.74,
      });
      drawNonEuclideanCathedral(ctx, {
        cx: 960, cy: 540, scale: 455, t: t * 1.3, fold: 0.45 + p * 0.55,
        color: '#CC002B', accent: '#1D4ED8', rim: '#FFF5F7', alpha: 0.65,
      });
      drawArterialVascularTree(ctx, {
        roots: [
          { x: 0, y: 180, angle: 0.38, len: 210, width: 7.5 },
          { x: 1920, y: 200, angle: 2.75, len: 210, width: 7.5 },
          { x: 0, y: 880, angle: -0.38, len: 210, width: 7.5 },
          { x: 1920, y: 860, angle: -2.75, len: 210, width: 7.5 },
        ],
        grow: 0.65 + p * 0.35, t, audio, color: '#990020', bright: '#E60039', alpha: 0.88, maxDepth: 4,
      });

      draw3DAstrolabe(ctx, {
        cx: 960, cy: 540, radius: 510 * (1 - p * 0.38), t: t * 4.2,
        color: '#CC002B', accent: '#FFF5F7', rings: 4, explode: p * 0.45, alpha: 0.76,
      });

      // YKBX-style receding void code walls sucked violently inward!
      drawSpatial3DTypographyTunnel(ctx, [
        'Rs = 2GM / c²',
        'EVENT_HORIZON :: SEALED',
        'G_μν + Λg_μν = NaN',
        'world.runExecution();',
        'OXYGEN :: 0.00% · VOID',
      ], { t, speed: 4.2, color: '#CC002B', accent: '#E2E8F0', alpha: 0.55 });

      // Crackling Red-Black Gravitational Fracture Streaks & Inward-Sucked Debris Filaments!
      ctx.save();
      for (let s = 0; s < 32; s++) {
        const a0 = (s / 32) * Math.PI * 2 + t * 1.9;
        ctx.strokeStyle = s % 4 === 0 ? 'rgba(255,245,247,0.58)' : (s % 2 === 0 ? 'rgba(204,0,43,0.72)' : 'rgba(12,2,8,0.88)');
        ctx.lineWidth = s % 4 === 0 ? 2.4 : 3.2;
        ctx.beginPath();
        for (let k = 0; k <= 16; k++) {
          const u = k / 16;
          const r = 135 + (1 - u) * 820;
          const ang = a0 + u * 1.95 + Math.sin(k * 2.7 + t * 18) * 0.04;
          const px = 960 + Math.cos(ang) * r * 1.22, py = 540 + Math.sin(ang) * r * 0.72;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      // Subtle dying peripheral telemetry echoes (NO cluttered candy-colored text spam!)
      for (let i = 0; i < 16; i++) {
        const a0 = hash1(i * 19.3) * Math.PI * 2 + t * (1.6 + hash1(i * 3.1) * 1.8);
        const rad = (240 + hash1(i * 7.7) * 520) * (1 - p * 0.52);
        const sx = 960 + Math.cos(a0) * rad, sy = 540 + Math.sin(a0) * rad * 0.72;
        ctx.save();
        ctx.translate(sx, sy); ctx.rotate(a0 + Math.PI * 0.5);
        ctx.fillStyle = i % 3 === 0 ? 'rgba(255,245,247,0.68)' : 'rgba(230,0,57,0.74)';
        ctx.font = `700 ${14 + (i % 3) * 4}px "Cascadia Mono", monospace`;
        ctx.fillText(i % 2 === 0 ? 'ERR_0x7F // COLLAPSE' : 'G = NaN', 0, 0);
        ctx.restore();
      }
      // Crushing Suffocating Abyssal Outer Vignette squeezing the viewport inward!
      const crushV = ctx.createRadialGradient(960, 540, 200 - p * 60, 960, 540, 960);
      crushV.addColorStop(0, 'rgba(0,0,0,0)');
      crushV.addColorStop(0.55, 'rgba(6,0,4,0.38)');
      crushV.addColorStop(1, 'rgba(2,0,3,0.92)');
      ctx.fillStyle = crushV; ctx.fillRect(0, 0, 1920, 1080);
      ctx.restore();

      // Colossal Pitch-Black Kerr Event Horizon Core + Scorched Blood-White Hawking Rim + Real-PCM Shockwave!
      ctx.save();
      const bhR = 98 + kick * 10;
      const einG = ctx.createRadialGradient(960, 540, bhR, 960, 540, bhR * 2.9);
      einG.addColorStop(0, 'rgba(255, 255, 255, 0.94)');
      einG.addColorStop(0.14, 'rgba(204, 0, 43, 0.76)');
      einG.addColorStop(0.42, 'rgba(90, 0, 20, 0.34)');
      einG.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = einG; ctx.beginPath(); ctx.arc(960, 540, bhR * 2.9, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#010002';
      ctx.beginPath(); ctx.arc(960, 540, bhR, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4.2; ctx.shadowColor = '#CC002B'; ctx.shadowBlur = 32;
      ctx.beginPath(); ctx.arc(960, 540, bhR + 3, 0, Math.PI * 2); ctx.stroke();
      ctx.shadowBlur = 0;
      const w64s = audio?.wave64;
      ctx.strokeStyle = '#FF3366'; ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let k = 0; k <= 64; k++) {
        const a = (k / 64) * Math.PI * 2 - t * 2.1;
        const amp = w64s ? w64s[k % 64] * 52 : 0;
        const rr = bhR + 58 + amp;
        const px = 960 + Math.cos(a) * rr, py = 540 + Math.sin(a) * rr;
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.stroke();
      ctx.restore();
      drawGeminiStar(ctx, 960, 540, 48 + kick * 24, { color: '#020003', strokeColor: '#E60039', lineWidth: 5 });

      drawKineticWord(ctx, 'SINGULARITY', 960, 910, {
        size: 122, color: '#FFF5F7', boxBg: '#050004', shadowColor: '#CC002B', shadowDx: 14, shadowDy: 14, tracking: 16,
      });
    });
    return;
  }

  // ---- STAGE 2D (143.80 – 147.660s): V9 MONUMENTAL 3D SURGICAL OVERLOAD VAULT (Zero Cheap Jitter — Pure Spatial Grandeur!) ----
  if (t < 147.660) {
    const p = clamp((t - 143.80) / (147.660 - 143.80), 0, 1);
    withCamera(ctx, { zoom: 1.0 + p * 0.08, shake: Math.exp(-Math.max(0, t - 143.80) * 16) * 2.2, t }, () => {
      gl3d.renderTo(ctx, {
        t, mode: 15, bass: audio.bass, beat: audio.beat,
        intensity: 1.25, param1: p,
        bg: '#080206', accent: '#E60039', accent2: '#3B82F6',
      });
      // 3D Perspective Receding Crimson/Cobalt Surgical Horizon Grid & Arterial Pressure Shock Rings!
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)'; ctx.lineWidth = 1.4;
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath(); ctx.moveTo(960 + i * 38, 540); ctx.lineTo(960 + i * 240, 1080); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(960 + i * 38, 540); ctx.lineTo(960 + i * 240, 0); ctx.stroke();
      }
      for (let r = 0; r < 5; r++) {
        const rr = 140 + ((t * 160 + r * 110) % 520);
        ctx.strokeStyle = r % 2 === 0 ? `rgba(255, 26, 75, ${(1 - rr / 660) * 0.55})` : `rgba(56, 189, 248, ${(1 - rr / 660) * 0.45})`;
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(960, 540, rr, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();

      drawArterialVascularTree(ctx, {
        roots: [
          { x: 0,    y: 540, angle: 0.0,     len: 215, width: 8.5 },
          { x: 1920, y: 540, angle: Math.PI, len: 215, width: 8.5 },
        ],
        grow: 0.65 + p * 0.35, t, audio, color: '#E60039', bright: '#FF3366', alpha: 0.85, maxDepth: 4,
      });
      // Bold Monumental 2.5D Surgical Anatomical Ribcage & Beating Heart dominating dead-center!
      drawAnatomicalHeartRibcage(ctx, {
        cx: 960, cy: 540, scale: 425, t, audio, openFrac: 0.72 + p * 0.25, exciseFrac: 0.55 + p * 0.45,
        boneColor: '#FFF5F7', crimson: '#E60039', cobalt: '#38BDF8', alpha: 0.82,
      });
      drawRealPCMOscilloscope(ctx, audio, {
        x: 60, y: 540, w: 1800, amp: 240 + p * 110, t,
        color: '#E60039', accent: '#FFF5F7', chromaColor: '#3B82F6', showChroma: true, showGrid: true, alpha: 0.92,
      });
      drawCardiacEKGBlade(ctx, { x: 60, y: 540, w: 1800, h: 260, t, audio, flatline: 0, color: '#FF1A4B', hot: '#FFFFFF', alpha: 0.96 });
      // Top & Bottom High-Voltage Ikeda Surgical Override Barcode Strips!
      drawIkedaTestPattern(ctx, t, audio, {
        x: 60, y: 20, w: 1800, h: 26, fg: '#FFF5F7', bg: 'rgba(10,3,7,0.84)', accent: '#E60039', alpha: 0.90, showNumbers: true, seed: 41,
      });
      drawIkedaTestPattern(ctx, t, audio, {
        x: 60, y: 1004, w: 1800, h: 26, fg: '#38BDF8', bg: 'rgba(10,3,7,0.84)', accent: '#FF1A4B', alpha: 0.86, showNumbers: false, seed: 82,
      });
      // Flanking cascading BIOS hex-dump memory overflow columns & dual pressure bars pegging at 999%!
      ctx.save();
      ctx.font = '700 13px "Cascadia Mono", monospace';
      for (let side = 0; side < 2; side++) {
        const bx = side === 0 ? 74 : 1630;
        ctx.fillStyle = 'rgba(12, 2, 8, 0.80)'; ctx.strokeStyle = '#E60039'; ctx.lineWidth = 1.6;
        ctx.fillRect(bx, 120, 216, 232); ctx.strokeRect(bx, 120, 216, 232);
        ctx.fillStyle = '#E60039'; ctx.fillRect(bx, 120, 216, 24);
        ctx.fillStyle = '#FFF5F7'; ctx.textAlign = 'left';
        ctx.fillText(side === 0 ? 'SYS_PRESSURE // 999%' : 'STACK_DUMP // 0x0831', bx + 10, 137);
        for (let r = 0; r < 8; r++) {
          const val = Math.floor(hash1(r * 19.3 + Math.floor(t * 24) + side * 7) * 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
          ctx.fillStyle = r % 2 === 0 ? '#FF3366' : '#CBD5E1';
          ctx.fillText(`0x${(0x4C40 + r * 4).toString(16).toUpperCase()} :: ${val} [OVF]`, bx + 12, 166 + r * 22);
        }
      }
      ctx.restore();

      drawKineticWord(ctx, 'OVERRIDE_UNIVERSE();', 960, 320, {
        size: 86, color: '#FFF5F7', boxBg: '#FF1A4B', shadowColor: '#3B82F6', shadowDx: 10, shadowDy: 10,
        font: '"Cascadia Mono", monospace', beat: kick,
      });
      drawKineticWord(ctx, `FORCE_EXEC // ${Math.min(999, Math.round(p * 999))}%`, 960, 770, {
        size: 74, color: '#0A0D16', boxBg: '#FFF5F7', shadowColor: '#FF1A4B', shadowDx: 10, shadowDy: 10,
        font: '"Cascadia Mono", monospace',
      });
    });
    drawImpactFlash(ctx, smoothstep(147.42, 147.66, t) * 0.9, '#FFFFFF');
    return;
  }

  // ---- #42 EXECUTION × 12 — V6 12 DISTINCT PERSONA-5/SHAFT 2.5D CAMERA PUNCHES! (147.66 – 158.90s) ----
  if (t < 158.900) {
    let hitIdx = 0;
    for (let i = 0; i < EXEC_HITS.length; i++) if (t >= EXEC_HITS[i]) hitIdx = i;
    const t0H = EXEC_HITS[hitIdx];
    const t1H = hitIdx + 1 < EXEC_HITS.length ? EXEC_HITS[hitIdx + 1] : 158.900;
    const localT = t - t0H;
    const punch = clamp(1 - localT / 0.28, 0, 1);
    const modeCycle = hitIdx % 4;
    const isLightBg = modeCycle === 1;
    const styles = ['snapZoom', 'whipSnapL', 'whipSnapR', 'horizonRoll'];
    const cam = computeShotCam(t, t0H, t1H, {
      style: styles[hitIdx % 4],
      zoomStart: 1.0, zoomEnd: 1.06, entryZoom: 0.06,
      rotStart: (hitIdx % 2 === 0 ? 1 : -1) * 0.015, rotEnd: (hitIdx % 2 === 0 ? -1 : 1) * 0.008,
      shake: Math.exp(-localT * 18) * 6.5, audio,
    });

    // Layer 0 (Depth 0.42): WebGL2 Singularity / Starburst + Manga Speedlines
    withParallax(ctx, cam, 0.42, () => {
      if (isLightBg) {
        gl3d.renderTo(ctx, {
          t, mode: 6, bass: audio.bass, beat: audio.beat,
          intensity: 1.15, invert: 0.92,
          bg: '#090307', accent: '#FF1A4B', accent2: '#3B82F6',
        });
      } else {
        gl3d.renderTo(ctx, {
          t, mode: modeCycle === 0 ? 15 : (modeCycle === 2 ? 16 : 4), bass: audio.bass, beat: audio.beat,
          intensity: 1.28, param1: 0.65 + hitIdx * 0.05, param2: localT * 2.5,
          bg: modeCycle === 2 ? '#061028' : '#090307', accent: '#E60039', accent2: '#3B82F6',
        });
      }
      ctx.save();
      ctx.strokeStyle = isLightBg ? 'rgba(225, 29, 72, 0.28)' : 'rgba(255, 245, 247, 0.20)';
      for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2 + hitIdx * 0.3;
        ctx.lineWidth = i % 3 === 0 ? 3.5 : 1.2;
        ctx.beginPath();
        ctx.moveTo(960 + Math.cos(a) * 320, 540 + Math.sin(a) * 320);
        ctx.lineTo(960 + Math.cos(a) * 1250, 540 + Math.sin(a) * 1250);
        ctx.stroke();
      }
      ctx.fillStyle = isLightBg ? 'rgba(10, 13, 22, 0.10)' : 'rgba(255, 26, 75, 0.12)';
      ctx.font = '900 120px "Segoe UI Black", sans-serif'; ctx.textAlign = 'left';
      for (let y = 120; y < 1080; y += 135) {
        ctx.fillText('EXECUTION // OVERRIDE', -40 + ((y * 3 + Math.floor(t * 240)) % 180), y);
      }
      ctx.restore();
    });

    // Layer 1 (Depth 0.95): Colossal Strike Numeral & 3D Astrolabe
    withParallax(ctx, cam, 0.95, () => {
      ctx.save();
      ctx.fillStyle = isLightBg ? 'rgba(225, 29, 72, 0.12)' : 'rgba(255, 245, 247, 0.08)';
      ctx.font = '900 540px "Segoe UI Black", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(hitIdx + 1).padStart(2, '0'), 1450, 520);
      ctx.restore();

      draw3DAstrolabe(ctx, {
        cx: 960, cy: 520, radius: 460 + punch * 85, t: t * 3.2 + hitIdx,
        color: isLightBg ? '#E11D48' : '#FF1A4B', accent: isLightBg ? '#0A0D16' : '#FFF5F7', rings: 4, alpha: 0.65,
      });
    });

    // Layer 2 (Depth 1.35): 6 DISTINCT High-Impact Optical/Pure-Code Hero Cuts across the 12 EXECUTION Beats!
    const pose = hitIdx % 6;
    withParallax(ctx, cam, 1.35, () => {
      if (pose === 0) {
        // V8 UPGRADE: 22-Cell MULTI-REALITY VORONOI (4-Ink Portrait + X-Ray Blueprint + Live ASCII Matrix!) + Folding Slabs!
        drawNonEuclideanCathedral(ctx, {
          cx: 960, cy: 540, scale: 430, t: t * 1.8 + hitIdx, fold: 0.45 + punch * 0.35,
          color: '#FF1A4B', accent: '#3B82F6', rim: '#FFF5F7', alpha: 0.72,
        });
        drawMultiRealityVoronoi(ctx, art, fx, 'maiden_eye_closeup', 960, 540, 1080, {
          t, shatter: 0.24 + punch * 0.48, seed: 42 + hitIdx,
          blueColor: '#FF1A4B', darkColor: '#0A0307', creamColor: '#FFF5F7', crimsonColor: '#E60039',
          xrayColor: '#38BDF8', bevelColor: '#FFF5F7',
        });
      } else if (pose === 1) {
        fx.drawIntegrated(ctx, art, 'maiden_crying_splash', 960, 540, 1080, {
          anchor: 'center', t, useVectors: true,
          blueColor: '#FF1A4B', darkColor: '#0A0307', creamColor: '#FFF5F7',
          codeInShadow: true, codeColor: '#FF1A4B', codeAccent: '#FFF5F7',
          bottomDissolve: 'none', halftone: 0.42, sliceBands: 26, sliceAmp: 16 + punch * 44,
          misregColor: '#3B82F6', misregX: -20 * punch - 8, misregY: 6,
        });
      } else if (pose === 2) {
        // V8 UPGRADE (#42B): Bold High-Contrast Anatomical Ribcage + Arterial Wrist Coils + Radial Real-PCM Shockwave + Targeting Reticle!
        drawAnatomicalHeartRibcage(ctx, {
          cx: 960, cy: 520, scale: 420, t, audio, openFrac: 0.78, exciseFrac: 0.90,
          boneColor: '#FFF5F7', crimson: '#E60039', cobalt: '#38BDF8', alpha: 0.94,
        });
        // Radial real-PCM shockwave ring bursting behind the fingertips
        const w64e = audio?.wave64;
        ctx.save();
        ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 3.0;
        ctx.beginPath();
        for (let k = 0; k <= 64; k++) {
          const a = (k / 64) * Math.PI * 2 + t * 2.5;
          const amp = w64e ? w64e[k % 64] * 72 : 0;
          const rr = 195 + punch * 75 + amp;
          const px = 960 + Math.cos(a) * rr, py = 540 + Math.sin(a) * rr;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.stroke();
        ctx.restore();
        fx.drawIntegrated(ctx, art, 'hands_reaching', 960, 540, 1080, {
          anchor: 'center', t,
          blueColor: '#FF1A4B', darkColor: '#0A0307', creamColor: '#FFF5F7',
          bottomDissolve: 'none', halftone: 0.34, sliceBands: 18, sliceAmp: punch * 34,
          misregColor: '#3B82F6', misregX: 18, misregY: -8,
        });
        // Taut crimson arterial threads coiling off BOTH wrists + surgical targeting crosshairs around spark!
        ctx.save();
        ctx.strokeStyle = '#E60039'; ctx.lineWidth = 3.2; ctx.shadowColor = '#FF1A4B'; ctx.shadowBlur = 12;
        for (let th = 0; th < 4; th++) {
          ctx.beginPath();
          ctx.moveTo(260 + th * 35, 860 - th * 45);
          ctx.quadraticCurveTo(640, 620 + (th - 1.5) * 65, 960, 540);
          ctx.quadraticCurveTo(1280, 440 + (th - 1.5) * 65, 1680 - th * 35, 220 + th * 45);
          ctx.stroke();
        }
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#FFF5F7'; ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(960, 540, 118 + punch * 35, 0, Math.PI * 2);
        ctx.moveTo(780, 540); ctx.lineTo(900, 540); ctx.moveTo(1020, 540); ctx.lineTo(1140, 540);
        ctx.moveTo(960, 380); ctx.lineTo(960, 480); ctx.moveTo(960, 600); ctx.lineTo(960, 700);
        ctx.stroke();
        // V9 ENRICHMENT (#42B): 16 Floating Fractured Crystal Prism Triangles + Surgical Ribcage Callout Micro-Labels + Fingertip Micro-Arcs!
        for (let pr = 0; pr < 16; pr++) {
          const pa = (pr / 16) * Math.PI * 2 + t * (pr % 2 === 0 ? 1.1 : -0.9);
          const pd = 148 + (pr % 4) * 76 + punch * 38;
          const px = 960 + Math.cos(pa) * pd * 1.32, py = 540 + Math.sin(pa) * pd * 0.78;
          const sz = 10 + (pr % 4) * 6;
          ctx.save(); ctx.translate(px, py); ctx.rotate(t * 2.4 + pr);
          ctx.fillStyle = pr % 2 === 0 ? 'rgba(56, 189, 248, 0.34)' : 'rgba(255, 26, 75, 0.38)';
          ctx.strokeStyle = '#FFF5F7'; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(0, -sz); ctx.lineTo(sz * 0.85, sz * 0.5); ctx.lineTo(-sz * 0.75, sz * 0.65); ctx.closePath();
          ctx.fill(); ctx.stroke();
          ctx.restore();
        }
        ctx.fillStyle = 'rgba(255, 245, 247, 0.76)'; ctx.font = '700 13px "Cascadia Mono", monospace';
        ctx.textAlign = 'left'; ctx.fillText('STERNUM // SEVER_0x03', 1055, 342);
        ctx.textAlign = 'right'; ctx.fillText('SYNC // 130.0 BPM', 865, 728);
        ctx.restore();
        drawGeminiStar(ctx, 960, 540, 64 + punch * 68, { color: '#FFFFFF', glow: 42 });
      } else if (pose === 3) {
        // Pure-Code Crimson ASCII-Glitched Awakened Gaze + Glowing 4K Vector Laser Wireframe inside Diagonal Blade!
        drawSlashPanel(ctx, {
          x: 240, y: 185, w: 1440, h: 895, skew: 135,
          bg: '#0E0409', border: '#FF1A4B', borderW: 6, progress: 1,
        }, (c) => {
          art.drawAsciiDisintegration(c, 'maiden_awakened_gaze', 960, 620, 920, {
            t, disintegrate: 0.16 + punch * 0.32,
            blueColor: '#FF1A4B', creamColor: '#FFF5F7', darkColor: '#3B82F6', alpha: 0.85,
          });
          fx.drawIntegrated(c, art, 'maiden_awakened_gaze', 960, 1082, 940, {
            anchor: 'bottom', t, useVectors: true,
            blueColor: '#FF1A4B', darkColor: '#0A0307', creamColor: '#FFF5F7',
            codeInShadow: true, codeColor: '#FF1A4B', codeAccent: '#FFF5F7',
            bottomDissolve: 'scanlines', dissolveFrac: 0.16, halftone: 0.36,
            sliceBands: 24, sliceAmp: 14 + punch * 40,
            echoes: 2, echoDx: -38, echoColor: '#3B82F6',
            misregColor: '#3B82F6', misregX: 20 * punch + 10, misregY: -6,
          });
          fx.drawVectorLaserContour(c, art, 'maiden_awakened_gaze', 960, 1082, 940, {
            anchor: 'bottom', t: t * 3.0, progress: 1, color: '#FFF5F7', lineWidth: 2.0, alpha: 0.72,
          });
        });
      } else if (pose === 4) {
        fx.drawIntegrated(ctx, art, 'maiden_eye_closeup', 960, 540, 1080, {
          anchor: 'center', t, useVectors: true,
          blueColor: '#FF1A4B', darkColor: '#0A0307', creamColor: '#FFF5F7',
          codeInShadow: true, codeColor: '#FF1A4B', codeAccent: '#FFF5F7',
          bottomDissolve: 'none', halftone: 0.40, sliceBands: 24, sliceAmp: 14 + punch * 40,
          misregColor: '#3B82F6', misregX: -18 * punch - 8, misregY: 6,
        });
      } else {
        // Pose 5: Exploding Crimson 4D Tesseract + 1,650-Star Singularity Vortex + Crimson `maiden_wings_starlight`!
        draw4DTesseract(ctx, {
          cx: 960, cy: 520, scale: 410 + punch * 85, t: t * 2.8, morph: 1.0,
          color: '#FF1A4B', accent: '#FFF5F7', showFaces: true, alpha: 0.78,
        });
        fx.drawMiraclePointCloud(ctx, art, 960, 520, 460 + punch * 90, {
          t: t * 2.2, alpha: 0.78, swirl: 1.45, rotY: t * 1.1, tiltX: 0.25,
        });
        fx.drawIntegrated(ctx, art, 'maiden_wings_starlight', 960, 520, 860, {
          anchor: 'center', t, useVectors: true,
          blueColor: '#FF1A4B', darkColor: '#0A0307', creamColor: '#FFF5F7',
          bottomDissolve: 'none', halftone: 0.34, sliceBands: 22, sliceAmp: 16 + punch * 42,
          echoes: 2, echoDx: 36, echoColor: '#3B82F6',
          misregColor: '#3B82F6', misregX: -18 * punch - 6, misregY: 6,
        });
      }
    });

    // Layer 3 (Depth 1.65): Kinetic EXECUTION Slam & Loop Counter!
    withParallax(ctx, cam, 1.65, () => {
      drawCrimsonInkSplatter(ctx, { t, seed: 42 + hitIdx, count: 14, dripFrac: 0.65, avoidCenterR: 310, alpha: 0.78 });
      drawBarbedCodeCage(ctx, { t, audio, tension: 0.75, color: '#E60039', accent: '#FFF5F7', alpha: 0.55 });
      const wordY = (pose === 1 || pose === 2 || pose === 4) ? 895 : 165;
      drawKineticWord(ctx, 'EXECUTION', 960, wordY, {
        size: 152 + hitIdx * 2, progress: clamp(localT * 6.5, 0, 1),
        color: '#FFF5F7', boxBg: isLightBg ? '#0A0D16' : '#FF1A4B',
        shadowColor: isLightBg ? '#FF1A4B' : '#3B82F6', shadowDx: 16, shadowDy: 16, tracking: 12, beat: punch,
      });

      const hexCorrupt = hitIdx === 7 ? '0x0831' : `0x${((hitIdx + 1) * 341).toString(16).toUpperCase().padStart(4, '0')}`;
      const execBadge = `EXEC // ${String(hitIdx + 1).padStart(2, '0')}/12 · ${hexCorrupt}`;
      const badgeY = wordY < 300 ? 1015 : 108;
      ctx.font = '900 32px "Cascadia Mono", monospace';
      const ebW = ctx.measureText(execBadge).width + 36;
      ctx.fillStyle = 'rgba(10, 3, 7, 0.88)';
      ctx.fillRect(1816 - ebW, badgeY - 34, ebW, 46);
      ctx.fillStyle = '#FF1A4B';
      ctx.fillRect(1816 - ebW, badgeY - 34, 6, 46);
      ctx.fillStyle = '#FFF5F7';
      ctx.textAlign = 'right';
      ctx.fillText(execBadge, 1802, badgeY);
    });
    // Ryoji Ikeda high-voltage crimson/white binary barcode edge strip on every EXECUTION beat!
    drawIkedaTestPattern(ctx, t, audio, {
      x: 0, y: 12, w: 1920, h: 28,
      fg: isLightBg ? '#0A0D16' : '#FFF5F7', bg: isLightBg ? 'rgba(245,241,232,0.75)' : 'rgba(10,3,7,0.75)',
      accent: '#FF1A4B', alpha: 0.85, showNumbers: true, seed: 42 + hitIdx,
    });
    drawImpactFlash(ctx, punch * 0.45, isLightBg ? '#FF1A4B' : '#FFFFFF');
    return;
  }

  // ---- #43 V10 6-STAGE PROGRESSIVE ESCALATION ENGINE (158.900 – 161.584s) ----
  // Keeps the beloved full-bleed `maiden_crying_splash` centered anchor across ALL 6 beats,
  // while EVERY SINGLE NUMBER (`1..6`) gets a UNIQUE image-processing FX + UNIQUE escalating layout!
  if (t < 161.584) {
    const item = SIX_COUNT.find((c) => t >= c.t0 && t < c.t1) || SIX_COUNT[5];
    const idxNum = Number(item.num) - 1; // 0..5 progressive escalation!
    const lp = clamp((t - item.t0) / (item.t1 - item.t0), 0, 1);
    const pol = POLARITY[item.pol] || POLARITY.obsidian;
    const isCream = item.pol === 'cream';
    const esc = idxNum / 5; // 0.0 -> 1.0 progressive chaos ramp!

    // 6 Distinct Progressive Layout Presets (Number, Word, Kanji, Star never repeat the same static template!)
    const layouts = [
      // 0: 1 EIN  — Clean Editorial Debut (Word Left / Giant 1 Right)
      { numX: 1365, numY: 590, numSz: 840, wordX: 545,  wordY: 550, wordSz: 168, langY: 718, kX: 60,   kY: 560, sX: 290, sY: 280 },
      // 1: 2 DOS  — Iconic Beloved PotPlayer Layout (Tilted DOS Left / Colossal 2 Right)
      { numX: 1345, numY: 595, numSz: 880, wordX: 560,  wordY: 555, wordSz: 174, langY: 728, kX: 52,   kY: 575, sX: 295, sY: 290 },
      // 2: 3 TROIS — Inverted Mirror Flip! (Colossal 3 Slams LEFT / TROIS Right-High)
      { numX: 455,  numY: 590, numSz: 870, wordX: 1365, wordY: 445, wordSz: 164, langY: 615, kX: 1520, kY: 760, sX: 1640, sY: 265 },
      // 3: 4 NE   — Diagonal Split Tension! (NE Upper-Left / Colossal 4 Anchors Lower-Right)
      { numX: 1410, numY: 640, numSz: 900, wordX: 495,  wordY: 365, wordSz: 184, langY: 530, kX: 120,  kY: 785, sX: 880, sY: 260 },
      // 4: 5 FEM  — Monumental Vertical Stack! (Colossal 5 Clear of Top Tape / FEM Lower-Center)
      { numX: 960,  numY: 525, numSz: 860, wordX: 960,  wordY: 805, wordSz: 170, langY: 938, kX: 1460, kY: 380, sX: 245, sY: 310 },
      // 5: 6 LIU  — Full-Frame Reality Collapse Supernova! (Giant 6 + LIU Dead-Center Override!)
      { numX: 960,  numY: 550, numSz: 940, wordX: 960,  wordY: 555, wordSz: 186, langY: 735, kX: 86,   kY: 540, sX: 1630, sY: 540 },
    ];
    const L = layouts[idxNum];

    withCamera(ctx, {
      zoom: (1.045 + esc * 0.035) - lp * (0.045 + esc * 0.025),
      rot: (idxNum % 2 === 0 ? -1 : 1) * (0.008 + esc * 0.009),
      shake: Math.exp(-lp * 16) * (2.5 + esc * 3.5),
      t,
    }, () => {
      // Base Radial Starburst + Stencil Wallpaper + Concentric Astrolabe!
      gl3d.renderTo(ctx, {
        t, mode: idxNum === 5 ? 15 : 6, bass: audio.bass, beat: audio.beat,
        intensity: 1.18 + esc * 0.16, invert: isCream ? 0.90 : 0.0,
        bg: item.pol === 'cobalt' ? '#081F66' : (item.pol === 'crimson' ? '#2A0410' : '#070914'),
        accent: item.pol === 'cobalt' ? '#2563EB' : '#FF1A4B',
        accent2: item.pol === 'cobalt' ? '#7DD3FC' : '#3B82F6',
      });

      ctx.save();
      ctx.fillStyle = isCream ? 'rgba(10, 13, 22, 0.08)' : 'rgba(255, 245, 247, 0.07)';
      ctx.font = '900 108px "Segoe UI Black", sans-serif'; ctx.textAlign = 'left';
      for (let r = 0; r < 8; r++) {
        ctx.fillText(`${item.num} · ${item.word} · ${item.kanji} · ${item.num} · ${item.word} · ${item.kanji}`, -160 + (r % 2) * 90, 140 + r * 132);
      }
      ctx.restore();

      draw3DAstrolabe(ctx, {
        cx: L.numX, cy: L.numY - 25, radius: 440 + esc * 70, t: t * (2.4 + esc * 1.4),
        color: isCream ? '#1D4ED8' : '#7DD3FC', accent: '#FF1A4B', rings: 4, explode: esc * 0.35, alpha: 0.76,
      });

      // ---- 6 UNIQUE PROGRESSIVE PROCEDURAL IMAGE-PROCESSING FX ON `maiden_crying_splash`! ----
      if (idxNum === 0) {
        // STAGE 1 (EIN): Clean 4-Ink Portrait + Diagonal Optical Prism Glass Scan revealing 4K Cobalt Vector Laser Contour!
        fx.drawIntegrated(ctx, art, 'maiden_crying_splash', 960, 540, 1080, {
          anchor: 'center', t, useVectors: true, blueColor: '#1D4ED8', darkColor: pol.ink, creamColor: pol.fg,
          alpha: 0.44, bottomDissolve: 'none', halftone: 0.36, sliceBands: 12, sliceAmp: 12,
          misregColor: '#FF1A4B', misregX: 8, misregY: -3,
        });
        ctx.save();
        const sx = 640 + lp * 640;
        ctx.beginPath(); ctx.moveTo(sx - 120, 0); ctx.lineTo(sx + 140, 0); ctx.lineTo(sx - 60, 1080); ctx.lineTo(sx - 320, 1080); ctx.closePath(); ctx.clip();
        fx.drawVectorLaserContour(ctx, art, 'maiden_crying_splash', 960, 540, 1080, {
          anchor: 'center', t: t * 2.4, progress: 1, color: '#FF1A4B', lineWidth: 2.2, alpha: 0.92,
        });
        ctx.restore();
      } else if (idxNum === 1) {
        // STAGE 2 (DOS): Iconic Horizontal Kinetic Slice-Glitch + Dual-Ring White/Cyan Chromatic Prism Shockwave Halo!
        fx.drawIntegrated(ctx, art, 'maiden_crying_splash', 960, 540, 1080, {
          anchor: 'center', t, useVectors: true, blueColor: item.acc, darkColor: pol.ink, creamColor: pol.fg,
          alpha: 0.42, bottomDissolve: 'none', halftone: 0.44, sliceBands: 22, sliceAmp: 24,
          misregColor: '#38BDF8', misregX: 11, misregY: -4,
        });
        ctx.save();
        const ringR = 235 + easeOutCubic(lp) * 95;
        ctx.strokeStyle = 'rgba(255, 245, 247, 0.68)'; ctx.lineWidth = 3.2; ctx.shadowColor = '#FF1A4B'; ctx.shadowBlur = 22;
        ctx.beginPath(); ctx.arc(960, 520, ringR, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 1.6; ctx.shadowBlur = 0;
        ctx.beginPath(); ctx.arc(960, 520, ringR + 12, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      } else if (idxNum === 2) {
        // STAGE 3 (TROIS): Duotone Optical Venetian Slat Blinds + High-Voltage Cyan/Crimson Chromatic Split!
        fx.drawIntegrated(ctx, art, 'maiden_crying_splash', 960, 540, 1080, {
          anchor: 'center', t, useVectors: true, blueColor: '#7DD3FC', darkColor: '#050B24', creamColor: '#F5F1E8',
          alpha: 0.46, bottomDissolve: 'none', halftone: 0.46, sliceBands: 32, sliceAmp: 34,
          echoes: 2, echoDx: 36, echoColor: '#FF1A4B', misregColor: '#FF1A4B', misregX: -18, misregY: 6,
        });
        ctx.save();
        ctx.fillStyle = 'rgba(5, 11, 36, 0.34)';
        for (let y = 0; y < 1080; y += 36) ctx.fillRect(0, y, 1920, 12);
        ctx.restore();
      } else if (idxNum === 3) {
        // STAGE 4 (NE): Inverted X-Ray Negative Blueprint Pulse + Crisp Piercing Eyes + Radial Porcelain Fractures!
        fx.drawIntegrated(ctx, art, 'maiden_crying_splash', 960, 540, 1080, {
          anchor: 'center', t, useVectors: true, blueColor: '#0A0D16', darkColor: '#071438', creamColor: '#F5F1E8',
          alpha: 0.62, bottomDissolve: 'none', halftone: 0.44, sliceBands: 24, sliceAmp: 24,
          misregColor: '#E11D48', misregX: 14, misregY: -5,
        });
        fx.drawVectorLaserContour(ctx, art, 'maiden_crying_splash', 960, 540, 1080, {
          anchor: 'center', t: t * 3.0, progress: 1, color: '#E11D48', lineWidth: 2.0, alpha: 0.78,
        });
        ctx.save();
        ctx.strokeStyle = 'rgba(225, 29, 72, 0.58)'; ctx.lineWidth = 2.0;
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * Math.PI * 2 + 0.25;
          ctx.beginPath(); ctx.moveTo(960 + Math.cos(a) * 140, 515 + Math.sin(a) * 95); ctx.lineTo(960 + Math.cos(a) * 920, 515 + Math.sin(a) * 620); ctx.stroke();
        }
        ctx.restore();
      } else if (idxNum === 4) {
        // STAGE 5 (FEM): Outer-Edge Voronoi Glass Shatter + Living Crimson Arterial Vascular Veins creeping across her face!
        drawMultiRealityVoronoi(ctx, art, fx, 'maiden_crying_splash', 960, 540, 1080, {
          t, shatter: 0.14 + lp * 0.24, seed: 435,
          blueColor: '#FF1A4B', darkColor: '#0A0307', creamColor: '#FFF5F7', crimsonColor: '#E60039',
          xrayColor: '#38BDF8', bevelColor: '#FFF5F7', alpha: 0.52,
        });
        drawArterialVascularTree(ctx, {
          roots: [
            { x: 0, y: 240, angle: 0.25, len: 185, width: 6.5 },
            { x: 1920, y: 280, angle: 2.85, len: 185, width: 6.5 },
          ],
          grow: 0.72 + lp * 0.28, t, audio, color: '#E60039', bright: '#FF3366', alpha: 0.85, maxDepth: 4,
        });
      } else {
        // STAGE 6 (LIU): Full Reality-Collapse Multi-Channel CRT Signal Tear + Radiating Laser Blades + Blinding Supernova Halo!
        fx.drawIntegrated(ctx, art, 'maiden_crying_splash', 960, 540, 1080, {
          anchor: 'center', t, useVectors: true, blueColor: '#FF1A4B', darkColor: '#060208', creamColor: '#FFFFFF',
          alpha: 0.58, bottomDissolve: 'none', halftone: 0.42, sliceBands: 36, sliceAmp: 46,
          echoes: 3, echoDx: -42, echoColor: '#38BDF8', misregColor: '#38BDF8', misregX: 24, misregY: -8,
        });
        ctx.save();
        const sg6 = ctx.createRadialGradient(960, 540, 20, 960, 540, 540);
        sg6.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
        sg6.addColorStop(0.4, 'rgba(255, 26, 75, 0.28)');
        sg6.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = sg6; ctx.beginPath(); ctx.arc(960, 540, 540, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      // Diagonal Swiss brutalist warning caution tape band slicing across top!
      ctx.save();
      ctx.translate(960, 118); ctx.rotate(idxNum % 2 === 0 ? -0.028 : 0.028);
      ctx.fillStyle = '#0A0D16'; ctx.fillRect(-1100, -32, 2200, 64);
      ctx.fillStyle = '#FF1A4B'; ctx.font = '900 27px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('/// COUNTDOWN OVERRIDE /// world.execute(me); /// COUNTDOWN OVERRIDE /// world.execute(me); ///', 0, 9);
      ctx.restore();

      // Colossal dual-layer OUTLINED + SOLID Risograph offset numeral in its unique escalating position!
      ctx.save();
      ctx.font = `900 ${L.numSz}px "Segoe UI Black", sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.strokeStyle = idxNum === 5 ? '#FFFFFF' : pol.fg;
      ctx.lineWidth = idxNum === 5 ? 14 : 10;
      ctx.globalAlpha = idxNum === 5 ? 0.65 : (idxNum >= 4 ? 0.42 : 0.48);
      ctx.strokeText(item.num, L.numX + 20, L.numY + 20);
      ctx.fillStyle = item.acc; ctx.globalAlpha = idxNum === 5 ? 0.88 : (idxNum >= 4 ? 0.84 : 0.96);
      ctx.fillText(item.num, L.numX, L.numY);
      ctx.restore();

      // Native Kanji/script accent watermark
      ctx.save();
      ctx.fillStyle = pol.fg; ctx.globalAlpha = 0.16;
      ctx.font = '900 400px "Microsoft YaHei UI", sans-serif';
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(item.kanji, L.kX, L.kY);
      ctx.restore();

      drawGeminiStar(ctx, L.sX, L.sY, 82 + esc * 28, { color: item.acc, strokeColor: '#0A0D16', lineWidth: 5 });
      drawKineticWord(ctx, item.word, L.wordX, L.wordY, {
        size: L.wordSz, progress: clamp(lp * 5, 0, 1),
        color: '#FFF5F7', boxBg: (pol.bg === '#F5F1E8' || pol.bg === '#FFF5F6') ? '#0A0D16' : (idxNum === 5 ? '#0A0307' : '#FF1A4B'),
        shadowColor: idxNum === 5 ? '#38BDF8' : (item.acc === '#FF1A4B' ? '#3B82F6' : '#0A0D16'), shadowDx: 16, shadowDy: 16,
      });
      // High-contrast crisp language sub-pill so DEUTSCH / ESPAÑOL / 中文 never washes out on bright halos!
      ctx.save();
      ctx.font = '900 38px "Microsoft YaHei UI", "Cascadia Mono", sans-serif';
      const lw = ctx.measureText(item.lang).width + 44;
      ctx.fillStyle = isCream ? 'rgba(10, 13, 22, 0.84)' : 'rgba(7, 5, 14, 0.72)';
      ctx.fillRect(L.wordX - lw * 0.5, L.langY - 36, lw, 50);
      ctx.fillStyle = '#FF1A4B';
      ctx.fillRect(L.wordX - lw * 0.5, L.langY - 36, 6, 50);
      ctx.fillStyle = '#FAF6EE'; ctx.textAlign = 'center';
      ctx.fillText(item.lang, L.wordX + 4, L.langY + 2);
      ctx.restore();

      // V11 PROGRESSIVE IGNITION-LAUNCH CHARGE ARCHITECTURE (1/6 BOOT -> 6/6 FULL EXECUTION LAUNCH!)
      ctx.save();
      const stageLabels = [
        'SEQ 01/06 // INITIATING_COUNT',
        'SEQ 02/06 // SYNC_LOCK · 33%',
        'SEQ 03/06 // PHASE_INVERT · 50%',
        'SEQ 04/06 // LIMIT_BREACH · 67%',
        'SEQ 05/06 // PRE_IGNITION · 84%',
        'SEQ 06/06 // IGNITION_100% -> EXECUTE',
      ];
      if (idxNum === 0) {
        // Stage 1: Minimal calm cold-calibration crosshair reticle
        ctx.strokeStyle = 'rgba(29, 78, 216, 0.45)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(960, 520, 290, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(640, 520); ctx.lineTo(740, 520); ctx.moveTo(1180, 520); ctx.lineTo(1280, 520); ctx.stroke();
      } else if (idxNum === 1) {
        // Stage 2: Resonant dual voltage corner brackets
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)'; ctx.lineWidth = 2.4;
        for (const [cx, cy, dx, dy] of [[90, 175, 1, 1], [1830, 175, -1, 1], [90, 965, 1, -1], [1830, 965, -1, -1]]) {
          ctx.beginPath(); ctx.moveTo(cx, cy + dy * 48); ctx.lineTo(cx, cy); ctx.lineTo(cx + dx * 48, cy); ctx.stroke();
        }
      } else if (idxNum === 2) {
        // Stage 3: Rotating watchmaker lock-in gear ticks around inverted cobalt frame
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.55)'; ctx.lineWidth = 2.0;
        for (let k = 0; k < 36; k++) {
          const a = (k / 36) * Math.PI * 2 + t * 0.9;
          ctx.beginPath();
          ctx.moveTo(960 + Math.cos(a) * 340, 540 + Math.sin(a) * 340);
          ctx.lineTo(960 + Math.cos(a) * (k % 3 === 0 ? 378 : 358), 540 + Math.sin(a) * (k % 3 === 0 ? 378 : 358));
          ctx.stroke();
        }
      } else if (idxNum === 3) {
        // Stage 4: High-voltage tightening red target-lock iris brackets framing her eyes!
        ctx.strokeStyle = '#E11D48'; ctx.lineWidth = 3.0;
        const ir = 260 - lp * 40;
        ctx.beginPath(); ctx.arc(960, 515, ir, -0.5, 0.5); ctx.stroke();
        ctx.beginPath(); ctx.arc(960, 515, ir, Math.PI - 0.5, Math.PI + 0.5); ctx.stroke();
      } else if (idxNum === 4) {
        // Stage 5: Accelerating 3D perspective pre-ignition tunnel rings rushing violently inward!
        for (let tr = 0; tr < 5; tr++) {
          const sc = 0.35 + ((tr / 5 + lp * 0.9) % 1) * 0.85;
          ctx.strokeStyle = tr % 2 === 0 ? 'rgba(255, 26, 75, 0.65)' : 'rgba(56, 189, 248, 0.52)';
          ctx.lineWidth = 2.4;
          ctx.strokeRect(960 - 820 * sc, 540 - 440 * sc, 1640 * sc, 880 * sc);
        }
      } else {
        // Stage 6 (LIU): FULL IGNITION LAUNCH! Live 64-sample circular FLAC PCM shockwave + 12 relativistic crimson-white launch blades!
        const w64c = audio?.wave64;
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3.4; ctx.shadowColor = '#FF1A4B'; ctx.shadowBlur = 24;
        ctx.beginPath();
        for (let k = 0; k <= 64; k++) {
          const a = (k / 64) * Math.PI * 2 + t * 2.5;
          const amp = w64c ? w64c[k % 64] * 78 : 0;
          const rr = 340 + lp * 95 + amp;
          const px = 960 + Math.cos(a) * rr, py = 540 + Math.sin(a) * rr;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.stroke(); ctx.shadowBlur = 0;
        for (let rb = 0; rb < 12; rb++) {
          const ra = (rb / 12) * Math.PI * 2 + lp * 0.4;
          ctx.strokeStyle = rb % 2 === 0 ? 'rgba(255,255,255,0.58)' : 'rgba(56,189,248,0.52)';
          ctx.lineWidth = rb % 2 === 0 ? 3.2 : 1.8;
          ctx.beginPath();
          ctx.moveTo(960 + Math.cos(ra) * 280, 540 + Math.sin(ra) * 280);
          ctx.lineTo(960 + Math.cos(ra) * 1150, 540 + Math.sin(ra) * 1150);
          ctx.stroke();
        }
      }
      // Subtle progressive charge telemetry pill safely inset inside zoom/rotation margins!
      ctx.font = '700 14px "Cascadia Mono", monospace';
      const stTxt = stageLabels[idxNum];
      const stW = ctx.measureText(stTxt).width + 26;
      ctx.fillStyle = 'rgba(7, 5, 14, 0.82)';
      ctx.fillRect(1782 - stW, 956, stW, 28);
      ctx.fillStyle = idxNum === 5 ? '#FFFFFF' : '#FF3366';
      ctx.fillRect(1782 - stW, 956, 5, 28);
      ctx.fillStyle = idxNum === 5 ? '#FFFFFF' : '#FAF6EE'; ctx.textAlign = 'right';
      ctx.fillText(stTxt, 1770, 975);

      // Ultra-minimal 5px Swiss hairline 6-step counter ticks tucked quietly at bottom margin!
      for (let m = 0; m < 6; m++) {
        ctx.fillStyle = m <= idxNum ? '#FF1A4B' : (isCream ? 'rgba(10,13,22,0.28)' : 'rgba(255,245,247,0.28)');
        ctx.fillRect(660 + m * 102, 1022, 88, m === idxNum ? 7 : 3);
      }
      ctx.restore();
    });
    drawImpactFlash(ctx, (1 - clamp(lp * 4, 0, 1)) * (0.45 + esc * 0.25), '#FFFFFF');
    return;
  }

  // ---- FINAL EXECUTION SUPERNOVA SHATTER (161.584 – 162.632s) ----
  const p = clamp((t - 161.584) / (162.632 - 161.584), 0, 1);
  withCamera(ctx, { zoom: 1.0 + p * 0.35, shake: Math.exp(-p * 9) * 9, t }, () => {
    gl3d.renderTo(ctx, {
      t, mode: 6, bass: 1.0, beat: 1.0,
      intensity: 1.25, bg: '#0A0307', accent: '#FF1A4B', accent2: '#3B82F6',
    });
    drawGeminiStar(ctx, 960, 540, 180 + p * 600, { color: '#FFFFFF', glow: 48 });
    drawKineticWord(ctx, 'EXECUTION', 960, 540, {
      size: 196, color: '#0A0D16', boxBg: '#FFFFFF', shadowColor: '#FF1A4B', shadowDx: 18, shadowDy: 18, tracking: 16,
    });
  });
  drawImpactFlash(ctx, smoothstep(0.55, 1.0, p) * 0.98, '#FFFFFF');
}
