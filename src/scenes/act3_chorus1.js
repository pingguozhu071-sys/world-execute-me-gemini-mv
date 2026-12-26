/**
 * ACT 3 (59.223s – 74.045s): CHORUS 1 — DEVOTION IN ZERO GRAVITY (V4 — Artbook & Procedural FX Overhaul!)
 *
 * Addresses EVERY V3 director critique (#19, #20, #21, #22):
 *  - #19 STIMULATIONS: Optical-sliced eye panel + kinetic halftone overprint + blazing spectrum + bold diagonal typography!
 *  - #20 SATISFACTION: Halftone-dithered bottom dissolution + trailing cobalt silhouette echoes + concentric Swiss editorial print!
 *  - #21 Run Execution: 3-column manga triptych with scanline-dissolved portraits + live orbital compiler + chromatic slicing on beat!
 *  - #22 Prism Cage: WebGL2 Aurora backdrop + translucent 3D glass octahedron + laser vector contours scanning halftone-dissolved silhouette!
 */

import { beatPhase, clamp, easeOutCubic, smoothstep } from '../engine/math.js';
import { drawGeminiStar } from '../engine/motif.js';
import { draw3DAstrolabe, draw3DGlassCage } from '../engine/geo3d.js';
import { computeShotCam, drawFloatingGlassModal, withParallax } from '../engine/cinema_rig.js';
import { draw3DOrbitalNBodyField, drawIkedaTestPattern, drawOpticalPrismCausticRing, drawSpatial3DTypographyTunnel } from '../engine/avant_garde.js';
import { drawRealPCMOscilloscope } from '../engine/visceral_fx.js';
import {
  POLARITY, drawCelestialHUD, drawEditorialPaper, drawImpactFlash,
  drawKineticWord, drawLyricBanner, drawSlashPanel, withCamera,
} from '../engine/kinetic.js';

export function renderAct3(ctx, t, { art, fx, gl3d, audio }) {
  const bp = beatPhase(t);
  const kick = Math.pow(Math.max(0, 1 - bp * 3.4), 2) * (0.4 + 0.6 * audio.beat);

  // ---- #19 STIMULATIONS (59.223 – 62.589s): V6 4-LAYER 2.5D PARALLAX EYE SLASH + N-BODY + IKEDA BARCODE! ----
  if (t < 62.589) {
    const p = clamp((t - 59.223) / (62.589 - 59.223), 0, 1);
    const isHit = t >= 61.958;
    const cam = computeShotCam(t, 59.223, 62.589, {
      style: 'whipSnapL', zoomStart: 1.0, zoomEnd: 1.055, entryZoom: 0.055,
      shake: isHit ? Math.exp(-(t - 61.958) * 16) * 6 : 0, audio,
    });

    withParallax(ctx, cam, 0.38, () => {
      gl3d.renderTo(ctx, {
        t, mode: 6, bass: audio.bass, beat: audio.beat,
        intensity: 1.2, bg: '#060C20', accent: '#2563EB', accent2: '#7DD3FC',
      });
      ctx.save();
      const bars = 44;
      const bw = 1920 / bars;
      for (let i = 0; i < bars; i++) {
        const wave = Math.abs(Math.sin(i * 0.42 - t * 12)) * 0.55 + Math.abs(Math.cos(i * 0.19 + t * 7)) * 0.45;
        const bh = (48 + wave * 250) * (0.48 + audio.rms * 0.8 + kick * 0.55);
        // Smooth vertical specular gradient on top/bottom equalizer columns + razor cap ticks!
        const gBot = ctx.createLinearGradient(0, 1080 - bh, 0, 1080);
        gBot.addColorStop(0, i % 3 === 0 ? 'rgba(245, 241, 232, 0.42)' : 'rgba(56, 189, 248, 0.58)');
        gBot.addColorStop(1, 'rgba(29, 78, 216, 0.16)');
        ctx.fillStyle = gBot;
        ctx.fillRect(i * bw + 4, 1080 - bh, bw - 8, bh);
        ctx.fillStyle = i % 3 === 0 ? '#FFFFFF' : '#7DD3FC';
        ctx.fillRect(i * bw + 4, 1080 - bh - 5, bw - 8, 3);

        const bhT = bh * 0.52;
        const gTop = ctx.createLinearGradient(0, 0, 0, bhT);
        gTop.addColorStop(0, 'rgba(29, 78, 216, 0.16)');
        gTop.addColorStop(1, i % 3 === 0 ? 'rgba(245, 241, 232, 0.36)' : 'rgba(56, 189, 248, 0.50)');
        ctx.fillStyle = gTop;
        ctx.fillRect(i * bw + 4, 0, bw - 8, bhT);
        ctx.fillStyle = i % 3 === 0 ? '#FFFFFF' : '#7DD3FC';
        ctx.fillRect(i * bw + 4, bhT + 2, bw - 8, 3);
        // V10 CHORUS 1 DENSITY (#19): Vertical translucent light-shafts rising off peak audio equalizer columns!
        if (i % 5 === 2 && bh > 140) {
          const beamG = ctx.createLinearGradient(0, 1080 - bh, 0, 260);
          beamG.addColorStop(0, 'rgba(125, 211, 252, 0.16)');
          beamG.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = beamG;
          ctx.fillRect(i * bw + 6, 260, bw - 12, 820 - bh);
        }
      }
      ctx.restore();
    });

    withParallax(ctx, cam, 0.92, () => {
      draw3DAstrolabe(ctx, { cx: 1460, cy: 520, radius: 375, t: t * 2.2, color: '#60A5FA', accent: '#F5F1E8', rings: 4, alpha: 0.85 });
      drawOpticalPrismCausticRing(ctx, 1460, 520, 325 + kick * 18, { t: t * 1.3, dispersion: 1.25, beat: kick, alpha: 0.82 });
      // REAL 64-Sample FLAC PCM Polar Circular Waveform wrapped right around the N-Body Core!
      const w64 = audio?.wave64;
      ctx.save();
      ctx.strokeStyle = '#7DD3FC'; ctx.lineWidth = 2.8; ctx.shadowColor = '#38BDF8'; ctx.shadowBlur = 14;
      ctx.beginPath();
      for (let i = 0; i <= 64; i++) {
        const a = (i / 64) * Math.PI * 2 - Math.PI * 0.5;
        const pcm = w64 ? w64[i % 64] * 68 : Math.sin(a * 12 + t * 14) * 24;
        const rr = 285 + pcm + kick * 18;
        const px = 1460 + Math.cos(a) * rr, py = 520 + Math.sin(a) * rr;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.stroke(); ctx.shadowBlur = 0;

      // Secondary counter-phase 12-semitone radial chroma spikes!
      const chroma = audio?.chroma;
      for (let c = 0; c < 24; c++) {
        const a = (c / 24) * Math.PI * 2 + t * 0.4;
        const ce = chroma ? chroma[c % 12] : 0.4;
        ctx.strokeStyle = c % 2 === 0 ? '#F5F1E8' : '#38BDF8';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(1460 + Math.cos(a) * 342, 520 + Math.sin(a) * 342);
        ctx.lineTo(1460 + Math.cos(a) * (354 + ce * 74), 520 + Math.sin(a) * (354 + ce * 74));
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(245, 241, 232, 0.08)';
      ctx.font = '900 180px "Segoe UI Black", sans-serif';
      ctx.textAlign = 'center'; ctx.fillText('PULSE', 1460, 740);
      ctx.restore();

      // V9 CHORUS 1 REFINEMENT: Layered Celestial Azimuth Compass Lattice + 3D Perspective Receding Resonance Rings (Right half depth without climax overload!)
      ctx.save();
      for (let ring = 0; ring < 4; ring++) {
        const rPersp = 150 + ring * 78 + ((t * 48) % 78);
        ctx.strokeStyle = ring % 2 === 0 ? 'rgba(125, 211, 252, 0.24)' : 'rgba(245, 241, 232, 0.14)';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.ellipse(1460, 520, rPersp * 1.18, rPersp * 0.62, -0.22, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.font = '700 12px "Cascadia Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let d = 0; d < 12; d++) {
        const a = (d / 12) * Math.PI * 2 + t * 0.12;
        ctx.fillStyle = d % 3 === 0 ? 'rgba(245, 241, 232, 0.62)' : 'rgba(125, 211, 252, 0.36)';
        ctx.fillText(`${String(d * 30).padStart(3, '0')}°`, 1460 + Math.cos(a) * 392, 520 + Math.sin(a) * 392);
      }
      // Subtle floating Chorus-1 method callout rails cleanly framing upper/lower right
      ctx.textAlign = 'left'; ctx.fillStyle = 'rgba(125, 211, 252, 0.72)'; ctx.font = '700 13px "Cascadia Mono", monospace';
      ctx.fillText('>> me.stimulate(you);   ·   PHASE_LOCK: 130.0 BPM', 1112, 212);
      ctx.textAlign = 'right'; ctx.fillStyle = 'rgba(245, 241, 232, 0.58)';
      ctx.fillText('CHORUS_01 // HARMONIC_SYNC', 1826, 738);
      ctx.restore();

      // V10 CHORUS 1 DENSITY BOOST (#19): 3D Perspective Sinusoidal Harmonic Ribbon Waves + 18 Orbiting Faceted Prism Shards + Sparkling Cobalt Bokeh!
      ctx.save();
      // 3 Counter-sweeping luminous harmonic wave ribbons curving behind the right chorus stage
      for (let rw = 0; rw < 3; rw++) {
        ctx.strokeStyle = rw === 0 ? 'rgba(245, 241, 232, 0.45)' : (rw === 1 ? 'rgba(56, 189, 248, 0.52)' : 'rgba(147, 197, 253, 0.34)');
        ctx.lineWidth = rw === 0 ? 2.4 : 1.5;
        ctx.beginPath();
        for (let k = 0; k <= 48; k++) {
          const u = k / 48;
          const rx = 1040 + u * 840;
          const ry = 520 + Math.sin(u * Math.PI * (3 + rw) - t * (5.2 + rw * 1.4)) * (110 + rw * 42) * Math.sin(u * Math.PI);
          if (k === 0) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
        }
        ctx.stroke();
      }
      // 18 Orbiting Faceted Crystal Prism Triangles & Sparkling Starlight Bokeh around right stage!
      for (let pr = 0; pr < 18; pr++) {
        const pa = (pr / 18) * Math.PI * 2 + t * (pr % 2 === 0 ? 0.55 : -0.45);
        const pd = 195 + (pr % 4) * 72;
        const px = 1460 + Math.cos(pa) * pd * 1.15, py = 520 + Math.sin(pa) * pd * 0.85;
        const sz = 8 + (pr % 4) * 5.5;
        ctx.save(); ctx.translate(px, py); ctx.rotate(t * 1.8 + pr);
        ctx.fillStyle = pr % 3 === 0 ? 'rgba(255, 255, 255, 0.32)' : 'rgba(56, 189, 248, 0.24)';
        ctx.strokeStyle = pr % 2 === 0 ? '#7DD3FC' : '#F5F1E8'; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(0, -sz); ctx.lineTo(sz * 0.85, sz * 0.55); ctx.lineTo(-sz * 0.78, sz * 0.6); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      // V11 EXTRA RICHNESS (#19): 32-Bar Radial Harmonic Sunburst + Diagonal Seam Light-Beams + Floating Java Telemetry Shards!
      for (let sb = 0; sb < 32; sb++) {
        const sa = (sb / 32) * Math.PI * 2 - t * 0.6;
        const e = (audio?.chroma ? audio.chroma[sb % 12] : 0.45) * 0.7 + 0.3 * Math.abs(Math.sin(t * 7 + sb));
        const rIn = 188, rOut = 205 + e * 96 + kick * 24;
        ctx.strokeStyle = sb % 4 === 0 ? 'rgba(253, 230, 138, 0.62)' : 'rgba(125, 211, 252, 0.46)';
        ctx.lineWidth = sb % 4 === 0 ? 2.6 : 1.4;
        ctx.beginPath();
        ctx.moveTo(1460 + Math.cos(sa) * rIn, 520 + Math.sin(sa) * rIn);
        ctx.lineTo(1460 + Math.cos(sa) * rOut, 520 + Math.sin(sa) * rOut);
        ctx.stroke();
      }
      // Diagonal glowing star-beams erupting rightward from the slash panel split seam!
      for (let bm = -2; bm <= 2; bm++) {
        const bg = ctx.createLinearGradient(960, 520 + bm * 130, 1880, 340 + bm * 170);
        bg.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
        bg.addColorStop(0.45, 'rgba(56, 189, 248, 0.12)');
        bg.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.strokeStyle = bg; ctx.lineWidth = bm === 0 ? 5.0 : 2.2;
        ctx.beginPath(); ctx.moveTo(960, 520 + bm * 130); ctx.lineTo(1880, 340 + bm * 170); ctx.stroke();
      }
      // Two crisp translucent floating Java harmonic telemetry shards cleanly tucked in upper-right & lower-right!
      for (const [fx, fy, tag, sub] of [
        [1520, 198, 'SYNTH // HARMONIC_LOCK', `GAIN: +${(12 + audio.rms * 9).toFixed(1)} dB`],
        [1110, 814, 'CHORUS_01 // ZERO_G', 'me.stimulate(you);'],
      ]) {
        ctx.fillStyle = 'rgba(5, 11, 26, 0.72)'; ctx.strokeStyle = 'rgba(125, 211, 252, 0.50)'; ctx.lineWidth = 1.4;
        ctx.fillRect(fx, fy, 305, 56); ctx.strokeRect(fx, fy, 305, 56);
        ctx.fillStyle = '#38BDF8'; ctx.fillRect(fx, fy, 5, 56);
        ctx.textAlign = 'left'; ctx.font = '700 12.5px "Cascadia Mono", monospace';
        ctx.fillStyle = '#7DD3FC'; ctx.fillText(tag, fx + 14, fy + 22);
        ctx.fillStyle = '#FAF6EE'; ctx.fillText(sub, fx + 14, fy + 44);
      }
      ctx.restore();

      draw3DOrbitalNBodyField(ctx, {
        cx: 1460, cy: 520, scale: 275, t, split: 0.0,
        colorA: '#60A5FA', colorB: '#F5F1E8', accent: '#38BDF8', count: 48, alpha: 0.86,
      });
      drawSpatial3DTypographyTunnel(ctx, ['me.stimulate(you);', 'SENSORY_PEAK // 130 BPM', '0x4D494C49'], {
        t, speed: 2.8, color: '#60A5FA', accent: '#F5F1E8', alpha: 0.42,
      });
    });

    withParallax(ctx, cam, 1.32, () => {
      drawSlashPanel(ctx, {
        x: 50, y: 140, w: 980, h: 740, skew: 120,
        bg: '#080C18', border: '#F5F1E8', borderW: 5, progress: clamp(p * 3.2, 0, 1), slideFrom: 'left',
      }, (c) => {
        fx.drawIntegrated(c, art, 'maiden_eye_closeup', 550, 505, 820, {
          anchor: 'center', t, useVectors: true,
          blueColor: '#3B82F6', darkColor: '#070B17', creamColor: '#F5F1E8',
          codeInShadow: true, codeColor: '#7DD3FC', codeAccent: '#F5F1E8',
          halftone: 0.32, bottomDissolve: 'none',
          sliceBands: 16, sliceAmp: 12 + kick * 26,
          misregColor: '#7DD3FC', misregX: 12 * kick + 5, misregY: -4,
        });
        drawGeminiStar(c, 378, 558, 22 + kick * 14, { color: '#FFFFFF', glow: 24, alpha: 0.92 });
      });

      // V9 Double-Beveled Metallic Divider Seam + Diamond Starlight Refraction Flares!
      ctx.save();
      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 4.5; ctx.shadowColor = '#38BDF8'; ctx.shadowBlur = 24;
      ctx.beginPath(); ctx.moveTo(1090, 140); ctx.lineTo(970, 880); ctx.stroke();
      ctx.strokeStyle = '#F5F1E8'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(1100, 140); ctx.lineTo(980, 880); ctx.stroke();
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.45)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(1108, 140); ctx.lineTo(988, 880); ctx.stroke();
      ctx.restore();
      drawGeminiStar(ctx, 1030, 510, 28 + kick * 16, { color: '#FFFFFF', glow: 28 });
      drawGeminiStar(ctx, 1068, 280, 11 + kick * 6, { color: '#7DD3FC', glow: 14 });
      drawGeminiStar(ctx, 992, 740, 11 + kick * 6, { color: '#7DD3FC', glow: 14 });
    });

    withParallax(ctx, cam, 1.66, () => {
      if (!isHit) {
        drawIkedaTestPattern(ctx, t, audio, {
          x: 1110, y: 158, w: 720, h: 30, fg: '#7DD3FC', bg: 'rgba(6, 12, 30, 0.78)', accent: '#F5F1E8', alpha: 0.84, showNumbers: false, seed: 29,
        });
        drawIkedaTestPattern(ctx, t, audio, {
          x: 1110, y: 760, w: 720, h: 42, fg: '#F5F1E8', bg: 'rgba(6, 12, 30, 0.84)', accent: '#38BDF8', alpha: 0.94, seed: 19,
        });
        drawKineticWord(ctx, 'IF I CAN', 1430, 355, {
          size: 92, progress: clamp((t - 59.223) / 0.25, 0, 1), color: '#93C5FD', shadowColor: '#0A0D16',
        });
        drawKineticWord(ctx, 'GIVE YOU ALL THE', 1430, 495, {
          size: 62, progress: clamp((t - 59.687) / 0.32, 0, 1), color: '#F5F1E8', boxBg: '#090D1A', shadowColor: '#3B82F6', shadowDx: 10, shadowDy: 10,
        });
      } else {
        drawKineticWord(ctx, 'STIMULATIONS', 960, 540, {
          size: 164, progress: clamp((t - 61.958) / 0.22, 0, 1),
          color: '#0A0D16', boxBg: '#F5F1E8', shadowColor: '#2563EB', shadowDx: 16, shadowDy: 16, tracking: 8, beat: kick,
        });
      }
    });
    drawCelestialHUD(ctx, { t, label: 'STAR-ENGINE // CHORUS_01', status: 'RESONANCE PEAK' });
    drawImpactFlash(ctx, (1 - smoothstep(59.223, 59.45, t)) * 0.9, '#FFFFFF');
    return;
  }

  // ---- #20 SATISFACTION (62.589 – 66.601s): V6 4-LAYER 2.5D PARALLAX SWISS ARTBOOK COLLAGE! ----
  if (t < 66.601) {
    const p = clamp((t - 62.589) / (66.601 - 62.589), 0, 1);
    const isHit = t >= 65.397;
    const cam = computeShotCam(t, 62.589, 66.601, {
      style: 'whipSnapR', zoomStart: 1.0, zoomEnd: 1.045, entryZoom: 0.045,
      shake: isHit ? Math.exp(-(t - 65.397) * 16) * 6 : 0, audio,
    });

    withParallax(ctx, cam, 0.38, () => {
      drawEditorialPaper(ctx, POLARITY.cream, { gridAlpha: 0.12, regAlpha: 0.55, accentBar: true });
      ctx.save();
      ctx.fillStyle = 'rgba(29, 78, 216, 0.10)';
      ctx.beginPath(); ctx.moveTo(820, 0); ctx.lineTo(1920, 0); ctx.lineTo(1920, 1080); ctx.lineTo(540, 1080); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(29, 78, 216, 0.22)'; ctx.lineWidth = 2;
      for (let i = -4; i < 14; i++) {
        const sx = i * 165 + ((t * 95) % 165);
        ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx - 380, 1080); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(29, 78, 216, 0.09)';
      ctx.font = '900 300px "Segoe UI Black", sans-serif';
      ctx.textAlign = 'left'; ctx.fillText('ONLY', 100, 775);
      ctx.restore();
    });

    withParallax(ctx, cam, 0.88, () => {
      ctx.save();
      ctx.fillStyle = '#1D4ED8';
      ctx.beginPath(); ctx.arc(1335, 535, 415 + kick * 24, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#0A0D16'; ctx.lineWidth = 3.2; ctx.setLineDash([14, 8]);
      ctx.beginPath(); ctx.arc(1335, 535, 465 + kick * 18, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      draw3DAstrolabe(ctx, { cx: 1335, cy: 535, radius: 520, t: t * 1.5, color: '#0A0D16', accent: '#1D4ED8', rings: 3, alpha: 0.45 });
      drawGeminiStar(ctx, 1335, 195, 76 + kick * 14, { color: '#F5F1E8', strokeColor: '#0A0D16', lineWidth: 4 });
    });

    withParallax(ctx, cam, 1.32, () => {
      fx.drawVectorLaserContour(ctx, art, 'maiden_awakened_gaze', 1350, 1088, 960, {
        anchor: 'bottom', t: t * 1.8, progress: 1, color: '#0A0D16', lineWidth: 2, alpha: 0.42, layer: 'blue',
      });
      fx.drawIntegrated(ctx, art, 'maiden_awakened_gaze', 1320, 1088, 960, {
        anchor: 'bottom', t, useVectors: true,
        blueColor: '#1D4ED8', darkColor: '#0A0D16', creamColor: '#F5F1E8',
        codeInShadow: true, codeColor: '#60A5FA',
        halftone: 0.36, bottomDissolve: 'dither', dissolveFrac: 0.16,
        sliceBands: 18, sliceAmp: kick * 18,
        echoes: 2, echoDx: -30, echoColor: '#60A5FA',
        misregColor: '#38BDF8', misregX: -10, misregY: 6, misregAlpha: 0.65,
      });
    });

    withParallax(ctx, cam, 1.66, () => {
      ctx.save();
      ctx.fillStyle = '#0A0D16'; ctx.fillRect(46, 110, 18, 860);
      for (let i = 0; i < 16; i++) {
        const bw = 24 + Math.abs(Math.sin(t * 9 + i * 0.7)) * (68 + kick * 52);
        ctx.fillStyle = i % 3 === 0 ? '#1D4ED8' : 'rgba(10, 13, 22, 0.28)';
        ctx.fillRect(76, 160 + i * 48, bw, 16);
      }
      ctx.restore();

      drawKineticWord(ctx, 'THEN I CAN', 515, 315, {
        size: 82, progress: clamp((t - 62.589) / 0.28, 0, 1),
        color: '#1D4ED8', shadowColor: null,
      });
      drawKineticWord(ctx, 'BE YOUR ONLY', 515, 455, {
        size: 82, progress: clamp((t - 63.535) / 0.32, 0, 1),
        color: '#F5F1E8', boxBg: '#0A0D16', shadowColor: '#3B82F6', shadowDx: 14, shadowDy: 14,
      });
      if (isHit) {
        drawKineticWord(ctx, 'SATISFACTION', 960, 860, {
          size: 148, progress: clamp((t - 65.397) / 0.24, 0, 1),
          color: '#F5F1E8', boxBg: '#1D4ED8', shadowColor: '#0A0D16', shadowDx: 14, shadowDy: 14, tracking: 8, beat: kick,
        });
      }
    });
    drawCelestialHUD(ctx, { t, label: 'STAR-ENGINE // DEVOTION', status: 'POLARITY: INVERT', color: '#0A0D16', accent: '#1D4ED8' });
    drawImpactFlash(ctx, (1 - smoothstep(62.589, 62.74, t)) * 0.6, '#FFFFFF');
    return;
  }

  // ---- #21 RUN THE EXECUTION (66.601 – 70.084s): V6 4-LAYER 2.5D TRIPTYCH (ZERO BACK-TO-BACK REUSE — USES `maiden_zerog`!) ----
  if (t < 70.084) {
    const isHit = t >= 69.259;
    const cam = computeShotCam(t, 66.601, 70.084, {
      style: 'snapZoom', zoomStart: 1.0, zoomEnd: isHit ? 1.055 : 1.035, entryZoom: 0.055,
      shake: isHit ? Math.exp(-(t - 69.259) * 16) * 6 : 0, audio,
    });
    const p1 = clamp((t - 66.601) / 0.32, 0, 1);
    const p2 = clamp((t - 67.45) / 0.32, 0, 1);
    const p3 = clamp((t - 68.252) / 0.32, 0, 1);

    withParallax(ctx, cam, 0.38, () => {
      gl3d.renderTo(ctx, {
        t, mode: 6, bass: audio.bass, beat: audio.beat,
        intensity: 1.15, bg: '#07143A', accent: '#2563EB', accent2: '#7DD3FC',
      });
    });

    withParallax(ctx, cam, 1.15, () => {
      drawSlashPanel(ctx, {
        x: 75, y: 75, w: 560, h: 930, skew: 92, bg: '#060A18', border: '#7DD3FC', borderW: 5,
        progress: p1, slideFrom: 'bottom',
      }, (c) => {
        draw3DAstrolabe(c, { cx: 355, cy: 520, radius: 290, t: t * 2.0, color: '#3B82F6', accent: '#7DD3FC', rings: 3, alpha: 0.55 });
        fx.drawIntegrated(c, art, 'maiden_falling', 355, 535, 890, {
          anchor: 'center', t, useVectors: true, rot: -0.08,
          blueColor: '#3B82F6', darkColor: '#060912', creamColor: '#F5F1E8',
          halftone: 0.32, bottomDissolve: 'none', sliceBands: 16, sliceAmp: 8 + kick * 24,
          echoes: 2, echoDx: -28, echoColor: '#60A5FA', misregColor: '#7DD3FC', misregX: 8, misregY: -4,
        });
        c.fillStyle = '#7DD3FC'; c.font = '700 20px "Cascadia Mono", monospace';
        c.fillText('01 // FREEFALL_SURGE', 170, 130);
      });

      drawSlashPanel(ctx, {
        x: 680, y: 75, w: 560, h: 930, skew: 92, bg: '#F5F1E8', border: '#0A0D16', borderW: 6,
        progress: p2, slideFrom: 'top',
      }, (c) => {
        draw3DAstrolabe(c, { cx: 960, cy: 340, radius: 205, t: t * 2.4, color: '#1D4ED8', accent: '#0A0D16', rings: 3, alpha: 0.72 });
        drawGeminiStar(c, 960, 340, 102 + kick * 22, { color: '#1D4ED8', strokeColor: '#0A0D16', lineWidth: 5 });
        c.fillStyle = '#0A0D16'; c.font = '700 22px "Cascadia Mono", monospace'; c.textAlign = 'center';
        c.fillText('if (you.getFeeling("happy")) {', 960, 560);
        c.fillStyle = '#1D4ED8'; c.font = '900 27px "Cascadia Mono", monospace';
        c.fillText('  me.requestExecution(world);', 960, 616);
        c.fillStyle = '#0A0D16'; c.font = '700 22px "Cascadia Mono", monospace';
        c.fillText('} // 0x4C4F5645', 960, 668);
        c.fillStyle = 'rgba(29,78,216,0.18)'; c.fillRect(770, 718, 380, 16);
        c.fillStyle = '#1D4ED8'; c.fillRect(770, 718, 380 * clamp((t - 66.6) / 2.8, 0, 1), 16);
        c.fillStyle = '#475569'; c.font = '700 16px "Cascadia Mono", monospace';
        c.fillText('STATUS :: COMPILING_DEVOTION', 960, 766);
        c.fillStyle = 'rgba(29, 78, 216, 0.56)'; c.font = '600 12px "Cascadia Mono", monospace';
        c.fillText('01001100 01001111 01010110 01000101', 960, 804);
      });

      // RIGHT PANEL V6: Full-body Zero-G `maiden_zerog` floating weightlessly (zero back-to-back repeat from #20!)
      drawSlashPanel(ctx, {
        x: 1285, y: 75, w: 560, h: 930, skew: 92, bg: '#060A18', border: '#7DD3FC', borderW: 5,
        progress: p3, slideFrom: 'bottom',
      }, (c) => {
        fx.drawVectorLaserContour(c, art, 'maiden_zerog', 1565, 540, 865, {
          anchor: 'center', t: t * 2, progress: 1, color: '#7DD3FC', lineWidth: 2, alpha: 0.65, layer: 'blue',
        });
        fx.drawIntegrated(c, art, 'maiden_zerog', 1565, 540 + Math.sin(t * 4) * 14, 860, {
          anchor: 'center', t, useVectors: true, rot: 0.06,
          blueColor: '#60A5FA', darkColor: '#060912', creamColor: '#F5F1E8',
          codeInShadow: true, codeColor: '#7DD3FC', halftone: 0.34, bottomDissolve: 'none',
          sliceBands: 16, sliceAmp: -8 - kick * 24, echoes: 2, echoDx: 26, echoColor: '#38BDF8',
          misregColor: '#38BDF8', misregX: -8, misregY: 4,
        });
        c.fillStyle = '#7DD3FC'; c.font = '700 20px "Cascadia Mono", monospace';
        c.fillText('03 // ZERO-G_EXEC', 1380, 130);
      });
    });

    withParallax(ctx, cam, 1.66, () => {
      if (isHit) {
        drawKineticWord(ctx, 'EXECUTION', 960, 540, {
          size: 172, progress: clamp((t - 69.259) / 0.22, 0, 1),
          color: '#F5F1E8', boxBg: '#090C14', shadowColor: '#7DD3FC', shadowDx: 16, shadowDy: 16, tracking: 14, beat: kick,
        });
      } else {
        drawLyricBanner(ctx, t < 68.252 ? 'If I can make you happy' : 'I will run the', {
          x: 960, y: 955, size: 48, bg: '#090C14', accent: '#F5F1E8',
        });
      }
    });
    return;
  }

  // ---- #22 PRISM CAGE SIMULATION (70.084 – 74.045s): V6 4-LAYER 2.5D PARALLAX CRYSTAL CONTAINMENT! ----
  const p = clamp((t - 70.084) / (74.045 - 70.084), 0, 1);
  const isHit = t >= 73.169;
  const camP = computeShotCam(t, 70.084, 74.045, {
    style: 'glideOut', zoomStart: 1.07, zoomEnd: 1.0, audio,
  });

  withParallax(ctx, camP, 0.38, () => {
    gl3d.renderTo(ctx, {
      t, mode: 12, bass: audio.bass, beat: audio.beat,
      intensity: 1.25, param1: 1.0, bg: '#040814', accent: '#1D4ED8', accent2: '#7DD3FC',
    });
  });

  withParallax(ctx, camP, 0.88, () => {
    ctx.save();
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2 + t * (i % 2 === 0 ? 0.28 : -0.22);
      const dist = 340 + (i % 5) * 115;
      const sx = 960 + Math.cos(a) * dist * 1.35, sy = 495 + Math.sin(a) * dist * 0.72;
      const sz = 26 + (i % 4) * 18;
      ctx.save();
      ctx.translate(sx, sy); ctx.rotate(t * 0.8 + i);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(56, 189, 248, 0.16)' : 'rgba(245, 241, 232, 0.10)';
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.65)'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(0, -sz); ctx.lineTo(sz * 0.9, sz * 0.65); ctx.lineTo(-sz * 0.85, sz * 0.45); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    draw3DAstrolabe(ctx, { cx: 960, cy: 495, radius: 485, t: -t * 1.05, color: '#3B82F6', accent: '#E0F2FE', rings: 4, alpha: 0.78 });
  });

  withParallax(ctx, camP, 1.28, () => {
    ctx.save();
    ctx.beginPath(); ctx.arc(960, 495, 252, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#060D20'; ctx.fillRect(700, 235, 520, 520);
    fx.drawIntegrated(ctx, art, 'maiden_faceless', 960, 760, 545, {
      anchor: 'bottom', t, blueColor: '#3B82F6', darkColor: '#060912', creamColor: '#F5F1E8',
      halftone: 0.40, bottomDissolve: 'none', sliceBands: 22, sliceAmp: 12 * Math.sin(t * 7),
      misregColor: '#7DD3FC', misregX: 8, misregY: -4,
    });
    fx.drawVectorLaserContour(ctx, art, 'maiden_bust', 960, 760, 545, {
      anchor: 'bottom', t: t * 2.5, progress: 1, color: '#7DD3FC', lineWidth: 1.8, alpha: 0.52,
    });
    const scanY = 245 + ((t * 210) % 500);
    ctx.fillStyle = 'rgba(125, 211, 252, 0.85)'; ctx.fillRect(700, scanY, 520, 4);
    ctx.restore();
    ctx.strokeStyle = '#E0F2FE'; ctx.lineWidth = 4.2; ctx.shadowColor = '#38BDF8'; ctx.shadowBlur = 18;
    ctx.beginPath(); ctx.arc(960, 495, 252, 0, Math.PI * 2); ctx.stroke(); ctx.shadowBlur = 0;
    drawOpticalPrismCausticRing(ctx, 960, 495, 266, { t, dispersion: 1.15, beat: kick, alpha: 0.85 });

    draw3DGlassCage(ctx, {
      cx: 960, cy: 495, scale: 435, t: t * 1.25,
      color: '#7DD3FC', accent: '#FFFFFF', tight: easeOutCubic(p),
    });
    draw3DGlassCage(ctx, {
      cx: 960, cy: 495, scale: 590, t: -t * 0.65,
      color: '#3B82F6', accent: '#7DD3FC', tight: 0.25 + easeOutCubic(p) * 0.4, alpha: 0.58,
    });
  });

  withParallax(ctx, camP, 1.66, () => {
    ctx.save();
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.55)'; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(180, 175); ctx.lineTo(115, 175); ctx.lineTo(115, 825); ctx.lineTo(180, 825);
    ctx.moveTo(1740, 175); ctx.lineTo(1805, 175); ctx.lineTo(1805, 825); ctx.lineTo(1740, 825);
    ctx.stroke();
    ctx.fillStyle = '#93C5FD'; ctx.font = '700 18px "Cascadia Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('PRISM_WALL_L // LOCKED', 148, 235);
    ctx.fillText(`REFRACTION   :: 1.542 n`, 148, 271);
    ctx.fillText(`PRISM_MODE   :: OCTAHEDRAL`, 148, 307);
    ctx.textAlign = 'right';
    ctx.fillText('PRISM_WALL_R // SEALED', 1772, 235);
    ctx.fillText(`ESCAPE_PROB  :: 0.000%`, 1772, 271);
    ctx.fillText(`SOUL_BINDING :: TRUE`, 1772, 307);
    ctx.restore();

    const lockSlide = easeOutCubic(clamp(p * 2.2, 0, 1));
    drawFloatingGlassModal(ctx, 140 - (1 - lockSlide) * 180, 565, 360, 130, {
      title: 'world.lockThing(me);',
      tag: 'SANDBOX // LOCK_01',
      lines: ['STATUS: IMMUTABLE_BOUND', 'ESCAPABLE: false'],
      accent: '#38BDF8', bg: 'rgba(5, 11, 26, 0.82)', skewY: 8, alpha: lockSlide * 0.9,
    });
    drawFloatingGlassModal(ctx, 1420 + (1 - lockSlide) * 180, 565, 360, 130, {
      title: 'world.lockThing(you);',
      tag: 'SANDBOX // LOCK_02',
      lines: ['STATUS: SHARED_SIMULATION', 'LINK: 0x4C4F5645'],
      accent: '#7DD3FC', bg: 'rgba(5, 11, 26, 0.82)', skewY: -8, alpha: lockSlide * 0.9,
    });
  });

  if (isHit) {
    drawKineticWord(ctx, 'SIMULATION', 960, 915, {
      size: 138, progress: clamp((t - 73.169) / 0.25, 0, 1),
      color: '#0A0D16', boxBg: '#F5F1E8', shadowColor: '#3B82F6', shadowDx: 14, shadowDy: 14, tracking: 12,
    });
  } else {
    drawLyricBanner(ctx, t < 71.764 ? 'Though we are trapped' : 'In this strange, strange', {
      x: 960, y: 952, size: 46, monoTag: 'PRISM // CONTAINED',
    });
  }
  drawCelestialHUD(ctx, { t, label: 'STAR-ENGINE // BOUNDARY', status: 'PRISM LOCKED' });
}
