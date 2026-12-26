/**
 * ACT 5 (103.489s – 125.708s): VIBRATIONS, ORBITAL DECAY & DISHEARTENED (V4 — 100% ZERO `maiden_back_full`!)
 *
 * Addresses EVERY V3 director critique (#33, #34, #35, #37):
 *  - PERMANENTLY RETIRED `maiden_back_full`!
 *  - #31 Vibrations: Halftone-dithered bottom-dissolved `maiden_reach` + chromatic silhouette echo!
 *  - #33 Left Letterbox: `maiden_profile_crying` bottom-dissolved cleanly via `scanlines` + silver rain streaks + depth bokeh (ZERO flat cut seam!)
 *  - #34 Left 3 (REBUILT!): Brand-new full-body curled-up `maiden_curled` hugging her knees inside shattering monochrome astrolabe rings!
 *  - #35 Left 4 (REBUILT!): Dramatic monochrome optical-sliced full-bleed `maiden_crying_splash` fading into vast dark!
 *  - #37 FRAGMENTS (REBUILT!): Massive 3D Voronoi/Triangular Crystalline Glass Shard Explosion (`fx.drawShardExplosion`) tearing `maiden_curled` upward!
 *  - #38 DISHEARTENED: Stark high-contrast monochrome manga splash of our brand-new 16:9 full-bleed `maiden_crying_splash`!
 */

import { beatPhase, clamp, easeOutCubic, hash1, lerp, smoothstep } from '../engine/math.js';
import { drawGeminiStar } from '../engine/motif.js';
import { draw3DAstrolabe } from '../engine/geo3d.js';
import { computeShotCam, drawEphemerisDecayStream, drawGravitySliderWidget, withParallax } from '../engine/cinema_rig.js';
import { draw3DOrbitalNBodyField } from '../engine/avant_garde.js';
import {
  drawAnatomicalHeartRibcage, drawArterialVascularTree, drawBarbedCodeCage,
  drawCardiacEKGBlade, drawCrimsonInkSplatter, drawRealPCMOscilloscope,
} from '../engine/visceral_fx.js';
import { drawEntropyPorcelainDecay } from '../engine/hyper_code_fx.js';
import { drawCursor, drawDiegeticLyric } from '../engine/ui.js';
import {
  POLARITY, drawCelestialHUD, drawEditorialPaper, drawImpactFlash,
  drawKineticWord, drawLyricBanner, withCamera,
} from '../engine/kinetic.js';

export function renderAct5(ctx, t, { art, fx, gl3d, audio }) {
  const bp = beatPhase(t);
  const kick = Math.pow(Math.max(0, 1 - bp * 3.4), 2) * (0.4 + 0.6 * audio.beat);

  // ---- #31 VIBRATIONS & COMPLETION (103.489 – 110.900s): V6 4-LAYER 2.5D PARALLAX HARMONIC RESONANCE! ----
  if (t < 110.900) {
    const p = clamp((t - 103.489) / (110.900 - 103.489), 0, 1);
    const isVib = t >= 106.293 && t < 107.22;
    const isComp = t >= 110.221;
    const merge = smoothstep(0.05, 0.88, p);
    const cam = computeShotCam(t, 103.489, 110.900, {
      style: 'glideIn', zoomStart: 1.0, zoomEnd: 1.055, entryZoom: 0.03, audio,
    });

    withParallax(ctx, cam, 0.38, () => {
      gl3d.renderTo(ctx, {
        t, mode: 12, bass: audio.bass, beat: audio.beat,
        intensity: 1.05, param1: 0.0, bg: '#050816', accent: '#2563EB', accent2: '#7DD3FC',
      });
    });

    withParallax(ctx, cam, 0.88, () => {
      draw3DAstrolabe(ctx, { cx: 1220, cy: 500, radius: 460, t: t * 1.4, color: '#3B82F6', accent: '#7DD3FC', rings: 4, alpha: 0.55 });
      draw3DOrbitalNBodyField(ctx, {
        cx: 1220, cy: 500, scale: 330, t, split: 0.0,
        colorA: '#60A5FA', colorB: '#F5F1E8', accent: '#7DD3FC', count: 56, alpha: 0.82,
      });

      const sep = (1 - easeOutCubic(merge)) * 420;
      for (const sx of [1220 - sep * 0.6, 1220 + sep * 0.6]) {
        for (let r = 0; r < 9; r++) {
          const rad = ((t * 185 + r * 58) % 520) + 40;
          ctx.strokeStyle = sx <= 1220 ? `rgba(96,165,250,${(1 - rad / 560) * 0.70})` : `rgba(245,241,232,${(1 - rad / 560) * 0.62})`;
          ctx.lineWidth = r % 2 === 0 ? 3.0 : 1.4;
          ctx.beginPath(); ctx.arc(sx, 500, rad, 0, Math.PI * 2); ctx.stroke();
        }
        drawGeminiStar(ctx, sx, 500, 26 + merge * 30, { color: sx <= 1220 ? '#60A5FA' : '#FFFFFF', glow: 30 });
      }
    });

    withParallax(ctx, cam, 1.32, () => {
      ctx.save();
      for (let h = 1; h <= 5; h++) {
        ctx.beginPath();
        for (let x = 220; x <= 1860; x += 10) {
          const env = Math.sin(((x - 220) / 1640) * Math.PI);
          const y = 500 + Math.sin(x * 0.014 * h - t * (5.5 + h * 2.1)) * (110 / h + kick * 32) * env;
          if (x === 220) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = h === 1 ? '#FFFFFF' : (h % 2 === 0 ? '#7DD3FC' : '#3B82F6');
        ctx.lineWidth = h === 1 ? 3.0 : 1.6;
        ctx.globalAlpha = h === 1 ? 0.78 : 0.44;
        ctx.stroke();
      }
      ctx.restore();

      fx.drawVectorLaserContour(ctx, art, 'maiden_reach', 490, 1086, 945, {
        anchor: 'bottom', t: t * 1.8, progress: 1, flipX: true, color: '#7DD3FC', lineWidth: 1.9, alpha: 0.55,
      });
      fx.drawIntegrated(ctx, art, 'maiden_reach', 490, 1086, 940, {
        anchor: 'bottom', t, useVectors: true, flipX: true,
        blueColor: '#3B82F6', darkColor: '#070B17', creamColor: '#F5F1E8',
        codeInShadow: true, codeColor: '#7DD3FC',
        halftone: 0.34, bottomDissolve: 'dither', dissolveFrac: 0.24,
        sliceBands: 16, sliceAmp: kick * 16,
        echoes: 2, echoDx: -32, echoColor: '#60A5FA',
        rimColor: '#7DD3FC', rimAlpha: 0.28,
      });
    });

    if (isVib) {
      drawKineticWord(ctx, 'VIBRATIONS', 960, 900, {
        size: 138, progress: clamp((t - 106.293) / 0.22, 0, 1),
        color: '#0A0D16', boxBg: '#F5F1E8', shadowColor: '#3B82F6', shadowDx: 12, shadowDy: 12, tracking: 10,
      });
    } else if (isComp) {
      drawKineticWord(ctx, 'COMPLETION', 960, 500, {
        size: 148, progress: clamp((t - 110.221) / 0.22, 0, 1),
        color: '#0A0D16', boxBg: '#F5F1E8', shadowColor: '#60A5FA', shadowDx: 14, shadowDy: 14, tracking: 12,
      });
    } else {
      const line = t < 104.197 ? 'If I can' : (t < 106.293 ? 'If I can feel your' : (t < 107.903 ? 'Then I can' : 'Then I can finally be'));
      // V11 DIEGETIC HARMONIC-NODE LYRIC (#31): Wired directly to the converging twin-star resonance center!
      drawDiegeticLyric(ctx, line, {
        x: 1220, y: 845, targetX: 1220, targetY: 545,
        size: 46, color: '#FAF6EE', accent: '#7DD3FC', tag: 'RESONANCE // TWIN_HARMONIC', align: 'center', italic: true,
      });
    }
    drawCelestialHUD(ctx, { t, label: 'STAR-ENGINE // HARMONY', status: 'TWIN SYNC 99.8%' });
    return;
  }

  // ---- ORBITAL DECAY & STARLIGHT EXTINCTION (110.900 – 118.333s) ----
  if (t < 118.333) {
    // #32 Shot 2A (110.90 – 112.22s): V6 4-LAYER 2.5D PARALLAX GRAVITY-WELL SEVERANCE!
    if (t < 112.22) {
      const p = clamp((t - 110.90) / 1.32, 0, 1);
      const dragP = smoothstep(0.06, 0.56, p);
      const cam = computeShotCam(t, 110.90, 112.22, {
        style: 'glideOut', zoomStart: 1.055, zoomEnd: 1.0, shake: 0, audio,
      });
      const sx = 960 + easeOutCubic(p) * 840;
      const sy = 505 - easeOutCubic(p) * 340;

      withParallax(ctx, cam, 0.38, () => {
        gl3d.renderTo(ctx, {
          t, mode: 14, bass: audio.bass, beat: audio.beat,
          intensity: 1.18, param1: 0.0, bg: '#04060D', accent: '#3B82F6', accent2: '#7DD3FC',
        });
      });

      withParallax(ctx, cam, 0.90, () => {
        // V11 DENSE ASTROPHYSICS & EMOTIONAL MEMORY FIELD (#32 — Eliminates empty cosmos completely!)
        // Ghostly translucent reaching vector silhouette of her left behind gazing up toward the escaping star!
        fx.drawVectorLaserContour(ctx, art, 'maiden_reach', 440, 1085, 760, {
          anchor: 'bottom', t: t * 1.1, progress: 1, flipX: true,
          color: '#38BDF8', lineWidth: 1.4, alpha: 0.24 * (1 - p * 0.25), layer: 'blue',
        });

        ctx.save();
        // Shattered Celestial Meridian Dome spanning upper cosmos so top-center is rich with subtle celestial geometry!
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.16)'; ctx.lineWidth = 1.2;
        for (let m = -3; m <= 3; m++) {
          ctx.beginPath();
          ctx.ellipse(960, 525, Math.abs(m) * 210 + 180, 560, 0, Math.PI, Math.PI * 2);
          ctx.stroke();
        }
        // Curved relativistic spacetime funnel rings sinking around abandoned blue star (740, 525)
        for (let k = 0; k < 7; k++) {
          const u = k / 6;
          const rx = 140 + u * 540, ry = 55 + u * 235;
          const sinkY = (1 - u) * (1 - p * 0.65) * 95;
          ctx.strokeStyle = k % 2 === 0 ? 'rgba(56, 189, 248, 0.38)' : 'rgba(147, 197, 253, 0.24)';
          ctx.lineWidth = k === 0 ? 2.4 : 1.3;
          ctx.beginPath(); ctx.ellipse(740, 525 + sinkY, rx, ry, -0.14, 0, Math.PI * 2); ctx.stroke();
        }
        // Dual-Body Lagrange Equipotential Figure-8 Contour tearing open between Star-A & escaping Star-B!
        ctx.strokeStyle = 'rgba(253, 230, 138, 0.36)'; ctx.lineWidth = 1.6; ctx.setLineDash([8, 6]);
        ctx.beginPath();
        for (let k = 0; k <= 72; k++) {
          const a = (k / 72) * Math.PI * 2;
          const denom = 1 + Math.sin(a) * Math.sin(a);
          const lx = lerp(740, sx, 0.42) + (Math.cos(a) / denom) * (460 + p * 180);
          const ly = lerp(525, sy, 0.42) + (Math.sin(a) * Math.cos(a) / denom) * 260;
          if (k === 0) ctx.moveTo(lx, ly); else ctx.lineTo(lx, ly);
        }
        ctx.stroke(); ctx.setLineDash([]);
        // Sweeping upper-right/lower-left cosmic star-trail arcs + 44 drifting nebula dust motes & debris shards!
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.22)'; ctx.lineWidth = 1.4;
        for (let tr = 0; tr < 4; tr++) {
          ctx.beginPath(); ctx.arc(740, 525, 720 + tr * 95, -0.92 + tr * 0.12, -0.05); ctx.stroke();
          ctx.beginPath(); ctx.arc(740, 525, 680 + tr * 85, Math.PI * 0.72, Math.PI * 1.18); ctx.stroke();
        }
        for (let dm = 0; dm < 44; dm++) {
          const dx = ((dm * 197 + t * 28) % 1840) + 40;
          const dy = ((dm * 113 - t * 14) % 940 + 940) % 940 + 60;
          const ds = 1.6 + (dm % 4) * 1.2;
          ctx.fillStyle = dm % 5 === 0 ? '#FDE68A' : (dm % 3 === 0 ? '#FF4D79' : '#7DD3FC');
          ctx.globalAlpha = 0.28 + 0.45 * Math.abs(Math.sin(t * 2.8 + dm));
          ctx.fillRect(dx, dy, ds * 2.2, ds);
        }
        ctx.globalAlpha = 1;
        ctx.restore();

        draw3DAstrolabe(ctx, {
          cx: 740, cy: 525, radius: 430, t: t * 1.4, color: '#60A5FA', accent: '#E2E8F0', rings: 4, explode: 0.15 + p * 0.65, alpha: 0.92,
        });
        ctx.save();
        ctx.strokeStyle = 'rgba(147, 197, 253, 0.45)'; ctx.lineWidth = 2.4; ctx.setLineDash([12, 10]);
        ctx.beginPath(); ctx.ellipse(740, 525, 340, 185, -0.22, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        for (let i = 0; i < 28; i++) {
          const a = (i / 28) * Math.PI * 2 + p * 0.6;
          const rOff = 1 + p * (0.2 + hash1(i * 9.3) * 0.65);
          const dx = 740 + Math.cos(a) * 340 * rOff, dy = 525 + Math.sin(a) * 185 * rOff;
          ctx.fillStyle = i % 3 === 0 ? '#FFFFFF' : '#7DD3FC';
          ctx.globalAlpha = 0.72 * (1 - p * 0.4);
          ctx.save(); ctx.translate(dx, dy); ctx.rotate(a + t * 2);
          ctx.fillRect(-10, -2, 20, 4); ctx.restore();
        }
        ctx.restore();

        draw3DOrbitalNBodyField(ctx, {
          cx: 740, cy: 525, scale: 340, t, split: easeOutCubic(dragP),
          colorA: '#60A5FA', colorB: '#F5F1E8', accent: '#7DD3FC', count: 64, alpha: 0.88,
        });
      });

      withParallax(ctx, cam, 1.32, () => {
        ctx.save();
        // Relativistic Doppler Redshift Spectrum Trail (Sapphire -> Violet -> Crimson as Star-B breaches escape velocity!)
        const dopplerCols = ['rgba(56, 189, 248, 0.85)', 'rgba(168, 85, 247, 0.72)', 'rgba(230, 0, 57, 0.78)'];
        for (let w = 0; w < 3; w++) {
          const tg = ctx.createLinearGradient(740, 525, sx, sy);
          tg.addColorStop(0, 'rgba(59, 130, 246, 0.05)');
          tg.addColorStop(0.50, dopplerCols[w]);
          tg.addColorStop(1, '#FFFFFF');
          ctx.strokeStyle = tg; ctx.lineWidth = w === 0 ? 7.5 : 2.8;
          ctx.shadowColor = w === 2 ? '#E60039' : '#7DD3FC'; ctx.shadowBlur = w === 0 ? 28 : 12;
          ctx.globalAlpha = w === 0 ? 0.96 : 0.72;
          ctx.beginPath();
          ctx.moveTo(820, 520);
          ctx.quadraticCurveTo(1060 + (w - 1) * 44, 430 + (w - 1) * 52, sx, sy);
          ctx.stroke();
        }
        // 5 Snapping Spacetime Geodesic Curvature Strings vibrating as orbital lock breaks!
        ctx.shadowBlur = 0;
        for (let s = 0; s < 5; s++) {
          const frac = (s + 1) / 6;
          const mx = lerp(740, sx, frac), my = lerp(525, sy, frac);
          const vib = Math.sin(t * (28 + s * 6)) * (18 + p * 32) * (1 - Math.abs(frac - 0.5) * 1.4);
          ctx.strokeStyle = s % 2 === 0 ? 'rgba(125, 211, 252, 0.45)' : 'rgba(255, 46, 91, 0.48)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(mx - 120, my + 85);
          ctx.quadraticCurveTo(mx + vib, my - vib, mx + 120, my - 85);
          ctx.stroke();
        }
        // V9 POETIC COSMIC ELEVATION (#32): Multi-layered relativistic light-cone, 28 sparkling stardust wake motes & weeping blue-star ice-crack corona!
        const angEsc = Math.atan2(sy - 460, sx - 960);
        // Subtle celestial RA/DEC coordinate horizon arc spanning upper cosmos
        ctx.strokeStyle = 'rgba(147, 197, 253, 0.16)'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(740, 525, 640, -Math.PI * 0.85, -Math.PI * 0.08); ctx.stroke();

        // 28 Sparkling Golden-Sapphire Relativistic Stardust Wake Motes trailing behind the escaping star!
        for (let m = 0; m < 28; m++) {
          const u = (m + 0.5) / 28;
          const jx = (hash1(m * 17.3) - 0.5) * 44 * (1 - u);
          const jy = (hash1(m * 29.1) - 0.5) * 44 * (1 - u);
          const mx = lerp(805, sx, u) + jx;
          const my = lerp(522, sy, u) + jy;
          const mr = (1.6 + (m % 4) * 1.1) * (0.35 + u * 0.85);
          ctx.fillStyle = m % 4 === 0 ? '#FDE68A' : (m % 3 === 0 ? '#FF4D79' : '#E0F2FE');
          ctx.globalAlpha = u * (0.45 + 0.50 * Math.abs(Math.sin(t * 5 + m)));
          ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;

        ctx.save(); ctx.translate(sx, sy); ctx.rotate(angEsc);
        // Relativistic Mach light-cone fanning behind escaping white star!
        const coneG = ctx.createLinearGradient(-220, 0, 0, 0);
        coneG.addColorStop(0, 'rgba(56, 189, 248, 0)');
        coneG.addColorStop(0.65, 'rgba(253, 230, 138, 0.20)');
        coneG.addColorStop(1, 'rgba(255, 255, 255, 0.45)');
        ctx.fillStyle = coneG;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-220, -64); ctx.lineTo(-220, 64); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(-45, 0, 72, -0.95, 0.95); ctx.stroke();
        ctx.strokeStyle = 'rgba(230, 0, 57, 0.65)'; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.arc(-85, 0, 128, -0.75, 0.75); ctx.stroke();
        ctx.restore();

        // Weeping left-behind blue star: layered cyan halo + concentric cracking gravity-well ice ripples!
        const blueGlow = ctx.createRadialGradient(740, 525, 4, 740, 525, 175);
        blueGlow.addColorStop(0, 'rgba(125, 211, 252, 0.85)');
        blueGlow.addColorStop(0.45, 'rgba(59, 130, 246, 0.36)');
        blueGlow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = blueGlow; ctx.beginPath(); ctx.arc(740, 525, 175, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.38)'; ctx.lineWidth = 1.4;
        for (let rr = 0; rr < 3; rr++) {
          const rad = 52 + ((t * 68 + rr * 48) % 144);
          ctx.globalAlpha = clamp(1 - rad / 196, 0, 0.65);
          ctx.beginPath(); ctx.arc(740, 525, rad, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.restore();

        drawGeminiStar(ctx, 740, 525, 34, { color: '#7DD3FC', glow: 34 });
        drawGeminiStar(ctx, sx, sy, 46 * (1 - p * 0.16), { color: '#FFFFFF', glow: 46 });
      });

      // Screen-safe foreground Kepler Telemetry & Antigravity G: 1.00 -> 0.00 Slider (sleek minimalist Swiss obsidian-glass — zero boxy neon!)
      ctx.save();
      ctx.globalAlpha = 0.94;
      ctx.fillStyle = 'rgba(5, 9, 20, 0.78)'; ctx.strokeStyle = 'rgba(125, 211, 252, 0.42)'; ctx.lineWidth = 1.4;
      ctx.fillRect(96, 168, 448, 198); ctx.strokeRect(96, 168, 448, 198);
      ctx.fillStyle = '#E0F2FE'; ctx.fillRect(96, 168, 6, 198);
      ctx.fillStyle = '#7DD3FC'; ctx.font = '700 18px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText('KEPLER // GRAVITY_WELL_BREACH', 120, 208);
      ctx.fillStyle = '#F5F1E8';
      ctx.fillText(`ECCENTRICITY :: e = ${(1.08 + p * 0.68).toFixed(3)} > 1.0`, 120, 244);
      ctx.fillText(`ESCAPE_VEL   :: v = ${(11.2 + p * 8.4).toFixed(1)} km/s`, 120, 278);
      ctx.fillStyle = '#FDE68A';
      ctx.fillText(`DOPPLER_Z    :: +${(0.18 + p * 0.94).toFixed(3)} [REDSHIFT]`, 120, 312);
      ctx.fillStyle = '#FF3366';
      ctx.fillText('ORBIT_LOCK   :: SEVERED', 120, 344);
      ctx.restore();

      // Stretched Real-PCM Gravity Carrier Wave losing amplitude + Bottom-Right Escape Kinematics Telemetry Strip!
      drawRealPCMOscilloscope(ctx, audio, {
        x: 96, y: 805, w: 540, amp: 44 * (1 - p * 0.45), t,
        color: '#38BDF8', accent: '#E60039', chromaColor: '#60A5FA', showChroma: false, showGrid: false, alpha: 0.78,
      });
      ctx.save();
      ctx.fillStyle = 'rgba(5, 9, 20, 0.78)'; ctx.strokeStyle = 'rgba(230, 0, 57, 0.48)'; ctx.lineWidth = 1.4;
      ctx.fillRect(1372, 748, 452, 92); ctx.strokeRect(1372, 748, 452, 92);
      ctx.fillStyle = '#E60039'; ctx.fillRect(1818, 748, 6, 92);
      ctx.textAlign = 'right'; ctx.font = '700 14px "Cascadia Mono", monospace';
      ctx.fillStyle = '#FDA4AF'; ctx.fillText('KINEMATICS // HYPERBOLIC_ESCAPE', 1802, 774);
      ctx.fillStyle = '#F5F1E8'; ctx.fillText(`Δr(t) → ∞   ·   d²r/dt² = 0.00 m/s²`, 1802, 800);
      ctx.fillStyle = '#7DD3FC'; ctx.fillText(`LAGRANGE_L1 :: SEVERED · NO_RETURN`, 1802, 824);
      ctx.restore();

      // V11 GRAVITATIONAL POTENTIAL WELL U(r) = -GM/r LIVE PLOT CARD (Fills lower-left with purposeful orbital physics!)
      ctx.save();
      const px0 = 96, py0 = 516, pw0 = 368, ph0 = 166;
      ctx.fillStyle = 'rgba(5, 9, 20, 0.78)'; ctx.strokeStyle = 'rgba(125, 211, 252, 0.42)'; ctx.lineWidth = 1.4;
      ctx.fillRect(px0, py0, pw0, ph0); ctx.strokeRect(px0, py0, pw0, ph0);
      ctx.fillStyle = '#38BDF8'; ctx.fillRect(px0, py0, pw0, 4);
      ctx.fillStyle = '#93C5FD'; ctx.font = '700 13px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText('POTENTIAL // U(r) = -GM/r  [E > 0]', px0 + 14, py0 + 26);
      // Horizontal E = 0 escape threshold line
      ctx.strokeStyle = 'rgba(253, 230, 138, 0.55)'; ctx.lineWidth = 1.2; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(px0 + 18, py0 + 62); ctx.lineTo(px0 + pw0 - 18, py0 + 62); ctx.stroke();
      ctx.setLineDash([]);
      // Hyperbolic gravity well curve dipping down at left -> flattening at right
      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const u = i / 48;
        const gx = px0 + 26 + u * (pw0 - 52);
        const gy = py0 + 62 + 88 / (1 + u * 9.5);
        if (i === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
      }
      ctx.stroke();
      // Escaping star dot climbing out past E=0!
      const dotU = clamp(0.18 + p * 0.76, 0, 1);
      const dotX = px0 + 26 + dotU * (pw0 - 52);
      const dotY = py0 + 62 + (1 - p) * 28 - p * 12;
      ctx.fillStyle = '#FF3366'; ctx.beginPath(); ctx.arc(dotX, dotY, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.restore();

      const gVal = 1.0 - easeOutCubic(dragP);
      const sliderPt = drawGravitySliderWidget(ctx, 1388, 92, { gVal, alpha: 0.95 });
      const curLeave = smoothstep(0.62, 1.0, p);
      drawCursor(ctx, sliderPt.kx + curLeave * 145, sliderPt.ky - curLeave * 55, {
        scale: 1.35, hand: dragP < 0.98,
        clickProgress: p >= 0.52 ? clamp((p - 0.52) / 0.24, 0, 1) : 0,
        alpha: 1 - curLeave,
      });

      // V11 DIEGETIC TRAJECTORY-WAKE LYRIC (#32): Angled directly along the escaping star's hyperbolic beam, letters drifting apart!
      drawDiegeticLyric(ctx, 'Though you have left', {
        x: 1110, y: 492, angle: -0.31,
        size: 46, color: '#FAF6EE', accent: '#7DD3FC',
        tag: 'HYPERBOLIC_WAKE // G = 0.00 · UNBOUND',
        align: 'left', italic: true, reveal: smoothstep(110.94, 111.42, t), drift: 0.25 + p * 0.72,
      });
      return;
    }

    // #33 Shot 2B (112.22 – 113.80s): 2.39:1 Widescreen Letterbox — Scanline-Dissolved Crying Profile + Silver Rain!
    if (t < 113.80) {
      const p = clamp((t - 112.22) / 1.58, 0, 1);
      const barH = 148;
      gl3d.renderTo(ctx, {
        t, mode: 7, bass: audio.bass, beat: audio.beat,
        intensity: 0.58, bg: '#06080E', accent: '#64748B', accent2: '#CBD5E1',
      });
      ctx.save();
      ctx.beginPath(); ctx.rect(0, barH, 1920, 1080 - barH * 2); ctx.clip();

      // Receding blurred bokeh starlights & fine diagonal silver rain streaks!
      const starX = 360 - p * 180;
      drawGeminiStar(ctx, starX, 410, 18 * (1 - p * 0.4), { color: '#CBD5E1', glow: 20 });
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.16)'; ctx.lineWidth = 1.4;
      for (let i = 0; i < 36; i++) {
        const rx = ((hash1(i * 17.3) * 2200 - t * 220) % 2200 + 2200) % 2200 - 100;
        const ry = ((hash1(i * 31.7) * 900 + t * 540) % 900) + barH;
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 28, ry + 78); ctx.stroke();
      }

      // Integrated crying profile with SMOOTH SCANLINE BOTTOM DISSOLUTION + halftone grain (ZERO hard chop edge!)
      fx.drawIntegrated(ctx, art, 'maiden_profile_crying', 1355 - p * 35, 1080 - barH + 16, 820, {
        anchor: 'bottom', t,
        blueColor: '#7C8BA6', darkColor: '#0A0C12', creamColor: '#E5E3DC',
        halftone: 0.42, bottomDissolve: 'scanlines', dissolveFrac: 0.28,
        echoes: 2, echoDx: 24, echoColor: '#475569',
        rimColor: '#94A3B8', rimAlpha: 0.28,
      });

      // 100% Original Orbital Ephemeris Kepler Decay Stream (Star-B losing gravitational lock -> NaN / ∞)!
      drawEphemerisDecayStream(ctx, 128, 245, 580, { progress: p, t, alpha: 0.92 });

      ctx.fillStyle = '#94A3B8'; ctx.font = '700 22px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText('SIGNAL DRIFT //  4.24 LIGHT-YEARS  ·  CARRIER FADING', 130, 545);
      ctx.fillStyle = '#E5E3DC'; ctx.font = '700 72px "Georgia", serif';
      ctx.fillText('You have left', 130, 645);
      ctx.restore();

      ctx.fillStyle = '#030407';
      ctx.fillRect(0, 0, 1920, barH); ctx.fillRect(0, 1080 - barH, 1920, barH);
      // Whisper-subtle deep-space hex Easter egg in top cinema bar ("DONT LEAVE" + authentic Java call)
      ctx.save();
      ctx.fillStyle = 'rgba(148, 163, 184, 0.42)'; ctx.font = '600 14px "Cascadia Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('CALL // world.removeThing(you);   ·   RETURN: null', 120, barH * 0.5 + 4);
      ctx.textAlign = 'right';
      ctx.fillText('HEX // 44 4F 4E 54 20 4C 45 41 56 45   ·   ... --- ...', 1800, barH * 0.5 + 4);
      ctx.restore();
      // Subtle decaying carrier-signal flatline trace along the bottom cinema bar
      ctx.save();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.32)'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let x = 120; x <= 1800; x += 12) {
        const decay = Math.exp(-((x - 120) / 1680) * 2.5);
        const y = 1080 - barH * 0.5 + Math.sin(x * 0.03 - t * 14) * 14 * decay * (1 - p * 0.65);
        if (x === 120) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
      return;
    }

    // #34 Shot 2C (113.80 – 115.60s): COMPLETELY REBUILT — Full-Body `maiden_curled` Hugging Knees in Shattering Astrolabe!
    if (t < 115.60) {
      const p = clamp((t - 113.80) / 1.80, 0, 1);
      withCamera(ctx, { zoom: 1.04 - p * 0.04, t }, () => {
        gl3d.renderTo(ctx, {
          t, mode: 7, bass: audio.bass, beat: audio.beat,
          intensity: 0.55, param1: 0.3, bg: '#05070C', accent: '#64748B', accent2: '#94A3B8',
        });

        // Fracturing concentric dead-orbit astrolabe rings encircling her curled silhouette
        draw3DAstrolabe(ctx, {
          cx: 960, cy: 500, radius: 460, t: t * 0.35, color: '#64748B', accent: '#CBD5E1', rings: 4, explode: 0.32 + p * 0.48, alpha: 0.62,
        });

        // Soft glowing monochrome floor mist pool beneath her shoes so she rests organically in space!
        const pool = ctx.createRadialGradient(960, 775, 10, 960, 775, 340);
        pool.addColorStop(0, 'rgba(148, 163, 184, 0.22)');
        pool.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = pool;
        ctx.fillRect(600, 680, 720, 190);

        // Brand-new FULL-BODY `maiden_curled` hugging her knees in cold silver-ash Risograph halftone!
        fx.drawIntegrated(ctx, art, 'maiden_curled', 960, 505, 650, {
          anchor: 'center', t, useVectors: true,
          blueColor: '#8B97AD', darkColor: '#0A0C12', creamColor: '#E5E3DC',
          bottomDissolve: 'none', halftone: 0.38,
          echoes: 2, echoDx: 26 * p + 10, echoColor: '#475569',
          rimColor: '#CBD5E1', rimAlpha: 0.24,
        });

        ctx.fillStyle = '#64748B'; ctx.font = '700 22px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('DISTANCE //  1,024.0 LIGHT-YEARS   ·   VOYAGER-1 EXCEEDED   ·   NO CARRIER', 960, 868);
        ctx.fillStyle = '#E2E0D8'; ctx.font = 'italic 700 60px "Georgia", serif';
        ctx.fillText('You have left', 960, 946);
      });
      return;
    }

    // #35 Shot 2D (115.60 – 117.274s): COMPLETELY REBUILT — Optical-Sliced Monochrome Full-Bleed `maiden_crying_splash`!
    if (t < 117.274) {
      const p = clamp((t - 115.60) / 1.674, 0, 1);
      withCamera(ctx, { zoom: 1.0 + p * 0.08, t }, () => {
        ctx.fillStyle = '#040508'; ctx.fillRect(0, 0, 1920, 1080);

        // Dramatic monochrome optical horizontal-sliced crying splash dissolving into darkness!
        fx.drawIntegrated(ctx, art, 'maiden_crying_splash', 960, 520, 1080, {
          anchor: 'center', t, useVectors: true,
          blueColor: '#7C8699', darkColor: '#06070B', creamColor: '#DEDCD5',
          alpha: 0.82 * (1 - p * 0.35), bottomDissolve: 'none', halftone: 0.48,
          sliceBands: 28, sliceAmp: 12 + p * 38,
          misregColor: '#475569', misregX: 10 * p, misregY: 0,
        });

        ctx.fillStyle = '#94A3B8'; ctx.font = '700 22px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('DISTANCE //  ∞   ·   GRAVITY LOST', 960, 845);
        drawLyricBanner(ctx, 'You have left me in...', { x: 960, y: 932, size: 54, accent: '#94A3B8', bg: 'rgba(4,5,8,0.88)' });
      });
      return;
    }

    // #36 Shot 2E (117.274 – 118.333s): Stark Pitch-Black ISOLATION + Fading Carrier Flatline & Drifting Ash
    gl3d.renderTo(ctx, {
      t, mode: 7, bass: 0.02, beat: 0.02, intensity: 0.22, param1: 0.1,
      bg: '#030407', accent: '#64748B', accent2: '#94A3B8',
    });
    const flicker = 0.65 + 0.35 * Math.sin(t * 26);
    drawGeminiStar(ctx, 960, 382, 18, { color: '#CBD5E1', glow: 18, alpha: flicker * 0.78 });
    // Ultra-delicate horizontal signal-lost flatline spanning behind ISOLATION
    ctx.save();
    const fl = ctx.createLinearGradient(260, 560, 1660, 560);
    fl.addColorStop(0, 'rgba(148,163,184,0)'); fl.addColorStop(0.5, 'rgba(148,163,184,0.28)'); fl.addColorStop(1, 'rgba(148,163,184,0)');
    ctx.strokeStyle = fl; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(260, 648); ctx.lineTo(1660, 648); ctx.stroke();
    ctx.fillStyle = 'rgba(148, 163, 184, 0.45)'; ctx.font = '600 17px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText('0.00 Hz  //  CARRIER_LOST  ·  NO_RESPONSE', 960, 686);
    ctx.restore();
    drawKineticWord(ctx, 'ISOLATION', 960, 555, {
      size: 118, progress: clamp((t - 117.274) / 0.3, 0, 1),
      color: '#E2E0D8', shadowColor: null, tracking: 34, font: '"Georgia", serif',
    });
    return;
  }

  // ---- #37 ERASE ALL THE POINTLESS FRAGMENTS (118.333 – 124.890s): V6 2.5D PULL-BACK SHARD EXPLOSION! ----
  if (t < 124.890) {
    const p = clamp((t - 118.333) / (124.890 - 118.333), 0, 1);
    const isFrag = t >= 120.860 && t < 121.728;
    const explode = smoothstep(0.14, 0.94, p);
    const cam = computeShotCam(t, 118.333, 124.890, {
      style: 'glideOut', zoomStart: 1.06, zoomEnd: 1.0, beatPunch: 0.002, audio,
    });

    withParallax(ctx, cam, 0.38, () => {
      // V8 NEW Mode 17 (`modeAshEntropyVoid`): Voronoi cracked-porcelain fractures + dying crimson embers + desolation ash mist!
      gl3d.renderTo(ctx, {
        t, mode: 17, bass: audio.bass, beat: audio.beat,
        intensity: 0.95 + p * 0.25, param1: 0.35 + p * 0.65,
        bg: '#050508', accent: '#64748B', accent2: '#B8002E',
      });
      // Recursive porcelain spiderweb cracks, crumbling 0x0000 NULL columns, 72 withered ash petals & hollow hourglass leak!
      drawEntropyPorcelainDecay(ctx, {
        t, decay: 0.32 + p * 0.68, crackColor: '#E2E0D8', ashColor: '#94A3B8', crimsonAccent: '#B8002E', alpha: 0.92,
      });
      // Haunting surgical anatomy & dying crimson core beneath withering porcelain!
      drawAnatomicalHeartRibcage(ctx, {
        cx: 960, cy: 505, scale: 355, t, audio,
        openFrac: 0.16 + p * 0.56, exciseFrac: p * 0.88,
        boneColor: '#CBD5E1', crimson: '#E60039', cobalt: '#475569', alpha: 0.54 + p * 0.30,
      });
    });

    withParallax(ctx, cam, 1.0, () => {
      const solidA = 1 - smoothstep(0.08, 0.52, p);
      if (solidA > 0.01) {
        fx.drawIntegrated(ctx, art, 'maiden_curled', 960, 515, 680, {
          anchor: 'center', t, useVectors: true,
          blueColor: '#8B95A8', darkColor: '#0A0C12', creamColor: '#E2E0D8',
          alpha: solidA, bottomDissolve: 'none', halftone: 0.42,
          sliceBands: 20, sliceAmp: p * 45,
        });
      }
      fx.drawVectorLaserContour(ctx, art, 'maiden_curled', 960, 515, 680, {
        anchor: 'center', t, progress: 1, color: '#94A3B8', lineWidth: 1.6, alpha: (1 - explode) * 0.65,
      });
      drawArterialVascularTree(ctx, {
        roots: [
          { x: 0, y: 180, angle: 0.25, len: 145, width: 5.0 },
          { x: 1920, y: 840, angle: Math.PI - 0.32, len: 155, width: 5.0 },
        ],
        grow: smoothstep(0.22, 0.95, p), t, audio, color: '#C4002F', bright: '#FF1A4B', alpha: 0.65 * p, maxDepth: 3,
      });
    });

    // Foreground depth 1.62: 1,000+ Spinning 3D Crystalline Glass Shards flying PAST the camera lens!
    withParallax(ctx, cam, 1.62, () => {
      fx.drawShardExplosion(ctx, art, 'maiden_curled', 960, 515, 680, {
        t, explode, blueColor: '#94A3B8', creamColor: '#F5F1E8', accentColor: '#FF2E5B',
        alpha: smoothstep(0.04, 0.22, p),
      });
    });
    drawCardiacEKGBlade(ctx, { x: 80, y: 122, w: 540, h: 62, t, audio, flatline: p * 0.35, color: '#E60039', alpha: 0.55 + p * 0.35 });

    if (isFrag) {
      drawKineticWord(ctx, 'FRAGMENTS', 960, 865, {
        size: 142, progress: clamp((t - 120.86) / 0.22, 0, 1),
        color: '#0A0D16', boxBg: '#E2E0D8', shadowColor: '#475569', shadowDx: 12, shadowDy: 12, tracking: 14,
      });
    } else {
      const line = t < 118.98 ? 'If I can'
        : (t < 120.86 ? 'If I can erase all the pointless'
        : (t < 122.71 ? 'Then maybe' : "Then maybe you won't leave me so"));
      drawLyricBanner(ctx, line, { x: 960, y: 940, size: 46, accent: '#94A3B8', monoTag: 'SHARD_PURGE // ZERO-G' });
    }
    return;
  }

  // ---- #38 DISHEARTENED (124.890 – 125.708s): Stark High-Contrast Manga Splash of `maiden_crying_splash` + Porcelain Cracks & Cardiac Spike! ----
  const p = clamp((t - 124.890) / (125.708 - 124.890), 0, 1);
  withCamera(ctx, { zoom: 1.07 - p * 0.04, shake: Math.exp(-Math.max(0, t - 124.890) * 16) * 8, t }, () => {
    drawEditorialPaper(ctx, POLARITY.cream, { gridAlpha: 0.0, regAlpha: 0.6, accentBar: false });
    fx.drawIntegrated(ctx, art, 'maiden_crying_splash', 960, 520, 1080, {
      anchor: 'center', t, useVectors: true,
      blueColor: '#8B95A8', darkColor: '#090B10', creamColor: '#F5F1E8',
      halftone: 0.44, bottomDissolve: 'none',
      misregColor: '#E60039', misregX: 14 * (1 - p) + 4, misregY: -3, misregAlpha: 0.72,
    });
    // Porcelain fracture web + crimson arterial splatters + barbed snare + violent QRS cardiac spike behind nameplate!
    drawEntropyPorcelainDecay(ctx, {
      t, decay: 0.78, crackColor: '#090B10', ashColor: '#64748B', crimsonAccent: '#E60039', alpha: 0.62,
    });
    drawCrimsonInkSplatter(ctx, { t, seed: 38, count: 20, dripFrac: 0.78, avoidCenterR: 250, alpha: 0.88 });
    drawBarbedCodeCage(ctx, { t, audio, tension: 0.76, color: '#E60039', accent: '#090B10', alpha: 0.72 });
    drawCardiacEKGBlade(ctx, { x: 120, y: 808, w: 1680, h: 92, t, audio, flatline: 0, color: '#E60039', hot: '#090B10', alpha: 0.82 });
    drawKineticWord(ctx, 'DISHEARTENED', 960, 920, {
      size: 138, progress: clamp(p * 3.0, 0, 1),
      color: '#F5F1E8', boxBg: '#090B10', shadowColor: '#E60039', shadowDx: 12, shadowDy: 12, tracking: 12,
    });
  });
  drawImpactFlash(ctx, (1 - smoothstep(124.890, 125.04, t)) * 0.85, '#FFFFFF');
}
