/**
 * ACT 2 (29.709s – 59.223s): GEOMETRIC COSMOS & SENSORY OVERLOAD (V4 — Demoscene Overhaul!)
 *
 * Addresses EVERY V3 director critique:
 *  - #10 4D Tesseract: Faceted translucent planes + 96 constellation-linked points + live 4x4 matrix telemetry!
 *  - #11 DIMENSION: Swiss brutalist poster with cropped ghost numerals 0 1 2 3 4 + diagonal cobalt slash + barcode!
 *  - #12 CIRCUMFERENCE: Intricate 6-ring Watchmaker Vernier Astrolabe + Golden Spiral + halftone lens!
 *  - #13 Sine / Tangents: WebGL2 CRT Oscilloscope (`mode = 10`) + live Unit-Circle Phase Projector + 3 simultaneous tangent vectors!
 *  - #14 Asymptote Lim: Hyperbolic velocity field + cascading convergent series ladder (0.9 -> 0.999999...) + delta bar!
 *  - #15 AC to DC: WebGL2 High-Voltage Plasma Arcs (`mode = 10`) crackling between brushed electrodes!
 *  - #16 So Dizzy: Preserved the user's beloved optical slat vortex!
 *  - #17 AD to BC Epoch: COMPLETELY OVERHAULED — WebGL2 Spinning Star-Trail Sky (`mode = 11`) + 4-Era Architectural Monuments + Split-Flap Odometer!
 *  - #18 Unite Hands: COMPLETELY OVERHAULED — Museum-grade Nano Banana `hands_left` + `hands_right` Risograph plates sliding to fingertip kiss!
 */

import { beatPhase, clamp, easeOutCubic, lerp, smoothstep } from '../engine/math.js';
import { drawGeminiStar } from '../engine/motif.js';
import {
  draw3DAstrolabe, draw3DHarmonicRibbon, draw4DTesseract, drawEpochChronoStage,
  drawHighVoltageChamber, drawMathDerivative, drawMathLimit, drawWatchmakerAstrolabe,
} from '../engine/geo3d.js';
import {
  computeShotCam, drawFloatingToggleWidget, withParallax,
} from '../engine/cinema_rig.js';
import { drawHilbertMemoryGrid, drawIkedaTestPattern, drawOpticalPrismCausticRing } from '../engine/avant_garde.js';
import { drawRealPCMOscilloscope } from '../engine/visceral_fx.js';
import {
  drawArchitecturalDraftingRoom, drawClockworkGears3D, drawFourierWaterfallTerrain,
} from '../engine/hyper_code_fx.js';
import { drawArcLyric, drawCursor, drawDiegeticLyric, drawTextAlongCurve } from '../engine/ui.js';
import {
  POLARITY, drawCelestialHUD, drawEditorialPaper, drawImpactFlash,
  drawKineticWord, drawLyricBanner, withCamera,
} from '../engine/kinetic.js';

export function renderAct2(ctx, t, { art, fx, gl3d, audio }) {
  const bp = beatPhase(t);
  const kick = Math.pow(Math.max(0, 1 - bp * 3.4), 2) * (0.4 + 0.6 * audio.beat);

  // ---- #10 & #11 DIMENSION (29.709 – 33.412s): Faceted 4D Tesseract -> Swiss Brutalist Poster! ----
  if (t < 33.412) {
    const p = clamp((t - 29.709) / (33.412 - 29.709), 0, 1);
    const isHit = t >= 32.682;

    if (isHit) {
      // #11: High-Art Swiss Brutalist Poster (NO MORE plain centered word on beige!)
      withCamera(ctx, { zoom: 1.06 - clamp((t - 32.682) / 0.7, 0, 1) * 0.06, shake: Math.exp(-Math.max(0, t - 32.682) * 16) * 7, t }, () => {
        drawEditorialPaper(ctx, POLARITY.cream, { gridAlpha: 0.12, regAlpha: 0.55, accentBar: true });

        // Massive diagonal electric cobalt Swiss slash bisecting poster
        ctx.save();
        ctx.fillStyle = '#1D4ED8';
        ctx.beginPath(); ctx.moveTo(1180, 0); ctx.lineTo(1920, 0); ctx.lineTo(1920, 1080); ctx.lineTo(860, 1080); ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Colossal overlapping ghost dimension sequence "0 1 2 3 4" across full width
        ctx.save();
        ctx.font = '900 440px "Segoe UI Black", sans-serif';
        ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(10, 13, 22, 0.07)';
        ctx.fillText('0 1 2', 460, 320);
        ctx.fillStyle = 'rgba(245, 241, 232, 0.14)';
        ctx.fillText('3 4', 1480, 740);
        ctx.restore();

        draw4DTesseract(ctx, { cx: 1420, cy: 480, scale: 365, t: t * 1.5, morph: 1, color: '#F5F1E8', accent: '#93C5FD', alpha: 0.82 });
        draw3DAstrolabe(ctx, { cx: 1420, cy: 480, radius: 460, t: -t * 1.2, color: '#93C5FD', accent: '#F5F1E8', rings: 3, alpha: 0.45 });

        drawKineticWord(ctx, 'DIMENSION', 952, 534, {
          size: 172, color: '#38BDF8', boxBg: null, shadowColor: null, tracking: 12, alpha: 0.35,
        });
        drawKineticWord(ctx, 'DIMENSION', 960, 540, {
          size: 172, progress: clamp((t - 32.682) / 0.24, 0, 1),
          color: '#F5F1E8', boxBg: '#0A0D16', shadowColor: '#3B82F6', shadowDx: 16, shadowDy: 16, tracking: 12, beat: kick,
        });

        // Live Ryoji Ikeda audio-reactive Swiss calibration barcode footer left-aligned!
        drawIkedaTestPattern(ctx, t, audio, {
          x: 110, y: 856, w: 560, h: 52, fg: '#0A0D16', bg: 'rgba(245, 241, 232, 0.72)', accent: '#1D4ED8', alpha: 0.92, showNumbers: false, seed: 11,
        });
        ctx.fillStyle = '#0A0D16';
        ctx.font = '700 22px "Cascadia Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('R⁰ → R¹ → R² → R³ → R⁴  HYPERCUBE MANIFOLD', 110, 955);
      });
      return;
    }

    // #10: V6 2.5D ORBIT PARALLAX 4D TESSERACT OBSERVATORY!
    const cam = computeShotCam(t, 29.709, 32.682, {
      style: 'panL', zoomStart: 1.0, zoomEnd: 1.045, entryZoom: 0.035, audio,
    });
    const dimIdx = p < 0.2 ? 0 : (p < 0.4 ? 1 : (p < 0.62 ? 2 : (p < 0.82 ? 3 : 4)));
    const dimNum = `${dimIdx}D`;

    withParallax(ctx, cam, 0.40, () => {
      gl3d.renderTo(ctx, {
        t, mode: 1, bass: audio.bass, beat: audio.beat,
        intensity: 0.95, bg: '#050816', accent: '#2563EB', accent2: '#7DD3FC',
      });
      drawArchitecturalDraftingRoom(ctx, {
        t, cx: 980, cy: 485, lineColor: 'rgba(96, 165, 250, 0.24)', accentColor: '#F5F1E8', speed: 1.4, alpha: 0.85,
      });
      ctx.save();
      // Stereographic 4D Floor Shadow Projection Pad directly beneath the floating Tesseract!
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.44)'; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.ellipse(980, 790, 320, 54, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(96, 165, 250, 0.26)'; ctx.setLineDash([8, 8]);
      ctx.beginPath(); ctx.ellipse(980, 790, 440, 76, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      // Projected hypercube isometric floor shadow
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.36)'; ctx.lineWidth = 1.6;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + t * 0.6;
        ctx.beginPath();
        ctx.moveTo(980 + Math.cos(a) * 145, 790 + Math.sin(a) * 24);
        ctx.lineTo(980 + Math.cos(a + 0.8) * 290, 790 + Math.sin(a + 0.8) * 48);
        ctx.stroke();
      }
      ctx.restore();
    });

    withParallax(ctx, cam, 1.08, () => {
      draw4DTesseract(ctx, {
        cx: 980, cy: 485, scale: 365 + p * 55, t: t * 1.25,
        morph: smoothstep(0.02, 0.92, p), color: '#60A5FA', accent: '#F5F2EB', showFaces: true,
      });
      // V10 INTERACTIVE 4D VERTEX MANIPULATION (#10): Glowing 3D rotation gimbal handle + cream cursor dragging vertex V_12!
      const vAng = t * 1.15;
      const vx = 980 + Math.cos(vAng) * 195, vy = 485 + Math.sin(vAng * 0.8) * 145;
      ctx.save();
      ctx.strokeStyle = 'rgba(253, 230, 138, 0.72)'; ctx.lineWidth = 1.8; ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.arc(vx, vy, 38, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(6, 12, 28, 0.86)'; ctx.strokeStyle = '#7DD3FC'; ctx.lineWidth = 1.4;
      ctx.fillRect(vx + 28, vy - 38, 220, 26); ctx.strokeRect(vx + 28, vy - 38, 220, 26);
      ctx.fillStyle = '#FEF3C7'; ctx.font = '700 12.5px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText(`V_12 [1,-1,1,+1] · XW=${(t * 57 % 360).toFixed(0)}°`, vx + 36, vy - 21);
      ctx.restore();
      drawGeminiStar(ctx, vx, vy, 12, { color: '#FFFFFF', glow: 16 });
      drawCursor(ctx, vx + 4, vy + 6, { scale: 1.25, hand: true, clickProgress: (t * 0.8) % 1 });
    });

    withParallax(ctx, cam, 1.50, () => {
      ctx.save();
      ctx.fillStyle = 'rgba(8, 14, 32, 0.86)';
      ctx.strokeStyle = '#3B82F6'; ctx.lineWidth = 2.2;
      // Pulled cleanly inward to x=92 so left SO(4) card never clips!
      ctx.fillRect(92, 220, 418, 338); ctx.strokeRect(92, 220, 418, 338);
      ctx.fillStyle = '#3B82F6'; ctx.fillRect(92, 220, 418, 8);
      ctx.fillStyle = '#7DD3FC'; ctx.font = '700 22px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText(`MANIFOLD // SO(4) · ${dimNum}`, 116, 268);
      const c1 = Math.cos(t).toFixed(2), s1 = Math.sin(t).toFixed(2);
      const mRows = [
        `[ ${c1.padStart(5)}  0.00  0.00 ${(-Math.sin(t)).toFixed(2).padStart(5)} ]`,
        `[  0.00 ${c1.padStart(5)} ${s1.padStart(5)}  0.00 ]`,
        `[  0.00 ${(-Math.sin(t)).toFixed(2).padStart(5)} ${c1.padStart(5)}  0.00 ]`,
        `[ ${s1.padStart(5)}  0.00  0.00 ${c1.padStart(5)} ]`,
      ];
      ctx.fillStyle = '#F5F1E8'; ctx.font = '600 18px "Cascadia Mono", monospace';
      for (let i = 0; i < 4; i++) ctx.fillText(mRows[i], 116, 324 + i * 38);
      ctx.fillStyle = '#93C5FD';
      ctx.fillText(`VERTICES: 16   EDGES: 32   det(R)=+1.00`, 116, 514);
      ctx.fillStyle = 'rgba(125, 211, 252, 0.58)';
      ctx.font = '600 14px "Cascadia Mono", monospace';
      ctx.fillText(`CALL: you.addAttribute(me.getDimensions());`, 116, 538);
      drawRealPCMOscilloscope(ctx, audio, {
        x: 92, y: 630, w: 418, amp: 36, t,
        color: '#38BDF8', accent: '#F5F1E8', chromaColor: '#1D4ED8', showChroma: true, showGrid: false, alpha: 0.85,
      });

      ctx.fillStyle = 'rgba(8, 14, 32, 0.86)';
      ctx.strokeStyle = 'rgba(96, 165, 250, 0.62)'; ctx.lineWidth = 2;
      // Pulled cleanly inward to x=1388 so ZERO right-edge clipping happens under orbit parallax!
      ctx.fillRect(1388, 220, 398, 330); ctx.strokeRect(1388, 220, 398, 330);
      ctx.fillStyle = '#38BDF8'; ctx.fillRect(1388, 220, 398, 6);
      const ladder = ['0D  ·  POINT        {1}', '1D  ·  SEGMENT      {2}', '2D  ·  SQUARE       {4}', '3D  ·  CUBE         {8}', '4D  ·  TESSERACT   {16}'];
      for (let i = 0; i < ladder.length; i++) {
        const active = i <= dimIdx;
        ctx.fillStyle = i === dimIdx ? 'rgba(59, 130, 246, 0.34)' : 'transparent';
        ctx.fillRect(1402, 248 + i * 54, 370, 42);
        ctx.fillStyle = active ? (i === dimIdx ? '#FFFFFF' : '#93C5FD') : 'rgba(148,163,184,0.35)';
        ctx.font = `${i === dimIdx ? '900' : '600'} 19px "Cascadia Mono", monospace`;
        ctx.fillText(ladder[i], 1418, 276 + i * 54);
      }
      ctx.restore();
    });

    // V11 DIEGETIC MANIFOLD CALLOUT LYRIC (#10): Wired directly from the 4D Tesseract stereographic projection pad to left margin!
    drawDiegeticLyric(ctx, t < 31.116 ? "If I'm a set of points" : 'Then I will give you my', {
      x: 112, y: 778, targetX: 760, targetY: 740,
      size: 42, accent: '#7DD3FC', tag: 'MANIFOLD // DIM_PROJECTION', align: 'left', italic: true,
      reveal: smoothstep(t < 31.116 ? 29.75 : 31.116, t < 31.116 ? 30.35 : 31.65, t),
    });
    drawCelestialHUD(ctx, { t, label: 'STAR-ENGINE // MANIFOLD', status: `SPACE: ${dimNum}` });
    return;
  }

  // ---- #12 CIRCUMFERENCE (33.412 – 37.067s): V6 4-LAYER 2.5D PARALLAX 3D ANTIKYTHERA CELESTIAL ORRERY! ----
  if (t < 37.067) {
    const p = clamp((t - 33.412) / (37.067 - 33.412), 0, 1);
    const isHit = t >= 36.287;
    const sweep = easeOutCubic(clamp(p * 1.22, 0, 1));
    const cam12 = computeShotCam(t, 33.412, 37.067, {
      style: 'pendulum', zoomStart: 1.0, zoomEnd: isHit ? 1.055 : 1.04, entryZoom: 0.035, drift: 0.18, audio,
    });

    withParallax(ctx, cam12, 0.38, () => {
      gl3d.renderTo(ctx, {
        t, mode: 1, bass: audio.bass, beat: audio.beat,
        intensity: 1.05, bg: '#040815', accent: '#1D4ED8', accent2: '#38BDF8',
      });
    });

    withParallax(ctx, cam12, 0.92, () => {
      drawClockworkGears3D(ctx, { cx: 960, cy: 500, t, color: '#2563EB', accent: '#7DD3FC', alpha: 0.56 });
      drawWatchmakerAstrolabe(ctx, { cx: 960, cy: 500, radius: 385, t, sweep, color: '#3B82F6', accent: '#F5F1E8' });
      // V9 Watchmaker Brass-Gold Azimuth Compass Degree Engravings & Vernier Pointer Calipers!
      ctx.save();
      ctx.font = '700 14px "Cascadia Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let d = 0; d < 12; d++) {
        const a = (d / 12) * Math.PI * 2 - Math.PI * 0.5 + t * 0.08;
        ctx.fillStyle = d % 3 === 0 ? '#FDE68A' : 'rgba(147, 197, 253, 0.65)';
        ctx.fillText(`${String(d * 30).padStart(3, '0')}°`, 960 + Math.cos(a) * 428, 500 + Math.sin(a) * 428);
      }
      ctx.restore();
    });

    withParallax(ctx, cam12, 1.32, () => {
      // V10 PURE-CODE HYPER-TECH CENTRAL PORTRAIT LAB (#12): Dual-Mode Rotating X-Ray Prism Wedge + 4K Vector Skeleton + Inner Polar FLAC Waveform + Optical Lens Caustics!
      ctx.save();
      ctx.beginPath(); ctx.arc(960, 500, 212, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = '#070E22'; ctx.fillRect(740, 280, 440, 440);
      // Base Layer: Crisp 4-Ink Risograph Portrait with subtle kinetic slice + halftone
      fx.drawIntegrated(ctx, art, 'maiden_bust', 960, 730, 455, {
        anchor: 'bottom', t, useVectors: true, blueColor: '#3B82F6', darkColor: '#070B16', creamColor: '#F5F1E8',
        codeInShadow: true, codeColor: '#7DD3FC', halftone: 0.34, bottomDissolve: 'none', rimColor: '#38BDF8', rimAlpha: 0.32,
        sliceBands: 14, sliceAmp: 4 + kick * 10, misregColor: '#38BDF8', misregX: 5, misregY: -2,
      });

      // Sweeping 135-Degree Optical X-Ray Blueprint Wedge slicing dynamically across her face!
      const wStart = t * 1.45 - 0.9;
      const wEnd = wStart + 2.15;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(960, 500);
      ctx.arc(960, 500, 225, wStart, wEnd);
      ctx.closePath();
      ctx.clip();
      ctx.fillStyle = '#041230'; ctx.fillRect(740, 280, 440, 440);
      // Blueprint polar target grid inside X-Ray wedge
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)'; ctx.lineWidth = 1;
      for (const r of [60, 120, 180]) { ctx.beginPath(); ctx.arc(960, 500, r, 0, Math.PI * 2); ctx.stroke(); }
      art.draw(ctx, 'maiden_bust', 960, 730, 455, {
        anchor: 'bottom', useVectors: true,
        blueColor: '#0A245E', darkColor: '#38BDF8', creamColor: '#071430',
        misregColor: '#FDE68A', misregX: -6, misregY: 3, misregAlpha: 0.72,
      });
      fx.drawVectorLaserContour(ctx, art, 'maiden_bust', 960, 730, 455, {
        anchor: 'bottom', t: t * 2.4, progress: 1, color: '#FFFFFF', lineWidth: 2.0, alpha: 0.94,
      });
      ctx.restore();

      // Razor brass-gold & cyan radar caliper edge arms framing the sweeping X-Ray wedge!
      for (const wa of [wStart, wEnd]) {
        ctx.strokeStyle = wa === wStart ? '#FDE68A' : '#38BDF8'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(960, 500); ctx.lineTo(960 + Math.cos(wa) * 212, 500 + Math.sin(wa) * 212); ctx.stroke();
      }

      // Live 64-Sample Real FLAC PCM Polar Audio Ring hugging the inside perimeter of the optical lens!
      const w64o = audio?.wave64;
      ctx.strokeStyle = '#7DD3FC'; ctx.lineWidth = 2.0;
      ctx.beginPath();
      for (let k = 0; k <= 64; k++) {
        const a = (k / 64) * Math.PI * 2 + t * 0.8;
        const amp = w64o ? w64o[k % 64] * 26 : 0;
        const rr = 178 + amp;
        const px = 960 + Math.cos(a) * rr, py = 500 + Math.sin(a) * rr;
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.stroke();

      const lg = ctx.createLinearGradient(750, 290, 1170, 710);
      lg.addColorStop(0, 'rgba(255,255,255,0.26)'); lg.addColorStop(0.45, 'rgba(56,189,248,0)'); lg.addColorStop(1, 'rgba(253,230,138,0.16)');
      ctx.fillStyle = lg; ctx.fillRect(740, 280, 440, 440);
      ctx.restore();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.shadowColor = '#38BDF8'; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.arc(960, 500, 212, 0, Math.PI * 2); ctx.stroke(); ctx.shadowBlur = 0;
      drawOpticalPrismCausticRing(ctx, 960, 500, 224, { t, dispersion: 0.95, beat: kick, alpha: 0.84 });
    });

    withParallax(ctx, cam12, 1.62, () => {
      ctx.save();
      // Pulled cleanly inside parallax-safe margins (x=88 / x=1462) so right card NEVER clips!
      ctx.fillStyle = 'rgba(7, 13, 30, 0.84)'; ctx.strokeStyle = 'rgba(59, 130, 246, 0.68)'; ctx.lineWidth = 2;
      ctx.fillRect(88, 375, 368, 190); ctx.strokeRect(88, 375, 368, 190);
      ctx.fillRect(1462, 375, 368, 190); ctx.strokeRect(1462, 375, 368, 190);
      ctx.fillStyle = '#38BDF8'; ctx.fillRect(88, 375, 368, 6); ctx.fillRect(1462, 375, 368, 6);
      ctx.fillStyle = '#93C5FD'; ctx.font = '700 19px "Cascadia Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('INTEGRAL // ∮ ds = 2πr', 112, 418);
      ctx.fillStyle = '#F5F1E8';
      ctx.fillText(`ARC_LEN  :: ${(sweep * 2 * Math.PI).toFixed(4)} rad`, 112, 458);
      ctx.fillText(`DEGREES  :: ${(sweep * 360).toFixed(1)}°`, 112, 496);
      ctx.fillText(`RATIO π  :: 3.14159265`, 112, 534);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#FDE68A';
      ctx.fillText('ORRERY // ANTIKYTHERA', 1808, 418);
      ctx.fillStyle = '#F5F1E8';
      ctx.fillText(`φ SPIRAL :: 1.6180339`, 1808, 458);
      ctx.fillText(`RADIUS   :: 1.0000 AU`, 1808, 496);
      ctx.fillText(`ORBIT    :: CLOSED LOOP`, 1808, 534);
      ctx.restore();
    });

    if (isHit) {
      drawKineticWord(ctx, 'CIRCUMFERENCE', 960, 915, {
        size: 118, progress: clamp((t - 36.287) / 0.26, 0, 1),
        color: '#0A0D16', boxBg: '#F5F1E8', shadowColor: '#3B82F6', shadowDx: 12, shadowDy: 12, tracking: 8,
      });
    } else {
      // V11 DIEGETIC CIRCUMFERENCE ARC LYRIC (#12): Literally curves & orbits right around the Watchmaker Orrery circle!
      drawArcLyric(ctx, t < 34.646 ? "If I'm a circle" : 'Then I will give you my', 960, 500, 326, {
        centerAngle: Math.PI * 0.5, charStepRad: 0.082, flipBottom: true,
        font: 'italic 700 42px "Georgia", serif', color: '#FEF9EE', glow: '#38BDF8',
        reveal: smoothstep(t < 34.646 ? 33.46 : 34.646, t < 34.646 ? 34.05 : 35.25, t),
      });
    }
    drawCelestialHUD(ctx, { t, label: 'STAR-ENGINE // ORRERY', status: 'C = 2πr' });
    return;
  }

  // ---- #13 TANGENTS (37.067 – 40.706s): CRT Oscilloscope + Unit-Circle Phase Projector + 3 Tangents! ----
  if (t < 40.706) {
    const p = clamp((t - 37.067) / (40.706 - 37.067), 0, 1);
    const isHit = t >= 40.049;

    gl3d.renderTo(ctx, {
      t, mode: 10, bass: audio.bass, beat: audio.beat,
      intensity: 0.72, param1: 0, bg: '#050915', accent: '#2563EB', accent2: '#38BDF8',
    });
    drawFourierWaterfallTerrain(ctx, audio, {
      horizonY: 320, floorY: 940, t, color: '#1D4ED8', accent: '#7DD3FC', alpha: 0.44,
    });

    // Crisp Oscilloscope Engineering Grid + Shaded Harmonic Spectral Area Fill!
    const yMid = 520, amp = 165, freq = 0.0062;
    const phase = t * 3.8;
    const waveStart = 490;
    ctx.save();
    ctx.strokeStyle = 'rgba(96, 165, 250, 0.14)'; ctx.lineWidth = 1.2;
    for (let x = waveStart; x <= 1840; x += 90) { ctx.beginPath(); ctx.moveTo(x, 240); ctx.lineTo(x, 800); ctx.stroke(); }
    for (let y = 260; y <= 780; y += 65) { ctx.beginPath(); ctx.moveTo(waveStart, y); ctx.lineTo(1840, y); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(245, 241, 232, 0.35)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(waveStart, yMid); ctx.lineTo(1840, yMid); ctx.stroke();

    // Glowing translucent harmonic wave fill under primary sine curve
    ctx.beginPath(); ctx.moveTo(waveStart, yMid);
    for (let x = waveStart; x <= 1840; x += 6) ctx.lineTo(x, yMid + Math.sin(x * freq - phase) * amp);
    ctx.lineTo(1840, yMid); ctx.closePath();
    const wGrad = ctx.createLinearGradient(0, yMid - amp, 0, yMid + amp);
    wGrad.addColorStop(0, 'rgba(56, 189, 248, 0.34)');
    wGrad.addColorStop(0.5, 'rgba(37, 99, 235, 0.05)');
    wGrad.addColorStop(1, 'rgba(56, 189, 248, 0.34)');
    ctx.fillStyle = wGrad; ctx.fill();

    // Primary razor-bright glowing sine wave trace + secondary cosine derivative trace!
    ctx.strokeStyle = 'rgba(147, 197, 253, 0.45)'; ctx.lineWidth = 2; ctx.setLineDash([8, 6]);
    ctx.beginPath();
    for (let x = waveStart; x <= 1840; x += 6) {
      const y = yMid + Math.cos(x * freq - phase) * amp * 0.72;
      if (x === waveStart) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke(); ctx.setLineDash([]);

    ctx.strokeStyle = '#F5F1E8'; ctx.lineWidth = 4.2; ctx.shadowColor = '#38BDF8'; ctx.shadowBlur = 18;
    ctx.beginPath();
    for (let x = waveStart; x <= 1840; x += 6) {
      const y = yMid + Math.sin(x * freq - phase) * amp;
      if (x === waveStart) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    // Sweeping 3D Harmonic Sine Wave Ribbon Mesh + REAL 64-SAMPLE LOSSLESS FLAC PCM TEKTRONIX TRACE!
    draw3DHarmonicRibbon(ctx, { cx: 1130, cy: 520, t, color: '#3B82F6', accent: '#7DD3FC', alpha: 0.65 });
    drawRealPCMOscilloscope(ctx, audio, {
      x: waveStart, y: yMid, w: 1840 - waveStart, amp: 138, t,
      color: '#38BDF8', accent: '#FFFFFF', chromaColor: '#60A5FA', showChroma: true, showGrid: false, alpha: 0.78,
    });

    // Left: Live Rotating Unit-Circle Phase Wheel with shaded θ sector & right-triangle projection!
    const ucx = 265, ucy = 520, ur = 165;
    const startA = waveStart * freq - phase;
    const px = ucx + Math.cos(startA) * ur, py = ucy + Math.sin(startA) * ur;

    ctx.save();
    ctx.fillStyle = 'rgba(10, 18, 40, 0.72)';
    ctx.beginPath(); ctx.arc(ucx, ucy, ur, 0, Math.PI * 2); ctx.fill();
    // Shaded angle sector & sin/cos right triangle inside unit circle!
    ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.beginPath(); ctx.moveTo(ucx, ucy); ctx.lineTo(px, ucy); ctx.lineTo(px, py); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#60A5FA'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.arc(ucx, ucy, ur, 0, Math.PI * 2); ctx.stroke();
    // V9 Precision 36-Tick Unit-Circle Degree Vernier Bezel
    for (let tk = 0; tk < 36; tk++) {
      const a = (tk / 36) * Math.PI * 2;
      const r0 = tk % 3 === 0 ? ur + 4 : ur + 8;
      ctx.strokeStyle = tk % 9 === 0 ? '#FDE68A' : 'rgba(125, 211, 252, 0.45)';
      ctx.lineWidth = tk % 9 === 0 ? 2.0 : 1.1;
      ctx.beginPath(); ctx.moveTo(ucx + Math.cos(a) * r0, ucy + Math.sin(a) * r0); ctx.lineTo(ucx + Math.cos(a) * (ur + 16), ucy + Math.sin(a) * (ur + 16)); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(245,241,232,0.32)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(ucx - ur - 28, ucy); ctx.lineTo(ucx + ur + 28, ucy);
    ctx.moveTo(ucx, ucy - ur - 28); ctx.lineTo(ucx, ucy + ur + 28); ctx.stroke();
    ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(px, ucy); ctx.lineTo(px, py); ctx.stroke();
    // Phase vector arm & horizontal dashed laser projection onto wave origin!
    ctx.strokeStyle = '#F5F1E8'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(ucx, ucy); ctx.lineTo(px, py); ctx.stroke();
    ctx.setLineDash([8, 6]); ctx.strokeStyle = '#7DD3FC'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(waveStart, py); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#93C5FD'; ctx.font = '700 18px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText(`θ = ${((((startA % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) * 180 / Math.PI).toFixed(1)}°`, ucx, ucy + ur + 46);
    ctx.restore();
    drawGeminiStar(ctx, px, py, 18, { color: '#F5F1E8', glow: 22 });

    // 3 Simultaneous Sliding Glowing Tangent Beams + Slope Right-Triangles (Δy/Δx)!
    const xs = [620 + p * 340, 960 + p * 380, 1310 + p * 340];
    let mainSlope = 0;
    for (let i = 0; i < xs.length; i++) {
      const tx = xs[i];
      if (tx > 1840) continue;
      const ty = yMid + Math.sin(tx * freq - phase) * amp;
      const slope = Math.cos(tx * freq - phase) * amp * freq;
      if (i === 1) mainSlope = slope;
      ctx.save();
      if (i === 1) {
        // Explicit Δx / Δy derivative slope triangle on hero tangent!
        const dx = 135, dy = slope * dx;
        ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx + dx, ty); ctx.lineTo(tx + dx, ty + dy); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#7DD3FC'; ctx.font = '700 17px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
        ctx.fillText(`m = ${slope.toFixed(2)}`, tx + dx + 12, ty + dy * 0.5);
      }
      ctx.strokeStyle = i === 1 ? '#F5F1E8' : '#7DD3FC';
      ctx.lineWidth = i === 1 ? 4.4 : 2.4;
      ctx.shadowColor = '#60A5FA'; ctx.shadowBlur = i === 1 ? 22 : 10;
      ctx.beginPath(); ctx.moveTo(tx - 210, ty - slope * 210); ctx.lineTo(tx + 210, ty + slope * 210); ctx.stroke();
      ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(245,241,232,0.48)'; ctx.lineWidth = 1.8;
      const len = Math.hypot(1, slope);
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx + (slope / len) * 78, ty - (1 / len) * 78); ctx.stroke();
      ctx.restore();
      drawGeminiStar(ctx, tx, ty, i === 1 ? 22 : 13, { color: '#F5F1E8', glow: 22 });
      // V10 INTERACTIVE TANGENT CURSOR (#13): Hand cursor physically sliding the hero tangent point along the live sine wave!
      if (i === 1) {
        ctx.save();
        ctx.strokeStyle = 'rgba(253, 230, 138, 0.72)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(tx, ty, 32 + kick * 12, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = 'rgba(6, 12, 28, 0.86)'; ctx.strokeStyle = '#FDE68A'; ctx.lineWidth = 1.4;
        ctx.fillRect(tx - 105, ty + 48, 212, 28); ctx.strokeRect(tx - 105, ty + 48, 212, 28);
        ctx.fillStyle = '#FEF3C7'; ctx.font = '700 13px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
        ctx.fillText(`DRAG_TANGENT // α=${(Math.atan(slope) * 180 / Math.PI).toFixed(1)}°`, tx - 95, ty + 66);
        ctx.restore();
        drawCursor(ctx, tx + 6, ty + 8, { scale: 1.25, hand: true });
      }
    }

    // V10 Interactive Harmonic Synthesizer Sliders (`AMP / FREQ / PHASE`) synced live on lower-left!
    ctx.save();
    ctx.fillStyle = 'rgba(6, 12, 28, 0.80)'; ctx.strokeStyle = 'rgba(56, 189, 248, 0.52)'; ctx.lineWidth = 1.5;
    ctx.fillRect(92, 756, 336, 118); ctx.strokeRect(92, 756, 336, 118);
    const sRows = [
      ['AMP  ', 0.65 + kick * 0.3],
      ['FREQ ', 0.48 + Math.sin(t * 2.2) * 0.2],
      ['PHASE', (t * 0.35) % 1],
    ];
    ctx.font = '700 13px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
    for (let s = 0; s < 3; s++) {
      const sy = 786 + s * 32;
      ctx.fillStyle = '#93C5FD'; ctx.fillText(sRows[s][0], 112, sy);
      ctx.fillStyle = 'rgba(147, 197, 253, 0.18)'; ctx.fillRect(172, sy - 9, 232, 8);
      ctx.fillStyle = s === 2 ? '#FDE68A' : '#38BDF8'; ctx.fillRect(172, sy - 9, 232 * clamp(sRows[s][1], 0.05, 1), 8);
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(172 + 232 * clamp(sRows[s][1], 0.05, 1), sy - 5, 5.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    drawMathDerivative(ctx, 1100, 175, 44, '#F5F1E8', '#60A5FA');

    // V11 PURE DIEGETIC SINE-WAVE LYRIC (#13): Lyrics ONLY sit & tilt gracefully on the live sine wave (ZERO redundant bottom subtitle!)
    if (!isHit) {
      const waveText = t < 38.596 ? "If I'm a sine wave" : 'Then you can sit on all my';
      const waveRev = clamp((t - (t < 38.596 ? 37.12 : 38.62)) / 0.65, 0, 1);
      drawTextAlongCurve(
        ctx,
        waveText,
        580,
        1720,
        (wx) => yMid + Math.sin(wx * freq - phase) * amp,
        { color: '#FEF3C7', font: 'italic 700 46px "Georgia", serif', offsetNormal: -38, reveal: waveRev, glow: '#38BDF8', glowBlur: 20, shadow: true },
      );
    }

    if (isHit) {
      drawKineticWord(ctx, 'TANGENTS', 960, 910, {
        size: 142, progress: clamp((t - 40.049) / 0.25, 0, 1),
        color: '#0A0D16', boxBg: '#F5F1E8', shadowColor: '#3B82F6', shadowDx: 12, shadowDy: 12, tracking: 12,
      });
    }
    drawCelestialHUD(ctx, { t, label: 'STAR-ENGINE // OSCILLOSCOPE', status: `dy/dx = ${mainSlope.toFixed(2)}` });
    return;
  }

  // ---- #14 LIMITATIONS (40.706 – 44.452s): Convergent Series Ladder + Blazing Asymptote Barrier ----
  if (t < 44.452) {
    const p = clamp((t - 40.706) / (44.452 - 40.706), 0, 1);
    const isHit = t >= 43.507;

    if (isHit) {
      drawEditorialPaper(ctx, POLARITY.cream, { gridAlpha: 0.11, regAlpha: 0.55, accentBar: true });
      ctx.fillStyle = '#0A0D16'; ctx.fillRect(0, 392, 1920, 12);
      ctx.fillStyle = '#1D4ED8'; ctx.fillRect(0, 404, 1920, 5);
      drawMathLimit(ctx, 960, 265, 56, '#0A0D16', '#1D4ED8');
      drawKineticWord(ctx, 'LIMITATIONS', 960, 610, {
        size: 154, progress: clamp((t - 43.507) / 0.26, 0, 1),
        color: '#F5F1E8', boxBg: '#0A0D16', shadowColor: '#1D4ED8', shadowDx: 14, shadowDy: 14, tracking: 14,
      });
      return;
    }

    gl3d.renderTo(ctx, {
      t, mode: 1, bass: audio.bass, beat: audio.beat,
      intensity: 0.92, bg: '#050814', accent: '#2563EB', accent2: '#7DD3FC',
    });
    drawArchitecturalDraftingRoom(ctx, {
      t: t * 0.75, cx: 960, cy: 480, lineColor: 'rgba(59, 130, 246, 0.22)', accentColor: '#7DD3FC', speed: 1.0, alpha: 0.72,
    });

    // Blazing unreachable horizon barrier at yLim (physically dragged slightly higher by "you" cursor!)
    const yLim = 342 - easeOutCubic(p) * 34;
    const epsH = 44 * (1 - p * 0.45);
    ctx.save();
    // Subtle full-bleed log-scale vertical coordinate ticks + logarithmic exponent axis labels (10^1 .. ∞)!
    ctx.strokeStyle = 'rgba(96, 165, 250, 0.16)'; ctx.lineWidth = 1.2;
    ctx.font = '600 13px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
    for (let i = 0; i <= 14; i++) {
      const gx = 160 + (i / 14) * 1640;
      ctx.beginPath(); ctx.moveTo(gx, 220); ctx.lineTo(gx, 830); ctx.stroke();
      if (i % 2 === 0) {
        ctx.fillStyle = 'rgba(147, 197, 253, 0.48)';
        ctx.fillText(i === 14 ? 'n → ∞' : `10^${i / 2 + 1}`, gx, 852);
      }
    }
    // Translucent Cauchy epsilon band (L ± ε) around the asymptote!
    ctx.fillStyle = 'rgba(56, 189, 248, 0.13)';
    ctx.fillRect(120, yLim - epsH, 1680, epsH * 2);
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.42)'; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(120, yLim - epsH); ctx.lineTo(1800, yLim - epsH);
    ctx.moveTo(120, yLim + epsH); ctx.lineTo(1800, yLim + epsH);
    ctx.stroke();
    ctx.fillStyle = '#7DD3FC'; ctx.font = '700 16px "Cascadia Mono", monospace'; ctx.textAlign = 'right';
    ctx.fillText('L + ε', 1790, yLim - epsH - 8);
    ctx.fillText('L - ε', 1790, yLim + epsH + 18);

    ctx.strokeStyle = '#F5F1E8'; ctx.lineWidth = 3.5; ctx.setLineDash([16, 10]);
    ctx.beginPath(); ctx.moveTo(120, yLim); ctx.lineTo(1800, yLim); ctx.stroke();
    ctx.setLineDash([]);

    // Cascading convergent series coordinate ticks + Riemann rectangular bars ("a₁, a₂, a₃ ...")!
    const series = ['a₁ = 0.500', 'a₂ = 0.900', 'a₃ = 0.990', 'a₄ = 0.999', 'a₅ = 0.9999', 'a∞ → you'];
    const drawEnd = 160 + p * 1580;
    for (let i = 0; i < series.length; i++) {
      const sx = 230 + i * 270;
      if (sx > drawEnd + 160) continue;
      const u = (sx - 160) / 1580;
      const sy = yLim + 460 * Math.exp(-u * 4.8);
      // Translucent Cauchy delta column connecting curve to asymptote barrier
      ctx.fillStyle = 'rgba(59, 130, 246, 0.18)';
      ctx.fillRect(sx - 18, yLim, 36, sy - yLim);
      ctx.strokeStyle = 'rgba(147,197,253,0.68)'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(sx, yLim); ctx.lineTo(sx, sy); ctx.stroke();
      ctx.fillStyle = '#93C5FD'; ctx.font = '700 18px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText(series[i], sx, sy + 36);
    }

    // Right-side Convergence Readout Deck (eliminates right-side void!)
    ctx.fillStyle = 'rgba(8, 14, 30, 0.84)';
    ctx.strokeStyle = '#3B82F6'; ctx.lineWidth = 2;
    ctx.fillRect(1380, 560, 420, 195); ctx.strokeRect(1380, 560, 420, 195);
    ctx.fillStyle = '#7DD3FC'; ctx.font = '700 18px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
    ctx.fillText('CAUCHY // CONVERGENCE_PROOF', 1404, 598);
    ctx.fillStyle = '#F5F1E8'; ctx.font = '600 18px "Cascadia Mono", monospace';
    ctx.fillText(`n     = 10^${(1 + p * 8).toFixed(1)}`, 1404, 638);
    ctx.fillText(`|a-L| = ${Math.exp(-p * 4.8).toFixed(6)}`, 1404, 674);
    ctx.fillStyle = '#60A5FA';
    ctx.fillText('STATUS: APPROACHING_INFINITY', 1404, 718);

    // Glowing exponential asymptote ribbon + area fill beneath!
    ctx.beginPath();
    ctx.moveTo(160, 820);
    for (let x = 160; x <= drawEnd; x += 6) {
      const u = (x - 160) / 1580;
      ctx.lineTo(x, yLim + 460 * Math.exp(-u * 4.8));
    }
    ctx.lineTo(drawEnd, 820); ctx.closePath();
    const fillG = ctx.createLinearGradient(0, yLim, 0, 820);
    fillG.addColorStop(0, 'rgba(59, 130, 246, 0.34)');
    fillG.addColorStop(1, 'rgba(59, 130, 246, 0.0)');
    ctx.fillStyle = fillG; ctx.fill();

    ctx.strokeStyle = '#60A5FA'; ctx.lineWidth = 6; ctx.shadowColor = '#3B82F6'; ctx.shadowBlur = 22;
    ctx.beginPath();
    for (let x = 160; x <= drawEnd; x += 6) {
      const u = (x - 160) / 1580;
      const y = yLim + 460 * Math.exp(-u * 4.8);
      if (x === 160) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    const headY = yLim + 460 * Math.exp(-p * 4.8);
    drawGeminiStar(ctx, drawEnd, headY, 24, { color: '#F5F1E8', glow: 28 });

    // Heartbreaking meta-interaction (#14 V10): cream cursor gripping active drag handle + dynamic vertical delta-caliper bracket!
    const dragX = lerp(1280, 1560, easeOutCubic(p));
    ctx.save();
    // Dynamic vertical caliper bracket physically clamping between approaching Cauchy star & asymptote barrier!
    const calX = drawEnd + 36;
    ctx.strokeStyle = '#FDE68A'; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(calX - 10, yLim); ctx.lineTo(calX + 10, yLim);
    ctx.moveTo(calX, yLim); ctx.lineTo(calX, headY);
    ctx.moveTo(calX - 10, headY); ctx.lineTo(calX + 10, headY);
    ctx.stroke();
    ctx.fillStyle = '#FEF3C7'; ctx.font = '700 13px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
    ctx.fillText(`Δ=${Math.exp(-p * 4.8).toFixed(4)}`, calX + 14, (yLim + headY) * 0.5 + 4);

    // Luminous elastic tension tether + active cursor grip handle + expanding touch-ripple ring!
    ctx.strokeStyle = 'rgba(253, 230, 138, 0.72)'; ctx.lineWidth = 2.0; ctx.setLineDash([7, 5]);
    ctx.beginPath(); ctx.moveTo(dragX, yLim); ctx.lineTo(drawEnd, headY); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.75)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(dragX, yLim, 16 + ((t * 40) % 28), 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(dragX - 6, yLim - 14, 12, 28);
    ctx.fillStyle = 'rgba(7, 13, 28, 0.86)'; ctx.strokeStyle = '#7DD3FC'; ctx.lineWidth = 1.4;
    ctx.fillRect(dragX + 26, yLim - 34, 240, 26); ctx.strokeRect(dragX + 26, yLim - 34, 240, 26);
    ctx.fillStyle = '#F5F1E8'; ctx.font = '700 13px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
    ctx.fillText('me.setLimit(you.toLimit());', dragX + 34, yLim - 17);
    ctx.restore();
    drawCursor(ctx, dragX, yLim, { scale: 1.35, hand: true });

    drawMathLimit(ctx, 960, 195, 52, '#F5F1E8', '#60A5FA');
    // V11 DIEGETIC ASYMPTOTE-PINNED LYRIC (#14): Glides directly along the horizontal L-asymptote limit line itself (ZERO bottom subtitle!)
    drawDiegeticLyric(ctx, t < 42.346 ? 'If I approach infinity' : 'Then you can be my', {
      x: 158, y: yLim - 34, targetX: drawEnd, targetY: headY,
      size: 40, accent: '#7DD3FC', tag: 'ASYMPTOTE // lim a_n = L', align: 'left', italic: true,
      reveal: smoothstep(t < 42.346 ? 40.76 : 42.346, t < 42.346 ? 41.35 : 42.85, t),
    });
    drawCelestialHUD(ctx, { t, label: 'STAR-ENGINE // ASYMPTOTE', status: `Δ = ${(Math.exp(-p * 4.8)).toFixed(5)}` });
    return;
  }

  // ---- #15 AC / DC HIGH-VOLTAGE QUANTUM & TESLA RECTIFICATION CHAMBER (44.452 – 47.672s, V6 2.5D PARALLAX + LIVE SWITCH!) ----
  if (t < 47.672) {
    const p = clamp((t - 44.452) / (47.672 - 44.452), 0, 1);
    const isDC = t >= 46.72;
    const isAC = t >= 45.85 && !isDC;
    const dcBlend = smoothstep(46.62, 46.84, t);
    const surge = isAC ? 1.0 : (isDC ? 0.15 : 0.45);
    const acSwitchFlash = Math.exp(-Math.abs(t - 45.85) * 18.0) * 0.42;
    const dcLockFlash = Math.exp(-Math.abs(t - 46.72) * 16.0) * 0.52;

    const cam = computeShotCam(t, 44.452, 47.672, {
      style: 'locked', zoomStart: 1.0, zoomEnd: 1.035,
      panX: isDC ? 14 : -12, shake: (acSwitchFlash + dcLockFlash) * 7,
      impulseT: t >= 46.72 ? 46.72 : (t >= 45.85 ? 45.85 : null), audio,
    });

    // Layer 0 (Depth 0.42): Volumetric Electromagnetic Dipole Field + Order-4 Hilbert HV Bus Matrix!
    withParallax(ctx, cam, 0.42, () => {
      gl3d.renderTo(ctx, {
        t, mode: 10, bass: audio.bass, beat: audio.beat,
        intensity: 1.18, param1: dcBlend, param2: surge,
        bg: '#040813', accent: '#2563EB', accent2: '#38BDF8',
      });
      drawFourierWaterfallTerrain(ctx, audio, {
        horizonY: 420, floorY: 960, t, color: isDC ? '#D97706' : '#1D4ED8', accent: isDC ? '#FDE68A' : '#38BDF8', alpha: 0.34,
      });
      drawHilbertMemoryGrid(ctx, {
        x: 70, y: 120, w: 1780, h: 820, order: 4, t: t * (isDC ? 0.55 : 1.35), audio,
        color: isDC ? '#F59E0B' : '#1D4ED8', accent: isDC ? '#FDE68A' : '#38BDF8', hot: '#FFFFFF',
        packets: 14, alpha: 0.36,
      });
    });

    // Layer 1 (Depth 0.85): Full 3D Porcelain Tesla Chamber + 4-Diode Graetz Bridge + Top 3-Bay Scope/FFT/Phasor Console!
    withParallax(ctx, cam, 0.85, () => {
      drawHighVoltageChamber(ctx, {
        t, p, isAC, isDC, dcBlend, audio, kick,
      });
    });

    // Layer 2 (Screen-safe depth 1.0): Interactive Floating Antigravity `CURRENT: AC <-> DC` Toggle clicked by "you" cursor at 46.72s!
    withParallax(ctx, cam, 1.0, () => {
      const tx = 1468, ty = 816;
      drawFloatingToggleWidget(ctx, tx, ty, {
        label: 'ME.TOGGLE_CURRENT()', leftOpt: 'AC', rightOpt: 'DC',
        state: dcBlend, accent: isDC ? '#FDE68A' : '#38BDF8',
      });
      const cp = easeOutCubic(clamp((t - 45.75) / 0.92, 0, 1));
      if (t >= 45.75) {
        const cxP = lerp(1240, tx + 165, cp);
        const cyP = lerp(690, ty + 42, cp);
        drawCursor(ctx, cxP, cyP, {
          scale: 1.25, hand: true,
          clickProgress: t >= 46.72 ? clamp((t - 46.72) / 0.35, 0, 1) : 0,
        });
      }
    });

    // V11 DIEGETIC HV PLASMA BRIDGE LYRIC (#15): Integrated cleanly above the live arc chamber, wired straight into the plasma centerline!
    drawDiegeticLyric(ctx, t < 45.85 ? 'Switch my current' : 'To AC to DC', {
      x: 960, y: 318,
      size: 44, accent: isDC ? '#FDE68A' : '#38BDF8',
      tag: isDC ? 'RECTIFIER // DC_LOCKED' : 'HV_ARC // ME.TOGGLE_CURRENT()',
      align: 'center', italic: false, mono: true,
      reveal: smoothstep(t < 45.85 ? 44.50 : 45.85, t < 45.85 ? 45.05 : 46.25, t),
    });
    drawImpactFlash(ctx, Math.max(acSwitchFlash, dcLockFlash), '#E0F2FE');
    return;
  }

  // ---- #16 BLIND MY VISION / SO DIZZY (47.672 – 51.363s): PRESERVED USER FAVORITE! ----
  if (t < 51.363) {
    const dizzy = smoothstep(49.4, 49.7, t);

    withCamera(ctx, { zoom: 1.0 + dizzy * 0.08, rot: Math.sin(t * 5.2) * 0.055 * dizzy, shake: 0, t }, () => {
      gl3d.renderTo(ctx, {
        t, mode: 2, bass: audio.bass, beat: audio.beat,
        intensity: 1.08, param1: 0.4 + dizzy * 1.1,
        bg: '#070A14', accent: '#2563EB', accent2: '#F5F1E8',
      });

      ctx.save();
      const slats = 11;
      const sh = 1080 / slats;
      ctx.beginPath();
      for (let i = 0; i < slats; i++) {
        const open = (0.35 + 0.45 * Math.sin(t * 8 + i * 0.7) * 0.5 + 0.25) * (1 - dizzy * 0.25);
        const bh = sh * clamp(open, 0.14, 0.72);
        ctx.rect(0, i * sh + (sh - bh) * 0.5, 1920, bh);
      }
      ctx.clip();
      art.draw(ctx, 'maiden_eye_closeup', 960, 540, 1080, {
        useVectors: true,
        blueColor: '#3B82F6', darkColor: '#070A14', creamColor: '#F5F1E8',
        misregColor: '#7DD3FC', misregX: Math.cos(t * 14) * (10 + dizzy * 14), misregY: Math.sin(t * 14) * 8,
        alpha: 0.88,
      });
      ctx.restore();

      if (t < 49.534) {
        drawLyricBanner(ctx, 'And then blind my vision', { x: 960, y: 920, size: 52, monoTag: 'OPTICS // BLIND' });
      } else {
        drawKineticWord(ctx, 'SO DIZZY', 960 + Math.sin(t * 11) * 55, 520 + Math.cos(t * 9) * 35, {
          size: 148, color: '#F5F1E8', boxBg: '#090D1A', shadowColor: '#3B82F6', shadowDx: 12, shadowDy: 12,
        });
      }
    });
    return;
  }

  // ---- #17 TRAVEL A.D. TO B.C. (51.363 – 55.083s): V6 ONE-TAKE 3D FLY-THROUGH CIVILIZATION METAMORPHOSIS! ----
  if (t < 55.083) {
    const p = clamp((t - 51.363) / (55.083 - 51.363), 0, 1);
    const epoch = smoothstep(0.06, 0.94, p);
    const yearVal = Math.round(2026 - epoch * 5717); // sweeps smoothly 2026 A.D. -> 0617 A.D. -> 0450 B.C. -> 3691 B.C.!
    const absY = String(Math.abs(yearVal)).padStart(4, '0');
    const eraTag = yearVal >= 0 ? 'A.D.' : 'B.C.';
    const cam = computeShotCam(t, 51.363, 55.083, {
      style: 'glideIn', zoomStart: 1.0, zoomEnd: 1.06, entryZoom: 0.04, beatPunch: 0.0025, audio,
    });

    // Layer 0 (Depth 0.38): V6 Relativistic Reversing Star-Vault & Infinite Specular Mirror Plane
    withParallax(ctx, cam, 0.38, () => {
      gl3d.renderTo(ctx, {
        t, mode: 11, bass: audio.bass, beat: audio.beat,
        intensity: 1.25, param1: epoch,
        bg: '#040712', accent: '#2563EB', accent2: '#7DD3FC',
      });
      draw3DAstrolabe(ctx, {
        cx: 960, cy: 375, radius: 540, t: -t * 2.8,
        color: epoch > 0.65 ? '#F59E0B' : '#60A5FA', accent: '#FDE68A', rings: 4, alpha: 0.56,
      });
    });

    // Layer 1 (Depth 1.05): Monumental 3D Fly-Through Grand Avenue + Living 4-Era Metamorphosis + Floor Reflection!
    withParallax(ctx, cam, 1.05, () => {
      drawEpochChronoStage(ctx, { t, epoch, color: '#3B82F6', accent: '#F5F1E8', audio });
    });

    // Layer 2 (Screen-Safe): Engraved Watchmaker Astronomical Chronometer Arc + Monumental Year Display (ZERO edge clipping!)
    ctx.save();
    const arcCx = 960, arcCy = 1040, arcR = 915;
    const arcCol = yearVal >= 0 ? '#7DD3FC' : '#FDE68A';

    ctx.strokeStyle = yearVal >= 0 ? 'rgba(125, 211, 252, 0.45)' : 'rgba(253, 230, 138, 0.55)';
    ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.arc(arcCx, arcCy, arcR, Math.PI * 1.28, Math.PI * 1.72); ctx.stroke();
    ctx.beginPath(); ctx.arc(arcCx, arcCy, arcR - 22, Math.PI * 1.30, Math.PI * 1.70); ctx.stroke();

    const ticks = 48;
    for (let i = 0; i <= ticks; i++) {
      const a = Math.PI * 1.28 + (i / ticks) * (Math.PI * 0.44);
      const major = ((i + Math.floor(epoch * 24)) % 6) === 0;
      const r0 = major ? arcR - 22 : arcR - 10;
      ctx.strokeStyle = major ? arcCol : 'rgba(245, 241, 232, 0.25)';
      ctx.lineWidth = major ? 2.2 : 1.1;
      ctx.beginPath();
      ctx.moveTo(arcCx + Math.cos(a) * r0, arcCy + Math.sin(a) * r0);
      ctx.lineTo(arcCx + Math.cos(a) * arcR, arcCy + Math.sin(a) * arcR);
      ctx.stroke();
    }

    drawGeminiStar(ctx, 960, 125, 16, { color: '#FFFFFF', glow: 20 });
    // Crisp dark contrast outline behind monumental year text so it stays razor-sharp over blazing golden pyramidion!
    ctx.font = '900 94px "Cascadia Mono", "Consolas", monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(6, 9, 18, 0.72)';
    ctx.strokeText(`${absY} ${eraTag}`, 960, 206);
    ctx.fillStyle = '#FAF6EE';
    ctx.shadowColor = yearVal >= 0 ? '#38BDF8' : '#F59E0B';
    ctx.shadowBlur = 22;
    ctx.fillText(`${absY} ${eraTag}`, 960, 206);
    ctx.shadowBlur = 0;

    // Era label synced accurately to the exact live swept year inside a crisp dark editorial pill (100% crisp over portal rings!)
    const eraTitle = yearVal > 1200
      ? '2026 A.D. // ORBITAL MEGASTRUCTURE'
      : (yearVal >= 0
        ? '0617 A.D. // SANCTUARY VAULT · GODDRINKSJAVA'
        : (yearVal > -2400
          ? 'CLASSICAL ANTIQUITY // ATTIC COLONNADE'
          : '3691 B.C. // PRIMORDIAL ORIGIN · GODDRINKSJAVA'));
    ctx.font = '700 17px "Cascadia Mono", monospace';
    const etW = ctx.measureText(eraTitle).width + 36;
    ctx.fillStyle = 'rgba(6, 9, 18, 0.84)';
    ctx.fillRect(960 - etW * 0.5, 250, etW, 30);
    ctx.strokeStyle = arcCol; ctx.lineWidth = 1.4;
    ctx.strokeRect(960 - etW * 0.5, 250, etW, 30);
    ctx.fillStyle = arcCol;
    ctx.fillText(eraTitle, 960, 266);

    // Authentic Mili `GodDrinksJava.java` dual time-travel locks cleanly inset inside safe margin!
    if (Math.abs(yearVal - 617) < 580) {
      const hit617 = clamp(1 - Math.abs(yearVal - 617) / 580, 0, 1);
      ctx.fillStyle = `rgba(253, 230, 138, ${(0.95 * hit617).toFixed(3)})`;
      ctx.textAlign = 'right'; ctx.font = '700 16px "Cascadia Mono", monospace';
      ctx.fillText('>> world.timeTravelForTwo("AD", 617, me, you);', 1848, 224);
    } else if (yearVal < -2500) {
      const hit3691 = smoothstep(-2500, -3450, yearVal);
      ctx.fillStyle = `rgba(253, 230, 138, ${(0.95 * hit3691).toFixed(3)})`;
      ctx.textAlign = 'right'; ctx.font = '700 16px "Cascadia Mono", monospace';
      ctx.fillText('>> world.timeTravelForTwo("BC", 3691, me, you);', 1848, 224);
    }
    ctx.restore();

    // V11 DIEGETIC ARCHITECTURAL PORTAL LYRIC (#17): Engraved into the receding Chrono-Portal frieze right below the Era Badge (ZERO bottom floor subtitle!)
    drawDiegeticLyric(ctx, t < 53.225 ? 'Oh we can travel' : 'To A.D. to B.C.', {
      x: 960, y: 332,
      size: 46, color: '#FAF6EE', accent: yearVal >= 0 ? '#7DD3FC' : '#FDE68A',
      align: 'center', italic: true,
      reveal: smoothstep(t < 53.225 ? 51.45 : 53.225, t < 53.225 ? 52.05 : 53.75, t),
    });
    drawCelestialHUD(ctx, { t, label: 'STAR-ENGINE // CHRONO', status: `${absY} ${eraTag}`, accent: yearVal >= 0 ? '#38BDF8' : '#F59E0B' });
    return;
  }

  // ---- #18 UNITE SO DEEPLY (55.083 – 59.223s): V6 4-LAYER 2.5D PARALLAX CONVERGENCE! ----
  const p = clamp((t - 55.083) / (59.223 - 55.083), 0, 1);
  const gap = Math.pow(1 - p, 1.4);
  const spark = smoothstep(0.55, 1.0, p);
  // V12 FIX (#18): Pure magnetic linear pull inward (`glideIn`), ZERO drunk wobble, ZERO golden top-edge bleed!
  const cam = computeShotCam(t, 55.083, 59.223, {
    style: 'glideIn', zoomStart: 1.0, zoomEnd: 1.075, entryZoom: 0.035,
    shake: spark > 0.78 ? (spark - 0.78) * 14 : 0, audio,
  });

  withParallax(ctx, cam, 0.38, () => {
    gl3d.renderTo(ctx, {
      t, mode: 1, bass: audio.bass, beat: audio.beat,
      intensity: 1.2 + spark * 0.25, bg: '#050814', accent: '#2563EB', accent2: '#A855F7',
    });
  });

  withParallax(ctx, cam, 0.90, () => {
    ctx.save();
    for (let r = 0; r < 6; r++) {
      const rr = ((t * 210 + r * 95) % 560) + 45;
      ctx.strokeStyle = r % 2 === 0 ? `rgba(125,211,252,${(1 - rr / 605) * 0.62})` : `rgba(192,132,252,${(1 - rr / 605) * 0.55})`;
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(960, 540, rr, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
    draw3DAstrolabe(ctx, {
      cx: 960, cy: 540, radius: 375 * (0.65 + (1 - gap) * 0.48), t: t * 2.2,
      color: '#60A5FA', accent: '#F5F1E8', rings: 4, alpha: 0.85,
    });
  });

  // Hands + fingertip starlight arcs locked tightly at depth 1.32 so arcs NEVER drift off fingertips!
  const shiftX = gap * 210;
  const shiftY = gap * 115;
  withParallax(ctx, cam, 1.32, () => {
    fx.drawIntegrated(ctx, art, 'hands_left', 960 - shiftX, 540 + shiftY, 1080, {
      anchor: 'center', t,
      blueColor: '#3B82F6', darkColor: '#090C14', creamColor: '#F5F1E8',
      bottomDissolve: 'none', halftone: 0.24, rimColor: '#7DD3FC', rimAlpha: 0.28,
      misregColor: '#7DD3FC', misregX: -8, misregY: 4, misregAlpha: 0.65,
    });
    fx.drawIntegrated(ctx, art, 'hands_right', 960 + shiftX, 540 - shiftY, 1080, {
      anchor: 'center', t,
      blueColor: '#60A5FA', darkColor: '#090C14', creamColor: '#FAF7F0',
      bottomDissolve: 'none', halftone: 0.24, rimColor: '#C084FC', rimAlpha: 0.28,
      misregColor: '#A855F7', misregX: 8, misregY: -4, misregAlpha: 0.65,
    });

    const lxTip = 918 - shiftX, lyTip = 556 + shiftY;
    const rxTip = 1002 + shiftX, ryTip = 524 - shiftY;
    ctx.save();
    for (let arc = 0; arc < 3; arc++) {
      ctx.strokeStyle = arc === 0 ? '#FFFFFF' : (arc === 1 ? '#7DD3FC' : '#C084FC');
      ctx.lineWidth = arc === 0 ? 3.2 : 1.8;
      ctx.shadowColor = '#7DD3FC'; ctx.shadowBlur = 22;
      ctx.beginPath();
      for (let i = 0; i <= 16; i++) {
        const u = i / 16;
        const env = Math.sin(u * Math.PI);
        const ax = lxTip + (rxTip - lxTip) * u + Math.sin(u * 14 + t * 42 + arc * 5) * 18 * env;
        const ay = lyTip + (ryTip - lyTip) * u + Math.cos(u * 16 - t * 48 + arc * 7) * 22 * env;
        if (i === 0) ctx.moveTo(ax, ay); else ctx.lineTo(ax, ay);
      }
      ctx.stroke();
    }
    ctx.restore();
  });

  // Foreground Depth Layer (1.76): Orbiting stardust motes & fingertip kiss flare!
  withParallax(ctx, cam, 1.76, () => {
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2 + t * 1.4;
      const rad = 85 + (i % 5) * 52 * (1 - p * 0.3);
      drawGeminiStar(ctx, 960 + Math.cos(a) * rad, 540 + Math.sin(a) * rad * 0.65, 6 + (i % 3) * 4, {
        color: i % 2 ? '#FFFFFF' : '#7DD3FC', glow: 14, alpha: 0.78,
      });
    }
    if (spark > 0.01) {
      const r = 42 + spark * 165;
      const g = ctx.createRadialGradient(960, 540, 2, 960, 540, r * 2.6);
      g.addColorStop(0, `rgba(255,255,255,${clamp(spark * 1.15, 0, 1).toFixed(3)})`);
      g.addColorStop(0.35, `rgba(125,211,252,${(spark * 0.72).toFixed(3)})`);
      g.addColorStop(1, 'rgba(59,130,246,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(960, 540, r * 2.6, 0, Math.PI * 2); ctx.fill();
      drawGeminiStar(ctx, 960, 540, 32 + spark * 80, { color: '#FFFFFF', glow: 42, alpha: clamp(spark * 1.25, 0, 1) });
    }
  });

  drawLyricBanner(ctx, t < 56.916 ? 'And we can unite' : 'So deeply, so deeply', {
    x: 960, y: 132, size: 52, monoTag: 'BINARY // world.unite(me, you);', variant: 'magazine', t,
  });
  // Keep end flash restrained (0.28) so our GPU 3D Voronoi Glass Shatter at 59.223s visibly shatters the reaching hands!
  drawImpactFlash(ctx, smoothstep(58.95, 59.223, t) * 0.28, '#E0F2FE');
}
