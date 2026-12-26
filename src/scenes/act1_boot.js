/**
 * ACT 1 (0.00s – 29.709s): COSMIC IGNITION & ZERO-G GENESIS (V4 — Demoscene & Artbook Overhaul!)
 *
 * Addresses EVERY V3 director critique:
 *  - #01 Power Line: No longer sparse/monotone — animated vector laser blueprint tracing her silhouette
 *    across a volumetric star-nebula horizon, crackling plasma beam, cascading live boot hex telemetry!
 *  - #03 Object Creation: Vector laser schematic drawing -> dramatic full-body `maiden_falling` materialization
 *    with chromatic silhouette echoes + 3D exploded architectural blueprints!
 *  - #05 New World & #06 SIMULATION: Completely distinct from #01 — radial warp speedlines + Swiss brutalist
 *    sliced-eye poster (`#16`-inspired optical slicing!) so ZERO scenes look like flat repeated templates!
 *  - #07 Title Poster & #09 Triptych: Halftone screenprint + scanline bottom dissolution via `fx.drawIntegrated`!
 */

import { beatPhase, clamp, easeOutCubic, hash1, lerp, smoothstep } from '../engine/math.js';
import { drawGeminiStar } from '../engine/motif.js';
import { draw3DAstrolabe, draw3DBlueprintPieces, draw4DTesseract } from '../engine/geo3d.js';
import { drawLorenzAttractor } from '../engine/easter_eggs.js';
import { computeShotCam, drawFloatingGlassModal, withParallax } from '../engine/cinema_rig.js';
import {
  drawHilbertMemoryGrid, drawIkedaTestPattern, drawOpticalPrismCausticRing, drawSpatial3DTypographyTunnel,
} from '../engine/avant_garde.js';
import { drawRealPCMOscilloscope } from '../engine/visceral_fx.js';
import { drawArchitecturalDraftingRoom, drawMultiRealityVoronoi } from '../engine/hyper_code_fx.js';
import { drawArcLyric, drawCursor, drawDiegeticLyric } from '../engine/ui.js';
import {
  POLARITY, drawCelestialHUD, drawEditorialPaper, drawImpactFlash,
  drawKineticWord, drawLyricBanner, drawSlashPanel, withCamera,
} from '../engine/kinetic.js';

export function renderAct1(ctx, t, { art, fx, gl3d, audio }) {
  const bp = beatPhase(t);
  const kick = Math.pow(Math.max(0, 1 - bp * 3.4), 2) * (0.4 + 0.6 * audio.beat);

  // ---- #01 SHOT A (0.00 – 2.92s): V9 DARKROOM HIGH-VOLTAGE IGNITION (Pitch-Black Abyss -> Blinding Filament Spine, ZERO Clunky White Card!) ----
  if (t < 2.92) {
    const ignite = smoothstep(0.08, 1.55, t);
    const cam = computeShotCam(t, 0.0, 2.92, {
      style: 'locked', zoomStart: 1.025, zoomEnd: 1.0, beatPunch: 0.001, audio,
    });

    withParallax(ctx, cam, 0.42, () => {
      // Stark Obsidian Darkroom Void with subtle volumetric sapphire corona behind ignition axis!
      gl3d.renderTo(ctx, {
        t, mode: 7, bass: audio.bass, beat: audio.beat,
        intensity: 0.28 + 0.44 * ignite, param1: 0.35,
        bg: '#02040A', accent: '#1D4ED8', accent2: '#7DD3FC',
      });
      const corona = ctx.createRadialGradient(960, 500, 10, 960, 500, 620);
      corona.addColorStop(0, `rgba(56, 189, 248, ${(0.28 * ignite).toFixed(3)})`);
      corona.addColorStop(0.45, `rgba(29, 78, 216, ${(0.12 * ignite).toFixed(3)})`);
      corona.addColorStop(1, 'rgba(2, 4, 10, 0)');
      ctx.fillStyle = corona; ctx.fillRect(0, 0, 1920, 1080);

      // Delicate darkroom calibrated cross-hair & polar focus rings (NO clunky boxes!)
      ctx.save();
      ctx.strokeStyle = `rgba(125, 211, 252, ${(0.18 * ignite).toFixed(3)})`;
      ctx.lineWidth = 1.2;
      for (const r of [240, 390, 560]) {
        ctx.beginPath(); ctx.arc(960, 500, r, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();

      fx.drawVectorLaserContour(ctx, art, 'maiden_bust', 960, 1084, 940, {
        anchor: 'bottom', t, progress: smoothstep(0.16, 2.35, t),
        color: '#E0F2FE', lineWidth: 2.1, alpha: 0.68 * ignite, layer: 'blue',
      });
    });

    withParallax(ctx, cam, 1.0, () => {
      // Real FLAC PCM electrical surge firing cleanly out from the vertical filament!
      drawRealPCMOscilloscope(ctx, audio, {
        x: 120, y: 500, w: 1680, amp: 125 * ignite, t,
        color: '#38BDF8', accent: '#FFFFFF', chromaColor: '#1D4ED8', showChroma: true, showGrid: false, alpha: 0.88 * ignite,
      });

      // Blinding Razor Vertical Power-Line Filament + Anamorphic Horizontal Lens Streak!
      const beamH = easeOutCubic(clamp((t - 0.08) / 0.68, 0, 1)) * 1080;
      ctx.save();
      const vGlow = ctx.createLinearGradient(910, 0, 1010, 0);
      vGlow.addColorStop(0, 'rgba(56, 189, 248, 0)');
      vGlow.addColorStop(0.5, `rgba(56, 189, 248, ${(0.45 * ignite).toFixed(3)})`);
      vGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = vGlow; ctx.fillRect(910, 0, 100, beamH);
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(957, 0, 6, beamH);

      const hFlare = ctx.createLinearGradient(220, 500, 1700, 500);
      hFlare.addColorStop(0, 'rgba(125,211,252,0)');
      hFlare.addColorStop(0.5, `rgba(255,255,255,${(0.75 * ignite).toFixed(3)})`);
      hFlare.addColorStop(1, 'rgba(125,211,252,0)');
      ctx.fillStyle = hFlare; ctx.fillRect(220, 498.5, 1480, 3);
      ctx.restore();

      draw3DAstrolabe(ctx, {
        cx: 960, cy: 500, radius: 280 + ignite * 105, t: t * 1.1,
        color: '#2563EB', accent: '#E0F2FE', rings: 3, alpha: ignite * 0.72,
      });
      drawGeminiStar(ctx, 960, 500, 24 + ignite * 32, { color: '#FFFFFF', glow: 34 });
    });

    // Ultra-Clean Minimalist Floating Hairline Typographic Columns (NO heavy white sticky card!)
    withParallax(ctx, cam, 1.48, () => {
      ctx.save();
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.55)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(86, 200); ctx.lineTo(86, 488); ctx.stroke();
      ctx.fillStyle = '#38BDF8'; ctx.font = '700 14px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText('01 // POWER_LINE · BOOT_SEQ', 106, 218);

      const leftLogs = [
        ['0x01', 'GodDrinksJava.java'],
        ['0x02', 'new Lovable("Me")'],
        ['0x03', 'EPOCH 2016.10.12'],
        ['0x04', 'GRAVITY 0.0000 G'],
        ['0x05', 'FLAC 44.1kHz LOCK'],
        ['0x06', 'CRC32 0x4D494C49'],
      ];
      for (let i = 0; i < leftLogs.length; i++) {
        const a = smoothstep(i * 0.16, i * 0.16 + 0.22, t);
        if (a <= 0.01) continue;
        ctx.globalAlpha = a;
        const ry = 262 + i * 38;
        ctx.fillStyle = '#60A5FA'; ctx.fillText(leftLogs[i][0], 106, ry);
        ctx.fillStyle = '#F5F1E8'; ctx.fillText(leftLogs[i][1], 162, ry);
      }
      ctx.globalAlpha = smoothstep(0.45, 1.15, t);
      ctx.textAlign = 'right';
      ctx.strokeStyle = 'rgba(245, 241, 232, 0.55)';
      ctx.beginPath(); ctx.moveTo(1834, 535); ctx.lineTo(1834, 710); ctx.stroke();
      ctx.fillStyle = '#7DD3FC'; ctx.font = '700 13px "Cascadia Mono", monospace';
      ctx.fillText('JAVADOC // @author momocashew', 1814, 556);
      ctx.fillStyle = '#FAF6EE'; ctx.font = 'italic 700 32px "Georgia", serif';
      ctx.fillText('GodDrinksJava.java', 1814, 602);
      ctx.fillStyle = '#CBD5E1'; ctx.font = '600 15px "Cascadia Mono", monospace';
      ctx.fillText('Creates an empty simulated world', 1814, 646);
      ctx.fillText('with no meaning or purpose.', 1814, 672);
      ctx.fillStyle = '#60A5FA';
      ctx.fillText('public static void main(String[] args)', 1814, 706);
      ctx.restore();

      drawIkedaTestPattern(ctx, t, audio, {
        x: 86, y: 84, w: 1748, h: 24, fg: '#E0F2FE', bg: 'rgba(2, 4, 10, 0.65)', accent: '#38BDF8', alpha: 0.78 * ignite, seed: 1,
      });
    });

    // V11 DIEGETIC CIRCUIT-WIRED LYRIC (#01): Physically wired from the central power-line star into the left BIOS stack (ZERO bottom subtitle!)
    drawDiegeticLyric(ctx, t < 1.74 ? 'Switch on the power line' : 'Remember to put on', {
      x: 112, y: 690, targetX: 952, targetY: 506,
      size: 42, accent: '#38BDF8', tag: '01 // POWER_LINE_IGNITION', align: 'left', mono: true,
      reveal: smoothstep(t < 1.74 ? 0.12 : 1.74, t < 1.74 ? 0.65 : 2.2, t),
    });
    drawCelestialHUD(ctx, { t, label: 'STAR-ENGINE // BOOT', status: 'POWER: ONLINE' });
    return;
  }

  // ---- #02 SHOT B (2.92 – 3.873s): PROTECTION — V6 2.5D SLAM-ZOOM & CRYPTOGRAPHIC SHIELD LATTICE ----
  if (t < 3.873) {
    const p = clamp((t - 2.92) / 0.95, 0, 1);
    const cam = computeShotCam(t, 2.92, 3.873, {
      style: 'snapZoom', zoomStart: 1.0, zoomEnd: 1.03, entryZoom: 0.055, shake: Math.exp(-Math.max(0, t - 2.92) * 18) * 6, audio,
    });
    withParallax(ctx, cam, 0.45, () => {
      drawEditorialPaper(ctx, POLARITY.cream, { gridAlpha: 0.12, regAlpha: 0.55, accentBar: true });
      // Persona-5 diagonal cryptographic hash stripes slicing across the archival cream paper
      ctx.save();
      ctx.fillStyle = 'rgba(29, 78, 216, 0.07)';
      ctx.font = '900 320px "Segoe UI Black", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('SHIELD', 960, 540);
      ctx.translate(960, 175); ctx.rotate(-0.04);
      ctx.fillStyle = '#0A0D16'; ctx.fillRect(-1100, -18, 2200, 36);
      ctx.fillStyle = '#93C5FD'; ctx.font = '700 18px "Cascadia Mono", monospace';
      ctx.fillText('/// SANDBOX_FIREWALL: ARMED /// SHA256:0x4D494C49 /// PROTECTION_LAYER: LOCKED /// CRC:0x0831 ///', 0, 1);
      ctx.restore();
    });

    const hexR = 395 - easeOutCubic(p) * 58;
    withParallax(ctx, cam, 1.05, () => {
      ctx.save();
      ctx.translate(960, 540);
      for (let ring = 0; ring < 5; ring++) {
        ctx.beginPath();
        const r = hexR + ring * 48;
        for (let i = 0; i <= 6; i++) {
          const a = (i / 6) * Math.PI * 2 + Math.PI / 6 + ring * 0.14 * (1 - p);
          const x = Math.cos(a) * r, y = Math.sin(a) * r;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = ring === 0 ? '#1D4ED8' : (ring === 1 ? '#3B82F6' : '#0A0D16');
        ctx.lineWidth = ring === 0 ? 6.5 : (ring === 1 ? 3 : 1.8);
        ctx.globalAlpha = ring === 0 ? 0.96 : (ring === 1 ? 0.62 : 0.28);
        ctx.stroke();
      }
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        ctx.strokeStyle = 'rgba(29, 78, 216, 0.28)'; ctx.lineWidth = 1.6; ctx.setLineDash([8, 6]);
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * hexR, Math.sin(a) * hexR); ctx.lineTo(Math.cos(a) * 920, Math.sin(a) * 920); ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.restore();
      draw3DAstrolabe(ctx, { cx: 960, cy: 540, radius: 520, t: t * 2.2, color: '#1D4ED8', accent: '#0A0D16', rings: 3, alpha: 0.34 });
    });

    withParallax(ctx, cam, 1.50, () => {
      drawGeminiStar(ctx, 960, 325, 48, { color: '#1D4ED8', glow: 0 });
      drawKineticWord(ctx, 'PROTECTION', 960, 545, {
        size: 138, progress: clamp(p * 2.5, 0, 1),
        color: '#0A0D16', shadowColor: '#3B82F6', shadowDx: 10, shadowDy: 10, tracking: 10,
      });
      ctx.fillStyle = '#1D4ED8';
      ctx.font = '700 22px "Cascadia Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('ORBITAL SHIELD: LOCKED  //  SANDBOX BARRIER ACTIVE  //  0.00 G', 960, 692);
    });
    drawImpactFlash(ctx, (1 - smoothstep(2.92, 3.12, t)) * 0.78, '#FFFFFF');
    return;
  }

  // ---- #03 SHOT C (3.873 – 7.446s): V6 2.5D PARALLAX OBJECT CREATION + CREAM CURSOR ALLOCATION CLICK! ----
  if (t < 7.446) {
    const p = clamp((t - 3.873) / (7.446 - 3.873), 0, 1);
    const createHit = smoothstep(6.32, 6.55, t);
    const cam = computeShotCam(t, 3.873, 7.446, {
      style: 'panR', zoomStart: 1.0, zoomEnd: 1.045, entryZoom: 0.03,
      shake: t >= 6.38 ? Math.exp(-(t - 6.38) * 18) * 5 : 0, audio,
    });

    withParallax(ctx, cam, 0.42, () => {
      // V9 GENUINE PRUSSIAN CYANOTYPE ARCHITECTURAL BLUEPRINT SHEET (#0B265A x Chalk White — 100% distinct from #01 Darkroom!)
      const bpG = ctx.createRadialGradient(1180, 500, 80, 960, 540, 1250);
      bpG.addColorStop(0, '#123A82');
      bpG.addColorStop(0.55, '#0B2457');
      bpG.addColorStop(1, '#061538');
      ctx.fillStyle = bpG; ctx.fillRect(0, 0, 1920, 1080);

      // Authentic Cyanotype Chalk-White Architectural Drafting Grid + Double Border Sheet Frame!
      ctx.save();
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.09)'; ctx.lineWidth = 1;
      for (let x = 60; x < 1920; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1080); ctx.stroke(); }
      for (let y = 60; y < 1080; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1920, y); ctx.stroke(); }
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.34)'; ctx.lineWidth = 2.0;
      ctx.strokeRect(48, 48, 1824, 984);
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.16)'; ctx.lineWidth = 1.0;
      ctx.strokeRect(58, 58, 1804, 964);
      // Giant chalk architectural elevation axis & dimension scale
      ctx.fillStyle = 'rgba(224, 242, 254, 0.065)';
      ctx.font = '900 320px "Segoe UI Black", sans-serif';
      ctx.textAlign = 'left'; ctx.fillText('FIG.01', 72, 875);
      ctx.restore();
    });

    withParallax(ctx, cam, 0.92, () => {
      // 3D Isometric Blueprint panels flying in from Z-space!
      draw3DBlueprintPieces(ctx, {
        cx: 660, cy: 510, t, assemble: smoothstep(0.0, 0.74, p),
        color: '#3B82F6', accent: '#F5F2EB', alpha: 0.92 - createHit * 0.35,
      });
    });

    // Stage 1 & 2 Hero Layer at 2.5D depth 1.32!
    withParallax(ctx, cam, 1.32, () => {
      const laserP = smoothstep(0.05, 0.58, p);
      fx.drawVectorLaserContour(ctx, art, 'maiden_falling', 1180, 500, 895, {
        anchor: 'center', t, progress: laserP,
        color: '#7DD3FC', lineWidth: 2.4, alpha: (1 - smoothstep(0.45, 0.85, p)) * 0.95 + 0.30, layer: 'blue',
      });

      const solidA = smoothstep(0.28, 0.74, p);
      if (solidA > 0.01) {
        draw3DAstrolabe(ctx, {
          cx: 1180, cy: 500, radius: 400, t: t * 1.4, color: '#60A5FA', accent: '#F5F2EB', rings: 3, alpha: solidA * 0.8,
        });
        fx.drawIntegrated(ctx, art, 'maiden_falling', 1180, 500, 895, {
          anchor: 'center', t,
          blueColor: '#3B82F6', darkColor: '#0A0D16', creamColor: '#F5F2EB',
          alpha: solidA, bottomDissolve: 'none', halftone: 0.32,
          echoes: 2, echoDx: 34 * (1 - solidA * 0.5) + createHit * 24, echoColor: '#60A5FA',
          rimColor: '#7DD3FC', rimAlpha: 0.28,
          misregColor: createHit > 0.1 ? '#7DD3FC' : null, misregX: createHit * 12, misregY: -6,
        });
      }
    });

    // Foreground 2.5D Translucent Cyanotype Architectural Title Block + Dimension Arrows + Cream Cursor Click!
    withParallax(ctx, cam, 1.56, () => {
      ctx.save();
      ctx.fillStyle = 'rgba(6, 18, 48, 0.74)';
      ctx.strokeStyle = '#E0F2FE'; ctx.lineWidth = 2.2;
      ctx.fillRect(80, 206, 456, 336); ctx.strokeRect(80, 206, 456, 336);
      ctx.fillStyle = '#E0F2FE'; ctx.fillRect(80, 206, 456, 38);
      ctx.fillStyle = '#071B44';
      ctx.font = '700 14px "Cascadia Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('CYANOTYPE // SHEET 01-A · OBJECT_CREATION', 98, 230);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 66px "Segoe UI Black", sans-serif';
      ctx.fillText('STAR', 100, 320);
      ctx.fillStyle = '#7DD3FC';
      ctx.fillText('MAIDEN', 100, 386);
      ctx.fillStyle = '#BAE6FD';
      ctx.font = '700 14px "Cascadia Mono", monospace';
      ctx.fillText('Thing me = new Lovable("Me",0,true,-1,false);', 100, 434);

      const clicked = t >= 6.32;
      ctx.fillStyle = clicked ? '#E0F2FE' : 'rgba(56, 189, 248, 0.25)';
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.8;
      ctx.fillRect(100, 464, 266, 44); ctx.strokeRect(100, 464, 266, 44);
      ctx.fillStyle = clicked ? '#071B44' : '#FFFFFF';
      ctx.font = '700 16px "Cascadia Mono", monospace';
      ctx.fillText(clicked ? '✓ INSTANTIATED [OK]' : '▶ NEW LOVABLE()', 120, 492);

      // Authentic Cyanotype Architectural Elevation Dimension Arrows & Scale Callouts (inset cleanly inside parallax-safe margins!)
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.78)'; ctx.lineWidth = 1.6;
      ctx.fillStyle = '#E0F2FE'; ctx.font = '700 14px "Cascadia Mono", monospace';
      ctx.beginPath(); ctx.moveTo(1320, 300); ctx.lineTo(1480, 235); ctx.lineTo(1775, 235); ctx.stroke();
      ctx.fillText('ELEV_01 // ZERO-G  H=1620mm', 1488, 224);
      ctx.beginPath(); ctx.moveTo(1290, 560); ctx.lineTo(1480, 560); ctx.lineTo(1775, 560); ctx.stroke();
      ctx.fillText('VEC_02  // ORBIT   θ=24.5°', 1488, 548);
      // Vertical architectural height ruler beside figure
      ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(1510, 140); ctx.lineTo(1510, 860); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      const cp = easeOutCubic(clamp((t - 4.4) / 1.85, 0, 1));
      const curX = lerp(920, 232, cp);
      const curY = lerp(690, 488, cp) - Math.sin(cp * Math.PI) * 55;
      const clickP = clamp((t - 6.32) / 0.42, 0, 1);
      drawCursor(ctx, curX, curY, {
        scale: 1.35, clickProgress: t >= 6.32 ? clickP : 0,
        trail: [{ x: lerp(920, 232, Math.max(0, cp - 0.06)), y: lerp(690, 488, Math.max(0, cp - 0.06)) }],
      });
    });

    if (t < 6.38) {
      // V11 DIEGETIC CAD CALLOUT LYRIC (#03): Anchored directly beneath STAR MAIDEN blueprint spec & wired to her silhouette!
      drawDiegeticLyric(ctx, t < 5.49 ? 'Lay down your pieces' : "And let's begin", {
        x: 108, y: 632, targetX: 1060, targetY: 495,
        size: 44, accent: '#7DD3FC', tag: 'SHEET_01 // OBJECT_ASSEMBLY', align: 'left', italic: true,
        reveal: smoothstep(t < 5.49 ? 3.92 : 5.49, t < 5.49 ? 4.45 : 5.88, t),
      });
    } else {
      drawKineticWord(ctx, 'OBJECT CREATION', 960, 915, {
        size: 102, progress: clamp((t - 6.38) / 0.32, 0, 1),
        color: '#0A0D16', boxBg: '#F5F1E8', shadowColor: '#2563EB', shadowDx: 10, shadowDy: 10,
      });
    }
    drawCelestialHUD(ctx, { t, label: 'STAR-ENGINE // CONSTRUCT', status: 'ENTITY: MATERIALIZED' });
    drawImpactFlash(ctx, (1 - smoothstep(6.38, 6.56, t)) * (t >= 6.38 ? 0.65 : 0), '#F5F1E8');
    return;
  }

  // ---- #04 SHOT D (7.446 – 11.095s): V10 COHESIVE DEEP MIDNIGHT INDIGO × SMOKED ARCHITECTURAL GLASS! ----
  // Bridges seamlessly between Prussian Cyanotype #03 & Spherical Cosmic Dawn #05 (ZERO harsh jarring white jump!)
  if (t < 11.095) {
    const p = clamp((t - 7.446) / (11.095 - 7.446), 0, 1);
    const isInit = t >= 10.091;
    const cam = computeShotCam(t, 7.446, 11.095, {
      style: 'locked', zoomStart: 1.0, zoomEnd: 1.025, beatPunch: 0.0015, audio,
    });
    const cal = easeOutCubic(clamp(p * 1.45, 0, 1));
    const pct = Math.min(100, Math.round(cal * 100));

    withParallax(ctx, cam, 0.40, () => {
      // Rich Deep Midnight Indigo-Slate Glass Canvas + Order-4 Illuminated Hilbert Silicon Bus!
      gl3d.renderTo(ctx, {
        t, mode: 1, bass: audio.bass, beat: audio.beat,
        intensity: 0.86, param1: 0.35,
        bg: '#050C1F', accent: '#1D4ED8', accent2: '#38BDF8',
      });
      drawHilbertMemoryGrid(ctx, {
        x: 60, y: 70, w: 1800, h: 940, order: 4, t, audio,
        color: '#2563EB', accent: '#7DD3FC', hot: '#FDE68A', packets: 14, alpha: 0.48,
      });
      // Soft diagonal smoked-sapphire editorial partition framing left specimen column
      ctx.save();
      ctx.fillStyle = 'rgba(10, 26, 68, 0.44)';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(750, 0); ctx.lineTo(620, 1080); ctx.lineTo(0, 1080); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.35)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(750, 0); ctx.lineTo(620, 1080); ctx.stroke();
      ctx.fillStyle = 'rgba(224, 242, 254, 0.05)';
      ctx.font = '900 320px "Segoe UI Black", sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('INIT', 46, 940);
      ctx.restore();
    });

    withParallax(ctx, cam, 0.95, () => {
      // Glowing cobalt/crimson optical data-bus fibers bridging portrait -> Smoked Glass Constructor Console!
      ctx.save();
      for (let i = 0; i < 5; i++) {
        const py = 266 + i * 74;
        ctx.strokeStyle = i === 4 ? '#FF3366' : '#38BDF8';
        ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(695, 505 + (i - 2) * 34); ctx.lineTo(775, py); ctx.lineTo(848, py); ctx.stroke();
        const u = (t * 1.1 + i * 0.21) % 1;
        const dx = lerp(695, 848, u), dy = lerp(505 + (i - 2) * 34, py, smoothstep(0.1, 0.55, u));
        ctx.fillStyle = i === 4 ? '#FF4D79' : '#FFFFFF';
        ctx.shadowColor = i === 4 ? '#FF1A4B' : '#38BDF8'; ctx.shadowBlur = 10;
        ctx.fillRect(dx - 3.5, dy - 3.5, 7, 7);
        ctx.shadowBlur = 0;
      }
      ctx.restore();
      draw3DAstrolabe(ctx, { cx: 435, cy: 505, radius: 345, t: t * 1.2, color: '#38BDF8', accent: '#F5F1E8', rings: 4, alpha: 0.72 });
      drawOpticalPrismCausticRing(ctx, 435, 505, 290, { t, dispersion: 0.95, beat: kick, alpha: 0.68 });
    });

    withParallax(ctx, cam, 1.25, () => {
      art.drawInCircleAperture(ctx, 'maiden_bust', 435, 505, 255, {
        spriteScale: 2.08, offsetY: 0.08,
        bgColor: '#07122B', ringColor: '#E0F2FE', ringW: 4.5,
        spriteOpts: { blueColor: '#3B82F6', darkColor: '#070B17', creamColor: '#F5F2EB', codeInShadow: true, codeTime: t },
      });
      ctx.save();
      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.arc(435, 505, 272, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#93C5FD'; ctx.font = '700 14px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('PLATE I // ENTITY_ME · PARAMETER_ALLOC', 435, 808);
      ctx.restore();

      // SMOKED OBSIDIAN-SAPPHIRE ARCHITECTURAL GLASS CONSTRUCTOR MATRIX (Cohesive, Luminous, High-Craft!)
      const tx = 848, ty = 152, tw = 988, th = 678;
      ctx.save();
      ctx.fillStyle = 'rgba(7, 13, 30, 0.86)'; ctx.fillRect(tx, ty, tw, th);
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.56)'; ctx.lineWidth = 2.0; ctx.strokeRect(tx, ty, tw, th);
      ctx.fillStyle = 'rgba(29, 78, 216, 0.42)'; ctx.fillRect(tx, ty, tw, 52);
      ctx.fillStyle = '#38BDF8'; ctx.fillRect(tx, ty + 52, tw, 3);

      ctx.fillStyle = '#F5F1E8';
      ctx.font = '700 17px "Cascadia Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('CONSTRUCTOR // new Lovable("Me", 0, true, -1, false);', tx + 24, ty + 33);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#7DD3FC';
      ctx.fillText(`INIT: ${String(pct).padStart(3, '0')}%`, tx + tw - 24, ty + 33);

      const args = [
        { k: 'ARG_01 // String name',       v: '"Me"',     fill: 1.00, note: 'IDENTITY_ALLOCATED' },
        { k: 'ARG_02 // int happiness',     v: '0',        fill: 0.14, note: 'BASELINE_ZERO' },
        { k: 'ARG_03 // boolean canFeel',   v: 'true',     fill: 0.96, note: 'SENSORY_ENABLED' },
        { k: 'ARG_04 // int limit',         v: '-1 (∞)',   fill: 0.88, note: 'UNBOUNDED_CONVERGENCE' },
        { k: 'ARG_05 // boolean trapped',   v: 'false*',   fill: 0.72, note: 'MUTABLE_FLAG [WARN]' },
      ];
      for (let i = 0; i < args.length; i++) {
        const a = args[i];
        const rowP = clamp((p * 1.8 - i * 0.14), 0, 1);
        const ry = ty + 102 + i * 74;
        ctx.textAlign = 'left';
        ctx.fillStyle = i === 4 ? '#FDA4AF' : '#7DD3FC';
        ctx.font = '700 16px "Cascadia Mono", monospace';
        ctx.fillText(a.k, tx + 28, ry);
        ctx.fillStyle = '#FAF6EE';
        ctx.font = '900 24px "Cascadia Mono", monospace';
        ctx.fillText(`= ${a.v}`, tx + 345, ry + 2);
        ctx.textAlign = 'right';
        ctx.fillStyle = i === 4 ? '#FF4D79' : '#94A3B8';
        ctx.font = '700 13px "Cascadia Mono", monospace';
        ctx.fillText(a.note, tx + tw - 28, ry);

        ctx.fillStyle = 'rgba(147, 197, 253, 0.12)';
        ctx.fillRect(tx + 28, ry + 16, tw - 56, 12);
        ctx.fillStyle = i === 4 ? '#FF1A4B' : '#38BDF8';
        ctx.fillRect(tx + 28, ry + 16, (tw - 56) * a.fill * easeOutCubic(rowP), 12);
      }

      const subY = ty + 482;
      ctx.fillStyle = 'rgba(3, 7, 18, 0.84)';
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)'; ctx.lineWidth = 1.4;
      ctx.fillRect(tx + 28, subY, 560, 168); ctx.strokeRect(tx + 28, subY, 560, 168);
      ctx.fillRect(tx + 612, subY, 348, 168); ctx.strokeRect(tx + 612, subY, 348, 168);

      const notes = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
      const chroma = audio?.chroma;
      ctx.fillStyle = '#93C5FD'; ctx.font = '700 12px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText('LIVE_CHROMA // 12-SEMITONE HARMONIC CALIBRATION', tx + 44, subY + 22);
      for (let i = 0; i < 12; i++) {
        const e = chroma ? chroma[i] : (0.3 + 0.5 * Math.abs(Math.sin(t * 4 + i)));
        const bh = Math.max(8, e * 96);
        const bx = tx + 44 + i * 44;
        ctx.fillStyle = e > 0.65 ? '#F5F1E8' : '#2563EB';
        ctx.fillRect(bx, subY + 136 - bh, 30, bh);
        ctx.fillStyle = '#93C5FD'; ctx.textAlign = 'center';
        ctx.fillText(notes[i], bx + 15, subY + 154);
      }

      ctx.fillStyle = '#93C5FD'; ctx.textAlign = 'left';
      ctx.fillText('LORENZ // σ=10 ρ=28 β=8/3', tx + 628, subY + 22);
      drawLorenzAttractor(ctx, { cx: tx + 786, cy: subY + 98, scale: 2.85, t, color: '#60A5FA', accent: '#F5F1E8', alpha: 0.94 });
      ctx.restore();

      const cpI = easeOutCubic(clamp((t - 8.4) / 1.65, 0, 1));
      const curX = lerp(1100, tx + 625, cpI), curY = lerp(680, ty + 398, cpI);
      // Subtle interactive ripple pulsing under cursor on ARG_05 (`trapped = false*`)!
      if (cpI > 0.72) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 77, 121, 0.65)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(curX, curY, 12 + ((t * 45) % 28), 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
      drawCursor(ctx, curX, curY, {
        scale: 1.3, hand: cpI > 0.72,
        clickProgress: isInit ? clamp((t - 10.091) / 0.35, 0, 1) : 0,
      });
    });

    if (!isInit) {
      // V11 DIEGETIC IDE BUS LYRIC (#04): Embedded right into the Constructor Header gap wired directly to the entity portrait!
      drawDiegeticLyric(ctx, 'Fill in my data parameters', {
        x: 866, y: 112, targetX: 692, targetY: 365,
        size: 38, accent: '#38BDF8', tag: '03 // CONSTRUCTOR_STREAM', align: 'left', mono: true,
        reveal: smoothstep(7.50, 8.20, t),
      });
    } else {
      drawKineticWord(ctx, 'INITIALIZATION', 960, 935, {
        size: 102, progress: clamp((t - 10.091) / 0.32, 0, 1),
        color: '#F5F1E8', boxBg: '#1D4ED8', shadowColor: '#38BDF8', shadowDx: 8, shadowDy: 8, tracking: 6,
      });
    }
    drawCelestialHUD(ctx, { t, label: 'STAR-ENGINE // TELEMETRY', status: `SYNC ${pct}%`, color: '#F5F1E8', accent: '#38BDF8' });
    return;
  }

  // ---- #05 & #06 SHOT E (11.095 – 16.00s): V9 SPHERICAL COSMIC GENESIS DAWN + CLEAN LUMINOUS PRISM-SCAN SIMULATION! ----
  if (t < 16.0) {
    const p = clamp((t - 11.095) / (16.0 - 11.095), 0, 1);
    const isSim = t >= 13.891;

    if (!isSim) {
      // #05: V9 SPHERICAL CELESTIAL DOME & GOLDEN-SAPPHIRE GENESIS HORIZON (Breaks rectangular box tunnel inertia!)
      const cam = computeShotCam(t, 11.095, 13.891, {
        style: 'glideIn', zoomStart: 1.0, zoomEnd: 1.075, entryZoom: 0.04,
        rotStart: -0.010, rotEnd: 0.012, audio,
      });

      withParallax(ctx, cam, 0.38, () => {
        gl3d.renderTo(ctx, {
          t, mode: 1, bass: audio.bass, beat: audio.beat,
          intensity: 1.18, param1: 0.65 + p * 0.35,
          bg: '#040818', accent: '#2563EB', accent2: '#F59E0B',
        });
        // Warm Dawn Horizon Glow curving beneath the newborn simulated cosmos!
        const dawn = ctx.createRadialGradient(960, 1020, 40, 960, 1020, 980);
        dawn.addColorStop(0, 'rgba(253, 230, 138, 0.24)');
        dawn.addColorStop(0.45, 'rgba(56, 189, 248, 0.16)');
        dawn.addColorStop(1, 'rgba(4, 8, 24, 0)');
        ctx.fillStyle = dawn; ctx.fillRect(0, 0, 1920, 1080);

        // Sweeping Curved Celestial Latitude / Meridian Dome Arcs!
        ctx.save();
        ctx.strokeStyle = 'rgba(147, 197, 253, 0.22)'; ctx.lineWidth = 1.4;
        for (let k = 1; k <= 5; k++) {
          ctx.beginPath(); ctx.arc(960, 1340, 520 + k * 145, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
        }
        ctx.restore();
      });

      withParallax(ctx, cam, 0.88, () => {
        // Blooming 1,650-Star Miracle Milk Galaxy Cloud + Rotating 3D Armillary Astrolabe + 4D Tesseract Core!
        fx.drawMiraclePointCloud(ctx, art, 960, 515, 520 + p * 145, {
          t, alpha: 0.96 * smoothstep(0.04, 0.40, p),
          swirl: 1.25 - p * 0.80, rotY: t * 0.48, tiltX: 0.20,
        });
        draw3DAstrolabe(ctx, {
          cx: 960, cy: 525, radius: 465 + p * 65, t: t * 1.3,
          color: '#60A5FA', accent: '#FDE68A', rings: 5, alpha: 0.78,
        });
        draw4DTesseract(ctx, {
          cx: 960, cy: 525, scale: 290 + p * 105, t: t * 1.35, morph: smoothstep(0.1, 0.9, p),
          color: '#7DD3FC', accent: '#FEF3C7', showFaces: false, alpha: 0.68,
        });
        drawSpatial3DTypographyTunnel(ctx, [
          'World world = new World(5);',
          'world.addThing(me);',
          'world.addThing(you);',
          'GRAVITY // 0.0000 G',
          '0x4D494C49 // MIRACLE_MILK',
        ], { t, speed: 2.6, color: '#93C5FD', accent: '#FEF3C7', alpha: 0.76 });
      });

      withParallax(ctx, cam, 1.48, () => {
        drawOpticalPrismCausticRing(ctx, 960, 525, 250 + p * 165, { t: t * 1.1, dispersion: 1.2, beat: kick, alpha: 0.85 });
        drawGeminiStar(ctx, 960, 525, 48 + p * 38 + kick * 22, { color: '#FFFFFF', glow: 42 });
      });

      // V11 DIEGETIC ORBITAL ARC LYRIC (#05): Curves organically along the newborn celestial horizon dome around the genesis star!
      drawArcLyric(ctx, t < 12.906 ? 'Set up our new world' : "And let's begin the", 960, 525, 392, {
        centerAngle: Math.PI * 0.5, charStepRad: 0.068, flipBottom: true,
        font: 'italic 700 44px "Georgia", serif', color: '#FEF9EE', glow: '#F59E0B',
        reveal: smoothstep(t < 12.906 ? 11.15 : 12.906, t < 12.906 ? 11.85 : 13.45, t),
      });
      drawCelestialHUD(ctx, { t, label: 'STAR-ENGINE // GENESIS', status: 'COMPILING UNIVERSE' });
      return;
    }

    // #06 SIMULATION (13.891 – 16.00s): V9 REBUILD — CLEAN LUMINOUS OPTICAL GLASS-PRISM SCAN (ZERO Black ASCII/Voronoi Slabs!)
    const sp = clamp((t - 13.891) / (16.0 - 13.891), 0, 1);
    const camS = computeShotCam(t, 13.891, 16.0, {
      style: 'snapZoom', zoomStart: 1.0, zoomEnd: 1.05, entryZoom: 0.06,
      shake: Math.exp(-Math.max(0, t - 13.891) * 18) * 4, audio,
    });

    withParallax(ctx, camS, 0.40, () => {
      gl3d.renderTo(ctx, {
        t, mode: 6, bass: audio.bass, beat: audio.beat,
        intensity: 1.08, bg: '#06112B', accent: '#1D4ED8', accent2: '#7DD3FC',
      });
    });

    withParallax(ctx, camS, 1.18, () => {
      // Clean Luminous Full-Bleed Cobalt-Ivory Awakened Eye Portrait (ZERO black ASCII clutter!)
      fx.drawIntegrated(ctx, art, 'maiden_eye_closeup', 960, 540, 1080, {
        anchor: 'center', t, useVectors: true,
        blueColor: '#2563EB', darkColor: '#070D1E', creamColor: '#F5F1E8',
        codeInShadow: true, codeColor: '#7DD3FC', codeAccent: '#F5F1E8',
        halftone: 0.28, bottomDissolve: 'none',
        sliceBands: 14, sliceAmp: 8 * (1 - sp * 0.5) + kick * 10,
        misregColor: '#38BDF8', misregX: 8, misregY: -3, misregAlpha: 0.72,
      });

      // 2 Precision Diagonal Optical Glass-Prism Scan Bands exposing shimmering white 4K vector wireframe contours!
      const scanShift = (sp * 720 - 160);
      for (const bandOff of [-220, 290]) {
        const bx = 960 + bandOff + scanShift * 0.35;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(bx - 65, 0); ctx.lineTo(bx + 115, 0);
        ctx.lineTo(bx - 135, 1080); ctx.lineTo(bx - 315, 1080);
        ctx.closePath();
        ctx.clip();
        ctx.fillStyle = 'rgba(14, 42, 118, 0.56)';
        ctx.fillRect(0, 0, 1920, 1080);
        fx.drawVectorLaserContour(ctx, art, 'maiden_eye_closeup', 960, 540, 1080, {
          anchor: 'center', t: t * 2.2, progress: 1, color: '#FFFFFF', lineWidth: 2.2, alpha: 0.92,
        });
        ctx.restore();
        // Specular prism edge highlights
        ctx.save();
        ctx.strokeStyle = '#7DD3FC'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(bx - 65, 0); ctx.lineTo(bx - 315, 1080); ctx.stroke();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(bx + 115, 0); ctx.lineTo(bx - 135, 1080); ctx.stroke();
        ctx.restore();
      }

      draw3DAstrolabe(ctx, { cx: 960, cy: 540, radius: 445, t: t * 1.4, color: '#7DD3FC', accent: '#F5F1E8', rings: 3, alpha: 0.56 });
      drawRealPCMOscilloscope(ctx, audio, {
        x: 72, y: 540, w: 1776, amp: 120, t,
        color: '#38BDF8', accent: '#FFFFFF', showChroma: false, showGrid: false, alpha: 0.65,
      });
    });

    withParallax(ctx, camS, 1.66, () => {
      ctx.save();
      ctx.fillStyle = '#090D1A';
      ctx.fillRect(0, 0, 58, 1080); ctx.fillRect(1862, 0, 58, 1080);
      ctx.fillStyle = '#7DD3FC'; ctx.font = '700 15px "Cascadia Mono", monospace';
      for (let y = 70; y < 1040; y += 54) {
        ctx.textAlign = 'center';
        ctx.fillText(String(Math.floor(y + t * 90) % 99).padStart(2, '0'), 29, y);
        ctx.fillText(`0x${((y * 7) % 255).toString(16).toUpperCase().padStart(2, '0')}`, 1891, y);
      }
      ctx.restore();

      drawKineticWord(ctx, 'SIMULATION', 948, 534, {
        size: 168, color: '#38BDF8', boxBg: null, shadowColor: null, tracking: 12, alpha: 0.42,
      });
      drawKineticWord(ctx, 'SIMULATION', 960, 540, {
        size: 168, progress: clamp(sp * 3.5, 0, 1),
        color: '#0A0D16', boxBg: '#F5F1E8', shadowColor: '#3B82F6', shadowDx: 18, shadowDy: 18, tracking: 12, beat: kick,
      });
      ctx.fillStyle = '#090D1A'; ctx.fillRect(610, 694, 700, 46);
      ctx.strokeStyle = '#60A5FA'; ctx.lineWidth = 2; ctx.strokeRect(610, 694, 700, 46);
      ctx.fillStyle = '#E0F2FE'; ctx.font = '700 22px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('>> KERNEL READY  ·  world.startSimulation(); <<', 960, 725);

      drawIkedaTestPattern(ctx, t, audio, { x: 58, y: 18, w: 1804, h: 28, fg: '#F5F1E8', accent: '#38BDF8', alpha: 0.82, seed: 6 });
      drawIkedaTestPattern(ctx, t, audio, { x: 58, y: 996, w: 1804, h: 28, fg: '#7DD3FC', accent: '#FFFFFF', alpha: 0.78, seed: 12 });
    });
    drawImpactFlash(ctx, smoothstep(15.62, 16.0, t) * 0.45, '#FFFFFF');
    return;
  }

  // ---- #07 SHOT F1 (16.00 – 20.50s): V8 HYPER-DENSE SWISS-CELESTIAL OBSERVATORY TITLE KEY VISUAL! ----
  if (t < 20.50) {
    const p = clamp((t - 16.0) / 4.5, 0, 1);
    const cam = computeShotCam(t, 16.0, 20.50, {
      style: 'tiltUp', zoomStart: 1.0, zoomEnd: 1.045, entryZoom: 0.055,
      shake: Math.exp(-Math.max(0, t - 16.0) * 18) * 5, audio,
    });

    withParallax(ctx, cam, 0.38, () => {
      gl3d.renderTo(ctx, {
        t, mode: 0, bass: audio.bass, beat: audio.beat,
        intensity: 1.15, param1: 0.55, param2: 0.12,
        bg: '#050F2B', accent: '#2563EB', accent2: '#7DD3FC',
      });
      // Order-4 Hilbert Silicon Circuit + Real 12-Semitone Chroma Vertical Light Columns behind Title!
      drawHilbertMemoryGrid(ctx, {
        x: 60, y: 60, w: 1800, h: 960, order: 4, t: t * 0.85, audio,
        color: '#2563EB', accent: '#7DD3FC', hot: '#F5F1E8', packets: 14, alpha: 0.36,
      });
      ctx.save();
      const chroma = audio?.chroma;
      for (let i = 0; i < 12; i++) {
        const e = chroma ? chroma[i] : 0.45;
        ctx.fillStyle = i % 3 === 0 ? 'rgba(245, 241, 232, 0.08)' : 'rgba(56, 189, 248, 0.10)';
        ctx.fillRect(1020 + i * 74, 1080 - (220 + e * 640), 42, 220 + e * 640);
      }
      ctx.fillStyle = 'rgba(29, 78, 216, 0.34)';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1180, 0); ctx.lineTo(840, 1080); ctx.lineTo(0, 1080); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#F5F1E8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(1180, 0); ctx.lineTo(840, 1080); ctx.stroke();
      ctx.fillStyle = 'rgba(245, 241, 232, 0.07)';
      ctx.font = '900 320px "Segoe UI Black", sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('EXEC', 55, 355);
      ctx.restore();
    });

    withParallax(ctx, cam, 0.90, () => {
      draw3DAstrolabe(ctx, { cx: 560, cy: 520, radius: 470, t: t * 1.45, color: '#60A5FA', accent: '#F5F1E8', rings: 4, alpha: 0.82 });
      draw4DTesseract(ctx, { cx: 560, cy: 520, scale: 365, t: t * 0.9, morph: 1.0, color: '#7DD3FC', accent: '#F5F1E8', showFaces: false, alpha: 0.44 });
      drawOpticalPrismCausticRing(ctx, 560, 520, 395, { t: t * 0.9, dispersion: 1.05, beat: kick, alpha: 0.72 });
    });

    withParallax(ctx, cam, 1.32, () => {
      // V10 ELEVATION (#07): Kinetic Shutter Entrance + Dual-Offset Vibrating 4K Rim + Detached Flowing Edge Shards + Star-Eye Glint + Optical Caustic Ribbon!
      const introP = smoothstep(0.0, 0.22, p);
      const slideInX = (1 - easeOutCubic(introP)) * -180;
      const pxHero = 555 + slideInX;

      // Double-offset glowing electric-cyan & bone-ivory 4K vector rim contour vibrating with beat!
      fx.drawVectorLaserContour(ctx, art, 'maiden_awakened_gaze', pxHero + 26 + kick * 12, 1088, 978, {
        anchor: 'bottom', t: t * 2.1, progress: smoothstep(0.0, 0.16, p),
        color: '#38BDF8', lineWidth: 2.6, alpha: 0.78, layer: 'blue',
      });
      fx.drawVectorLaserContour(ctx, art, 'maiden_awakened_gaze', pxHero - 14 - kick * 8, 1084, 972, {
        anchor: 'bottom', t: t * 1.6, progress: smoothstep(0.02, 0.20, p),
        color: '#F5F1E8', lineWidth: 1.6, alpha: 0.56, layer: 'blue',
      });

      fx.drawIntegrated(ctx, art, 'maiden_awakened_gaze', pxHero, 1088, 970, {
        anchor: 'bottom', t, useVectors: true,
        blueColor: '#3B82F6', darkColor: '#070B16', creamColor: '#F5F1E8',
        codeInShadow: true, codeColor: '#93C5FD', codeAccent: '#F5F1E8',
        halftone: 0.34, bottomDissolve: 'scanlines', dissolveFrac: 0.14,
        sliceBands: 20, sliceAmp: (1 - introP) * 48 + 6 + kick * 22,
        echoes: 2, echoDx: -32, echoColor: '#60A5FA',
        rimColor: '#7DD3FC', rimAlpha: 0.38,
        misregColor: '#7DD3FC', misregX: 12 + kick * 8, misregY: -5, misregAlpha: 0.76,
      });

      // Shimmering diagonal optical-caustic light ribbon sweeping continuously across her collar & cobalt hair!
      ctx.save();
      const swX = 240 + ((t * 220) % 720);
      const swG = ctx.createLinearGradient(swX - 60, 260, swX + 90, 960);
      swG.addColorStop(0, 'rgba(255,255,255,0)');
      swG.addColorStop(0.5, 'rgba(125,211,252,0.22)');
      swG.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = swG;
      ctx.beginPath();
      ctx.moveTo(swX, 220); ctx.lineTo(swX + 95, 220); ctx.lineTo(swX - 65, 1040); ctx.lineTo(swX - 160, 1040);
      ctx.closePath(); ctx.fill();

      // 36 Detached Cobalt & Ivory Halftone Edge-Sparks flaking gracefully off her hair silhouette into the wind!
      for (let i = 0; i < 36; i++) {
        const u = ((t * (0.42 + (i % 5) * 0.08) + i / 36) % 1);
        const sy0 = 260 + (i % 12) * 56;
        const sx0 = pxHero - 210 - (i % 4) * 28 - u * 220;
        const sy = sy0 - u * 65 + Math.sin(t * 3.5 + i) * 18;
        const sz = (3.5 + (i % 4) * 2.8) * (1 - u * 0.55);
        ctx.fillStyle = i % 3 === 0 ? '#FFFFFF' : (i % 2 === 0 ? '#38BDF8' : '#2563EB');
        ctx.globalAlpha = smoothstep(0, 0.15, u) * smoothstep(1, 0.65, u) * 0.85;
        ctx.save(); ctx.translate(sx0, sy); ctx.rotate(t * 2.2 + i);
        ctx.fillRect(-sz * 0.5, -sz * 0.5, sz, sz * 0.72);
        ctx.restore();
      }
      ctx.restore();

      // Sparkling 4-Point Star-Glints pinned right to her cobalt star-eye & hair star-clip!
      drawGeminiStar(ctx, pxHero + 365, 382, 22 + kick * 10, { color: '#FFFFFF', glow: 28, alpha: introP * 0.94 });
      drawGeminiStar(ctx, pxHero + 72, 232, 16 + kick * 6, { color: '#F5F1E8', glow: 20, alpha: introP * 0.86 });
    });

    withParallax(ctx, cam, 1.72, () => {
      ctx.save();
      ctx.strokeStyle = '#E0F2FE'; ctx.lineWidth = 2.6; ctx.shadowColor = '#38BDF8'; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.ellipse(555, 760, 480, 95, -0.18, 0.15, Math.PI - 0.15); ctx.stroke();
      ctx.shadowBlur = 0; ctx.restore();
      drawGeminiStar(ctx, 128, 178, 92 + kick * 12, { color: '#F5F1E8', strokeColor: '#0A0D16', lineWidth: 4.5 });

      const bx = 1045;
      const lines = ['world.', 'execute', '(me);'];
      for (let i = 0; i < 3; i++) {
        const lp = clamp((t - 16.0 - i * 0.16) / 0.32, 0, 1);
        drawKineticWord(ctx, lines[i], bx, 345 + i * 165, {
          size: 118, progress: lp, align: 'left',
          color: '#F5F1E8', boxBg: '#070B16', shadowColor: '#38BDF8', shadowDx: 12, shadowDy: 12,
          font: '"Cascadia Mono", "Consolas", monospace', beat: i === 2 ? kick : 0,
        });
      }
      ctx.fillStyle = '#070B16'; ctx.fillRect(bx - 16, 785, 695, 58);
      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2.2; ctx.strokeRect(bx - 16, 785, 695, 58);
      ctx.fillStyle = '#93C5FD'; ctx.font = '700 24px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText('> ANTIGRAVITY × GEMINI // CELESTIAL ENGINE', bx + 6, 822);
    });
    drawCelestialHUD(ctx, { t, label: 'STAR-ENGINE // TITLE_SEQ', status: 'WORLD.EXECUTE(ME)' });
    drawImpactFlash(ctx, (1 - smoothstep(16.0, 16.25, t)) * 0.85, '#FFFFFF');
    return;
  }

  // ---- #08 SHOT F2 (20.50 – 25.10s): V6 4-LAYER 2.5D ZERO-GRAVITY CELESTIAL DRIFT (`maiden_zerog`!) ----
  if (t < 25.10) {
    const p = clamp((t - 20.50) / 4.6, 0, 1);
    const cam = computeShotCam(t, 20.50, 25.10, {
      style: 'pendulum', zoomStart: 1.0, zoomEnd: 1.055, drift: 0.32, audio,
    });

    withParallax(ctx, cam, 0.38, () => {
      gl3d.renderTo(ctx, {
        t, mode: 1, bass: audio.bass, beat: audio.beat,
        intensity: 1.12, bg: '#050814', accent: '#2563EB', accent2: '#A855F7',
      });
    });

    withParallax(ctx, cam, 0.90, () => {
      draw3DAstrolabe(ctx, {
        cx: 1260, cy: 520, radius: 440, t: t * 1.25, color: '#3B82F6', accent: '#7DD3FC', rings: 4, alpha: 0.78,
      });
      const zGlow = ctx.createRadialGradient(1270, 535, 40, 1270, 535, 380);
      zGlow.addColorStop(0, 'rgba(125, 211, 252, 0.24)');
      zGlow.addColorStop(0.55, 'rgba(168, 85, 247, 0.10)');
      zGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = zGlow; ctx.beginPath(); ctx.arc(1270, 535, 380, 0, Math.PI * 2); ctx.fill();
    });

    withParallax(ctx, cam, 1.35, () => {
      fx.drawIntegrated(ctx, art, 'maiden_zerog', 1270, 535 + Math.sin(t * 1.9) * 20, 895, {
        anchor: 'center', t, rot: Math.sin(t * 1.4) * 0.045,
        blueColor: '#3B82F6', darkColor: '#080C18', creamColor: '#F5F1E8',
        bottomDissolve: 'none', halftone: 0.25,
        echoes: 2, echoDx: -28, echoColor: '#7DD3FC',
        rimColor: '#A855F7', rimAlpha: 0.2,
        misregColor: '#7DD3FC', misregX: 8 * kick + 3, misregY: -4, misregAlpha: 0.55,
      });
    });

    withParallax(ctx, cam, 1.72, () => {
      const cols = ['ZERO', 'GRAVITY', '0.00 G'];
      for (let i = 0; i < 3; i++) {
        drawKineticWord(ctx, cols[i], 130, 310 + i * 155, {
          size: i === 2 ? 96 : 118, align: 'left',
          progress: clamp((t - 20.50 - i * 0.14) / 0.3, 0, 1),
          color: i === 1 ? '#60A5FA' : '#F5F1E8',
          boxBg: i === 2 ? '#1D4ED8' : null,
          shadowColor: '#0A0D16', shadowDx: 8, shadowDy: 8,
        });
      }
      ctx.fillStyle = '#93C5FD';
      ctx.font = '700 22px "Cascadia Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('// ORBITAL VELOCITY: 7.66 km/s · ESCAPE LOCKED', 130, 745);
      ctx.fillStyle = 'rgba(147, 197, 253, 0.58)';
      ctx.font = '600 17px "Cascadia Mono", monospace';
      ctx.fillText('F = G · (m₁m₂ / r²) → 0.0000 N   ·   APOGEE: 408.2 km', 130, 788);

      ctx.save();
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.42)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(1835, 160); ctx.lineTo(1835, 920); ctx.stroke();
      for (let ry = 180; ry <= 900; ry += 36) {
        const major = ry % 144 === 0;
        ctx.beginPath(); ctx.moveTo(1835 - (major ? 22 : 10), ry); ctx.lineTo(1835, ry); ctx.stroke();
        if (major) {
          ctx.fillStyle = 'rgba(147, 197, 253, 0.65)'; ctx.font = '600 13px "Cascadia Mono", monospace'; ctx.textAlign = 'right';
          ctx.fillText(`${Math.round(520 - (ry - 180) * 0.4)}km`, 1805, ry + 5);
        }
      }
      ctx.restore();

      for (let i = 0; i < 6; i++) {
        const a = t * 1.1 + (i / 6) * Math.PI * 2;
        drawGeminiStar(ctx, 1260 + Math.cos(a) * 470, 530 + Math.sin(a) * 210, 12 + (i % 2) * 8, {
          color: i % 2 ? '#F5F1E8' : '#60A5FA', glow: 14,
        });
      }
    });
    drawCelestialHUD(ctx, { t, label: 'STAR-ENGINE // ZERO-G', status: 'WEIGHTLESSNESS ACTIVE' });
    drawImpactFlash(ctx, (1 - smoothstep(20.50, 20.68, t)) * 0.5, '#93C5FD');
    return;
  }

  // ---- #09 SHOT F3 (25.10 – 29.709s): V6 4-LAYER 2.5D PARALLAX MANGA PANEL-BREAK TRIPTYCH! ----
  const p = clamp((t - 25.10) / (29.709 - 25.10), 0, 1);
  const cam9 = computeShotCam(t, 25.10, 29.709, {
    style: 'glideIn', zoomStart: 1.0, zoomEnd: 1.05 + smoothstep(0.78, 1.0, p) * 0.10, entryZoom: 0.04, audio,
  });
  const p1 = clamp((t - 25.10) / 0.45, 0, 1);
  const p2 = clamp((t - 25.85) / 0.45, 0, 1);
  const p3 = clamp((t - 26.60) / 0.45, 0, 1);

  withParallax(ctx, cam9, 0.38, () => {
    // V11 RICH EDITORIAL SWISS BLUEPRINT BACKDROP (#09): Eliminates plain cream sparsity with dense architectural grids, chroma bars & orbital coordinates!
    drawEditorialPaper(ctx, POLARITY.cream, { gridAlpha: 0.16, regAlpha: 0.65, accentBar: true });
    ctx.save();
    // Diagonal drafting accent band + crisp blueprint elevation lines
    ctx.fillStyle = 'rgba(29, 78, 216, 0.11)';
    ctx.beginPath(); ctx.moveTo(0, 720); ctx.lineTo(1920, 410); ctx.lineTo(1920, 770); ctx.lineTo(0, 1080); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(29, 78, 216, 0.24)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, 720); ctx.lineTo(1920, 410); ctx.moveTo(0, 180); ctx.lineTo(1920, 180); ctx.moveTo(0, 900); ctx.lineTo(1920, 900); ctx.stroke();
    // Fine Swiss cross-reticle & repeating graphic typography watermark
    ctx.font = '900 340px "Segoe UI Black", sans-serif'; ctx.fillStyle = 'rgba(10, 13, 22, 0.065)';
    ctx.textAlign = 'center'; ctx.fillText('01  02  03', 960, 585);
    ctx.fillStyle = 'rgba(29, 78, 216, 0.28)'; ctx.font = '700 13px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
    ctx.fillText('TRIPTYCH // ACT_01_GENESIS   ·   SYNC: 130.0 BPM   ·   GRAVITY: 0.00 G', 82, 86);
    ctx.textAlign = 'right';
    ctx.fillText('0x4D494C49 // MIRACLE_MILK · PLATE_09', 1838, 86);
    // Live 12-semitone real FLAC chroma graphic bars subtly anchoring far left & right margins
    const ch9 = audio?.chroma;
    for (let i = 0; i < 12; i++) {
      const ce = ch9 ? ch9[i] : 0.4;
      ctx.fillStyle = i % 3 === 0 ? '#1D4ED8' : 'rgba(10, 13, 22, 0.32)';
      ctx.fillRect(26, 175 + i * 62, 10 + ce * 28, 12);
      ctx.fillRect(1894 - (10 + ce * 28), 175 + i * 62, 10 + ce * 28, 12);
    }
    ctx.restore();
    // Real FLAC PCM Waveform threading behind the 3 tilted manga panels + Top Ikeda Audio Barcode!
    drawRealPCMOscilloscope(ctx, audio, {
      x: 40, y: 540, w: 1840, amp: 145, t,
      color: '#1D4ED8', accent: '#0A0D16', chromaColor: '#3B82F6', showChroma: false, showGrid: false, alpha: 0.68,
    });
    drawIkedaTestPattern(ctx, t, audio, {
      x: 80, y: 30, w: 1760, h: 30, fg: '#0A0D16', bg: 'rgba(245, 241, 232, 0.86)', accent: '#1D4ED8', alpha: 0.90, seed: 9,
    });
  });

  withParallax(ctx, cam9, 1.15, () => {
    drawSlashPanel(ctx, {
      x: 110, y: 105, w: 515, h: 830, skew: 84, bg: '#070B17', border: '#1D4ED8', borderW: 6,
      progress: p1, slideFrom: 'bottom',
    }, (c) => {
      fx.drawIntegrated(c, art, 'maiden_profile', 370, 945, 760, {
        anchor: 'bottom', t, useVectors: true, blueColor: '#3B82F6', darkColor: '#060912', creamColor: '#F5F1E8',
        codeInShadow: true, codeColor: '#60A5FA', halftone: 0.34, bottomDissolve: 'scanlines', dissolveFrac: 0.15,
        sliceBands: 16, sliceAmp: 8 + kick * 18, misregColor: '#7DD3FC', misregX: 8, misregY: -3,
      });
      c.fillStyle = '#7DD3FC'; c.font = '700 22px "Cascadia Mono", monospace';
      c.fillText('01 // ZERO_G', 200, 165);
    });

    // V11 FIX (#09 CENTER PANEL): Deep sapphire-obsidian backdrop + rich royal-cobalt hair (#2563EB) matching Panels 1 & 3 — ZERO overexposed pale hair!
    drawSlashPanel(ctx, {
      x: 702, y: 105, w: 515, h: 830, skew: 84, bg: '#050D26', border: '#2563EB', borderW: 6,
      progress: p2, slideFrom: 'top',
    }, (c) => {
      const p2g = c.createRadialGradient(960, 520, 40, 960, 520, 420);
      p2g.addColorStop(0, 'rgba(37, 99, 235, 0.42)');
      p2g.addColorStop(1, 'rgba(5, 13, 38, 0)');
      c.fillStyle = p2g; c.fillRect(600, 100, 720, 840);
      draw3DAstrolabe(c, { cx: 960, cy: 520, radius: 265, t: t * 2.1, color: '#38BDF8', accent: '#F5F1E8', rings: 3, alpha: 0.72 });
      fx.drawIntegrated(c, art, 'maiden_falling', 960, 540, 765, {
        anchor: 'center', t, useVectors: true, blueColor: '#2563EB', darkColor: '#060912', creamColor: '#F5F1E8',
        codeInShadow: true, codeColor: '#60A5FA', halftone: 0.32, bottomDissolve: 'none',
        echoes: 2, echoDx: -22, echoColor: '#1D4ED8', rimColor: '#38BDF8', rimAlpha: 0.24,
        misregColor: '#7DD3FC', misregX: 6, misregY: -3,
      });
      c.fillStyle = '#7DD3FC'; c.font = '700 22px "Cascadia Mono", monospace';
      c.fillText('02 // TWIN_STAR', 792, 165);
    });

    drawSlashPanel(ctx, {
      x: 1295, y: 105, w: 515, h: 830, skew: 84, bg: '#070B17', border: '#1D4ED8', borderW: 6,
      progress: p3, slideFrom: 'bottom',
    }, (c) => {
      fx.drawVectorLaserContour(c, art, 'maiden_awakened_gaze', 1550, 945, 795, {
        anchor: 'bottom', t: t * 2, progress: 1, color: '#7DD3FC', lineWidth: 1.8, alpha: 0.55, layer: 'blue',
      });
      fx.drawIntegrated(c, art, 'maiden_awakened_gaze', 1550, 945, 795, {
        anchor: 'bottom', t, useVectors: true, blueColor: '#3B82F6', darkColor: '#060912', creamColor: '#F5F1E8',
        codeInShadow: true, codeColor: '#7DD3FC', halftone: 0.34, bottomDissolve: 'scanlines', dissolveFrac: 0.15,
        sliceBands: 16, sliceAmp: -8 - kick * 18, misregColor: '#38BDF8', misregX: -8, misregY: 4,
      });
      c.fillStyle = '#7DD3FC'; c.font = '700 22px "Cascadia Mono", monospace';
      c.fillText('03 // AWAKEN', 1385, 165);
    });
  });

  withParallax(ctx, cam9, 1.66, () => {
    draw3DAstrolabe(ctx, { cx: 960, cy: 520, radius: 660, t: -t * 1.1, color: '#1D4ED8', accent: '#0A0D16', rings: 2, alpha: 0.48 });
    // True 2.5D Panel-Break floating geometric star-prism shards crossing IN FRONT of the panel dividers!
    for (const [sx, sy, r] of [[650, 260, 26], [1265, 310, 22], [625, 760, 18], [1285, 730, 24]]) {
      drawGeminiStar(ctx, sx + Math.sin(t * 2.5 + sy) * 10, sy + Math.cos(t * 2.2 + sx) * 8, r + kick * 8, {
        color: '#F5F1E8', strokeColor: '#1D4ED8', lineWidth: 3.5,
      });
    }
    drawKineticWord(ctx, 'world.execute(me);', 960, 1005, {
      size: 52, progress: p1, color: '#F5F1E8', boxBg: '#0A0D16', shadowColor: '#1D4ED8', shadowDx: 8, shadowDy: 8,
      font: '"Cascadia Mono", "Consolas", monospace', tracking: 8,
    });
  });
  drawImpactFlash(ctx, smoothstep(29.42, 29.709, t) * 0.85, '#FFFFFF');
}
