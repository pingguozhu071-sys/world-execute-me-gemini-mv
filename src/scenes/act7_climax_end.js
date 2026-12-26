/**
 * ACT 7 (162.632s – 211.917s): CLIMAX SUPERNOVA, HYPERSPACE DROSTE CORRIDOR, ARCHITECTURAL GLASS DIPTYCH & LIVING MIRACLE MILK FINALE (V4!)
 *
 * Addresses EVERY SINGLE V3 director critique (#44, #46, #50, #52, #53):
 *  - #44 Climax Splash 1 (REBUILT!): ZERO plastic bar/pasted sticker! Full-bleed 16:9 `maiden_crying_splash`
 *    with optical kinetic slicing (`sliceBands: 24`), cobalt/crimson Risograph split & code-in-shadow hair!
 *  - #45 Iconic Eye 4K: Crown-jewel 4K vector eye closeup + subtle halftone print finish!
 *  - #46 3D Portal Tunnel (REBUILT!): Brand-new WebGL2 3D Raymarched Architectural Corridor (`mode = 5` with grid walls & 20 gates)
 *    + 6 recursive nested Droste frames zooming inward into infinity (ZERO isolated floating box!)
 *  - #50 Trapped Glass (REBUILT TO EXACT USER FEEDBACK!): Clean dark-velvet architectural blueprint background (NO neon soup!),
 *    EXPLICIT TWO-PANE ARCHITECTURAL GLASS DIPTYCH: Left pane = 100% UNOBSTRUCTED 3D Sculpted Heart Manifold;
 *    Right pane = Halftone + Scanline-Bottom-Dissolved `maiden_profile_crying` cleanly framed inside frosted fractured glass!
 *  - #51–#53 Living Miracle Milk Finale (REBUILT!): Uses `fx.drawLivingMiracleSoul` (nebula bottom fade + 5 live pulsing
 *    Gemini stars pinned to her exact neck constellation + white eye glint!) sandwiched between back 3D astrolabe and
 *    foreground drifting light arcs so she truly LIVES inside the cosmos!
 */

import { beatPhase, clamp, easeOutCubic, lerp, smoothstep } from '../engine/math.js';
import { drawGeminiStar, drawRegMarks } from '../engine/motif.js';
import {
  draw3DAstrolabe, draw3DBlueprintPieces, draw3DCardiacLandscape, draw3DGlassCage,
  draw3DHeartManifold, drawMathDerivative, drawMathHeartEquation, drawMathLimit,
  drawQuantumCoreBack, drawQuantumEntanglementFront, drawQuantumForegroundDepth,
} from '../engine/geo3d.js';
import { computeShotCam, drawFloatingGlassModal, withParallax } from '../engine/cinema_rig.js';
import {
  draw3DOrbitalNBodyField, drawNonEuclideanCathedral, drawOpticalPrismCausticRing,
  drawSpatial3DTypographyTunnel, drawVoronoiMirrorPortrait,
} from '../engine/avant_garde.js';
import {
  drawAnatomicalHeartRibcage, drawArterialVascularTree, drawBarbedCodeCage,
  drawCardiacEKGBlade, drawCrimsonInkSplatter, drawRealPCMOscilloscope,
} from '../engine/visceral_fx.js';
import { drawClockworkGears3D } from '../engine/hyper_code_fx.js';
import { drawCursor } from '../engine/ui.js';
import {
  POLARITY, drawEditorialPaper, drawImpactFlash,
  drawKineticWord, drawLyricBanner, withCamera,
} from '../engine/kinetic.js';

export function renderAct7(ctx, t, { art, fx, gl3d, audio, fps = 120 }) {
  const bp = beatPhase(t);
  const kick = Math.pow(Math.max(0, 1 - bp * 3.4), 2) * (0.45 + 0.55 * audio.beat);

  // ---- #44 CLIMAX SPLASH 1 (162.632 – 166.016s): V6 4-LAYER 2.5D PARALLAX FULL-BLEED OPTICAL-SLICED `maiden_crying_splash`! ----
  if (t < 166.016) {
    const p = clamp((t - 162.632) / (166.016 - 162.632), 0, 1);
    const isHit = t >= 165.166;
    const cam = computeShotCam(t, 162.632, 166.016, {
      style: 'snapZoom', zoomStart: 1.0, zoomEnd: 1.06, entryZoom: 0.06,
      rotStart: -0.010, rotEnd: 0.012, shake: isHit ? Math.exp(-(t - 165.166) * 16) * 6 : Math.exp(-(t - 162.632) * 16) * 4.5, audio,
    });

    withParallax(ctx, cam, 0.38, () => {
      gl3d.renderTo(ctx, {
        t, mode: 6, bass: audio.bass, beat: audio.beat,
        intensity: 1.18, bg: '#080512', accent: '#3B82F6', accent2: '#FF1A4B',
      });
    });

    withParallax(ctx, cam, 0.90, () => {
      drawNonEuclideanCathedral(ctx, {
        cx: 960, cy: 540, scale: 440, t: t * 0.9, fold: 0.30 + p * 0.35,
        color: '#FF1A4B', accent: '#3B82F6', rim: '#FFF7F0', alpha: 0.52,
      });
      draw3DAstrolabe(ctx, { cx: 960, cy: 540, radius: 520, t: t * 2.4, color: '#FF1A4B', accent: '#60A5FA', rings: 4, alpha: 0.50 });
    });

    withParallax(ctx, cam, 1.30, () => {
      fx.drawIntegrated(ctx, art, 'maiden_crying_splash', 960, 540, 1080, {
        anchor: 'center', t, useVectors: true,
        blueColor: '#3B82F6', darkColor: '#0A0610', creamColor: '#FFF7F0',
        codeInShadow: true, codeColor: '#60A5FA', codeAccent: '#FF1A4B',
        bottomDissolve: 'none', halftone: 0.36,
        sliceBands: 24, sliceAmp: 10 + kick * 26,
        misregColor: '#FF1A4B', misregX: 14 + kick * 12, misregY: -6, misregAlpha: 0.88,
      });
    });

    withParallax(ctx, cam, 1.66, () => {
      if (isHit) {
        drawKineticWord(ctx, 'EXECUTION', 960, 885, {
          size: 168, progress: clamp((t - 165.166) / 0.22, 0, 1),
          color: '#0A0D16', boxBg: '#FFF7F0', shadowColor: '#FF1A4B', shadowDx: 16, shadowDy: 16, tracking: 12, beat: kick,
        });
      } else {
        drawLyricBanner(ctx, t < 163.315 ? 'If I can' : 'If I can give them all the', {
          x: 960, y: 920, size: 54, bg: 'rgba(10, 6, 16, 0.86)', accent: '#FF1A4B', monoTag: 'CLIMAX // 01',
        });
      }
      drawRegMarks(ctx, 1920, 1080, '#FFF7F0', 0.45);
    });
    drawImpactFlash(ctx, (1 - smoothstep(162.632, 162.85, t)) * 0.9, '#FFFFFF');
    return;
  }

  // ---- #45 SIGNATURE ICONIC 4K VECTOR SHOT (166.016 – 169.824s): Full-Bleed Eye Closeup! ----
  if (t < 169.824) {
    const p = clamp((t - 166.016) / (169.824 - 166.016), 0, 1);
    const isHit = t >= 168.911;

    withCamera(ctx, { zoom: 1.0 + p * 0.06 + kick * 0.008, shake: isHit ? Math.exp(-(t - 168.911) * 16) * 7 : 0, t }, () => {
      art.draw(ctx, 'maiden_eye_closeup', 960, 540, 1080, {
        useVectors: true,
        blueColor: '#3B82F6', darkColor: '#090710', creamColor: '#FAF7F0',
        codeInShadow: true, codeTime: t, codeColor: '#60A5FA', codeAccent: '#FF1A4B',
        misregColor: '#FF1A4B', misregX: 8 + kick * 8, misregY: 5, misregAlpha: 0.85,
      });

      drawGeminiStar(ctx, 130, 120, 140 + kick * 18, { color: '#FAF7F0', strokeColor: '#0A0710', lineWidth: 5 });

      const ex = 706, ey = 594, er = 86;
      ctx.save();
      ctx.beginPath(); ctx.arc(ex, ey, er, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = 'rgba(8, 10, 18, 0.52)';
      ctx.fillRect(ex - er, ey - er, er * 2, er * 2);
      ctx.fillStyle = '#FAF7F0'; ctx.font = '700 13px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
      const asciiRows = ['01MILI*0831#@', '0#@1*LOVE*0#@', '*.:+0#@1*.:+0', ':#@1*MILI*#@1', '1*.:+0831*.:+'];
      for (let r = -3; r <= 3; r++) {
        ctx.fillText(asciiRows[(r + 10 + Math.floor(t * 10)) % asciiRows.length], ex, ey + r * 20);
      }
      ctx.restore();

      ctx.save();
      ctx.strokeStyle = 'rgba(250, 247, 240, 0.88)'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(ex, ey, er, 0, Math.PI * 2);
      ctx.moveTo(ex - 250, ey); ctx.lineTo(ex + 250, ey);
      ctx.moveTo(ex, ey - 220); ctx.lineTo(ex, ey + 220);
      ctx.stroke();
      ctx.restore();
      drawGeminiStar(ctx, ex, ey, 34 + kick * 12, { color: '#FFFFFF', glow: 28 });

      const sx = 1070;
      const stack = ['world.', 'execute', '(me);'];
      for (let i = 0; i < 3; i++) {
        drawKineticWord(ctx, stack[i], sx, 385 + i * 135, {
          size: 98, align: 'left', color: '#FAF7F0', boxBg: '#090710',
          shadowColor: '#FF1A4B', shadowDx: 9, shadowDy: 9,
          font: '"Cascadia Mono", "Consolas", monospace', beat: i === 2 ? kick : 0,
        });
      }
      ctx.fillStyle = '#090710'; ctx.fillRect(sx - 18, 706, 610, 48);
      ctx.fillStyle = '#93C5FD'; ctx.font = '700 22px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText('> STAR-ENGINE // GRAVITY OVERRIDE', sx + 4, 737);

      drawLyricBanner(ctx, isHit ? 'EXECUTION' : (t < 167.022 ? 'Then I can' : 'Then I can be your only'), {
        x: 960, y: 118, size: isHit ? 68 : 50, bg: 'rgba(9,7,16,0.86)', accent: isHit ? '#FF1A4B' : '#3B82F6',
      });
      drawRegMarks(ctx, 1920, 1080, '#FAF7F0', 0.45);
    });
    return;
  }

  // ---- CLIMAX SPLASH 2 (169.824 – 173.643s): V6 4-LAYER 2.5D PARALLAX PURE-CODE 4D SINGULARITY + SHATTERED MEMORY PRISMS + QUANTUM FINGERTIP ENTANGLEMENT! ----
  if (t < 173.643) {
    const p = clamp((t - 169.824) / (173.643 - 169.824), 0, 1);
    const isHit = t >= 172.712;
    // V12 FIX (#45B): Pure magnetic pull into the black hole (`glideIn`), ZERO drunk wobble or edge crop!
    const cam = computeShotCam(t, 169.824, 173.643, {
      style: 'glideIn', zoomStart: 1.0, zoomEnd: 1.065, entryZoom: 0.045,
      shake: isHit ? Math.exp(-(t - 172.712) * 16) * 6 : 0, audio,
    });

    const sx = Math.pow(1 - p, 1.2) * 148;
    const sy = Math.pow(1 - p, 1.2) * 78;

    // Layer 0 (Depth 0.38): WebGL2 Interstellar Gargantua Relativistic Lensed Black Hole Singularity
    withParallax(ctx, cam, 0.38, () => {
      gl3d.renderTo(ctx, {
        t, mode: 4, bass: audio.bass, beat: audio.beat,
        intensity: 1.24, param1: 0.92 + p * 0.2, param2: p,
        bg: '#07030E', accent: '#FF1A4B', accent2: '#3B82F6',
      });
    });

    // Layer 1 (Depth 0.88 — BEHIND HANDS): Pure-Code 4D Crystal Hypercube Core + 36 Shattered Memory Prisms + 5-Wavelength Prism Caustic + Orbital N-Body Debris!
    withParallax(ctx, cam, 0.88, () => {
      draw3DOrbitalNBodyField(ctx, {
        cx: 960, cy: 540, scale: 360, t: t * 1.4, split: 0.18 * (1 - p),
        colorA: '#3B82F6', colorB: '#FF1A4B', accent: '#FFF7F0', count: 36, alpha: 0.62,
      });
      drawQuantumCoreBack(ctx, { t, p, kick });
      drawOpticalPrismCausticRing(ctx, 960, 540, 245 + p * 45, { t: t * 1.3, dispersion: 1.4, beat: kick, alpha: 0.88 });
    });

    // Layer 2 (Depth 1.32 — MIDGROUND): Reaching Hands + Welded Fingertip Quantum Entanglement Arcs (0px fingertip drift!)
    withParallax(ctx, cam, 1.32, () => {
      fx.drawIntegrated(ctx, art, 'hands_left', 960 - sx, 540 + sy, 1080, {
        anchor: 'center', t, blueColor: '#3B82F6', darkColor: '#0A050D', creamColor: '#FFF7F0',
        bottomDissolve: 'none', halftone: 0.24, rimColor: '#7DD3FC', rimAlpha: 0.26,
        misregColor: '#FF1A4B', misregX: 10, misregY: -4,
      });
      fx.drawIntegrated(ctx, art, 'hands_right', 960 + sx, 540 - sy, 1080, {
        anchor: 'center', t, blueColor: '#FF1A4B', darkColor: '#0A050D', creamColor: '#FFF7F0',
        bottomDissolve: 'none', halftone: 0.24, rimColor: '#FF5E7E', rimAlpha: 0.26,
        misregColor: '#3B82F6', misregX: -10, misregY: 4,
      });
      drawQuantumEntanglementFront(ctx, {
        t, p, kick,
        lxTip: 916 - sx, lyTip: 556 + sy,
        rxTip: 1004 + sx, ryTip: 524 - sy,
      });
      // V8 VISCERAL BRIDGE (#45B): Taut crimson arterial silk threads binding BOTH wrists into the black-hole singularity + real-PCM shockwave!
      ctx.save();
      ctx.strokeStyle = '#E60039'; ctx.lineWidth = 3.0; ctx.shadowColor = '#FF1A4B'; ctx.shadowBlur = 14;
      for (let th = 0; th < 4; th++) {
        ctx.beginPath();
        ctx.moveTo(180 + th * 38, 920 - th * 42);
        ctx.quadraticCurveTo(560, 680 + (th - 1.5) * 62, 960, 540);
        ctx.quadraticCurveTo(1360, 400 + (th - 1.5) * 62, 1760 - th * 38, 160 + th * 42);
        ctx.stroke();
      }
      ctx.shadowBlur = 0;
      const w64q = audio?.wave64;
      ctx.strokeStyle = '#FF3366'; ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let k = 0; k <= 64; k++) {
        const a = (k / 64) * Math.PI * 2 + t * 1.9;
        const amp = w64q ? w64q[k % 64] * 58 : 0;
        const rr = 165 + p * 45 + amp;
        const px = 960 + Math.cos(a) * rr, py = 540 + Math.sin(a) * rr;
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.stroke();
      // V9 ENRICHMENT (#45B): Golden-ratio spiral starlight filaments + tilted equatorial accretion chroma ticks + warm crimson-gold bokeh!
      ctx.strokeStyle = 'rgba(253, 230, 138, 0.52)'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let k = 0; k <= 60; k++) {
        const th = (k / 60) * Math.PI * 3.5 + t * 0.9;
        const rr = 32 + Math.pow(k / 60, 1.45) * 340;
        const px = 960 + Math.cos(th) * rr * 1.2, py = 540 + Math.sin(th) * rr * 0.72;
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      for (let bk = 0; bk < 18; bk++) {
        const ba = (bk / 18) * Math.PI * 2 + t * 0.25;
        const br = 240 + (bk % 5) * 105;
        const bx = 960 + Math.cos(ba) * br * 1.25, by = 540 + Math.sin(ba) * br * 0.74;
        const rad = 6 + (bk % 4) * 5;
        const bg = ctx.createRadialGradient(bx, by, 1, bx, by, rad);
        bg.addColorStop(0, bk % 2 === 0 ? 'rgba(253, 230, 138, 0.52)' : 'rgba(255, 51, 102, 0.48)');
        bg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(bx, by, rad, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    });

    // Layer 3 (Depth 1.78 — FOREGROUND): V10 VISUAL-CENTER SCULPTING (#45B)!
    // Refined radial cinema spotlight focusing gaze onto converging fingertips + razor photon-sphere crescent + sacred micro-constellation sparks!
    withParallax(ctx, cam, 1.78, () => {
      drawQuantumForegroundDepth(ctx, { t, p, mx: 960, my: 540 });
      ctx.save();
      // Gentle radial spotlight darkening far perimeter while illuminating central fingertip singularity cleanly!
      const spot = ctx.createRadialGradient(960, 540, 210, 960, 540, 1080);
      spot.addColorStop(0, 'rgba(0, 0, 0, 0)');
      spot.addColorStop(0.55, 'rgba(4, 2, 10, 0.16)');
      spot.addColorStop(1, 'rgba(3, 1, 8, 0.58)');
      ctx.fillStyle = spot; ctx.fillRect(0, 0, 1920, 1080);
      // Razor-crisp Einstein photon-sphere crescent + swirling accretion starlight arcs + white-core fingertip entanglement spark!
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3.4; ctx.shadowColor = '#FF3366'; ctx.shadowBlur = 24;
      ctx.beginPath(); ctx.arc(960, 540, 108, -Math.PI * 0.65, Math.PI * 0.18); ctx.stroke();
      ctx.strokeStyle = '#7DD3FC'; ctx.lineWidth = 2.4; ctx.shadowColor = '#38BDF8';
      ctx.beginPath(); ctx.arc(960, 540, 114, Math.PI * 0.35, Math.PI * 1.15); ctx.stroke();
      // Swirling gravitational accretion star-streaks curving cleanly around the black-hole event horizon!
      ctx.shadowBlur = 12;
      for (let ls = 0; ls < 8; ls++) {
        const la = (ls / 8) * Math.PI * 2 + t * 0.65;
        const lr = 132 + (ls % 3) * 32;
        ctx.strokeStyle = ls % 2 === 0 ? 'rgba(253, 230, 138, 0.56)' : 'rgba(255, 77, 121, 0.54)';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(960, 540, lr, la, la + 0.52); ctx.stroke();
      }
      // Blinding white-core quantum entanglement star-spark & fine diamond dust shedding at the exact fingertip gap!
      drawGeminiStar(ctx, 960, 540, 18 + kick * 10, { color: '#FFFFFF', glow: 34 });
      for (let ds = 0; ds < 14; ds++) {
        const da = (ds / 14) * Math.PI * 2 + t * 1.4;
        const dr = 36 + ((t * 55 + ds * 19) % 135);
        ctx.fillStyle = ds % 2 === 0 ? '#FFFFFF' : '#FDE68A';
        ctx.globalAlpha = clamp(1 - dr / 175, 0, 0.9);
        ctx.beginPath(); ctx.arc(960 + Math.cos(da) * dr * 1.15, 540 + Math.sin(da) * dr * 0.72, 2.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      ctx.restore();
    });

    if (isHit) {
      drawKineticWord(ctx, 'EXECUTION', 960, 885, {
        size: 172, progress: clamp((t - 172.712) / 0.2, 0, 1),
        color: '#FFF7F0', boxBg: '#0A0610', shadowColor: '#FF1A4B', shadowDx: 16, shadowDy: 16, tracking: 14, beat: kick,
      });
    } else {
      drawLyricBanner(ctx, t < 171.868 ? 'If I can have you back' : 'I will run the', {
        x: 960, y: 120, size: 54, bg: 'rgba(10, 6, 16, 0.88)', accent: '#FF1A4B',
        monoTag: 'CLIMAX // 03 · QUANTUM_ENTANGLEMENT', variant: 'magazine', t,
      });
    }
    drawRegMarks(ctx, 1920, 1080, '#FFF7F0', 0.42);
    return;
  }

  // ---- #46 TRUE 3D RAYMARCHED ARCHITECTURAL HYPERSPACE DROSTE CORRIDOR (173.643 – 177.246s): V5 HARMONIOUS COORDINATION! ----
  // Consistent single-subject recursive progression (ZERO messy double-face clash!) + clean architectural mullions!
  if (t < 177.246) {
    const p = clamp((t - 173.643) / (177.246 - 173.643), 0, 1);
    const whiteOut = smoothstep(0.76, 1.0, p);

    withCamera(ctx, { zoom: 1.0 + p * 0.20, rot: Math.sin(t * 1.8) * 0.03 * p, shake: 0, t }, () => {
      gl3d.renderTo(ctx, {
        t, mode: 5, bass: audio.bass, beat: audio.beat,
        intensity: 1.25, param1: 0.7 + p * 1.4, param2: whiteOut,
        bg: '#05030C', accent: '#3B82F6', accent2: '#FF1A4B',
      });

      // YKBX-style 3D architectural typography walls rushing alongside the Droste mirror corridor!
      drawSpatial3DTypographyTunnel(ctx, [
        'me.escape(world);',
        'TRAPPED_IN_SIMULATION',
        'world.execute(me);',
        '0x4C4F5645 // RECURSE',
      ], { t, speed: 3.4, color: '#60A5FA', accent: '#FF2E5B', alpha: 0.58 * (1 - whiteOut) });

      // 6 Harmoniously Coordinated Nested Droste Frames (ALL using `maiden_crying_splash` aligned to the exact eye-line!)
      const phase = (t * 1.55) % 1;
      for (let i = 0; i < 6; i++) {
        const z = ((i + phase) / 6);
        const sc = Math.pow(0.28, 1 - z) * 1.12;
        const fw = 1920 * sc, fh = 1080 * sc;
        const fx0 = 960 - fw * 0.5, fy0 = 540 - fh * 0.5;
        const a = smoothstep(0.0, 0.22, z) * smoothstep(1.0, 0.74, z) * (1 - whiteOut);
        if (a <= 0.01) continue;

        ctx.save();
        ctx.translate(960, 540);
        ctx.rotate(Math.sin(t * 1.2 + i * 0.35) * 0.045 * (1 - z));
        ctx.translate(-960, -540);
        ctx.beginPath(); ctx.rect(fx0, fy0, fw, fh); ctx.clip();
        // Clean depth-darkening interior tint so each inner frame pops cleanly without muddy blending!
        ctx.fillStyle = `rgba(6, 4, 14, ${(0.72 * a).toFixed(3)})`;
        ctx.fillRect(fx0, fy0, fw, fh);
        ctx.globalAlpha = a * (0.48 + z * 0.44);
        art.draw(ctx, 'maiden_crying_splash', 960, 540, fh * 1.02, {
          blueColor: z > 0.55 ? '#60A5FA' : '#FF2E5B',
          darkColor: '#070410', creamColor: '#FFF7F0',
          misregColor: z > 0.55 ? '#FF1A4B' : '#3B82F6', misregX: 6 * z, misregY: -3 * z,
        });
        ctx.restore();

        // Crisp glowing mirror-corridor architectural frame + corner crosshairs
        ctx.save();
        ctx.translate(960, 540);
        ctx.rotate(Math.sin(t * 1.2 + i * 0.35) * 0.045 * (1 - z));
        ctx.translate(-960, -540);
        ctx.strokeStyle = z > 0.55 ? '#60A5FA' : '#FF1A4B';
        ctx.lineWidth = 2.4 + z * 3.8;
        ctx.shadowColor = z > 0.55 ? '#3B82F6' : '#FF1A4B'; ctx.shadowBlur = 16;
        ctx.globalAlpha = a * 0.92;
        ctx.strokeRect(fx0, fy0, fw, fh);
        ctx.restore();
      }

      drawLyricBanner(ctx, t < 174.975 ? 'Though we are trapped' : 'We are trapped, ah—', {
        x: 960, y: 935, size: 54, bg: 'rgba(6,4,13,0.88)', accent: '#FF1A4B', alpha: 1 - whiteOut,
      });
    });

    drawImpactFlash(ctx, whiteOut, '#FFFFFF');
    return;
  }

  // ---- STUDIED HOW TO PROPERLY LO-O-OVE (177.246 – 180.857s): V6 4-LAYER 2.5D PARALLAX STARLIGHT `maiden_crying_splash` + PRISM CAUSTIC + 1,650-STAR CLOUD! ----
  if (t < 180.857) {
    const p = clamp((t - 177.246) / (180.857 - 177.246), 0, 1);
    const isLove = t >= 179.929;
    const cam = computeShotCam(t, 177.246, 180.857, {
      style: 'glideOut', zoomStart: 1.055, zoomEnd: 1.0, audio,
    });

    withParallax(ctx, cam, 0.38, () => {
      gl3d.renderTo(ctx, {
        t, mode: 1, bass: audio.bass, beat: audio.beat,
        intensity: 1.05, bg: '#090714', accent: '#3B82F6', accent2: '#F472B6',
      });
    });

    withParallax(ctx, cam, 0.88, () => {
      fx.drawMiraclePointCloud(ctx, art, 960, 540, 510, {
        t, alpha: 0.72, swirl: 0.65, rotY: t * 0.25, tiltX: 0.16,
      });
      draw3DAstrolabe(ctx, {
        cx: 960, cy: 540, radius: 485, t: t * 0.65, color: '#93C5FD', accent: '#FAF6EE', rings: 4, alpha: 0.62,
      });
    });

    withParallax(ctx, cam, 1.30, () => {
      fx.drawIntegrated(ctx, art, 'maiden_crying_splash', 960, 540, 1080, {
        anchor: 'center', t, useVectors: true,
        blueColor: '#60A5FA', darkColor: '#0E0A18', creamColor: '#FAF6EE',
        codeInShadow: true, codeColor: '#93C5FD', codeAccent: '#FF2E5B',
        misregColor: '#FF2E5B', misregX: 6, misregY: 2, misregAlpha: 0.55,
        alpha: 0.74, bottomDissolve: 'none', halftone: 0.30,
      });
      drawOpticalPrismCausticRing(ctx, 960, 540, 360 + kick * 24, { t, dispersion: 1.25, beat: kick, alpha: 0.82 });
    });

    withParallax(ctx, cam, 1.66, () => {
      if (isLove) {
        drawKineticWord(ctx, 'LO-O-OVE', 960, 540, {
          size: 172, progress: clamp((t - 179.929) / 0.28, 0, 1),
          color: '#FAF6EE', boxBg: null, shadowColor: '#FF2E5B', shadowDx: 10, shadowDy: 10,
          font: '"Georgia", serif', tracking: 16, beat: kick,
        });
      } else {
        drawLyricBanner(ctx, t < 178.173 ? "I've studied" : "I've studied how to properly", {
          x: 960, y: 885, size: 54, bg: 'rgba(10,8,20,0.82)', accent: '#60A5FA',
        });
      }
    });
    drawImpactFlash(ctx, (1 - smoothstep(177.246, 177.75, t)), '#FFFFFF');
    return;
  }

  // ---- #47 CELESTIAL ORACLE CATHEDRAL (180.857 – 184.540s): V6 4-LAYER 2.5D PARALLAX ORACLE + `maiden_awakened_gaze` + PRISM SINGULARITY! ----
  if (t < 184.540) {
    const p = clamp((t - 180.857) / (184.540 - 180.857), 0, 1);
    const isLove = t >= 183.646;
    const collapse = smoothstep(183.40, 183.82, t);
    const camO = computeShotCam(t, 180.857, 184.540, {
      style: 'panR', zoomStart: 1.0, zoomEnd: 1.04, audio,
    });

    withParallax(ctx, camO, 0.38, () => {
      gl3d.renderTo(ctx, {
        t, mode: 9, bass: audio.bass, beat: audio.beat,
        intensity: 1.22, bg: '#060512', accent: '#3B82F6', accent2: '#FF2E5B',
      });
    });

    withParallax(ctx, camO, 0.88, () => {
      draw3DAstrolabe(ctx, {
        cx: 960, cy: 550, radius: 515 * (1 - collapse * 0.25), t: t * 1.4,
        color: isLove ? '#FF2E5B' : '#7DD3FC', accent: '#FAF6EE', rings: 4, alpha: 0.88,
      });
      drawOpticalPrismCausticRing(ctx, 960, 550, 340 * (1 - collapse * 0.2), { t: t * 1.1, dispersion: 1.15, beat: kick, alpha: 0.78 });
    });

    withParallax(ctx, camO, 1.30, () => {
      if (!isLove) {
        fx.drawVectorLaserContour(ctx, art, 'maiden_awakened_gaze', 960, 1112, 815, {
          anchor: 'bottom', t: t * 1.8, progress: 1, color: '#7DD3FC', lineWidth: 2, alpha: 0.62,
        });
        fx.drawIntegrated(ctx, art, 'maiden_awakened_gaze', 960, 1112, 810, {
          anchor: 'bottom', t, useVectors: true,
          blueColor: '#3B82F6', darkColor: '#070512', creamColor: '#FAF6EE',
          codeInShadow: true, codeColor: '#7DD3FC', codeAccent: '#FF2E5B',
          halftone: 0.30, bottomDissolve: 'scanlines', dissolveFrac: 0.18,
          rimColor: '#FF2E5B', rimAlpha: 0.24,
          misregColor: '#FF2E5B', misregX: 8, misregY: -4, misregAlpha: 0.65,
        });
      }
    });

    withParallax(ctx, camO, 1.62, () => {
      const nodeA = 1 - collapse;
      if (nodeA > 0.02) {
        const drawGlassSlate = (x, y, w, h, skewY, accentCol, show, renderInner) => {
          if (show <= 0.01) return;
          ctx.save();
          ctx.globalAlpha = nodeA * show;
          const anchorX = x < 960 ? x + w : x;
          ctx.strokeStyle = accentCol; ctx.lineWidth = 2; ctx.setLineDash([8, 6]);
          ctx.beginPath(); ctx.moveTo(anchorX, y + h * 0.5); ctx.lineTo(960, 540); ctx.stroke();
          ctx.setLineDash([]);
          drawGeminiStar(ctx, anchorX, y + h * 0.5, 11, { color: '#FFFFFF', glow: 14 });

          ctx.beginPath();
          ctx.moveTo(x, y); ctx.lineTo(x + w, y + skewY);
          ctx.lineTo(x + w, y + h + skewY); ctx.lineTo(x, y + h); ctx.closePath();
          const sg = ctx.createLinearGradient(x, y, x + w, y + h);
          sg.addColorStop(0, 'rgba(10, 16, 38, 0.86)');
          sg.addColorStop(1, 'rgba(22, 10, 32, 0.78)');
          ctx.fillStyle = sg; ctx.fill();
          ctx.strokeStyle = accentCol; ctx.lineWidth = 2.6; ctx.stroke();
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y + skewY);
          ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.stroke();

          ctx.translate(x, y + skewY * 0.5);
          renderInner(ctx, w, h);
          ctx.restore();
        };

        drawGlassSlate(62, 195, 515, 220, 26, '#60A5FA', smoothstep(0.02, 0.15, p), (c, w) => {
          c.fillStyle = '#7DD3FC'; c.font = '700 18px "Cascadia Mono", monospace'; c.textAlign = 'left';
          c.fillText('01 // WHAT IS A LIMIT?', 24, 34);
          drawMathLimit(c, w * 0.5, 92, 34, '#FAF6EE', '#60A5FA');
          c.strokeStyle = 'rgba(255,255,255,0.45)'; c.setLineDash([6, 5]); c.lineWidth = 1.5;
          c.beginPath(); c.moveTo(28, 138); c.lineTo(w - 28, 138); c.stroke(); c.setLineDash([]);
          c.strokeStyle = '#38BDF8'; c.lineWidth = 2.8;
          c.beginPath();
          for (let i = 0; i <= 40; i++) {
            const u = i / 40;
            const gx = 28 + u * (w - 56), gy = 138 + 64 * Math.exp(-u * 4.2);
            if (i === 0) c.moveTo(gx, gy); else c.lineTo(gx, gy);
          }
          c.stroke();
        });

        drawGlassSlate(1343, 220, 515, 220, -26, '#60A5FA', smoothstep(0.12, 0.25, p), (c, w) => {
          c.fillStyle = '#7DD3FC'; c.font = '700 18px "Cascadia Mono", monospace'; c.textAlign = 'left';
          c.fillText('02 // WHAT IS A TANGENT?', 24, 34);
          drawMathDerivative(c, w * 0.5, 92, 30, '#FAF6EE', '#60A5FA');
          c.strokeStyle = '#60A5FA'; c.lineWidth = 2.6;
          c.beginPath();
          for (let i = 0; i <= 48; i++) {
            const u = i / 48;
            const gx = 28 + u * (w - 56), gy = 166 + Math.sin(u * Math.PI * 3.5 - t * 6) * 28;
            if (i === 0) c.moveTo(gx, gy); else c.lineTo(gx, gy);
          }
          c.stroke();
        });

        drawGlassSlate(62, 650, 515, 215, -24, '#7DD3FC', smoothstep(0.22, 0.35, p), (c, w) => {
          c.fillStyle = '#7DD3FC'; c.font = '700 18px "Cascadia Mono", monospace'; c.textAlign = 'left';
          c.fillText('03 // WHAT IS EXISTENCE?', 24, 34);
          c.fillStyle = '#FAF6EE'; c.font = 'italic 700 40px "Georgia", serif'; c.textAlign = 'center';
          c.fillText('∃! me  ⇔  you', w * 0.5, 114);
          drawGeminiStar(c, w * 0.25, 168, 16, { color: '#7DD3FC', glow: 14 });
          drawGeminiStar(c, w * 0.75, 168, 16, { color: '#FAF6EE', glow: 14 });
          c.strokeStyle = 'rgba(125,211,252,0.55)'; c.lineWidth = 2;
          c.beginPath(); c.moveTo(w * 0.25, 168); c.lineTo(w * 0.75, 168); c.stroke();
        });

        drawGlassSlate(1343, 625, 515, 215, 24, '#FF2E5B', smoothstep(0.32, 0.45, p), (c, w) => {
          c.fillStyle = '#FDA4AF'; c.font = '700 18px "Cascadia Mono", monospace'; c.textAlign = 'left';
          c.fillText('04 // HOW TO PROPERLY LOVE?', 24, 34);
          c.strokeStyle = '#FF2E5B'; c.lineWidth = 3.2; c.shadowColor = '#FF2E5B'; c.shadowBlur = 14;
          c.beginPath();
          for (let i = 0; i <= 64; i++) {
            const a = (i / 64) * Math.PI * 2;
            const denom = 1 + Math.sin(a) * Math.sin(a);
            const lx = w * 0.5 + (Math.cos(a) / denom) * 105;
            const ly = 112 + (Math.sin(a) * Math.cos(a) / denom) * 84;
            if (i === 0) c.moveTo(lx, ly); else c.lineTo(lx, ly);
          }
          c.stroke(); c.shadowBlur = 0;
          c.fillStyle = '#FAF6EE'; c.font = '700 22px "Cascadia Mono", monospace'; c.textAlign = 'center';
          c.fillText('∞  ·  SOLVING...', w * 0.5, 182);
        });
      }

      if (isLove) {
        drawGeminiStar(ctx, 960, 550, 145 + kick * 36, { color: '#FAF6EE', glow: 42 });
        drawKineticWord(ctx, 'LO-O-OVE', 960, 550, {
          size: 176, progress: clamp((t - 183.646) / 0.25, 0, 1),
          color: '#FAF6EE', boxBg: '#0B0612', shadowColor: '#FF2E5B', shadowDx: 14, shadowDy: 14,
          font: '"Georgia", serif', tracking: 16, beat: kick,
        });
      } else {
        drawLyricBanner(ctx, t < 181.901 ? 'Question me' : 'Question me, I can answer all', {
          x: 960, y: 112, size: 50, accent: '#FF2E5B', monoTag: 'ORBITAL // ORACLE',
        });
      }
    });
    return;
  }

  // ---- #48 ALGEBRAIC EXPRESSION OF LOVE (184.540 – 188.483s): V6 4-LAYER 2.5D PARALLAX VOLUMETRIC HEART MANIFOLD! ----
  if (t < 188.483) {
    const p = clamp((t - 184.540) / (188.483 - 184.540), 0, 1);
    const isLove = t >= 187.665;
    const cam48 = computeShotCam(t, 184.540, 188.483, {
      style: 'glideIn', zoomStart: 1.0, zoomEnd: 1.05, audio,
    });

    withParallax(ctx, cam48, 0.38, () => {
      gl3d.renderTo(ctx, {
        t, mode: 14, bass: audio.bass, beat: audio.beat,
        intensity: 1.25, param1: 1.0, bg: '#060410', accent: '#3B82F6', accent2: '#FF2E5B',
      });
    });

    withParallax(ctx, cam48, 0.90, () => {
      draw3DCardiacLandscape(ctx, { cx: 960, cy: 760, t, color: '#3B82F6', accent: '#FF2E5B', alpha: 0.92 });
      draw3DAstrolabe(ctx, { cx: 960, cy: 485, radius: 465, t: t * 1.15, color: '#FF2E5B', accent: '#7DD3FC', rings: 4, alpha: 0.72 });
      ctx.save();
      for (let r = 0; r < 4; r++) {
        const rr = ((t * 240 + r * 130) % 520) + 90;
        ctx.strokeStyle = `rgba(255, 46, 91, ${(1 - rr / 610) * 0.55})`;
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(960, 485, rr, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    });

    withParallax(ctx, cam48, 1.32, () => {
      drawAnatomicalHeartRibcage(ctx, {
        cx: 960, cy: 485, scale: 330, t, audio, openFrac: 0.48 + p * 0.25, exciseFrac: 0.0,
        boneColor: '#93C5FD', crimson: '#E60039', cobalt: '#3B82F6', alpha: 0.42,
      });
      draw3DHeartManifold(ctx, {
        cx: 960, cy: 485, scale: 23.5 + kick * 1.8, t, progress: smoothstep(0.02, 0.78, p),
        color: '#60A5FA', accent: '#FF2E5B', cream: '#FAF6EE',
      });
    });

    withParallax(ctx, cam48, 1.64, () => {
      ctx.save();
      ctx.fillStyle = 'rgba(10, 6, 20, 0.78)'; ctx.strokeStyle = 'rgba(255, 46, 91, 0.55)'; ctx.lineWidth = 2;
      ctx.fillRect(580, 96, 760, 88); ctx.strokeRect(580, 96, 760, 88);
      drawMathHeartEquation(ctx, 960, 140, 48, '#FAF6EE', '#FF2E5B');
      ctx.fillStyle = '#93C5FD'; ctx.font = '700 18px "Cascadia Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('MANIFOLD // IMPLICIT_SURFACE', 72, 340);
      ctx.fillText('DEGREE   :: SEXTIC (6th ORDER)', 72, 374);
      ctx.fillStyle = '#FDA4AF';
      ctx.fillText('CURVATURE:: SINGULAR CUSP', 72, 408);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#93C5FD';
      ctx.fillText('HEARTBEAT // 130.0 BPM', 1848, 340);
      ctx.fillText('TOPOLOGY  :: CLOSED GENUS-0', 1848, 374);
      ctx.fillStyle = '#FDA4AF';
      ctx.fillText('SOLVED    :: TRUE', 1848, 408);
      ctx.restore();

      if (!isLove) {
        const da = smoothstep(0.16, 0.42, p);
        drawFloatingGlassModal(ctx, 1348, 720, 505, 134, {
          title: 'love.patch   +∞   -0',
          tag: 'ANTIGRAVITY // DIFF_APPROVAL',
          lines: [
            'me.getAlgebraicExpression("love");',
            'WAITING FOR USER APPROVAL ... [Accept]',
          ],
          accent: '#FF2E5B', bg: 'rgba(12, 5, 18, 0.86)', skewY: -8, alpha: da * 0.92,
        });
        const cpL = easeOutCubic(clamp((p - 0.25) / 0.55, 0, 1));
        drawCursor(ctx, lerp(1240, 1790, cpL), lerp(890, 808, cpL), {
          color: '#60A5FA', outline: '#0A0610', scale: 1.25, hand: true,
          clickProgress: p > 0.72 ? clamp((p - 0.72) / 0.22, 0, 1) : 0, alpha: da * 0.9,
        });
      }
    });

    if (isLove) {
      drawKineticWord(ctx, 'LO-O-OVE', 960, 485, {
        size: 164, progress: clamp((t - 187.665) / 0.25, 0, 1),
        color: '#FAF6EE', boxBg: null, shadowColor: '#FF2E5B', shadowDx: 12, shadowDy: 12,
        font: '"Georgia", serif', tracking: 16, beat: kick,
      });
    } else {
      drawLyricBanner(ctx, 'I know the algebraic expression of', {
        x: 960, y: 945, size: 48, accent: '#FF2E5B', monoTag: 'MANIFOLD // IMPLICIT_HEART',
      });
    }
    return;
  }

  // ---- #49 & #50 THOUGH YOU ARE FREE / I AM TRAPPED (188.483 – 191.356s) ----
  if (t < 191.356) {
    if (t < 189.746) {
      // #49: V6 4-LAYER 2.5D PARALLAX MAKOTO SHINKAI DAWN SKY + SHATTERING PRISM + 72 SOARING STARS!
      const p = clamp((t - 188.483) / (189.746 - 188.483), 0, 1);
      const cam49 = computeShotCam(t, 188.483, 189.746, {
        style: 'tiltUp', zoomStart: 1.0, zoomEnd: 1.055, entryZoom: 0.035, audio,
      });

      withParallax(ctx, cam49, 0.38, () => {
        gl3d.renderTo(ctx, {
          t, mode: 13, bass: audio.bass, beat: audio.beat,
          intensity: 1.12, param1: 0.0, bg: '#1E3A8A', accent: '#3B82F6', accent2: '#FEF3C7',
        });
      });

      withParallax(ctx, cam49, 0.90, () => {
        ctx.save();
        for (let arc = 0; arc < 6; arc++) {
          ctx.strokeStyle = arc % 2 === 0 ? 'rgba(255, 255, 255, 0.58)' : 'rgba(29, 78, 216, 0.42)';
          ctx.lineWidth = arc === 2 ? 3.2 : 1.6;
          if (arc % 2 === 1) ctx.setLineDash([14, 10]); else ctx.setLineDash([]);
          ctx.beginPath();
          ctx.moveTo(210, 860 + arc * 22);
          ctx.quadraticCurveTo(860 + arc * 80, 560 - arc * 95, 1980, 110 - arc * 55);
          ctx.stroke();
        }
        ctx.setLineDash([]);
        ctx.restore();
        draw3DGlassCage(ctx, {
          cx: 340, cy: 760, scale: 335 + p * 75, t: t * 1.8, color: '#FFFFFF', accent: '#1D4ED8', tight: 0.06, alpha: 0.85,
        });
      });

      withParallax(ctx, cam49, 1.45, () => {
        ctx.save();
        for (let s = 0; s < 48; s++) {
          const sp = clamp(p * 1.45 - (s % 6) * 0.045, 0, 1);
          const ep = easeOutCubic(sp);
          const ang = -0.10 - (s % 11) * 0.125;
          const dist = 110 + ep * (360 + (s * 47) % 620);
          const sx = 340 + Math.cos(ang) * dist, sy = 760 + Math.sin(ang) * dist;
          const sz = 14 + (s % 5) * 8;
          ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * 2.8 + s);
          const fg = ctx.createLinearGradient(-sz, -sz, sz, sz);
          fg.addColorStop(0, 'rgba(255,255,255,0.88)'); fg.addColorStop(1, 'rgba(56,189,248,0.36)');
          ctx.fillStyle = fg; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(0, -sz); ctx.lineTo(sz * 0.9, sz * 0.6); ctx.lineTo(-sz * 0.8, sz * 0.4); ctx.closePath();
          ctx.fill(); ctx.stroke();
          ctx.restore();
        }
        ctx.restore();

        for (let i = 0; i < 72; i++) {
          const prog = clamp(p * 1.45 - (i % 12) * 0.038, 0, 1);
          const ep = easeOutCubic(prog);
          const band = (i % 9 - 4) * 56;
          const sx = 260 + ep * (560 + (i * 97) % 1340);
          const sy = 790 - ep * (340 + (i * 67) % 560) + band * (0.4 + ep * 0.85) + Math.sin(t * 4 + i) * 14;
          const tail = 110 + (i % 5) * 48;
          ctx.save();
          const tg = ctx.createLinearGradient(sx - tail, sy + tail * 0.45, sx, sy);
          tg.addColorStop(0, 'rgba(255, 255, 255, 0)');
          tg.addColorStop(1, i % 2 ? 'rgba(255, 255, 255, 0.85)' : 'rgba(29, 78, 216, 0.62)');
          ctx.strokeStyle = tg; ctx.lineWidth = i % 4 === 0 ? 3.8 : 2.0;
          ctx.beginPath(); ctx.moveTo(sx - tail * ep, sy + tail * 0.45 * ep); ctx.lineTo(sx, sy); ctx.stroke();
          ctx.restore();
          drawGeminiStar(ctx, sx, sy, 10 + (i % 5) * 6.5, { color: i % 3 === 0 ? '#FFFFFF' : (i % 3 === 1 ? '#1D4ED8' : '#FEF3C7'), glow: 16 });
        }
      });

      ctx.save();
      ctx.shadowColor = 'rgba(255, 255, 255, 0.95)'; ctx.shadowBlur = 24;
      drawKineticWord(ctx, 'THOUGH YOU ARE FREE', 960, 912, {
        size: 92, progress: clamp(p * 2.8, 0, 1),
        color: '#0A1430', boxBg: null, shadowColor: '#FFFFFF', shadowDx: 4, shadowDy: 4,
        font: '"Georgia", serif', tracking: 10,
      });
      ctx.restore();
      drawRegMarks(ctx, 1920, 1080, '#0A1430', 0.42);
      return;
    }

    // #50 (189.746 – 191.356s): V6 TRUE 4-PLANE PHYSICAL GLASS-BARRIER PARALLAX!
    // You literally feel the thick shattered glass separating her tearful palm from the floating 3D heart!
    const p = clamp((t - 189.746) / (191.356 - 189.746), 0, 1);
    const isTrappedIn = t >= 190.801;
    const camG = computeShotCam(t, 189.746, 191.356, {
      style: 'horizonRoll', zoomStart: 1.03, zoomEnd: 1.0, panX: -16, audio,
    });

    withParallax(ctx, camG, 0.42, () => {
      // V8 UPGRADE (#50): Deeper ominous Mode 15 crimson-cobalt vascular glass reflection!
      gl3d.renderTo(ctx, {
        t, mode: 15, bass: audio.bass, beat: audio.beat,
        intensity: 0.94, param1: 0.45 + p * 0.45, bg: '#05040C', accent: '#E60039', accent2: '#1D4ED8',
      });
    });

    // Plane 1 (Depth 0.92 — BEHIND THE GLASS): `maiden_glass_trapped` pressing her palm against the barrier!
    withParallax(ctx, camG, 0.92, () => {
      fx.drawIntegrated(ctx, art, 'maiden_glass_trapped', 960, 540, 1080, {
        anchor: 'center', t, useVectors: true,
        blueColor: '#3B82F6', darkColor: '#070612', creamColor: '#FAF6EE',
        codeInShadow: true, codeColor: '#60A5FA', codeAccent: '#FF1A4B',
        halftone: 0.28, bottomDissolve: 'none',
        rimColor: '#FF2E5B', rimAlpha: 0.22,
        misregColor: '#FF1A4B', misregX: -6, misregY: 3, misregAlpha: 0.65,
      });
    });

    // Plane 2 (Depth 1.25 — THE SHATTERED CRYSTAL GLASS PLANE): Diagonal specular reflections, cracks & dripping crimson arterial ink!
    withParallax(ctx, camG, 1.25, () => {
      drawArterialVascularTree(ctx, {
        roots: [
          { x: 925, y: 535, angle: -2.4, len: 130, width: 4.5 },
          { x: 925, y: 535, angle: -0.7, len: 145, width: 4.5 },
          { x: 925, y: 535, angle: 0.85, len: 120, width: 4.0 },
        ],
        grow: 0.75 + p * 0.25, t, audio, color: '#E60039', bright: '#FF3366', alpha: 0.62, maxDepth: 3,
      });
      drawCrimsonInkSplatter(ctx, { t, seed: 50, count: 14, dripFrac: 0.85, avoidCenterR: 280, alpha: 0.72 });
      ctx.save();
      const glassSheen = ctx.createLinearGradient(580, 0, 1520, 1080);
      glassSheen.addColorStop(0, 'rgba(125, 211, 252, 0.0)');
      glassSheen.addColorStop(0.32, 'rgba(255, 255, 255, 0.14)');
      glassSheen.addColorStop(0.42, 'rgba(255, 255, 255, 0.02)');
      glassSheen.addColorStop(0.68, 'rgba(255, 46, 91, 0.10)');
      glassSheen.addColorStop(1, 'rgba(125, 211, 252, 0.0)');
      ctx.fillStyle = glassSheen; ctx.fillRect(0, 0, 1920, 1080);

      const cxCrack = 925, cyCrack = 535;
      // V9 ELEVATION (#50 PRIORITY!): Frosted architectural glass window mullions + condensation droplets + crystalline edge frost + mirrored code reflection + living arterial tendrils!
      // Soft architectural dark prison-mullion glass bars spanning cleanly across the barrier
      ctx.fillStyle = 'rgba(5, 3, 10, 0.36)';
      ctx.fillRect(884, 0, 14, 1080);
      ctx.fillRect(0, 742, 1920, 10);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(898, 0); ctx.lineTo(898, 1080); ctx.moveTo(0, 742); ctx.lineTo(1920, 742); ctx.stroke();

      // Subtle ghostly reflected code mirror lines across the left frosted glass pane!
      ctx.save();
      ctx.fillStyle = 'rgba(147, 197, 253, 0.14)'; ctx.font = '600 13px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
      const refLines = ['// BARRIER_GLASS :: READ_ONLY', 'while (you.isFree()) { me.wait(); }', 'OPACITY :: 0.94 · CONDENSATION_ON', 'REFLECT :: 0x4C4F5645'];
      for (let rl = 0; rl < refLines.length; rl++) ctx.fillText(refLines[rl], 98, 224 + rl * 26);
      ctx.restore();

      // 38 Glass Condensation Droplets & Prism Ice Flecks clinging along the barrier pane!
      for (let dr = 0; dr < 38; dr++) {
        const dx = ((dr * 197) % 1760) + 80;
        const dy = ((dr * 131 + Math.floor(t * 14)) % 920) + 80;
        const drR = 2.2 + (dr % 4) * 1.4;
        ctx.fillStyle = dr % 3 === 0 ? 'rgba(255, 255, 255, 0.32)' : 'rgba(255, 46, 91, 0.24)';
        ctx.beginPath(); ctx.arc(dx, dy, drR, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.beginPath(); ctx.arc(dx - drR * 0.35, dy - drR * 0.35, drR * 0.32, 0, Math.PI * 2); ctx.fill();
      }

      const palmGlow = ctx.createRadialGradient(cxCrack + 140, cyCrack + 60, 8, cxCrack + 140, cyCrack + 60, 145);
      palmGlow.addColorStop(0, 'rgba(230, 0, 57, 0.36)');
      palmGlow.addColorStop(1, 'rgba(230, 0, 57, 0)');
      ctx.fillStyle = palmGlow;
      ctx.beginPath(); ctx.arc(cxCrack + 140, cyCrack + 60, 145, 0, Math.PI * 2); ctx.fill();

      const facets = [
        [[cxCrack, cyCrack], [cxCrack - 140, cyCrack - 190], [cxCrack + 65, cyCrack - 275]],
        [[cxCrack, cyCrack], [cxCrack + 160, cyCrack - 240], [cxCrack + 280, cyCrack - 30]],
        [[cxCrack, cyCrack], [cxCrack - 110, cyCrack + 175], [cxCrack + 185, cyCrack + 195]],
      ];
      for (const f of facets) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.beginPath(); ctx.moveTo(f[0][0], f[0][1]); ctx.lineTo(f[1][0], f[1][1]); ctx.lineTo(f[2][0], f[2][1]); ctx.closePath(); ctx.fill();
      }

      // V11 TAUT HEART-BINDING CRIMSON SILK SHACKLES (`赤い糸`) — Physically binds & cinches the 3D Heart itself (ZERO loose floating threads!)
      ctx.save();
      // Taut crimson tension tether pulling directly from the bound heart's constriction knot across the glass straight to her pressed fingers!
      ctx.strokeStyle = '#E60039'; ctx.lineWidth = 2.8; ctx.shadowColor = '#FF1A4B'; ctx.shadowBlur = 12;
      for (let f = -2; f <= 2; f++) {
        ctx.strokeStyle = f === 0 ? '#FF3366' : (f % 2 === 0 ? '#E60039' : '#990024');
        ctx.lineWidth = f === 0 ? 3.2 : 1.9;
        ctx.beginPath();
        ctx.moveTo(645, 515 + f * 18); // Right-flank constriction knot on the 3D heart!
        ctx.quadraticCurveTo(855, 555 + f * 32, 1085 + Math.abs(f) * 10, 578 + f * 24); // Anchored tightly to her fingers!
        ctx.stroke();
      }
      // Subtle downward shackle cords chaining the bound heart into the `I AM TRAPPED` bar!
      ctx.strokeStyle = 'rgba(230, 0, 57, 0.78)'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(430, 770); ctx.lineTo(640, 955); ctx.moveTo(565, 650); ctx.lineTo(860, 955); ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(255, 164, 185, 0.78)'; ctx.font = 'italic 700 14px "Georgia", serif'; ctx.textAlign = 'center';
      ctx.fillText('赤い糸 // HEART_BOUND', 785, 488);
      ctx.restore();

      const crackRays = [
        [[0, 0], [-140, -190], [-240, -420]],
        [[0, 0], [160, -240], [340, -490]],
        [[0, 0], [-110, 175], [-210, 380]],
        [[0, 0], [185, 195], [410, 440]],
        [[0, 0], [280, -30], [540, -110]],
        [[-140, -190], [65, -275]],
        [[160, -240], [280, -30]],
      ];
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)'; ctx.lineWidth = 2.0; ctx.shadowColor = '#7DD3FC'; ctx.shadowBlur = 12;
      for (const seg of crackRays) {
        ctx.beginPath();
        for (let i = 0; i < seg.length; i++) {
          const px = cxCrack + seg[i][0], py = cyCrack + seg[i][1];
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(255, 46, 91, 0.45)'; ctx.lineWidth = 1.4; ctx.shadowBlur = 0;
      for (const seg of crackRays) {
        ctx.beginPath();
        for (let i = 0; i < seg.length; i++) {
          const px = cxCrack + seg[i][0] + 4, py = cyCrack + seg[i][1] + 2;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();
    });

    // Plane 3 (Depth 1.68 — OUTSIDE THE GLASS!): Luminous 3D Sculpted Heart + Orbiting Mathematical Tangent Rings + Live EKG Bridge!
    withParallax(ctx, camG, 1.68, () => {
      draw3DAstrolabe(ctx, { cx: 430, cy: 500, radius: 330, t: t * 0.9, color: '#FF2E5B', accent: '#7DD3FC', rings: 3, alpha: 0.58 });
      drawOpticalPrismCausticRing(ctx, 430, 500, 295, { t: t * 0.9, dispersion: 1.15, beat: kick, alpha: 0.72 });
      draw3DHeartManifold(ctx, {
        cx: 430, cy: 500, scale: 20.5 + kick * 1.4, t: t * 0.85, progress: 1,
        color: '#60A5FA', accent: '#FF2E5B', cream: '#FAF6EE', alpha: 0.98,
      });
      // V11 3D-WRAPPED CRIMSON SILK BINDING CORDS CINCHING DIRECTLY AROUND THE 3D HEART (`cx=430, cy=500`)!
      ctx.save();
      const hx = 430, hy = 500;
      // Back-side darker depth wrap strands hugging behind the heart contour
      ctx.strokeStyle = 'rgba(130, 0, 32, 0.72)'; ctx.lineWidth = 2.6;
      const backBands = [
        [hx - 238, hy - 70, hx, hy - 140, hx + 238, hy - 65],
        [hx - 225, hy + 45, hx, hy - 25, hx + 225, hy + 30],
        [hx - 145, hy + 165, hx, hy + 115, hx + 145, hy + 155],
      ];
      for (const b of backBands) {
        ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.quadraticCurveTo(b[2], b[3], b[4], b[5]); ctx.stroke();
      }
      // Front-crossing taut luminous crimson silk shackles crisscrossing & cinching tight across the heart lobes!
      ctx.shadowColor = '#FF1A4B'; ctx.shadowBlur = 14;
      const frontCords = [
        { x0: hx - 235, y0: hy - 90,  cx1: hx - 20, cy1: hy - 25,  x1: hx + 225, y1: hy + 45,  w: 3.6, col: '#FF1A4B' },
        { x0: hx - 220, y0: hy + 30,  cx1: hx + 10, cy1: hy - 65,  x1: hx + 235, y1: hy - 95,  w: 3.4, col: '#E60039' },
        { x0: hx - 195, y0: hy - 155, cx1: hx + 18, cy1: hy + 68,  x1: hx + 165, y1: hy + 145, w: 3.0, col: '#FF3366' },
        { x0: hx + 195, y0: hy - 150, cx1: hx - 12, cy1: hy + 72,  x1: hx - 158, y1: hy + 150, w: 3.0, col: '#E60039' },
        { x0: hx - 210, y0: hy + 80,  cx1: hx,      cy1: hy + 135, x1: hx + 210, y1: hy + 75,  w: 3.2, col: '#FF1A4B' },
        { x0: hx - 125, y0: hy + 195, cx1: hx + 10, cy1: hy + 215, x1: hx + 125, y1: hy + 190, w: 2.6, col: '#FF4D79' },
      ];
      for (const c of frontCords) {
        ctx.strokeStyle = c.col; ctx.lineWidth = c.w;
        ctx.beginPath(); ctx.moveTo(c.x0, c.y0); ctx.quadraticCurveTo(c.cx1, c.cy1, c.x1, c.y1); ctx.stroke();
        // Fine glossy silk specular highlight along top edge of taut cord
        ctx.strokeStyle = 'rgba(255, 228, 236, 0.45)'; ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.moveTo(c.x0, c.y0 - 1.5); ctx.quadraticCurveTo(c.cx1, c.cy1 - 1.5, c.x1, c.y1 - 1.5); ctx.stroke();
      }
      // Tightly cinched crimson bow-knot anchor on the right flank of the heart (where the threads pull toward her fingers!)
      ctx.fillStyle = '#FF1A4B'; ctx.strokeStyle = '#FFF5F7'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(hx + 215, hy + 15, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(hx + 225, hy + 4, 18, 7, -0.55, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(hx + 225, hy + 28, 18, 7, 0.55, 0, Math.PI * 2); ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.restore();
      // Heart equation floated cleanly ABOVE the 3D Heart (y=154) and EKG cleanly BELOW (y=865) — ZERO overlap!
      drawMathHeartEquation(ctx, 430, 154, 28, '#FAF6EE', '#FF2E5B');
      drawCardiacEKGBlade(ctx, { x: 96, y: 865, w: 620, h: 60, t, audio, flatline: 0, color: '#FF1A4B', hot: '#FAF6EE', alpha: 0.90 });
    });

    drawKineticWord(ctx, isTrappedIn ? 'TRAPPED IN' : 'I AM TRAPPED', 960, 965, {
      size: 68, progress: clamp((t - (isTrappedIn ? 190.801 : 189.746)) * 4.5, 0, 1),
      color: '#FAF6EE', boxBg: 'rgba(8, 4, 14, 0.82)', shadowColor: '#FF1A4B', shadowDx: 10, shadowDy: 10,
      font: '"Georgia", serif', tracking: 12,
    });
    drawRegMarks(ctx, 1920, 1080, '#FDA4AF', 0.42);
    drawImpactFlash(ctx, (1 - smoothstep(189.746, 189.92, t)) * 0.65, '#FFFFFF');
    return;
  }

  // ---- #51 TRAPPED IN CRIMSON LOVE (191.356 – 198.200s): V7 TOTAL VISCERAL REBUILD! ----
  // Replaces passive fairy-dust dissolve completely with our 100/10 4-Ink Overhead Masterpiece `maiden_crimson_cage_finale`
  // kneeling on shattered mirror shards bound in crimson arterial threads inside a 3D Raymarched Graphic Obsidian Cathedral!
  if (t < 198.200) {
    const p = clamp((t - 191.356) / (198.200 - 191.356), 0, 1);
    const camF1 = computeShotCam(t, 191.356, 198.200, {
      style: 'glideIn', zoomStart: 1.0, zoomEnd: 1.055, entryZoom: 0.03,
      beatPunch: 0.002, audio,
    });

    // Layer 0 (Depth 0.36): TRUE 72-Step Pure-Code GLSL 3D Raymarched Non-Euclidean Obsidian-Crimson Cathedral!
    withParallax(ctx, camF1, 0.36, () => {
      gl3d.renderTo(ctx, {
        t, mode: 16, bass: audio.bass, beat: audio.beat,
        intensity: 1.12, param1: 0.35 + p * 0.45,
        bg: '#05030A', accent: '#E60039', accent2: '#2563EB',
      });
    });

    // Layer 1 (Depth 0.84): V8 ENRICHED CATHEDRAL UPPER VAULT — Broken Astronomical Clockwork Halo + Floating Reflected-Code Mirror Slabs + Ribcage + Vascular Tree!
    withParallax(ctx, camF1, 0.84, () => {
      drawClockworkGears3D(ctx, { cx: 960, cy: 420, t: t * 0.85, color: '#E60039', accent: '#3B82F6', alpha: 0.52 });
      draw3DAstrolabe(ctx, {
        cx: 960, cy: 540, radius: 545, t: -t * 0.55,
        color: '#E60039', accent: '#3B82F6', rings: 4, explode: 0.18 + p * 0.25, alpha: 0.62,
      });
      // 4 Floating 3D Perspective Shattered Mirror Slabs cleanly framing the upper/mid Cathedral Vault (ZERO foreground shard text collision!)
      const mirrorSlabs = [
        { x: 108,  y: 175, w: 345, h: 122, sk: 26,  col: '#E60039', code: ['// LOCK_HEART_STATE()', 'while (you.isFree()) {', '  me.bleed(0x4C4F5645);', '}'] },
        { x: 1465, y: 185, w: 345, h: 122, sk: -26, col: '#3B82F6', code: ['// CATHEDRAL_VAULT_07', 'const cage = new Love();', 'cage.seal(me); // TRUE', 'ERR: ESCAPE_DENIED'] },
        { x: 84,   y: 472, w: 295, h: 106, sk: -20, col: '#FF3366', code: ['PULSE // 130.0 BPM', 'SHARDS :: 22 ACTIVE', 'MEM :: 0x0831_LOCK'] },
        { x: 1545, y: 472, w: 295, h: 106, sk: 20,  col: '#38BDF8', code: ['EXECUTION // ARMED', 'ORBIT :: COLLAPSED', 'RETURN :: NULL'] },
      ];
      // V11 FINAL POLISH (#51): Subtle Gothic Stained-Glass Rose Halo behind her crown + glass bevels on floating slabs + glowing mirror embers!
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 77, 121, 0.34)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(960, 310, 178, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.24)'; ctx.setLineDash([8, 8]);
      ctx.beginPath(); ctx.arc(960, 310, 212, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      for (const s of mirrorSlabs) {
        const dy = Math.sin(t * 1.4 + s.x) * 8;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y + dy); ctx.lineTo(s.x + s.w, s.y + s.sk + dy);
        ctx.lineTo(s.x + s.w - 18, s.y + s.h + s.sk + dy); ctx.lineTo(s.x - 18, s.y + s.h + dy);
        ctx.closePath();
        ctx.fillStyle = 'rgba(10, 4, 16, 0.84)'; ctx.fill();
        ctx.strokeStyle = s.col; ctx.lineWidth = 2.0; ctx.stroke();
        // Crisp glass specular diagonal highlight glint inside each floating slab!
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(s.x + 28, s.y + dy + 4); ctx.lineTo(s.x + 92, s.y + dy + s.h - 6); ctx.stroke();
        ctx.fillStyle = s.col; ctx.fillRect(s.x, s.y + dy, 6, s.h);
        ctx.font = '700 13px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
        for (let l = 0; l < s.code.length; l++) {
          ctx.fillStyle = l === 0 ? s.col : 'rgba(244, 242, 235, 0.80)';
          ctx.fillText(s.code[l], s.x + 18, s.y + dy + 24 + l * 22);
        }
      }
      ctx.restore();
      drawAnatomicalHeartRibcage(ctx, {
        cx: 960, cy: 525, scale: 410, t, audio,
        openFrac: 0.42 + p * 0.35, exciseFrac: 0.22 + p * 0.35,
        boneColor: '#93C5FD', crimson: '#E60039', cobalt: '#2563EB', alpha: 0.48,
      });
      // Recursive Murray's-Law crimson blood vessels radiating outward from her fractured chest across the dark void!
      drawArterialVascularTree(ctx, {
        roots: [
          { x: 0,    y: 120,  angle: 0.32,  len: 175, width: 7.2 },
          { x: 1920, y: 140,  angle: 2.82,  len: 175, width: 7.2 },
          { x: 0,    y: 940,  angle: -0.36, len: 185, width: 7.5 },
          { x: 1920, y: 920,  angle: -2.76, len: 185, width: 7.5 },
          { x: 960,  y: 520,  angle: -0.45, len: 160, width: 5.2 },
          { x: 960,  y: 520,  angle: -2.68, len: 160, width: 5.2 },
        ],
        grow: 0.45 + p * 0.55, t, audio, color: '#E60039', bright: '#FF3366', alpha: 0.84, maxDepth: 4,
      });
    });

    // Layer 2 (Depth 1.24): Approved 4-Ink Risograph Overhead Masterpiece `maiden_crimson_cage_finale` (100% vivid crimson ink!)
    withParallax(ctx, camF1, 1.24, () => {
      // Subtle pulsing crimson heartbeat aura radiating directly behind her fractured crystal chest fissure!
      const hPulse = 0.55 + 0.45 * Math.min(1, audio.perc * 1.1 + kick);
      const hg = ctx.createRadialGradient(990, 505, 8, 990, 505, 290);
      hg.addColorStop(0, `rgba(230, 0, 57, ${(0.58 * hPulse).toFixed(3)})`);
      hg.addColorStop(0.45, `rgba(230, 0, 57, ${(0.18 * hPulse).toFixed(3)})`);
      hg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = hg;
      ctx.beginPath(); ctx.arc(990, 505, 290, 0, Math.PI * 2); ctx.fill();

      fx.drawIntegrated(ctx, art, 'maiden_crimson_cage_finale', 960, 540, 1080, {
        anchor: 'center', t, useVectors: true,
        blueColor: '#1D4ED8', darkColor: '#07080F', creamColor: '#F4F2EB', crimsonColor: '#E60039',
        codeInShadow: false,
        halftone: 0.20, bottomDissolve: 'none',
        sliceBands: p > 0.76 ? 22 : 0, sliceAmp: p > 0.76 ? (p - 0.76) * 28 : 0,
        rimColor: '#E60039', rimAlpha: 0.14,
        misregColor: '#FF1A4B', misregX: 4 + kick * 5, misregY: -2, misregAlpha: 0.42,
      });
    });

    // Layer 3 (Depth 1.56): Taut 2.5D Barbed-Code Snare + Volumetric Stained-Glass Cathedral Light Shafts + Floating Cobalt Mirror Dust + Crimson Ink!
    withParallax(ctx, camF1, 1.56, () => {
      // Diagonal stained-glass light beams slicing softly downward from upper cathedral rose window!
      ctx.save();
      for (let sh = -2; sh <= 2; sh++) {
        const bx = 960 + sh * 310;
        const sg = ctx.createLinearGradient(bx, 0, bx + sh * 140, 1080);
        sg.addColorStop(0, sh % 2 === 0 ? 'rgba(230, 0, 57, 0.14)' : 'rgba(59, 130, 246, 0.14)');
        sg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.moveTo(bx - 42, 0); ctx.lineTo(bx + 42, 0); ctx.lineTo(bx + sh * 140 + 135, 1080); ctx.lineTo(bx + sh * 140 - 135, 1080); ctx.closePath();
        ctx.fill();
      }
      // 36 Floating Cobalt & Ivory Mirror Dust Motes catching the cathedral light!
      for (let d = 0; d < 36; d++) {
        const dx = ((d * 211 + t * 18) % 1920);
        const dy = ((d * 139 - t * 24) % 1080 + 1080) % 1080;
        ctx.fillStyle = d % 3 === 0 ? '#FFFFFF' : (d % 2 === 0 ? '#38BDF8' : '#FF3366');
        ctx.globalAlpha = 0.25 + 0.45 * Math.abs(Math.sin(t * 3.2 + d));
        ctx.fillRect(dx, dy, d % 4 === 0 ? 4 : 2.2, d % 4 === 0 ? 4 : 2.2);
      }
      ctx.restore();
      drawBarbedCodeCage(ctx, { t, audio, tension: 0.65 + p * 0.35, color: '#E60039', accent: '#F4F2EB', alpha: 0.80 });
      drawCrimsonInkSplatter(ctx, { t, seed: 51, count: 16, dripFrac: 0.55 + p * 0.45, avoidCenterR: 365, alpha: 0.78 });
    });

    // Screen-Safe Overlays: Live 130 BPM Cardiac EKG Polygraph + Monumental `LO-O-OVE` + Code Snare Telemetry!
    drawCardiacEKGBlade(ctx, {
      x: 74, y: 985, w: 620, h: 72, t, audio, flatline: 0.0,
      color: '#FF1A4B', hot: '#FFF5F7', alpha: 0.90,
    });
    if (t < 196.4) {
      const la = smoothstep(191.356, 191.85, t) * (1 - smoothstep(194.8, 196.4, t));
      drawKineticWord(ctx, 'LO-O-OVE', 960, 108, {
        size: 86, color: '#FAF6EE', shadowColor: '#E60039', shadowDx: 8, shadowDy: 8,
        font: '"Georgia", serif', tracking: 24, alpha: la,
      });
    }
    ctx.save();
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(253, 164, 175, 0.84)';
    ctx.font = '700 15px "Cascadia Mono", monospace';
    ctx.fillText('LOCKED // TRAPPED_IN_LOVE · HEART_FISSURE_CRITICAL', 1848, 974);
    ctx.fillStyle = 'rgba(147, 197, 253, 0.74)';
    ctx.fillText('while (you.isFree()) { me.bleed(0x4C4F5645); }', 1848, 1002);
    ctx.restore();
    drawRegMarks(ctx, 1920, 1080, '#FF2E5B', 0.42);
    return;
  }

  // ---- #52 ANATOMICAL SELF-EXECUTION / SURGICAL UNCOMPILING (198.200 – 205.811s): V7 TOTAL VISCERAL REBUILD! ----
  // Brand-new 4-Ink Close-Up Masterpiece `maiden_hollow_heart_cut` crying vivid crimson tears, reaching left into shattered glass,
  // progressively dissected by 22-cell Voronoi broken-mirror refraction, surgical 2.5D ribcage, laser-redaction blades & dying EKG!
  if (t < 205.811) {
    const p = clamp((t - 198.200) / (205.811 - 198.200), 0, 1);
    const fractureP = smoothstep(0.44, 0.96, p);
    const flatlineP = smoothstep(0.52, 0.98, p);
    const camF2 = computeShotCam(t, 198.200, 205.811, {
      style: 'horizonRoll', zoomStart: 1.0, zoomEnd: 1.06, entryZoom: 0.035,
      beatPunch: 0.002, audio,
    });

    // Layer 0 (Depth 0.36): WebGL2 Mode 15 Viscous Domain-Warped Crimson Arterial Ink Fluid!
    withParallax(ctx, camF2, 0.36, () => {
      gl3d.renderTo(ctx, {
        t, mode: 15, bass: audio.bass, beat: audio.beat,
        intensity: 1.22, param1: p,
        bg: '#050207', accent: '#E60039', accent2: '#1D4ED8',
      });
    });

    // Layer 1 (Depth 0.84): Splayed 2.5D Surgical Anatomical Ribcage & Beating Heart + Creeping Border Vascular Trees!
    withParallax(ctx, camF2, 0.84, () => {
      drawAnatomicalHeartRibcage(ctx, {
        cx: 540, cy: 520, scale: 365, t, audio,
        openFrac: 0.35 + p * 0.65, exciseFrac: 0.35 + p * 0.65,
        boneColor: '#F4F2EB', crimson: '#E60039', cobalt: '#3B82F6', alpha: 0.72,
      });
      drawArterialVascularTree(ctx, {
        roots: [
          { x: 0,    y: 260,  angle: 0.12,  len: 195, width: 8.0 },
          { x: 0,    y: 780,  angle: -0.25, len: 185, width: 7.5 },
          { x: 1920, y: 180,  angle: 2.95,  len: 170, width: 6.8 },
          { x: 1920, y: 880,  angle: -2.85, len: 170, width: 6.8 },
        ],
        grow: 0.55 + p * 0.45, t, audio, color: '#E60039', bright: '#FF3366', alpha: 0.88, maxDepth: 4,
      });
    });

    // Layer 2 (Depth 1.24): V9 PROCEDURAL ARTWORK POST-PROCESSING on `maiden_hollow_heart_cut`!
    // Selective ruby-glass luminance bloom on crimson tears & heart + animated code watermark inside cobalt hair + refined manga screentone + prism Voronoi bevels!
    withParallax(ctx, camF2, 1.24, () => {
      // Selective ruby-glass halo behind her bleeding crystal heart & crimson tear tracks!
      const rubyHeart = ctx.createRadialGradient(1170, 740, 12, 1170, 740, 220);
      rubyHeart.addColorStop(0, 'rgba(230, 0, 57, 0.55)');
      rubyHeart.addColorStop(0.5, 'rgba(255, 26, 75, 0.16)');
      rubyHeart.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = rubyHeart; ctx.beginPath(); ctx.arc(1170, 740, 220, 0, Math.PI * 2); ctx.fill();

      if (fractureP < 0.35) {
        fx.drawIntegrated(ctx, art, 'maiden_hollow_heart_cut', 960, 540, 1080, {
          anchor: 'center', t, useVectors: true,
          blueColor: '#1D4ED8', darkColor: '#07080F', creamColor: '#F4F2EB', crimsonColor: '#E60039',
          codeInShadow: true, codeColor: '#38BDF8', codeAccent: '#FF3366',
          halftone: 0.34, bottomDissolve: 'none',
          sliceBands: 20, sliceAmp: p * 12,
          rimColor: '#FF2E5B', rimAlpha: 0.24,
          misregColor: '#38BDF8', misregX: 6 + p * 8, misregY: -3, misregAlpha: 0.62,
        });
        // Fine glowing 4K vector laser rim tracing her cobalt silhouette & reaching hand!
        fx.drawVectorLaserContour(ctx, art, 'maiden_hollow_heart_cut', 960, 540, 1080, {
          anchor: 'center', t: t * 1.6, progress: 1, color: '#7DD3FC', lineWidth: 1.5, alpha: 0.42, layer: 'blue',
        });
      } else {
        // Stage 2 Dissection: 22 refracting Voronoi mirror shards with prism bevels + glowing vector crack halos!
        drawVoronoiMirrorPortrait(ctx, art, 'maiden_hollow_heart_cut', 960, 540, 1080, {
          t, shatter: (fractureP - 0.35) * 0.92, seed: 52,
          blueColor: '#1D4ED8', darkColor: '#07080F', creamColor: '#F4F2EB', crimsonColor: '#E60039',
          bevelColor: '#FFFFFF', refractColor: '#38BDF8', alpha: 0.98,
        });
        // Floating prism glass-dust sparkles drifting off the fractured mirror edges!
        ctx.save();
        for (let g = 0; g < 32; g++) {
          const gx = ((g * 193 + t * 95) % 1840) + 40;
          const gy = ((g * 113 - t * 48) % 940 + 940) % 940 + 70;
          drawGeminiStar(ctx, gx, gy, 4 + (g % 3) * 3.5, { color: g % 2 === 0 ? '#FFFFFF' : '#FF3366', glow: 10, alpha: 0.68 });
        }
        ctx.restore();
      }
    });

    // Screen-Safe Surgical Crimson Laser-Redaction Blades (100% BELOW top-left tragic elegy — ZERO text collision!)
    {
      const cuts = [
        { y: 372, t0: 199.4, txt: '// free(memory);       [EXCISED]' },
        { y: 564, t0: 201.2, txt: '// delete heart_ptr;   [SEVERED]' },
        { y: 758, t0: 203.0, txt: '// world.execute(me);  [SIGKILL 0x09]' },
      ];
      ctx.save();
      for (const c of cuts) {
        const ca = smoothstep(c.t0, c.t0 + 0.45, t);
        if (ca <= 0.01) continue;
        const wCut = easeOutCubic(ca) * 1920;
        ctx.fillStyle = 'rgba(230, 0, 57, 0.85)';
        ctx.shadowColor = '#FF1A4B'; ctx.shadowBlur = 18;
        ctx.fillRect(0, c.y, wCut, 3.0);
        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(10, 3, 9, 0.88)';
        ctx.fillRect(72, c.y - 28, 430, 26);
        ctx.fillStyle = '#FFF5F7';
        ctx.font = '700 14px "Cascadia Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText(c.txt, 82, c.y - 10);
      }
      ctx.restore();
    }

    // Layer 3 (Depth 1.56): Graphic Crimson Ink Splatters & Razor Barbed Wires!
    withParallax(ctx, camF2, 1.56, () => {
      drawCrimsonInkSplatter(ctx, { t, seed: 52, count: 20, dripFrac: 0.72 + p * 0.4, avoidCenterR: 310, alpha: 0.85 });
      drawBarbedCodeCage(ctx, { t, audio, tension: 0.82 + p * 0.18, color: '#E60039', accent: '#FFF5F7', alpha: 0.72 });
    });

    // Screen-Safe Left Tragic Elegy & Dying Cardiac EKG Plunging from 130 BPM -> 000 BPM ASYSTOLE [SIGKILL]!
    ctx.save();
    ctx.textAlign = 'left';
    const epilLines = [
      { t0: 198.6, txt: 'Though you are free,', serif: true },
      { t0: 200.4, txt: 'I remain trapped inside your cage.', serif: true },
      { t0: 202.2, txt: '// world.execute(me);  →  SIGKILL', serif: false },
    ];
    for (let i = 0; i < epilLines.length; i++) {
      const el = epilLines[i];
      const ea = smoothstep(el.t0, el.t0 + 0.7, t);
      if (ea <= 0.01) continue;
      ctx.globalAlpha = ea * (el.serif ? 0.96 : 0.88);
      ctx.fillStyle = 'rgba(7, 3, 10, 0.74)';
      ctx.fillRect(72, 110 + i * 48 - 28, 560, 38);
      ctx.fillStyle = el.serif ? '#FAF6EE' : '#FF2E5B';
      ctx.font = el.serif ? 'italic 700 28px "Georgia", serif' : '700 18px "Cascadia Mono", monospace';
      ctx.fillText(el.txt, 86, 110 + i * 48);
    }
    ctx.restore();

    drawCardiacEKGBlade(ctx, {
      x: 74, y: 970, w: 1772, h: 92, t, audio, flatline: flatlineP,
      color: '#FF1A4B', hot: '#FFF5F7', alpha: 0.95,
    });
    drawRegMarks(ctx, 1920, 1080, '#FF1A4B', 0.45);
    return;
  }

  // ---- #53 FINAL GUILLOTINE EXECUTION — HORIZONTAL SCALPEL SEVERANCE & PHOSPHOR IMPLOSION (205.811 – 208.15s) ----
  if (t < 208.15) {
    const cp = clamp((t - 205.811) / (208.15 - 205.811), 0, 1);
    const slashFlash = Math.exp(-Math.max(0, t - 205.811) * 14.0);
    gl3d.renderTo(ctx, {
      t, mode: 15, bass: 0.25, beat: 0.25, intensity: 1.05 * (1 - cp * 0.45), param1: 1.0 + cp,
      bg: '#040207', accent: '#E60039', accent2: '#1D4ED8',
    });

    // Shattered Anatomical Heart & Ribcage being cleaved cleanly in two along y = 540!
    const splitY = easeOutCubic(cp) * 155;
    for (const half of [-1, 1]) {
      ctx.save();
      ctx.beginPath();
      if (half < 0) ctx.rect(0, 0, 1920, 540);
      else ctx.rect(0, 540, 1920, 540);
      ctx.clip();
      ctx.translate(half * easeOutCubic(cp) * 32, half * splitY);
      drawAnatomicalHeartRibcage(ctx, {
        cx: 960, cy: 540, scale: 340 * (1 - cp * 0.25), t, audio,
        openFrac: 0.95, exciseFrac: 1.0, boneColor: '#F4F2EB', crimson: '#E60039', cobalt: '#3B82F6',
        alpha: 0.85 * (1 - cp * 0.55),
      });
      drawCrimsonInkSplatter(ctx, { t, seed: 53 + half, count: 16, dripFrac: 0.95, avoidCenterR: 120, alpha: 0.82 * (1 - cp * 0.5) });
      ctx.restore();
    }

    // Cinema anamorphic letterbox closing tight onto the severed crimson scalpel horizon + precision surgical ruler etchings!
    const barH = 148 + cp * 368;
    ctx.fillStyle = '#030206';
    ctx.fillRect(0, 0, 1920, barH);
    ctx.fillRect(0, 1080 - barH, 1920, barH);
    ctx.save();
    ctx.strokeStyle = 'rgba(230, 0, 57, 0.52)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(0, barH); ctx.lineTo(1920, barH); ctx.moveTo(0, 1080 - barH); ctx.lineTo(1920, 1080 - barH); ctx.stroke();
    for (let x = 96; x <= 1824; x += 24) {
      const maj = x % 120 === 0;
      ctx.strokeStyle = maj ? 'rgba(255, 245, 247, 0.55)' : 'rgba(230, 0, 57, 0.35)';
      ctx.beginPath();
      ctx.moveTo(x, barH); ctx.lineTo(x, barH - (maj ? 14 : 6));
      ctx.moveTo(x, 1080 - barH); ctx.lineTo(x, 1080 - barH + (maj ? 14 : 6));
      ctx.stroke();
    }
    ctx.restore();

    // Blinding Razor-Sharp Horizontal Guillotine / Scalpel Severance Beam + Horizontal Metallic Sparks + Real FLAC PCM Dying Flatline!
    ctx.save();
    const beam = ctx.createLinearGradient(0, 540, 1920, 540);
    beam.addColorStop(0, 'rgba(230, 0, 57, 0)');
    beam.addColorStop(0.16, 'rgba(230, 0, 57, 0.88)');
    beam.addColorStop(0.5, 'rgba(255, 255, 255, 1.0)');
    beam.addColorStop(0.84, 'rgba(230, 0, 57, 0.88)');
    beam.addColorStop(1, 'rgba(230, 0, 57, 0)');
    ctx.fillStyle = beam;
    ctx.fillRect(0, 533 - slashFlash * 12, 1920, 14 + slashFlash * 24);
    // Thin blinding anamorphic flare streak + 32 horizontal crimson-white scalpel sparks spraying outward!
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.fillRect(0, 539, 1920, 2);
    for (let sp = 0; sp < 32; sp++) {
      const dir = sp % 2 === 0 ? 1 : -1;
      const dist = ((cp * 980 + sp * 67) % 880);
      const sx = 960 + dir * dist;
      const sy = 540 + (Math.sin(sp * 7.3) * (12 + cp * 58));
      ctx.fillStyle = sp % 3 === 0 ? '#FFFFFF' : (sp % 2 === 0 ? '#FF3366' : '#38BDF8');
      ctx.globalAlpha = clamp(1 - dist / 880, 0, 1) * 0.88;
      ctx.fillRect(sx, sy, 14 + (sp % 4) * 8, 2.2);
    }
    ctx.globalAlpha = 1;

    // Real audio-driven cardiac flatline collapsing to razor 0 Hz!
    drawRealPCMOscilloscope(ctx, audio, {
      x: 160, y: 540, w: 1600, amp: 85 * (1 - cp * 0.92), t,
      color: '#FF1A4B', accent: '#FFFFFF', showChroma: false, showGrid: false, alpha: 0.88 * (1 - cp * 0.45),
    });

    drawGeminiStar(ctx, 960, 540, 44 * (1 - cp * 0.42), { color: '#FFFFFF', glow: 42, alpha: smoothstep(0.28, 0.85, cp) });

    const textA = 1 - smoothstep(206.95, 208.0, t);
    drawKineticWord(ctx, 'EXECUTION', 952, 540, {
      size: 132, color: '#E60039', boxBg: null, shadowColor: null, tracking: 24, font: '"Georgia", serif', alpha: textA * 0.65,
    });
    drawKineticWord(ctx, 'EXECUTION', 968, 540, {
      size: 132, color: '#38BDF8', boxBg: null, shadowColor: null, tracking: 24, font: '"Georgia", serif', alpha: textA * 0.55,
    });
    drawKineticWord(ctx, 'EXECUTION', 960, 540, {
      size: 132, progress: clamp((t - 205.811) / 0.30, 0, 1),
      color: '#FAF6EE', boxBg: null, shadowColor: '#E60039', tracking: 24,
      font: '"Georgia", serif', alpha: textA,
    });
    ctx.fillStyle = 'rgba(253, 164, 175, 0.82)'; ctx.font = '700 18px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText('STAR-ENGINE // PROCESS_TERMINATED (SIGKILL)  ·  HEART_EXCISED  ·  000 BPM', 960, 745);
    ctx.restore();
    drawImpactFlash(ctx, slashFlash * 0.75, '#FF1A4B');
    return;
  }

  // ---- #54 V10 TRUE 3-STATE VINTAGE CRT BROADCAST SIGNAL-INTERFERENCE CREDITS (208.15 – 211.917s) ----
  // Breaks single-note monochrome red completely! Cycles authentically across 3 DISTINCT old-TV signal states:
  //   State A (BLUE_HOLOGRAM_SYNC): Electric sapphire hologram flash + bright cyan blueprint grid
  //   State B (DUAL_PHASE_DESYNC):  Vintage CRT horizontal-hold loss, blue/red RGB phosphor split, static snow bands & ghost heart
  //   State C (CRIMSON_MEMORY):     Deep garnet arterial glow + ruby heart + faint cobalt edge static
  const a = smoothstep(208.15, 208.55, t) * (1 - smoothstep(211.25, 211.90, t));
  const dtC = t - 208.15;
  // Expressive non-periodic 3-state broadcast schedule (Blue Hologram -> Dual-Red/Blue Signal Loss Tear -> Crimson Memory + rapid micro-flickers!)
  const blueWindow = Math.exp(-Math.pow((dtC - 0.70) / 0.36, 2)) + 0.72 * Math.exp(-Math.pow((dtC - 2.95) / 0.24, 2));
  const tearWindow = Math.exp(-Math.pow((dtC - 1.45) / 0.30, 2)) + 0.65 * Math.exp(-Math.pow((dtC - 0.34) / 0.11, 2)) + 0.55 * Math.exp(-Math.pow((dtC - 2.68) / 0.12, 2));
  const crimsonWindow = Math.exp(-Math.pow((dtC - 2.28) / 0.42, 2));
  const microFlicker = 0.5 + 0.5 * Math.sin(dtC * 31.7) * Math.cos(dtC * 19.3);

  const blueMix = clamp(blueWindow - crimsonWindow * 0.85, 0, 1);
  const glitchBurst = clamp(tearWindow + microFlicker * 0.22, 0, 1);
  const isCrimsonState = crimsonWindow > 0.42 && tearWindow < 0.35;
  const isDualTearState = tearWindow > 0.42;
  const isBlueState = !isCrimsonState && !isDualTearState && blueMix > 0.42;

  gl3d.renderTo(ctx, {
    t, mode: isBlueState ? 1 : (isDualTearState ? 15 : 15), bass: 0.08 + glitchBurst * 0.18, beat: 0.06 + glitchBurst * 0.48,
    intensity: (isCrimsonState ? 0.82 : (isBlueState ? 0.74 : 0.68)) * a,
    param1: isDualTearState ? 0.82 : (isCrimsonState ? 0.68 : 0.24),
    bg: isBlueState ? '#030A1E' : (isCrimsonState ? '#120208' : '#060410'),
    accent: isBlueState ? '#2563EB' : '#E60039',
    accent2: isBlueState ? '#7DD3FC' : (isDualTearState ? '#38BDF8' : '#FF3366'),
  });
  if (a > 0.005) {
    // State-adaptive atmospheric vignette: Electric Sapphire (Blue) / Split Purple-Black (Dual Tear) / Deep Garnet-Ruby (Crimson)!
    ctx.save();
    const vig = ctx.createRadialGradient(960, 540, 110, 960, 540, 1080);
    vig.addColorStop(0, isCrimsonState ? 'rgba(26, 3, 12, 0.72)' : (isBlueState ? 'rgba(4, 14, 42, 0.74)' : 'rgba(6, 5, 16, 0.78)'));
    vig.addColorStop(0.55, isCrimsonState ? 'rgba(62, 6, 22, 0.44)' : (isBlueState ? 'rgba(12, 36, 98, 0.44)' : 'rgba(14, 12, 34, 0.54)'));
    vig.addColorStop(1, isCrimsonState ? 'rgba(110, 8, 34, 0.32)' : (isBlueState ? 'rgba(22, 74, 178, 0.30)' : 'rgba(42, 6, 28, 0.38)'));
    ctx.fillStyle = vig; ctx.fillRect(0, 0, 1920, 1080);

    // State-reactive background matrix grid (Bright Cobalt on Blue State, Dual Split on Tear, Subtle Ruby-Cobalt on Crimson!)
    ctx.strokeStyle = isCrimsonState
      ? `rgba(255, 77, 121, ${(0.12 * a).toFixed(3)})`
      : `rgba(56, 189, 248, ${((0.10 + blueMix * 0.20) * a).toFixed(3)})`;
    ctx.lineWidth = isBlueState ? 1.3 : 1.0;
    for (let gx = 96; gx < 1920; gx += 96) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, 1080); ctx.stroke(); }
    for (let gy = 96; gy < 1080; gy += 96) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(1920, gy); ctx.stroke(); }

    // Dual-Polarity Loose Silk Threads (Crimson glows brighter in Crimson state, Cobalt glows brighter in Blue state!)
    ctx.strokeStyle = `rgba(230, 0, 57, ${((isCrimsonState ? 0.78 : 0.40) * a).toFixed(3)})`; ctx.lineWidth = isCrimsonState ? 2.4 : 1.6;
    ctx.beginPath(); ctx.moveTo(0, 140); ctx.quadraticCurveTo(220, 210 + Math.sin(t) * 14, 460, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 920); ctx.quadraticCurveTo(240, 860 - Math.cos(t) * 12, 480, 1080); ctx.stroke();
    ctx.strokeStyle = `rgba(56, 189, 248, ${((isBlueState ? 0.78 : 0.34) * a).toFixed(3)})`; ctx.lineWidth = isBlueState ? 2.4 : 1.6;
    ctx.beginPath(); ctx.moveTo(1920, 160); ctx.quadraticCurveTo(1690, 230 - Math.sin(t) * 14, 1480, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(1920, 900); ctx.quadraticCurveTo(1680, 840 + Math.cos(t) * 12, 1460, 1080); ctx.stroke();

    // Museum Artbook double-hairline editorial frame shifting hue with signal polarity!
    ctx.strokeStyle = isCrimsonState
      ? `rgba(255, 77, 121, ${(0.38 * a).toFixed(3)})`
      : `rgba(125, 211, 252, ${((0.28 + blueMix * 0.28) * a).toFixed(3)})`;
    ctx.lineWidth = 1.3;
    ctx.strokeRect(56, 48, 1808, 984);
    for (const [idxC, [cx0, cy0, dx, dy]] of [[56, 48, 1, 1], [1864, 48, -1, 1], [56, 1032, 1, -1], [1864, 1032, -1, -1]].entries()) {
      ctx.strokeStyle = (isCrimsonState || idxC % 2 === 0) && !isBlueState
        ? `rgba(230, 0, 57, ${(0.78 * a).toFixed(3)})`
        : `rgba(56, 189, 248, ${(0.82 * a).toFixed(3)})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(cx0, cy0 + dy * 36); ctx.lineTo(cx0, cy0); ctx.lineTo(cx0 + dx * 36, cy0); ctx.stroke();
    }
    ctx.restore();

    // Crown Emblem: 1,650-Star Miracle Cloud + Dual-Polarity Astrolabe + Crystal Heart (with Ghost Double-Exposure on Signal Tear!)
    fx.drawMiraclePointCloud(ctx, art, 960, 206, 225, {
      t, alpha: a * (0.42 + blueMix * 0.22), swirl: 0.48 + dtC * 0.10, rotY: t * 0.22, tiltX: 0.14,
    });
    draw3DAstrolabe(ctx, {
      cx: 960, cy: 204, radius: 132, t: t * 0.55,
      color: isCrimsonState ? '#FF3366' : '#38BDF8', accent: isBlueState ? '#7DD3FC' : '#E60039', rings: 3, alpha: a * 0.82,
    });
    if (isDualTearState) {
      // Old-TV ghosting double-exposure shifted left (Cyan) & right (Crimson)!
      draw3DHeartManifold(ctx, { cx: 938, cy: 202, scale: 4.8, t: t * 0.65, progress: 1, color: '#38BDF8', accent: '#38BDF8', cream: '#7DD3FC', alpha: a * 0.55 });
      draw3DHeartManifold(ctx, { cx: 982, cy: 206, scale: 4.8, t: t * 0.65, progress: 1, color: '#FF1A4B', accent: '#FF1A4B', cream: '#FDA4AF', alpha: a * 0.55 });
    }
    draw3DHeartManifold(ctx, {
      cx: 960, cy: 204, scale: 4.8, t: t * 0.65, progress: 1,
      color: isCrimsonState ? '#FF3366' : '#38BDF8', accent: isBlueState ? '#60A5FA' : '#E60039', cream: '#FAF6EE', alpha: a * 0.88,
    });

    const breath = 1 + 0.13 * Math.sin(t * 3.2);
    const fl = ctx.createLinearGradient(360, 204, 1560, 204);
    fl.addColorStop(0, 'rgba(230,0,57,0)');
    fl.addColorStop(0.28, isBlueState ? `rgba(56,189,248,${(0.75 * a).toFixed(3)})` : `rgba(230,0,57,${(0.75 * a).toFixed(3)})`);
    fl.addColorStop(0.5, `rgba(255,255,255,${(0.95 * a).toFixed(3)})`);
    fl.addColorStop(0.72, isCrimsonState ? `rgba(255,51,102,${(0.75 * a).toFixed(3)})` : `rgba(56,189,248,${(0.78 * a).toFixed(3)})`);
    fl.addColorStop(1, 'rgba(56,189,248,0)');
    ctx.fillStyle = fl; ctx.fillRect(360, 202, 1200, 4);
    drawGeminiStar(ctx, 960, 204, 24 * breath, { color: '#FFFFFF', glow: 36, alpha: a });

    ctx.save();
    ctx.globalAlpha = a;

    // Hero Closing Title with dramatic Vintage-CRT RGB Phosphor Split during Dual-Tear state!
    const titleStr = 'world.execute(me);';
    ctx.font = '700 56px "Cascadia Mono", "Consolas", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    const titleW = ctx.measureText(titleStr).width;
    const titleCx = 946;
    const splitPx = isDualTearState ? (11 + microFlicker * 7) : (2.5 + glitchBurst * 3.5);
    ctx.fillStyle = `rgba(56, 189, 248, ${((isDualTearState ? 0.88 : (isBlueState ? 0.72 : 0.24)) * a).toFixed(3)})`;
    ctx.fillText(titleStr, titleCx - splitPx, 408 + (isDualTearState ? -2 : 0));
    ctx.fillStyle = `rgba(230, 0, 57, ${((isDualTearState ? 0.88 : (isCrimsonState ? 0.72 : 0.24)) * a).toFixed(3)})`;
    ctx.fillText(titleStr, titleCx + splitPx, 408 + (isDualTearState ? 2 : 0));
    ctx.fillStyle = '#FAF6EE';
    ctx.fillText(titleStr, titleCx, 408);

    const cursorPulse = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * 5.8), 2);
    ctx.save();
    const curCol = isCrimsonState ? '#FF1A4B' : (isBlueState ? '#38BDF8' : (microFlicker > 0.5 ? '#FF1A4B' : '#38BDF8'));
    ctx.fillStyle = curCol; ctx.globalAlpha = cursorPulse * a;
    ctx.shadowColor = curCol; ctx.shadowBlur = 18;
    ctx.fillRect(titleCx + titleW * 0.5 + 10, 366, 22, 44);
    ctx.restore();

    ctx.fillStyle = isCrimsonState ? '#FDA4AF' : (isBlueState ? '#7DD3FC' : '#E2E8F0');
    ctx.font = '600 18px "Cascadia Mono", monospace';
    ctx.fillText('// universe compiled  ·  trapped in love  ·  miracle starlight preserved', 960, 456);

    // Signature Polarity-Shifting 0 BPM Cardiac EKG Divider!
    ctx.save();
    const ekgG = ctx.createLinearGradient(190, 518, 1730, 518);
    if (isBlueState) {
      ekgG.addColorStop(0, 'rgba(37, 99, 235, 0.85)'); ekgG.addColorStop(0.5, '#FFFFFF'); ekgG.addColorStop(1, 'rgba(125, 211, 252, 0.90)');
    } else if (isCrimsonState) {
      ekgG.addColorStop(0, 'rgba(230, 0, 57, 0.90)'); ekgG.addColorStop(0.5, '#FFFFFF'); ekgG.addColorStop(1, 'rgba(255, 77, 121, 0.85)');
    } else {
      ekgG.addColorStop(0, 'rgba(230, 0, 57, 0.92)'); ekgG.addColorStop(0.5, '#FFFFFF'); ekgG.addColorStop(1, 'rgba(56, 189, 248, 0.92)');
    }
    ctx.strokeStyle = ekgG; ctx.lineWidth = 2.4; ctx.shadowColor = isCrimsonState ? '#E60039' : '#38BDF8'; ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.moveTo(190, 518); ctx.lineTo(895, 518);
    ctx.lineTo(916, 510); ctx.lineTo(932, 526); ctx.lineTo(954, 488); ctx.lineTo(972, 540); ctx.lineTo(992, 518);
    ctx.lineTo(1730, 518);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.restore();
    drawGeminiStar(ctx, 960, 518, 10, { color: '#FAF6EE', glow: 14, alpha: a });

    // ---- V11 ASYMMETRIC AVANT-GARDE CODE-MANIFEST & SWISS ARCHITECTURAL END-CREDITS (ZERO boring PPT 2-col table!) ----
    const accPrimary = isBlueState ? '#38BDF8' : '#FF3366';
    const accSecondary = isCrimsonState ? '#FDA4AF' : '#7DD3FC';

    // ZONE 1 (LEFT, x=116..738): EXECUTABLE TRACK MANIFEST (`@OriginalTrack` Java-code × Swiss Editorial Serif!)
    ctx.save();
    ctx.fillStyle = isBlueState ? 'rgba(56, 189, 248, 0.06)' : 'rgba(230, 0, 57, 0.07)';
    ctx.font = '900 220px "Segoe UI Black", sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('01', 96, 825);

    // Sharp vertical glowing code-rail spine framing Zone 1
    ctx.fillStyle = accPrimary;
    ctx.fillRect(122, 566, 4, 286);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.fillRect(132, 566, 1, 286);

    ctx.textAlign = 'left';
    ctx.fillStyle = accPrimary; ctx.font = '700 14px "Cascadia Mono", monospace';
    ctx.fillText('@OriginalTrack(album = "Miracle Milk", year = 2016)', 152, 586);

    ctx.fillStyle = '#FAF6EE'; ctx.font = 'italic 700 44px "Georgia", serif';
    ctx.fillText('Mili', 152, 646);
    ctx.fillStyle = accSecondary; ctx.font = '600 22px "Cascadia Mono", monospace';
    ctx.fillText('// world.execute(me);', 252, 643);

    // Executable-code syntax statements for original creators (crisp syntax coloring!)
    const codeCredits = [
      ['compose', '(Yamato Kasai, momocashew);'],
      ['vocals ', '(momocashew · Cassie Wei);'],
      ['cover  ', '(Ao Fujimori);'],
    ];
    for (let i = 0; i < codeCredits.length; i++) {
      const cy = 708 + i * 44;
      ctx.fillStyle = 'rgba(148, 163, 184, 0.50)'; ctx.font = '600 13px "Cascadia Mono", monospace';
      ctx.fillText(`0${i + 1}`, 152, cy);
      ctx.fillStyle = accPrimary; ctx.font = '700 18px "Cascadia Mono", monospace';
      ctx.fillText(codeCredits[i][0], 188, cy);
      ctx.fillStyle = '#F4F2EB'; ctx.font = '500 18px "Cascadia Mono", "Segoe UI", sans-serif';
      ctx.fillText(codeCredits[i][1], 282, cy);
    }
    ctx.fillStyle = 'rgba(148, 163, 184, 0.62)'; ctx.font = '600 13px "Cascadia Mono", monospace';
    ctx.fillText('return new World("Miracle_Milk_2016");', 152, 846);
    ctx.restore();

    // ZONE 2 (CENTER, x=776..1458): SMOKED-GLASS COMPILER SYNTHESIS SIGNATURE CARD (Angled Swiss Cut Corner!)
    ctx.save();
    const cx0 = 776, cy0 = 562, cw0 = 678, ch0 = 294;
    ctx.beginPath();
    ctx.moveTo(cx0, cy0); ctx.lineTo(cx0 + cw0 - 34, cy0); ctx.lineTo(cx0 + cw0, cy0 + 34);
    ctx.lineTo(cx0 + cw0, cy0 + ch0); ctx.lineTo(cx0 + 24, cy0 + ch0); ctx.lineTo(cx0, cy0 + ch0 - 24);
    ctx.closePath();
    ctx.fillStyle = isBlueState ? 'rgba(6, 18, 46, 0.72)' : (isCrimsonState ? 'rgba(26, 4, 14, 0.72)' : 'rgba(10, 8, 22, 0.76)');
    ctx.fill();
    ctx.strokeStyle = isCrimsonState ? 'rgba(255, 77, 121, 0.52)' : 'rgba(125, 211, 252, 0.56)';
    ctx.lineWidth = 1.6; ctx.stroke();

    // Top illuminated chip header bar inside the glass manifest
    ctx.fillStyle = isCrimsonState ? 'rgba(230, 0, 57, 0.24)' : 'rgba(37, 99, 235, 0.28)';
    ctx.fillRect(cx0 + 1, cy0 + 1, cw0 - 35, 36);
    ctx.textAlign = 'left'; ctx.font = '700 13px "Cascadia Mono", monospace';
    ctx.fillStyle = accSecondary;
    ctx.fillText('@SynthesisRuntime // GOOGLE ANTIGRAVITY × GEMINI', cx0 + 20, cy0 + 24);

    // Bold Highlighted Model Kernel Stamp (`Gemini 4 Neon — XHigh`)
    ctx.fillStyle = '#FAF6EE'; ctx.font = '900 32px "Segoe UI", "Cascadia Mono", sans-serif';
    ctx.fillText('Gemini 4 Neon — XHigh', cx0 + 22, cy0 + 88);
    ctx.save();
    ctx.fillStyle = isCrimsonState ? '#E60039' : '#2563EB';
    ctx.fillRect(cx0 + 448, cy0 + 62, 198, 30);
    ctx.fillStyle = '#FFFFFF'; ctx.font = '700 13px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText('THINKING :: XHIGH', cx0 + 547, cy0 + 82);
    ctx.restore();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx0 + 22, cy0 + 112); ctx.lineTo(cx0 + cw0 - 24, cy0 + 112); ctx.stroke();

    // Asymmetric 2-row hardware-spec architecture grid inside Zone 2
    const synthSpecs = [
      ['VISUAL_PLATES', 'Nano Banana · 4-Ink Risograph'],
      ['GPU_ENGINE   ', '18-World WebGL2 + 7 Dual-Buf Shaders'],
      ['AUDIO_MASTER ', '16-Bit 44.1 kHz Bit-Exact CD FLAC'],
    ];
    for (let i = 0; i < synthSpecs.length; i++) {
      const sy = cy0 + 150 + i * 44;
      ctx.fillStyle = accSecondary; ctx.font = '700 13px "Cascadia Mono", monospace';
      ctx.fillText(synthSpecs[i][0], cx0 + 22, sy);
      ctx.fillStyle = '#F4F2EB'; ctx.font = '500 18px "Cascadia Mono", "Segoe UI", sans-serif';
      ctx.fillText(synthSpecs[i][1], cx0 + 168, sy);
    }
    ctx.restore();

    // ZONE 3 (FAR RIGHT, x=1492..1804): VERTICAL BRUTALIST CHECKSUM BARCODE + 4K 120FPS ARCHITECTURAL SEAL!
    ctx.save();
    const sx0 = 1496, sy0 = 562;
    // Vertical Ryoji Ikeda binary checksum bars
    for (let b = 0; b < 32; b++) {
      const by = sy0 + b * 9.2;
      const bw = 18 + ((b * 29 + (isDualTearState ? Math.floor(t * 20) : 0)) % 36);
      ctx.fillStyle = b % 5 === 0 ? accPrimary : (b % 3 === 0 ? '#FAF6EE' : 'rgba(147, 197, 253, 0.42)');
      ctx.fillRect(sx0, by, bw, b % 4 === 0 ? 5.2 : 2.6);
    }
    // Stacked Brutalist Technical Seal right of vertical barcode
    const sealX = 1574;
    const endLvl = fps > 120 ? '6.2' : (fps > 60 ? '6.0' : '5.2');
    ctx.textAlign = 'left';
    ctx.fillStyle = accPrimary; ctx.font = '700 13px "Cascadia Mono", monospace';
    ctx.fillText('MASTER_SPEC', sealX, sy0 + 20);
    ctx.fillStyle = '#FAF6EE'; ctx.font = '900 42px "Segoe UI Black", sans-serif';
    ctx.fillText(`4K·${fps}`, sealX, sy0 + 68);
    ctx.fillStyle = accSecondary; ctx.font = '700 15px "Cascadia Mono", monospace';
    ctx.fillText(`3840×2160 · ${fps} FPS`, sealX, sy0 + 98);
    ctx.fillStyle = 'rgba(203, 213, 225, 0.78)'; ctx.font = '600 13px "Cascadia Mono", monospace';
    ctx.fillText(`H.264 HIGH@L${endLvl}`, sealX, sy0 + 128);
    ctx.fillText('BT.709 · FLAC 16b', sealX, sy0 + 150);

    // Architectural Gemini Star + Process Exit Seal stamp
    ctx.strokeStyle = accPrimary; ctx.lineWidth = 1.6;
    ctx.strokeRect(sealX, sy0 + 178, 224, 78);
    drawGeminiStar(ctx, sealX + 34, sy0 + 217, 18, { color: '#FAF6EE', glow: 14 });
    ctx.fillStyle = '#FAF6EE'; ctx.font = '700 16px "Cascadia Mono", monospace';
    ctx.fillText('exit(0);', sealX + 68, sy0 + 210);
    ctx.fillStyle = accSecondary; ctx.font = '700 12px "Cascadia Mono", monospace';
    ctx.fillText('V12 FINAL CUT', sealX + 68, sy0 + 234);
    ctx.fillStyle = 'rgba(148, 163, 184, 0.62)'; ctx.font = '600 11.5px "Cascadia Mono", monospace';
    ctx.fillText('CRC 0x0831 · 0x4D494C49', sealX, sy0 + 282);
    ctx.restore();

    // AUTHENTIC OLD-TV BROADCAST SIGNAL INTERFERENCE: Rolling Sync Bar + Dual Blue/Red Static Snow Bands + Horizontal Hold Tears!
    ctx.save();
    const rollY = ((dtC * 360) % 1140) - 30;
    const rollCol = isCrimsonState ? '255, 51, 102' : '56, 189, 248';
    const rollG = ctx.createLinearGradient(0, rollY - 28, 0, rollY + 28);
    rollG.addColorStop(0, `rgba(${rollCol}, 0)`);
    rollG.addColorStop(0.5, `rgba(${rollCol}, ${((0.14 + glitchBurst * 0.16) * a).toFixed(3)})`);
    rollG.addColorStop(1, `rgba(${rollCol}, 0)`);
    ctx.fillStyle = rollG; ctx.fillRect(0, rollY - 28, 1920, 56);

    if (isDualTearState) {
      const bandYs = [138, 434, 882];
      for (let b = 0; b < bandYs.length; b++) {
        const by = bandYs[b] + Math.sin(t * 24 + b * 2) * 18;
        const bh = 22 + b * 6;
        ctx.fillStyle = b % 2 === 0 ? 'rgba(56, 189, 248, 0.14)' : 'rgba(230, 0, 57, 0.14)';
        ctx.fillRect(0, by, 1920, bh);
        for (let st = 0; st < 70; st++) {
          const sx = ((st * 193 + b * 97 + Math.floor(t * 60) * 41) % 1900);
          const sw = 10 + ((st * 37) % 68);
          const sy = by + ((st * 13) % Math.max(4, bh - 3));
          ctx.fillStyle = st % 3 === 0 ? 'rgba(255,255,255,0.52)' : (st % 2 === 0 ? 'rgba(56,189,248,0.58)' : 'rgba(255,26,75,0.58)');
          ctx.fillRect(sx, sy, sw, 2.2);
        }
      }
    }

    const nTears = isDualTearState ? 18 : 7;
    for (let gt = 0; gt < nTears; gt++) {
      const gy = ((gt * 179 + Math.floor(t * 24) * 53) % 980) + 50;
      const gw = 180 + ((gt * 137) % 580);
      const gx = ((gt * 311 + Math.floor(t * 30) * 97) % (1920 - gw));
      const useBlue = isBlueState ? (gt % 4 !== 0) : (isCrimsonState ? (gt % 4 === 0) : (gt % 2 === 0));
      ctx.fillStyle = useBlue
        ? `rgba(56, 189, 248, ${((isDualTearState ? 0.42 : 0.24) * a).toFixed(3)})`
        : `rgba(230, 0, 57, ${((isDualTearState ? 0.44 : 0.26) * a).toFixed(3)})`;
      ctx.fillRect(gx, gy, gw, isDualTearState ? (2.5 + (gt % 3) * 2.0) : (1.8 + (gt % 2) * 1.4));
    }

    ctx.textAlign = 'right'; ctx.font = '700 13px "Cascadia Mono", monospace';
    ctx.fillStyle = isBlueState ? 'rgba(125, 211, 252, 0.82)' : (isCrimsonState ? 'rgba(253, 164, 175, 0.84)' : 'rgba(255, 255, 255, 0.88)');
    const sigTag = isBlueState
      ? 'CH-04 // SIGNAL: BLUE_HOLOGRAM_SYNC [LOCK]'
      : (isCrimsonState ? 'CH-04 // SIGNAL: CRIMSON_CARRIER_MEMORY [LOCK]' : 'CH-04 // SIGNAL: DUAL_PHASE_DESYNC [CRT_FAULT]');
    ctx.fillText(sigTag, 1842, 74);
    ctx.restore();

    // Minimalist Asymmetric Bottom Footer Strip (Replaces old centered PPT text!)
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(122, 922); ctx.lineTo(1798, 922); ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = 'rgba(203, 213, 225, 0.68)'; ctx.font = '600 13px "Cascadia Mono", monospace';
    ctx.fillText('// THANK YOU FOR WATCHING  ·  world.execute(me);', 122, 954);
    ctx.textAlign = 'right'; ctx.fillStyle = isCrimsonState ? 'rgba(253, 164, 175, 0.68)' : 'rgba(147, 197, 253, 0.68)';
    ctx.fillText('0x4D494C49 · 0x4C4F5645 · 100% CODE-DRIVEN CINEMA', 1798, 954);
    ctx.restore();

    ctx.restore();
    drawRegMarks(ctx, 1920, 1080, isCrimsonState ? '#FF4D79' : '#38BDF8', 0.46 * a);
  }
}
