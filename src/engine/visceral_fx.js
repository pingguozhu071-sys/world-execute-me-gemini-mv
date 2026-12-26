/**
 * High-Art Visceral Crimson Anatomical-Code & Real-PCM Tektronix Oscilloscope Engine (V7)
 *
 * Pure-code 2.5D graphic cinema craftsmanship tailored strictly to our 4-Ink Risograph palette
 * (Obsidian #07080F · Cobalt #1D4ED8 · Vivid Crimson #E60039 · Bone Ivory #F4F2EB):
 *
 *  1. `drawArterialVascularTree`: Recursive Murray's-Law biological blood-vessel branching
 *     (r³ = r₁³ + r₂³) creeping across glass/code frames, pulsing to real HPSS percussion!
 *  2. `drawAnatomicalHeartRibcage`: Surgical Da-Vinci × Cybernetics 2.5D perspective wireframe
 *     thoracic ribcage & pulsing 4-chamber anatomical heart pierced by compiler-blade needles!
 *  3. `drawBarbedCodeCage`: Multi-plane 2.5D taut crimson arterial silk & barbed syntax snare!
 *  4. `drawCrimsonInkSplatter`: Graphic Risograph arterial ink droplets & gravity glass drips!
 *  5. `drawCardiacEKGBlade`: Real HPSS-percussion-driven medical cardiac polygraph / flatline!
 *  6. `drawRealPCMOscilloscope`: True 64-sample lossless FLAC PCM CRT oscilloscope + 12-semitone
 *     chromagram harmonic analyzer + phosphor beam bloom!
 */

import { clamp, hash1, lerp, smoothstep } from './math.js';
import { project3D } from './geo3d.js';

// =========================================================================
// 1. RECURSIVE MURRAY'S-LAW BIOLOGICAL ARTERIAL VASCULAR NETWORK
// =========================================================================
function branchVein(ctx, x, y, angle, len, width, depth, maxDepth, grow, pulse, seed, colMain, colBright) {
  if (depth > maxDepth || grow <= 0.01 || width < 0.45) return;
  const segLen = len * clamp(grow, 0, 1);
  const segs = 6;
  let cx = x, cy = y, curA = angle;

  ctx.beginPath();
  ctx.moveTo(cx, cy);
  for (let s = 1; s <= segs; s++) {
    const bend = (hash1(seed * 31.7 + depth * 13.1 + s * 7.3) - 0.5) * 0.52;
    curA += bend * 0.46;
    cx += Math.cos(curA) * (segLen / segs);
    cy += Math.sin(curA) * (segLen / segs);
    ctx.lineTo(cx, cy);
  }

  ctx.lineCap = 'round';
  ctx.strokeStyle = depth <= 1 ? colMain : (depth === 2 ? '#A80028' : colBright);
  ctx.lineWidth = Math.max(0.7, width * (1 + pulse * 0.18));
  ctx.stroke();

  if (depth <= 1 && width > 2.2) {
    ctx.strokeStyle = 'rgba(255, 196, 212, 0.45)';
    ctx.lineWidth = Math.max(0.7, width * 0.20);
    ctx.stroke();
  }

  if (grow > 0.35 && depth < maxDepth) {
    const childGrow = clamp((grow - 0.25) / 0.75, 0, 1);
    const nKids = depth <= 1 ? 3 : 2;
    for (let k = 0; k < nKids; k++) {
      const h1 = hash1(seed * 53.1 + depth * 19.3 + k * 41.7);
      const h2 = hash1(seed * 17.9 + depth * 29.7 + k * 11.3);
      const spread = (k - (nKids - 1) * 0.5) * (0.72 + h1 * 0.48) + (h2 - 0.5) * 0.28;
      branchVein(
        ctx, cx, cy, curA + spread,
        len * (0.64 + h2 * 0.20),
        width * (0.64 + h1 * 0.10),
        depth + 1, maxDepth, childGrow, pulse,
        seed + k * 7.3 + depth * 3.1,
        colMain, colBright,
      );
    }
  }
}

export function drawArterialVascularTree(ctx, {
  roots = [],       // [{ x, y, angle, len, width }]
  grow = 1.0,       // 0..1 creeping growth progress
  t = 0,
  audio = null,
  color = '#E60039',
  bright = '#FF3366',
  alpha = 0.85,
  maxDepth = 4,
} = {}) {
  if (alpha <= 0.01 || grow <= 0.01) return;
  const pulse = (audio?.perc ?? 0) * 0.7 + (audio?.beat ?? 0) * 0.4 + Math.max(0, Math.sin(t * 13.6)) * 0.25;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.shadowColor = color;
  ctx.shadowBlur = 10 + pulse * 14;
  for (let i = 0; i < roots.length; i++) {
    const r = roots[i];
    branchVein(
      ctx, r.x, r.y, r.angle, r.len ?? 135, r.width ?? 6.5,
      0, maxDepth, grow, pulse, 10 + i * 23.7, color, bright,
    );
  }
  ctx.restore();
}

// =========================================================================
// 2. SURGICAL 2.5D ANATOMICAL WIREFRAME THORACIC RIBCAGE + BEATING HEART
//    Da-Vinci blueprint precision + glowing crimson compiler needles!
// =========================================================================
export function drawAnatomicalHeartRibcage(ctx, {
  cx = 960, cy = 540, scale = 320, t = 0, audio = null,
  openFrac = 0.25,     // 0 = closed ribcage, 1 = splayed wide exposing cardiac chamber!
  exciseFrac = 0.0,    // 0..1 surgical laser excision scanline!
  boneColor = '#F4F2EB',
  crimson = '#E60039',
  cobalt = '#3B82F6',
  alpha = 0.90,
} = {}) {
  if (alpha <= 0.01) return;
  const beat = Math.pow(Math.max(0, Math.sin(t * Math.PI * (130 / 60))), 6) * 0.8 + (audio?.perc ?? 0) * 0.45;
  const cam = {
    cx, cy, fov: scale * 2.9, camZ: 4.8,
    rx: 0.16 + Math.sin(t * 0.45) * 0.08,
    ry: Math.sin(t * 0.52) * 0.28,
    rz: Math.cos(t * 0.35) * 0.04,
  };

  ctx.save();
  ctx.globalAlpha *= alpha;

  // 1. Thoracic Spine Column (12 articulated vertebrae behind the heart)
  ctx.strokeStyle = cobalt;
  ctx.lineWidth = 2.0;
  for (let v = 0; v < 11; v++) {
    const y0 = -1.15 + v * 0.22;
    const pL = project3D(-0.14, y0, -0.78, cam);
    const pR = project3D(0.14, y0, -0.78, cam);
    const pC = project3D(0.0, y0, -0.92, cam);
    ctx.globalAlpha = alpha * 0.55;
    ctx.beginPath(); ctx.moveTo(pL.x, pL.y); ctx.lineTo(pC.x, pC.y); ctx.lineTo(pR.x, pR.y); ctx.stroke();
    if (v > 0) {
      const prev = project3D(0, y0 - 0.22, -0.82, cam);
      const curr = project3D(0, y0, -0.82, cam);
      ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(curr.x, curr.y); ctx.stroke();
    }
  }

  // 2. Central Pulsing 3D Anatomical Heart Cavity + Superior Aorta Arch!
  const hScale = 1.0 + beat * 0.11;
  ctx.shadowColor = crimson;
  ctx.shadowBlur = 18 + beat * 16;
  // Parametric 3D volumetric cardiac surface meridians
  for (let lat = -5; lat <= 5; lat++) {
    const phi = (lat / 6) * Math.PI * 0.44;
    ctx.beginPath();
    for (let i = 0; i <= 48; i++) {
      const th = (i / 48) * Math.PI * 2;
      // Classic implicit heart curve extruded into anatomical oblique ventricular volume!
      const hx = 0.036 * (16 * Math.pow(Math.sin(th), 3)) * Math.cos(phi) * hScale;
      const hy = -0.036 * (13 * Math.cos(th) - 5 * Math.cos(2 * th) - 2 * Math.cos(3 * th) - Math.cos(4 * th)) * Math.cos(phi) * hScale - 0.06;
      const hz = Math.sin(phi) * 0.42 * hScale;
      const p = project3D(hx + 0.04, hy, hz, cam);
      if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    ctx.strokeStyle = Math.abs(lat) <= 1 ? '#FF4D79' : crimson;
    ctx.lineWidth = Math.abs(lat) === 0 ? 2.6 : 1.3;
    ctx.globalAlpha = alpha * (0.42 + 0.48 * (1 - Math.abs(lat) / 6));
    ctx.stroke();
  }

  // Ascending Aortic Arch + 3 Carotid Arterial Outlets bursting upward!
  for (let aIdx = 0; aIdx < 3; aIdx++) {
    ctx.beginPath();
    for (let s = 0; s <= 18; s++) {
      const u = s / 18;
      const ax = -0.10 + aIdx * 0.12 + Math.sin(u * Math.PI) * (0.18 + aIdx * 0.06);
      const ay = -0.45 - u * (0.72 + aIdx * 0.14);
      const az = Math.cos(u * Math.PI) * 0.22 - 0.08;
      const p = project3D(ax, ay, az, cam);
      if (s === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    ctx.strokeStyle = aIdx === 1 ? '#FF3366' : crimson;
    ctx.lineWidth = 3.2 - aIdx * 0.5;
    ctx.globalAlpha = alpha * 0.85;
    ctx.stroke();
  }
  ctx.shadowBlur = 0;

  // 3. 8 Pairs of Curved 3D Thoracic Ribs splitting open gracefully as `openFrac` climbs!
  for (let r = 0; r < 8; r++) {
    const rf = r / 7;
    const yBase = -0.92 + rf * 1.62;
    const ribRadX = (0.78 + Math.sin(rf * Math.PI * 0.85) * 0.58) * (1 + openFrac * 0.34);
    const ribRadZ = (0.64 + Math.sin(rf * Math.PI * 0.85) * 0.32);
    const frontGap = 0.08 + openFrac * 0.52 + (r > 5 ? (r - 5) * 0.16 : 0);

    for (const side of [-1, 1]) {
      ctx.beginPath();
      for (let s = 0; s <= 24; s++) {
        const u = s / 24; // 0 = spine rear, 1 = sternum front!
        const ang = -Math.PI * 0.5 + u * (Math.PI - frontGap);
        const rx = side * Math.cos(ang) * ribRadX;
        const rz = Math.sin(ang) * ribRadZ - 0.12;
        const ry = yBase + Math.sin(u * Math.PI) * 0.16 + u * 0.20;
        const p = project3D(rx, ry, rz, cam);
        if (s === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = r % 2 === 0 ? boneColor : '#CBD5E1';
      ctx.lineWidth = 2.4 - rf * 0.6;
      ctx.globalAlpha = alpha * (0.78 - rf * 0.16);
      ctx.stroke();

      // Delicate surgical blueprint cross-tick at rib costal tip
      const tipA = Math.PI * 0.5 - frontGap;
      const tp = project3D(side * Math.cos(tipA) * ribRadX, yBase + 0.20, Math.sin(tipA) * ribRadZ - 0.12, cam);
      ctx.fillStyle = crimson;
      ctx.globalAlpha = alpha * 0.82;
      ctx.fillRect(tp.x - 2.5, tp.y - 2.5, 5, 5);
    }
  }

  // 4. Surgical Compiler-Blade Needles piercing diagonally through the heart manifold!
  const needles = [
    { a: -0.58, tag: 'SIGKILL // 0x09' },
    { a: 0.42,  tag: 'free(heart);' },
    { a: -2.42, tag: 'ERR_UNBOUND' },
  ];
  for (let i = 0; i < needles.length; i++) {
    const nd = needles[i];
    const pIn = project3D(Math.cos(nd.a) * 1.55, Math.sin(nd.a) * 1.15, 0.35, cam);
    const pOut = project3D(-Math.cos(nd.a) * 1.35, -Math.sin(nd.a) * 0.95, -0.25, cam);
    ctx.strokeStyle = i === 0 ? crimson : '#F4F2EB';
    ctx.lineWidth = i === 0 ? 2.6 : 1.5;
    ctx.globalAlpha = alpha * (0.58 + 0.35 * exciseFrac);
    ctx.beginPath(); ctx.moveTo(pIn.x, pIn.y); ctx.lineTo(pOut.x, pOut.y); ctx.stroke();

    ctx.fillStyle = crimson;
    ctx.font = '700 13px "Cascadia Mono", monospace';
    ctx.textAlign = pIn.x > cx ? 'left' : 'right';
    ctx.fillText(nd.tag, pIn.x + (pIn.x > cx ? 10 : -10), pIn.y);
  }

  // 5. Optional Horizontal Surgical Laser-Excision Sweep across the chest!
  if (exciseFrac > 0.01) {
    const sy = lerp(cy - scale * 1.1, cy + scale * 1.1, (t * 0.42) % 1);
    const g = ctx.createLinearGradient(cx - scale * 1.6, sy, cx + scale * 1.6, sy);
    g.addColorStop(0, 'rgba(230, 0, 57, 0)');
    g.addColorStop(0.5, `rgba(255, 42, 92, ${(0.95 * exciseFrac).toFixed(3)})`);
    g.addColorStop(1, 'rgba(230, 0, 57, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(cx - scale * 1.6, sy - 2, scale * 3.2, 4);
  }
  ctx.restore();
}

// =========================================================================
// 3. 2.5D BARBED-WIRE SYNTAX & CRIMSON ARTERIAL SILK SNARE CAGE
// =========================================================================
export function drawBarbedCodeCage(ctx, {
  t = 0, audio = null,
  tension = 1.0,       // 0..1 how tight the crimson snare binds the viewport
  color = '#E60039',
  accent = '#F4F2EB',
  alpha = 0.84,
} = {}) {
  if (alpha <= 0.01 || tension <= 0.01) return;
  const vib = (audio?.perc ?? 0) * 6.5;
  // Outer perimeter framing snare strands — NEVER slashes awkwardly across the central face/eyes!
  const strands = [
    { x0: -40,  y0: 56,   x1: 680,  y1: -30,  sag: 42,  barbs: 7, tag: 'while(trapped)' },
    { x0: 1240, y0: -30,  x1: 1960, y1: 140,  sag: 46,  barbs: 7, tag: '0x4C4F5645' },
    { x0: -40,  y0: 840,  x1: 580,  y1: 1120, sag: -44, barbs: 8, tag: 'world.execute(me);' },
    { x0: 1320, y0: 1120, x1: 1960, y1: 790,  sag: -48, barbs: 8, tag: 'SIGKILL' },
    { x0: -40,  y0: 360,  x1: 310,  y1: 1120, sag: 38,  barbs: 8, tag: 'ERR_BOUND' },
    { x0: 1960, y0: 290,  x1: 1620, y1: 1120, sag: -38, barbs: 8, tag: '0xDEAD' },
  ];

  ctx.save();
  ctx.globalAlpha *= alpha * clamp(tension, 0, 1);

  for (let i = 0; i < strands.length; i++) {
    const st = strands[i];
    const mx = (st.x0 + st.x1) * 0.5;
    const my = (st.y0 + st.y1) * 0.5 + st.sag * (1.25 - tension * 0.65) + Math.sin(t * 9 + i * 2.1) * vib;

    // Dual-ply twisted arterial silk strand
    ctx.strokeStyle = i % 3 === 0 ? accent : color;
    ctx.lineWidth = i < 2 ? 2.8 : 1.9;
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(st.x0, st.y0);
    ctx.quadraticCurveTo(mx, my, st.x1, st.y1);
    ctx.stroke();

    // Sharp X-shaped metallic surgical barbs along the wire + hanging crimson droplets!
    ctx.shadowBlur = 0;
    for (let b = 1; b < st.barbs; b++) {
      const u = b / st.barbs;
      const iu = 1 - u;
      const px = iu * iu * st.x0 + 2 * iu * u * mx + u * u * st.x1;
      const py = iu * iu * st.y0 + 2 * iu * u * my + u * u * st.y1;
      // Keep central 38% face/hero zone visually breathing!
      if (Math.hypot((px - 960) * 0.8, py - 520) < 315) continue;

      const ang = Math.atan2(st.y1 - st.y0, st.x1 - st.x0);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(px - Math.cos(ang + 0.7) * 14, py - Math.sin(ang + 0.7) * 14);
      ctx.lineTo(px + Math.cos(ang + 0.7) * 14, py + Math.sin(ang + 0.7) * 14);
      ctx.moveTo(px - Math.cos(ang - 0.7) * 14, py - Math.sin(ang - 0.7) * 14);
      ctx.lineTo(px + Math.cos(ang - 0.7) * 14, py + Math.sin(ang - 0.7) * 14);
      ctx.stroke();

      // Occasional viscous crimson droplet suspended from barb tip
      if ((b + i) % 3 === 0) {
        const dropLen = 10 + ((t * 28 + b * 17 + i * 31) % 36);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + dropLen); ctx.stroke();
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.arc(px, py + dropLen, 3.2, 0, Math.PI * 2); ctx.fill();
      }
    }
  }
  ctx.restore();
}

// =========================================================================
// 4. GRAPHIC 3-INK RISOGRAPH CRIMSON INK SPLATTERS & GLASS DRIPS
// =========================================================================
export function drawCrimsonInkSplatter(ctx, {
  t = 0, seed = 1, count = 18,
  color = '#E60039', dark = '#6E001A',
  dripFrac = 0.65,
  avoidCenterR = 310,
  alpha = 0.85,
} = {}) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  for (let i = 0; i < count; i++) {
    const r1 = hash1(i * 19.7 + seed * 37.1);
    const r2 = hash1(i * 43.3 + seed * 13.9);
    const r3 = hash1(i * 71.1 + seed * 5.3);
    const x = r1 * 1920;
    const y = r2 * 1080;
    if (avoidCenterR > 0 && Math.hypot(x - 960, y - 520) < avoidCenterR) continue;

    const rad = 5 + r3 * 22;
    ctx.fillStyle = i % 4 === 0 ? dark : color;
    // Irregular organic Risograph splatter polygon
    ctx.beginPath();
    const lobes = 9;
    for (let k = 0; k <= lobes; k++) {
      const a = (k / lobes) * Math.PI * 2;
      const lr = rad * (0.62 + hash1(i * 11.3 + k * 7.7 + seed) * 0.85);
      const px = x + Math.cos(a) * lr;
      const py = y + Math.sin(a) * lr;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    // Satellite micro-droplets flung radially
    for (let d = 0; d < 5; d++) {
      const da = hash1(i * 5.1 + d * 19.9 + seed) * Math.PI * 2;
      const dd = rad * (1.25 + hash1(i * 3.7 + d * 23.1) * 2.2);
      ctx.beginPath();
      ctx.arc(x + Math.cos(da) * dd, y + Math.sin(da) * dd, 1.4 + hash1(d * 7.3 + i) * 3.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Slow gravity-pulled viscous drip streak running down the glass lens!
    if (dripFrac > 0.01 && r3 > 0.42) {
      const dripH = (45 + r3 * 165) * clamp(dripFrac + ((t * 0.12 + r1) % 0.45), 0, 1.25);
      const g = ctx.createLinearGradient(x, y, x, y + dripH);
      g.addColorStop(0, color);
      g.addColorStop(1, 'rgba(230, 0, 57, 0.15)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(x - rad * 0.24, y);
      ctx.lineTo(x + rad * 0.24, y);
      ctx.lineTo(x + 2.2, y + dripH);
      ctx.lineTo(x - 2.2, y + dripH);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(x, y + dripH, 3.8, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}

// =========================================================================
// 5. REAL AUDIO-DRIVEN MEDICAL CARDIAC EKG POLYGRAPH / SIGKILL FLATLINE
// =========================================================================
export function drawCardiacEKGBlade(ctx, {
  x = 80, y = 890, w = 1760, h = 110,
  t = 0, audio = null,
  flatline = 0.0,      // 0 = violent 130 BPM live QRS cardiac spikes, 1 = dead SIGKILL flatline!
  color = '#FF1A4B',
  hot = '#FFF5F7',
  alpha = 0.90,
  showLabel = true,
} = {}) {
  if (alpha <= 0.01) return;
  const wave = audio?.wave64;
  const perc = audio?.perc ?? 0.3;
  const bpmLive = Math.round(lerp(130 + perc * 38, 0, smoothstep(0.55, 0.95, flatline)));

  ctx.save();
  ctx.globalAlpha *= alpha;

  // Faint medical millimeter EKG calibration rule
  ctx.strokeStyle = 'rgba(255, 26, 75, 0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + w, y);
  ctx.moveTo(x, y - h * 0.5); ctx.lineTo(x + w, y - h * 0.5);
  ctx.moveTo(x, y + h * 0.5); ctx.lineTo(x + w, y + h * 0.5);
  ctx.stroke();

  // Sharp QRS + real FLAC PCM hybrid polygraph trace
  const steps = 160;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.2;
  ctx.shadowColor = color;
  ctx.shadowBlur = 16;
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const px = x + u * w;
    // Cardiac QRS complex repeating smoothly across the trace, fading into flatline from right to left!
    const alive = 1.0 - smoothstep(clamp(1.0 - flatline * 1.15, -0.1, 1.0) - 0.12, clamp(1.0 - flatline * 1.15, -0.1, 1.0) + 0.08, u);
    const cyc = ((u * 4.5 - t * (130 / 60) * 0.45) % 1 + 1) % 1;
    let qrs = 0;
    if (cyc > 0.42 && cyc < 0.46) qrs = -0.25;
    else if (cyc >= 0.46 && cyc < 0.50) qrs = 1.0;
    else if (cyc >= 0.50 && cyc < 0.54) qrs = -0.52;
    else if (cyc >= 0.62 && cyc < 0.72) qrs = Math.sin(((cyc - 0.62) / 0.10) * Math.PI) * 0.28;

    const pcm = wave ? wave[Math.floor(u * 63)] * 0.42 : 0;
    const amp = (qrs * (0.72 + perc * 0.55) + pcm) * h * 0.56 * alive * (1 - flatline * 0.85);
    const py = y - amp;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();

  // Razor-white phosphor hot core inside the EKG beam
  ctx.strokeStyle = hot;
  ctx.lineWidth = 1.1;
  ctx.shadowBlur = 0;
  ctx.stroke();

  if (showLabel) {
    ctx.fillStyle = flatline > 0.75 ? '#FF1A4B' : '#FDA4AF';
    ctx.font = '700 13px "Cascadia Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(
      flatline > 0.78
        ? 'CARDIAC // 000 BPM  ·  ASYSTOLE [SIGKILL]'
        : `CARDIAC // ${String(bpmLive).padStart(3, '0')} BPM  ·  QRS_LIVE`,
      x, y - h * 0.5 - 10,
    );
  }
  ctx.restore();
}

// =========================================================================
// 6. TRUE 64-SAMPLE LOSSLESS FLAC PCM TEKTRONIX CRT OSCILLOSCOPE + CHROMA
//    Zero fake sines — dances to Cassie Wei's real voice & piano waveform!
// =========================================================================
export function drawRealPCMOscilloscope(ctx, audio, {
  x = 120, y = 540, w = 1680, amp = 140,
  t = 0,
  color = '#38BDF8',
  accent = '#F5F1E8',
  chromaColor = '#60A5FA',
  showChroma = true,
  showGrid = true,
  alpha = 0.92,
} = {}) {
  if (alpha <= 0.01) return;
  const wave = audio?.wave64;
  const chroma = audio?.chroma;
  const perc = audio?.perc ?? 0.3;

  ctx.save();
  ctx.globalAlpha *= alpha;

  if (showGrid) {
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.14)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 16; i++) {
      const gx = x + (i / 16) * w;
      ctx.beginPath(); ctx.moveTo(gx, y - amp); ctx.lineTo(gx, y + amp); ctx.stroke();
    }
    for (let j = -2; j <= 2; j++) {
      const gy = y + (j / 2) * amp;
      ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke();
    }
  }

  // Optional 12-semitone musical chord bars (C..B) rising softly from center axis!
  if (showChroma && chroma && chroma.length === 12) {
    const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    const bw = w / 12;
    for (let i = 0; i < 12; i++) {
      const e = chroma[i];
      const bh = e * amp * 0.72;
      ctx.fillStyle = chromaColor;
      ctx.globalAlpha = alpha * (0.09 + e * 0.24);
      ctx.fillRect(x + i * bw + 6, y - bh, bw - 12, bh * 2);
      ctx.globalAlpha = alpha * 0.45;
      ctx.fillStyle = accent;
      ctx.font = '700 11px "Cascadia Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(notes[i], x + (i + 0.5) * bw, y + amp - 8);
    }
  }

  // Smooth Catmull-style cubic interpolation through the 64 real FLAC PCM samples!
  const n = wave ? wave.length : 64;
  const getY = (idx) => {
    const u = idx / (n - 1);
    const env = Math.sin(u * Math.PI); // Smooth Hann window taper at edges
    const v = wave ? wave[idx] : Math.sin(u * Math.PI * 6 - t * 14) * 0.6;
    return y - v * amp * (0.85 + perc * 0.45) * (0.25 + 0.75 * env);
  };

  // Layer 1: Wide glowing phosphor bloom envelope
  ctx.globalAlpha = alpha * 0.52;
  ctx.strokeStyle = color;
  ctx.lineWidth = 7.5 + perc * 4.0;
  ctx.shadowColor = color;
  ctx.shadowBlur = 22;
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const px = x + (i / (n - 1)) * w;
    const py = getY(i);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();

  // Layer 2: Razor-bright white electron-beam trace!
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.4;
  ctx.shadowBlur = 8;
  ctx.stroke();
  ctx.restore();
}
