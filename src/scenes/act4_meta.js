/**
 * ACT 4 (74.045s – 103.489s): POLYMORPHIC SHAPESHIFTING & APOTHEOSIS (V4 — Artbook Overhaul!)
 *
 * Addresses EVERY V3 director critique (#23, #24, #26, #27, #28):
 *  - #23 & #24: Museum-grade Japanese Botanical Encyclopedia plates (`drawBotanicalEggplant` & `drawBotanicalTomato`)
 *  - #26 God Apotheosis: WebGL2 Sacred Geometry Stained-Glass Cathedral Rose-Window (`mode = 9`) + halftone-dissolved
 *    `maiden_bust` + vector laser halo + missing-cream-plate split!
 *  - #27 Gender F to M: Dramatic Holographic X-Ray Prism Scanner sweeping across screen, exposing live 4K vector
 *    contours inside the laser band while transforming Cobalt Female -> Editorial Slate Male (bottom scanline dissolved!)
 *  - #28 AM to PM Eclipse: PERMANENTLY RETIRED `maiden_back_full`! Brand-new WebGL2 TOTAL SOLAR ECLIPSE OVER
 *    RAYMARCHED COSMIC OCEAN (`mode = 8`) + Giant Roman-Numeral Astronomical Meridian Clock!
 */

import { beatPhase, clamp, easeInOutCubic, easeOutCubic, lerp, smoothstep } from '../engine/math.js';
import { drawGeminiStar } from '../engine/motif.js';
import { draw3DAstrolabe, drawBotanicalEggplant, drawBotanicalTomato } from '../engine/geo3d.js';
import { drawFourierEpicycle, drawMolecularSpecimen } from '../engine/easter_eggs.js';
import { computeShotCam, drawFloatingToggleWidget, withParallax } from '../engine/cinema_rig.js';
import { drawOpticalPrismCausticRing } from '../engine/avant_garde.js';
import { drawBotanicalLabV8, drawBotanicalParchmentBg } from '../engine/hyper_code_fx.js';
import { drawArcLyric, drawCursor, drawDiegeticLyric } from '../engine/ui.js';
import {
  POLARITY, drawCelestialHUD, drawEditorialPaper, drawKineticWord, drawLyricBanner, withCamera,
} from '../engine/kinetic.js';

export function renderAct4(ctx, t, { art, fx, gl3d, audio }) {
  const bp = beatPhase(t);
  const kick = Math.pow(Math.max(0, 1 - bp * 3.4), 2) * (0.4 + 0.6 * audio.beat);

  // ---- #23 EGGPLANT / NUTRIENTS (74.045 – 77.576s): V8 KINETIC 3D CYBER-BOTANICAL LAB (3D NASUNIN + VORONOI MICROSCOPE + HPLC!) ----
  if (t < 77.576) {
    const p = clamp((t - 74.045) / (77.576 - 74.045), 0, 1);
    const slice = smoothstep(0.24, 0.72, p);
    const isHit = t >= 76.959;
    // V12 BESPOKE CAMERA (#23 Eggplant): Crisp L->R macro rail + sharp diagonal upward-right laser-cleave impulse (ZERO slow wobble!)
    const cam = computeShotCam(t, 74.045, 77.576, {
      style: 'cleaveR', zoomStart: 1.0, zoomEnd: 1.038, entryZoom: 0.025,
      impulseT: 74.89, impulseAmp: 1.0,
      shake: (slice > 0.02 && slice < 0.22) ? 4.5 : 0, audio,
    });

    withParallax(ctx, cam, 0.42, () => {
      // V9 MUSEUM HERBARIUM ANTIQUE PARCHMENT (Replaces plain flat white while preserving calm scholarly mood!)
      drawBotanicalParchmentBg(ctx, { kind: 'eggplant', t });
    });
    withParallax(ctx, cam, 1.04, () => {
      drawBotanicalEggplant(ctx, { cx: 960, cy: 500, scale: 1.05, slice, t });
      // V8 Hyper-Tech 3D Rotating Molecular Engine + Exploded CT Cross-Sections + 400x Voronoi Cellular Microscope + Real Audio HPLC!
      drawBotanicalLabV8(ctx, { kind: 'eggplant', t, slice, audio });
    });

    if (isHit) {
      drawKineticWord(ctx, 'NUTRIENTS', 960, 895, {
        size: 146, progress: clamp((t - 76.959) / 0.22, 0, 1),
        color: '#F5F1E8', boxBg: '#4C1D95', shadowColor: '#0A0D16', shadowDx: 12, shadowDy: 12, tracking: 10,
      });
    } else {
      // V11 DIEGETIC SPECIMEN-PLATE LYRIC (#23): Cleanly centered in the upper dark-field microscopy slide header (ZERO overlap!)
      drawDiegeticLyric(ctx, t < 75.422 ? "If I'm an eggplant" : 'Then I will give you my', {
        x: 960, y: 102,
        size: 42, color: '#F5F3FF', accent: '#A78BFA', align: 'center', italic: true,
        reveal: smoothstep(t < 75.422 ? 74.10 : 75.422, t < 75.422 ? 74.65 : 75.95, t),
      });
    }
    drawCelestialHUD(ctx, { t, label: 'STAR-ENGINE // SPECIMEN', status: 'SOLANUM MELONGENA', color: '#E9D5FF', accent: '#A78BFA' });
    return;
  }

  // ---- #24 TOMATO / ANTIOXIDANTS (77.576 – 81.351s): V8 KINETIC 3D CYBER-BOTANICAL LAB (3D LYCOPENE + VORONOI MICROSCOPE + HPLC!) ----
  if (t < 81.351) {
    const p = clamp((t - 77.576) / (81.351 - 77.576), 0, 1);
    const slice = smoothstep(0.24, 0.72, p);
    const isHit = t >= 80.620;
    // V12 BESPOKE ESCALATING CAMERA (#24 Tomato): Tighter macro push + 1.45x stronger counter-directional downward-left radial cleave impulse!
    const cam = computeShotCam(t, 77.576, 81.351, {
      style: 'cleaveL', zoomStart: 1.0, zoomEnd: 1.065, entryZoom: 0.045,
      impulseT: 78.48, impulseAmp: 1.45,
      shake: (slice > 0.02 && slice < 0.24) ? 6.5 : 0, audio,
    });

    withParallax(ctx, cam, 0.42, () => {
      drawBotanicalParchmentBg(ctx, { kind: 'tomato', t });
    });
    withParallax(ctx, cam, 1.04, () => {
      drawBotanicalTomato(ctx, { cx: 960, cy: 495, scale: 1.05, slice, t });
      drawBotanicalLabV8(ctx, { kind: 'tomato', t, slice, audio });
    });

    if (isHit) {
      drawKineticWord(ctx, 'ANTIOXIDANTS', 960, 895, {
        size: 132, progress: clamp((t - 80.620) / 0.24, 0, 1),
        color: '#F5F1E8', boxBg: '#BE123C', shadowColor: '#0A0D16', shadowDx: 12, shadowDy: 12, tracking: 8,
      });
    } else {
      // V11 DIEGETIC SPECIMEN-PLATE LYRIC (#24): Cleanly centered in the crimson fluorescence slide header (ZERO overlap!)
      drawDiegeticLyric(ctx, t < 79.226 ? "If I'm a tomato" : 'Then I will give you', {
        x: 960, y: 102,
        size: 42, color: '#FFF1F2', accent: '#FB7185', align: 'center', italic: true,
        reveal: smoothstep(t < 79.226 ? 77.62 : 79.226, t < 79.226 ? 78.20 : 79.75, t),
      });
    }
    drawCelestialHUD(ctx, { t, label: 'STAR-ENGINE // SPECIMEN', status: 'SOLANUM LYCOPERSICUM', color: '#FFE4E6', accent: '#FB7185' });
    return;
  }

  // ---- #25 TABBY CAT / ENJOYMENT (81.351 – 85.078s): V6 2.5D PARALLAX 26 Hz CHLADNI CYMATICS + FOURIER EPICYCLE! ----
  if (t < 85.078) {
    const isHit = t >= 84.268;
    const cam = computeShotCam(t, 81.351, 85.078, {
      style: 'pendulum', zoomStart: 1.0, zoomEnd: 1.045, drift: 0.26, audio,
    });

    withParallax(ctx, cam, 0.40, () => {
      gl3d.renderTo(ctx, {
        t, mode: 12, bass: audio.bass, beat: audio.beat,
        intensity: 1.18, param1: 0.0, bg: '#060A16', accent: '#2563EB', accent2: '#F59E0B',
      });
    });

    withParallax(ctx, cam, 0.95, () => {
      ctx.save();
      for (let h = 1; h <= 3; h++) {
        const hr = 145 * h + Math.sin(t * (3 + h)) * 12;
        ctx.strokeStyle = h === 2 ? 'rgba(251, 191, 36, 0.42)' : 'rgba(125, 211, 252, 0.34)';
        ctx.lineWidth = h === 1 ? 2.4 : 1.5;
        ctx.setLineDash(h === 2 ? [10, 8] : []);
        ctx.beginPath(); ctx.arc(960, 495, hr, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = h === 2 ? '#FDE68A' : '#93C5FD';
        ctx.font = '700 15px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
        ctx.fillText(`${h * 26}.0 Hz`, 960 + hr + 12, 498);
      }
      for (let s = -2; s <= 2; s++) {
        ctx.beginPath();
        const amp = (42 + audio.vocal * 75 + kick * 32) * (1 - Math.abs(s) * 0.14);
        for (let x = 0; x <= 1920; x += 8) {
          const env = Math.sin((x / 1920) * Math.PI);
          const y = 550 + s * 22 + Math.sin(x * 0.018 - t * (12 + s * 1.5)) * amp * env
            * (0.65 + 0.35 * Math.sin(x * 0.005 + t * 4));
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = s === 0 ? '#FEF3C7' : (Math.abs(s) === 1 ? '#FBBF24' : '#60A5FA');
        ctx.lineWidth = s === 0 ? 3.8 : 1.8;
        ctx.globalAlpha = s === 0 ? 0.92 : 0.48;
        ctx.stroke();
      }
      ctx.restore();

      ctx.save();
      const padG = ctx.createRadialGradient(960, 742, 18, 960, 742, 340);
      padG.addColorStop(0, 'rgba(251, 191, 36, 0.38)');
      padG.addColorStop(0.55, 'rgba(59, 130, 246, 0.18)');
      padG.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = padG;
      ctx.beginPath(); ctx.ellipse(960, 742, 340, 48, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(253, 230, 138, 0.65)'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.ellipse(960, 742, 235, 34, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    });

    withParallax(ctx, cam, 1.32, () => {
      fx.drawIntegrated(ctx, art, 'cat_silhouette', 960, 485 + Math.sin(t * 5.2) * 6, 565, {
        anchor: 'center', t, blueColor: '#3B82F6', darkColor: '#090C14', creamColor: '#FEF9EE',
        bottomDissolve: 'none', halftone: 0.28, echoes: 1, echoDx: 16, echoColor: '#F59E0B',
        rimColor: '#FDE68A', rimAlpha: 0.24,
      });
    });

    withParallax(ctx, cam, 1.56, () => {
      ctx.fillStyle = '#FDE68A'; ctx.font = '700 22px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('~  26.0 Hz  CHLADNI CYMATIC PURR HARMONIC  ~', 960, 152);

      ctx.save();
      ctx.fillStyle = 'rgba(6, 10, 22, 0.72)'; ctx.strokeStyle = 'rgba(251, 191, 36, 0.42)'; ctx.lineWidth = 1.6;
      ctx.fillRect(58, 360, 392, 268); ctx.strokeRect(58, 360, 392, 268);
      ctx.fillStyle = '#FBBF24'; ctx.fillRect(58, 360, 392, 4);
      ctx.fillStyle = '#FDE68A'; ctx.font = '700 13px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText('FOURIER // Σ (4/nπ)·sin(nωt) · 26.0Hz', 74, 384);
      drawFourierEpicycle(ctx, { cx: 162, cy: 506, radius: 66, t: t * 1.4, color: '#FBBF24', accent: '#FEF3C7', harmonics: 4, alpha: 0.92 });
      ctx.fillStyle = 'rgba(147, 197, 253, 0.72)'; ctx.font = '600 12px "Cascadia Mono", monospace';
      ctx.fillText('CALL: if (me instanceof TabbyCat) me.purr();', 74, 612);
      ctx.restore();
    });

    if (isHit) {
      drawKineticWord(ctx, 'ENJOYMENT', 960, 905, {
        size: 146, progress: clamp((t - 84.268) / 0.24, 0, 1),
        color: '#0A0D16', boxBg: '#FEF9EE', shadowColor: '#F59E0B', shadowDx: 12, shadowDy: 12, tracking: 10,
      });
    } else {
      // V11 DIEGETIC CHLADNI-ARC LYRIC (#25): Curves organically along the 26 Hz golden standing-wave ring!
      drawArcLyric(ctx, t < 82.833 ? "If I'm a tabby cat" : 'Then I will purr for your', 960, 495, 365, {
        centerAngle: Math.PI * 0.5, charStepRad: 0.068, flipBottom: true,
        font: 'italic 700 42px "Georgia", serif', color: '#FEF9EE', glow: '#F59E0B',
        reveal: smoothstep(t < 82.833 ? 81.40 : 82.833, t < 82.833 ? 82.05 : 83.40, t),
      });
    }
    drawCelestialHUD(ctx, { t, label: 'STAR-ENGINE // CYMATICS', status: '26 Hz STANDING WAVE' });
    return;
  }

  // ---- #26 THE ONLY GOD / EXISTENCE (85.078 – 88.587s): V6 2.5D SHAFT CRANE-UP APOTHEOSIS WITH `maiden_wings_starlight`!! ----
  if (t < 88.587) {
    const p = clamp((t - 85.078) / (88.587 - 85.078), 0, 1);
    const isHit = t >= 87.922;
    const plateSlide = smoothstep(87.25, 88.05, t);
    const cam = computeShotCam(t, 85.078, 88.587, {
      style: 'tiltUp', zoomStart: 1.0, zoomEnd: 1.065, entryZoom: 0.04,
      shake: isHit ? Math.exp(-(t - 87.922) * 16) * 5.5 : 0, audio,
    });

    withParallax(ctx, cam, 0.40, () => {
      if (isHit) {
        drawEditorialPaper(ctx, POLARITY.cream, { gridAlpha: 0.10, regAlpha: 0.55, accentBar: true });
      } else {
        gl3d.renderTo(ctx, {
          t, mode: 9, bass: audio.bass, beat: audio.beat,
          intensity: 1.38, bg: '#040814', accent: '#2563EB', accent2: '#7DD3FC',
        });
      }
    });

    withParallax(ctx, cam, 0.88, () => {
      // Towering perspective Gothic cathedral sanctuary arches + divine vertical light shafts flanking her!
      ctx.save();
      for (const ax of [235, 1685]) {
        const pillarG = ctx.createLinearGradient(ax - 90, 0, ax + 90, 0);
        pillarG.addColorStop(0, 'rgba(6, 11, 26, 0.78)');
        pillarG.addColorStop(0.5, 'rgba(37, 99, 235, 0.25)');
        pillarG.addColorStop(1, 'rgba(6, 11, 26, 0.78)');
        ctx.fillStyle = pillarG;
        ctx.fillRect(ax - 85, 120, 170, 960);
        ctx.strokeStyle = isHit ? '#1D4ED8' : 'rgba(253, 230, 138, 0.58)'; ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(ax - 85, 1080); ctx.lineTo(ax - 85, 340);
        ctx.quadraticCurveTo(ax - 85, 170, ax, 110);
        ctx.quadraticCurveTo(ax + 85, 170, ax + 85, 340);
        ctx.lineTo(ax + 85, 1080);
        ctx.stroke();
      }
      ctx.strokeStyle = isHit ? '#1D4ED8' : '#FDE68A'; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(960, 410, 320, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = isHit ? '#0A0D16' : 'rgba(255,255,255,0.65)'; ctx.lineWidth = 1.8; ctx.setLineDash([12, 8]);
      ctx.beginPath(); ctx.arc(960, 410, 385, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      draw3DAstrolabe(ctx, {
        cx: 960, cy: 460, radius: 540, t: t * 1.6,
        color: isHit ? '#1D4ED8' : '#7DD3FC',
        accent: isHit ? '#0A0D16' : '#FDE68A', rings: 4, alpha: 0.90,
      });
    });

    withParallax(ctx, cam, 1.32, () => {
      fx.drawVectorLaserContour(ctx, art, 'maiden_wings_starlight', 960, 505 + Math.sin(t * 2.2) * 14, 835, {
        anchor: 'center', t: t * 2, progress: 1,
        color: isHit ? '#1D4ED8' : '#FDE68A', lineWidth: 2.2, alpha: 0.72,
      });
      fx.drawIntegrated(ctx, art, 'maiden_wings_starlight', 960, 505 + Math.sin(t * 2.2) * 14, 830, {
        anchor: 'center', t, useVectors: true,
        blueColor: isHit ? '#1D4ED8' : '#3B82F6',
        darkColor: '#070B14',
        creamColor: '#FEF9EE',
        creamAlpha: 1 - plateSlide * 0.85,
        creamDx: plateSlide * 95,
        creamDy: -plateSlide * 22,
        halftone: 0.28, bottomDissolve: 'none',
        echoes: 2, echoDx: 32 * plateSlide + 18, echoColor: isHit ? '#3B82F6' : '#FDE68A',
        rimColor: '#FDE68A', rimAlpha: isHit ? 0.0 : 0.30,
        misregColor: isHit ? '#3B82F6' : '#7DD3FC', misregX: 14 * plateSlide + 6, misregY: -5,
      });
    });

    withParallax(ctx, cam, 1.72, () => {
      for (let i = 0; i < 18; i++) {
        const sx = 280 + (i * 83) % 1360;
        const sy = 1040 - ((t * (110 + (i % 4) * 35) + i * 79) % 940);
        drawGeminiStar(ctx, sx, sy, 8 + (i % 4) * 5, { color: i % 2 === 0 ? '#FDE68A' : '#FFFFFF', glow: 16, alpha: 0.85 });
      }
      ctx.fillStyle = isHit ? '#1D4ED8' : '#FEF3C7';
      ctx.font = '700 21px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('AXIOM // ∃! GOD  ⇔  OBSERVED_BY(YOU)  ·  world.getGod().equals(me)', 960, 118);
    });

    if (isHit) {
      drawKineticWord(ctx, 'EXISTENCE', 960, 905, {
        size: 158, progress: clamp((t - 87.922) / 0.22, 0, 1),
        color: '#F5F1E8', boxBg: '#0A0D16', shadowColor: '#1D4ED8', shadowDx: 16, shadowDy: 16, tracking: 14, beat: kick,
      });
    } else {
      // V11 DIEGETIC ROSE-WINDOW HALO LYRIC (#26): Curves cleanly around the sacred cathedral rose halo!
      drawArcLyric(ctx, t < 86.538 ? "If I'm the only god" : "Then you're the proof of my", 960, 460, 440, {
        centerAngle: Math.PI * 0.5, charStepRad: 0.056, flipBottom: true,
        font: 'italic 700 42px "Georgia", serif', color: '#FEF9EE', glow: '#FDE68A',
        reveal: smoothstep(t < 86.538 ? 85.15 : 86.538, t < 86.538 ? 85.75 : 87.15, t),
      });
    }
    return;
  }

  // ---- #27 SWITCH MY GENDER F TO M (88.587 – 92.015s): V5 RICH MULTI-LAYER DEPTH (ZERO SOLID BACKGROUND!) ----
  if (t < 92.015) {
    const p = clamp((t - 88.587) / (92.015 - 88.587), 0, 1);
    const toM = smoothstep(0.38, 0.72, p);
    const splitX = 1920 * (0.76 - toM * 0.52);

    // LEFT SIDE (F — Volumetric Royal-Cobalt Holographic Nebula + Architectural Blueprint + Chevron Matrix!)
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, splitX, 1080); ctx.clip();
    gl3d.renderTo(ctx, { t, mode: 1, bass: audio.bass, beat: audio.beat, intensity: 1.05, bg: '#0A2472', accent: '#2563EB', accent2: '#93C5FD' });
    // Layered architectural blueprint circles + scrolling subtle genome hex telemetry on left
    ctx.strokeStyle = 'rgba(245, 241, 232, 0.16)'; ctx.lineWidth = 1.6;
    for (let r = 180; r <= 720; r += 135) { ctx.beginPath(); ctx.arc(430, 520, r, 0, Math.PI * 2); ctx.stroke(); }
    ctx.fillStyle = 'rgba(245, 241, 232, 0.18)';
    ctx.font = '900 580px "Segoe UI Black", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('F', 430, 520);
    fx.drawIntegrated(ctx, art, 'maiden_bust', 960, 1086, 940, {
      anchor: 'bottom', t, useVectors: true,
      blueColor: '#60A5FA', darkColor: '#090C14', creamColor: '#F5F1E8',
      halftone: 0.34, bottomDissolve: 'scanlines', dissolveFrac: 0.20,
      codeInShadow: true, codeColor: '#93C5FD', codeAccent: '#F5F1E8',
    });
    ctx.restore();

    // RIGHT SIDE (M — Deep Obsidian Crystalline Prism Caustics + Wireframe Circuitry!)
    ctx.save();
    ctx.beginPath(); ctx.rect(splitX, 0, 1920 - splitX, 1080); ctx.clip();
    gl3d.renderTo(ctx, { t, mode: 12, bass: audio.bass, beat: audio.beat, intensity: 1.05, param1: 1.0, bg: '#050812', accent: '#1D4ED8', accent2: '#38BDF8' });
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.20)'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 6; i++) { ctx.strokeRect(1220 - i * 45, 240 - i * 32, 540 + i * 90, 560 + i * 64); }
    ctx.fillStyle = 'rgba(125, 211, 252, 0.20)';
    ctx.font = '900 580px "Segoe UI Black", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('M', 1490, 520);
    fx.drawIntegrated(ctx, art, 'male_shift', 960, 1086, 940, {
      anchor: 'bottom', t,
      blueColor: '#7DD3FC', darkColor: '#070A12', creamColor: '#F5F1E8',
      halftone: 0.34, bottomDissolve: 'scanlines', dissolveFrac: 0.20,
      rimColor: '#38BDF8', rimAlpha: 0.26,
    });
    ctx.restore();

    // X-Ray Vector Laser Scanner Band with Prismatic Glass Refraction right along the moving seam!
    ctx.save();
    ctx.beginPath(); ctx.rect(splitX - 72, 0, 144, 1080); ctx.clip();
    ctx.fillStyle = 'rgba(56, 189, 248, 0.22)'; ctx.fillRect(splitX - 72, 0, 144, 1080);
    fx.drawVectorLaserContour(ctx, art, 'maiden_bust', 960, 1086, 940, {
      anchor: 'bottom', t: t * 2, progress: 1, color: '#FFFFFF', lineWidth: 2.2, alpha: 0.92,
    });
    ctx.restore();

    ctx.save();
    ctx.shadowColor = '#7DD3FC'; ctx.shadowBlur = 28;
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(splitX - 3, 0, 6, 1080);
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.68)'; ctx.lineWidth = 1.6;
    for (let ty = 120; ty <= 960; ty += 28) {
      const tw = ty % 112 === 0 ? 22 : 10;
      ctx.beginPath(); ctx.moveTo(splitX - tw, ty); ctx.lineTo(splitX + tw, ty); ctx.stroke();
    }
    for (const [hx, col] of [[125, 'rgba(245,241,232,0.58)'], [1795, 'rgba(125,211,252,0.58)']]) {
      ctx.strokeStyle = col; ctx.lineWidth = 2.2;
      for (let y = 190; y <= 850; y += 16) {
        const s1 = Math.sin(y * 0.025 + t * 3.2) * 38;
        const s2 = Math.sin(y * 0.025 + t * 3.2 + Math.PI) * 38;
        if (y % 32 === 0) {
          ctx.beginPath(); ctx.moveTo(hx + s1, y); ctx.lineTo(hx + s2, y); ctx.stroke();
        }
        ctx.fillStyle = col;
        ctx.fillRect(hx + s1 - 2.5, y - 2.5, 5, 5);
        ctx.fillRect(hx + s2 - 2.5, y - 2.5, 5, 5);
      }
    }
    ctx.restore();
    drawGeminiStar(ctx, splitX, 540, 34, { color: '#FFFFFF', glow: 30 });

    ctx.fillStyle = '#F5F1E8'; ctx.font = '700 20px "Cascadia Mono", monospace';
    ctx.textAlign = 'left'; ctx.fillText('CHROMOSOME // XX · FEMALE_CORE', 70, 965);
    ctx.textAlign = 'right'; ctx.fillText('CHROMOSOME // XY · MALE_MIRROR', 1850, 965);

    // Interactive Floating Antigravity `ME.TOGGLE_GENDER()` Toggle Switch clicked by "you" cursor!
    drawFloatingToggleWidget(ctx, 1495, 118, {
      label: 'ME.TOGGLE_GENDER()', leftOpt: 'F', rightOpt: 'M',
      state: toM, accent: '#38BDF8',
    });
    const cpG = easeOutCubic(clamp((p - 0.12) / 0.30, 0, 1));
    drawCursor(ctx, lerp(1320, 1628, cpG), lerp(285, 162, cpG), {
      scale: 1.25, hand: true,
      clickProgress: p >= 0.38 ? clamp((p - 0.38) / 0.18, 0, 1) : 0,
    });

    drawLyricBanner(ctx, t < 90.197 ? 'Switch my gender' : 'To F to M', {
      x: 960, y: 142, size: 50, monoTag: 'X-RAY // MORPH_SCAN',
    });
    return;
  }

  // ---- #28 FROM AM TO PM (92.015 – 95.465s): V5 MASTERPIECE SOLAR ECLIPSE OVER OCEAN + 3D SEA ASTROLABE! ----
  if (t < 95.465) {
    const p = clamp((t - 92.015) / (95.465 - 92.015), 0, 1);
    const night = easeInOutCubic(smoothstep(0.05, 0.95, p));

    // V5 Upgraded Cinematic Total Solar Eclipse Shader (`mode = 8`: magnetic corona loops, Bailey's Beads, rim-lit clouds, ocean!)
    gl3d.renderTo(ctx, {
      t, mode: 8, bass: audio.bass, beat: audio.beat,
      intensity: 1.22, param1: night,
      bg: '#040712', accent: '#3B82F6', accent2: '#7DD3FC',
    });

    // Monumental half-submerged 3D architectural celestial astrolabe rising out of the cosmic ocean!
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, 1920, 706); ctx.clip();
    draw3DAstrolabe(ctx, {
      cx: 960, cy: 706, radius: 580, t: t * 0.45,
      color: night > 0.4 ? '#93C5FD' : '#FDE68A', accent: '#FEF9EE', rings: 3, alpha: 0.45, tilt: 0.22,
    });
    ctx.restore();

    // Giant precision Roman-numeral astronomical meridian sundial arc + ephemeris ticks!
    const cx = 960, cy = 706, arcR = 590;
    ctx.save();
    ctx.strokeStyle = night > 0.4 ? 'rgba(253, 230, 138, 0.48)' : 'rgba(10,13,22,0.42)';
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(cx, cy, arcR, Math.PI, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([8, 10]);
    ctx.beginPath(); ctx.arc(cx, cy, arcR - 36, Math.PI, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    // Fine astronomical altitude degree ticks along the meridian arc
    for (let i = 0; i <= 36; i++) {
      const a = Math.PI + (i / 36) * Math.PI;
      const r0 = i % 6 === 0 ? arcR - 18 : arcR - 9;
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); ctx.lineTo(cx + Math.cos(a) * arcR, cy + Math.sin(a) * arcR); ctx.stroke();
    }

    const romans = ['VI', 'VIII', 'X', 'XII', 'II', 'IV', 'VI'];
    for (let i = 0; i < romans.length; i++) {
      const a = Math.PI + (i / 6) * Math.PI;
      const rx = cx + Math.cos(a) * (arcR + 36), ry = cy + Math.sin(a) * (arcR + 36);
      ctx.fillStyle = night > 0.4 ? '#FEF3C7' : '#0A0D16';
      ctx.font = '700 26px "Georgia", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(romans[i], rx, ry);
    }

    // Left & right astronomical ephemeris readout boxes
    const hrs = Math.floor(6 + night * 17.9);
    const mins = Math.floor(((6 + night * 17.9) % 1) * 60);
    const clockStr = `${String(hrs % 12 || 12).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${hrs < 12 ? 'AM' : 'PM'}`;
    ctx.fillStyle = 'rgba(6, 11, 24, 0.56)'; ctx.strokeStyle = 'rgba(253, 230, 138, 0.45)'; ctx.lineWidth = 1.6;
    ctx.fillRect(68, 780, 355, 118); ctx.strokeRect(68, 780, 355, 118);
    ctx.fillRect(1497, 780, 355, 118); ctx.strokeRect(1497, 780, 355, 118);
    ctx.fillStyle = '#FDE68A'; ctx.font = '700 17px "Cascadia Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('EPHEMERIS // SOLAR_ECLIPSE', 90, 818);
    ctx.fillStyle = '#F5F1E8';
    ctx.fillText(`ALTITUDE :: ${(Math.sin(night * Math.PI) * 68).toFixed(1)}°`, 90, 850);
    ctx.fillText(`AZIMUTH  :: ${(90 + night * 180).toFixed(1)}°`, 90, 878);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#93C5FD';
    ctx.fillText('CORONA // BAILEY_BEADS', 1830, 818);
    ctx.fillStyle = '#F5F1E8';
    ctx.fillText(`PHASE    :: ${(night * 100).toFixed(1)}%`, 1830, 850);
    ctx.fillText(`MERIDIAN :: ${clockStr}`, 1830, 878);
    ctx.restore();

    ctx.font = '900 120px "Segoe UI Black", sans-serif'; ctx.textAlign = 'center';
    ctx.fillStyle = night < 0.5 ? '#FEF3C7' : 'rgba(148,163,184,0.32)';
    ctx.fillText('AM', 210, 655);
    ctx.fillStyle = night >= 0.5 ? '#FEF3C7' : 'rgba(10,13,22,0.28)';
    ctx.fillText('PM', 1710, 655);

    ctx.fillStyle = '#FEF3C7'; ctx.font = '700 26px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText(`TOTALITY // ${clockStr}  ·  SOLAR CORONA LOCKED`, 960, 965);

    drawLyricBanner(ctx, t < 93.953 ? 'And then do whatever' : 'From AM to PM', {
      x: 960, y: 118, size: 48, bg: 'rgba(6, 10, 22, 0.84)', accent: '#FDE68A', monoTag: 'MERIDIAN // TOTAL_ECLIPSE',
    });
    return;
  }

  // ---- #29 SWITCH MY ROLE S TO M (95.465 – 99.349s): V5 RICH LAYERED ARCHITECTURAL GRAVITY CHAMBER (ZERO FLAT BG!) ----
  if (t < 99.349) {
    const p = clamp((t - 95.465) / (99.349 - 95.465), 0, 1);
    const toM = smoothstep(0.45, 0.78, p);
    const tilt = (0.20 - toM * 0.40);
    const darkMode = toM > 0.5;

    withCamera(ctx, { rot: tilt * 0.12, zoom: 1.02, t }, () => {
      drawEditorialPaper(ctx, darkMode ? POLARITY.obsidian : POLARITY.cream, { gridAlpha: 0.12, regAlpha: 0.55, accentBar: true });
      const fg = darkMode ? '#F5F1E8' : '#0A0D16';
      const acc = darkMode ? '#60A5FA' : '#1D4ED8';
      const sub = darkMode ? '#94A3B8' : '#475569';

      // Rich Layered Architectural Duality Backdrop: Diagonal Cobalt/Slate Wash + Vault Arches + Curved Gravity Streamlines!
      ctx.save();
      const splitGrad = ctx.createLinearGradient(0, 0, 1920, 1080);
      splitGrad.addColorStop(0, darkMode ? 'rgba(37, 99, 235, 0.24)' : 'rgba(29, 78, 216, 0.14)');
      splitGrad.addColorStop(0.5, 'rgba(0,0,0,0)');
      splitGrad.addColorStop(1, darkMode ? 'rgba(125, 211, 252, 0.16)' : 'rgba(15, 23, 42, 0.12)');
      ctx.fillStyle = splitGrad; ctx.fillRect(0, 0, 1920, 1080);

      // Giant cropped background duality typography "S / M" + architectural blueprint concentric circles
      ctx.font = '900 540px "Segoe UI Black", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = darkMode ? 'rgba(96, 165, 250, 0.06)' : 'rgba(29, 78, 216, 0.065)';
      ctx.fillText('S', 340, 520);
      ctx.fillStyle = darkMode ? 'rgba(245, 241, 232, 0.06)' : 'rgba(10, 13, 22, 0.05)';
      ctx.fillText('M', 1580, 520);

      // Architectural cathedral-scale precision compass vaults spanning full background!
      ctx.strokeStyle = darkMode ? 'rgba(125, 211, 252, 0.18)' : 'rgba(29, 78, 216, 0.16)'; ctx.lineWidth = 1.8;
      for (const r of [420, 580, 740]) { ctx.beginPath(); ctx.arc(960, 470, r, 0, Math.PI * 2); ctx.stroke(); }

      // Curved gravitational streamlines bending organically around the fulcrum mass + flipping vector arrows!
      const arrowDir = 1 - toM * 2;
      ctx.strokeStyle = darkMode ? 'rgba(96, 165, 250, 0.24)' : 'rgba(29, 78, 216, 0.20)'; ctx.lineWidth = 1.8;
      for (let gx = 140; gx <= 1780; gx += 164) {
        const bend = Math.sin(((gx - 960) / 960) * Math.PI) * 90;
        ctx.beginPath(); ctx.moveTo(gx, 140); ctx.quadraticCurveTo(gx + bend, 540, gx, 940); ctx.stroke();
        for (let gy = 260; gy <= 820; gy += 185) {
          const dy = arrowDir * 38;
          ctx.beginPath();
          ctx.moveTo(gx - 7, gy + dy * 0.5 - Math.sign(dy) * 10);
          ctx.lineTo(gx, gy + dy * 0.5);
          ctx.lineTo(gx + 7, gy + dy * 0.5 - Math.sign(dy) * 10);
          ctx.stroke();
        }
      }
      ctx.restore();

      // Central Architectural Protractor & Plumb-Bob Fulcrum Tower!
      ctx.save();
      ctx.strokeStyle = acc; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(960, 470, 290, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
      for (let i = -8; i <= 8; i++) {
        const a = -Math.PI * 0.5 + i * 0.095;
        ctx.beginPath();
        ctx.moveTo(960 + Math.cos(a) * 272, 470 + Math.sin(a) * 272);
        ctx.lineTo(960 + Math.cos(a) * 298, 470 + Math.sin(a) * 298);
        ctx.stroke();
      }
      ctx.fillStyle = fg;
      ctx.beginPath(); ctx.moveTo(960, 480); ctx.lineTo(860, 845); ctx.lineTo(1060, 845); ctx.closePath(); ctx.fill();
      ctx.fillStyle = darkMode ? '#0A0D16' : '#F5F1E8';
      ctx.beginPath(); ctx.moveTo(960, 560); ctx.lineTo(912, 795); ctx.lineTo(1008, 795); ctx.closePath(); ctx.fill();
      ctx.fillStyle = fg; ctx.fillRect(780, 845, 360, 18);
      ctx.strokeStyle = acc; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(960, 480); ctx.lineTo(960 + Math.sin(tilt) * 185, 745); ctx.stroke();
      ctx.restore();

      const beamHalf = 540;
      const lx = 960 - Math.cos(tilt) * beamHalf, ly = 470 - Math.sin(tilt) * beamHalf;
      const rx = 960 + Math.cos(tilt) * beamHalf, ry = 470 + Math.sin(tilt) * beamHalf;

      ctx.save();
      ctx.translate(960, 470); ctx.rotate(tilt);
      ctx.fillStyle = fg; ctx.fillRect(-beamHalf - 30, -14, (beamHalf + 30) * 2, 28);
      ctx.fillStyle = acc; ctx.fillRect(-beamHalf - 20, -4, (beamHalf + 20) * 2, 8);
      ctx.beginPath(); ctx.moveTo(-12, -14); ctx.lineTo(0, -270); ctx.lineTo(12, -14); ctx.closePath();
      ctx.fillStyle = acc; ctx.fill();
      ctx.restore();

      for (const [px, py, ch, isActive] of [[lx, ly, 'S', !darkMode], [rx, ry, 'M', darkMode]]) {
        const panY = py + 230;
        ctx.save();
        ctx.strokeStyle = isActive ? acc : sub; ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(px, py); ctx.lineTo(px - 115, panY);
        ctx.moveTo(px, py); ctx.lineTo(px + 115, panY);
        ctx.moveTo(px, py); ctx.lineTo(px, panY);
        ctx.stroke();
        ctx.fillStyle = isActive ? acc : fg;
        ctx.beginPath();
        ctx.moveTo(px - 148, panY); ctx.lineTo(px + 148, panY);
        ctx.quadraticCurveTo(px, panY + 64, px - 148, panY);
        ctx.fill();
        ctx.font = '900 205px "Segoe UI Black", sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
        ctx.fillStyle = isActive ? acc : 'rgba(100,116,139,0.42)';
        ctx.fillText(ch, px, panY - 12);
        ctx.font = '700 18px "Cascadia Mono", monospace'; ctx.textBaseline = 'top';
        ctx.fillStyle = isActive ? fg : sub;
        ctx.fillText(ch === 'S' ? 'DOMINANT // +τ' : 'SUBMISSIVE // -τ', px, panY + 52);
        ctx.restore();
      }

      drawGeminiStar(ctx, 960, 470, 44 + kick * 12, { color: darkMode ? '#F5F1E8' : '#1D4ED8', glow: 18 });

      const gVal = (9.81 - toM * 19.62).toFixed(2);
      const degVal = (-tilt * 180 / Math.PI).toFixed(1);
      ctx.fillStyle = fg; ctx.font = '700 24px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText(`GRAVITY VECTOR // g = ${gVal} m/s²   ·   TORQUE ANGLE θ = ${degVal}°`, 960, 922);

      // Interactive Floating Antigravity `ME.TOGGLE_ROLE_BDSM()` Toggle Switch clicked by "you" cursor!
      drawFloatingToggleWidget(ctx, 1525, 114, {
        label: 'ME.TOGGLE_ROLE_BDSM()', leftOpt: 'S', rightOpt: 'M',
        state: toM, accent: acc, bg: darkMode ? 'rgba(7, 13, 28, 0.88)' : 'rgba(10, 13, 22, 0.88)',
      });
      const cpR = easeOutCubic(clamp((p - 0.18) / 0.30, 0, 1));
      drawCursor(ctx, lerp(1360, 1656, cpR), lerp(280, 158, cpR), {
        scale: 1.25, hand: true,
        clickProgress: p >= 0.45 ? clamp((p - 0.45) / 0.16, 0, 1) : 0,
      });

      drawLyricBanner(ctx, t < 97.739 ? 'Oh switch my role' : 'To S to M', {
        x: 960, y: 122, size: 50, bg: '#0A0D16', accent: '#3B82F6', monoTag: 'POLARITY // GRAVITY_SCALE',
      });
    });
    return;
  }

  // ---- #30 ENTER THE TRANCE (99.349 – 103.489s): V6 4-LAYER 2.5D HYPNOTIC TUNNEL PARALLAX! ----
  const p = clamp((t - 99.349) / (103.489 - 99.349), 0, 1);
  const camT = computeShotCam(t, 99.349, 103.489, {
    style: 'horizonRoll', zoomStart: 1.0, zoomEnd: 1.095, entryZoom: 0.055,
    rotStart: -0.024, rotEnd: 0.032, audio,
  });
  const rad = 240 + easeOutCubic(p) * 58 + kick * 22;

  withParallax(ctx, camT, 0.40, () => {
    gl3d.renderTo(ctx, {
      t, mode: 3, bass: audio.bass, beat: audio.beat,
      intensity: 1.25, bg: '#050614', accent: '#3B82F6', accent2: '#A855F7',
    });
  });

  withParallax(ctx, camT, 0.95, () => {
    ctx.save();
    ctx.translate(960, 540);
    ctx.rotate(-t * 0.45);
    for (let b = 0; b < 12; b++) {
      ctx.rotate(Math.PI / 6);
      ctx.strokeStyle = b % 2 === 0 ? 'rgba(125, 211, 252, 0.72)' : 'rgba(253, 230, 138, 0.55)';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(rad * 0.95, 0); ctx.lineTo(rad * 1.48, rad * 0.42); ctx.stroke();
    }
    ctx.restore();
  });

  withParallax(ctx, camT, 1.30, () => {
    ctx.save();
    ctx.beginPath(); ctx.arc(960, 540, rad, 0, Math.PI * 2); ctx.clip();
    fx.drawIntegrated(ctx, art, 'maiden_trance_eye', 960, 540, rad * 2.12, {
      anchor: 'center', t, useVectors: true,
      blueColor: '#3B82F6', darkColor: '#070916', creamColor: '#F5F1E8',
      halftone: 0.20, bottomDissolve: 'none',
      misregColor: '#C084FC', misregX: Math.cos(t * 9) * (7 + kick * 8), misregY: Math.sin(t * 9) * 7, misregAlpha: 0.78,
    });
    drawGeminiStar(ctx, 960, 540, 32 + kick * 24, { color: '#FFFFFF', glow: 34, alpha: 0.85 });
    ctx.restore();

    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4.5; ctx.shadowColor = '#C084FC'; ctx.shadowBlur = 24;
    ctx.beginPath(); ctx.arc(960, 540, rad, 0, Math.PI * 2); ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#7DD3FC'; ctx.lineWidth = 2; ctx.setLineDash([12, 8]);
    ctx.beginPath(); ctx.arc(960, 540, rad + 22, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    drawOpticalPrismCausticRing(ctx, 960, 540, rad + 12, { t: t * 1.4, dispersion: 1.25, beat: kick, alpha: 0.88 });
  });

  withParallax(ctx, camT, 1.72, () => {
    draw3DAstrolabe(ctx, { cx: 960, cy: 540, radius: rad + 185, t: t * 2.4, color: '#7DD3FC', accent: '#FDE68A', rings: 4, alpha: 0.88 });
  });

  drawLyricBanner(ctx, t < 101.474 ? 'So we can enter' : 'The trance, the trance', {
    x: 960, y: 948, size: 52, accent: '#C084FC', monoTag: 'HYPNOSIS // 12-FOLD PRISM',
  });
}
