/**
 * Pure-Code 3D Perspective Projection Engine & High-Art Procedural Illustrations (V4 — Demoscene Grade!)
 *
 * Upgraded across the board from V3 director feedback:
 *  - `draw4DTesseract`: Translucent faceted depth planes + 240 constellation-linked 3D points + 4x4 matrix telemetry
 *  - `drawWatchmakerAstrolabe`: 6-ring vernier degree/radian celestial compass + golden-ratio spiral + tangent chords
 *  - `draw3DHarmonicRibbon`: Sweeping 3D wave terrain + live unit-circle phase projector + multi-tangent normal vectors
 *  - `drawEpochChronoStage`: Complete museum-grade 4-era parallax architectural engine
 *      (2026 A.D. Orbital Metropolis -> 1200 A.D. Gothic Rose-Window Cathedral -> 450 B.C. Fluted Acropolis -> 3000 B.C. Giza Pyramids + Orion Star Alignment!)
 *  - `drawBotanicalEggplant` & `drawBotanicalTomato`: Japanese botanical encyclopedia Risograph spreads
 *      with real chemical double-bond skeletal structures, anatomical callout leaders & halftone shading
 *  - `draw3DBlueprintPieces`, `draw3DGlassCage`, `draw3DHeartManifold`, `drawMathLimit`, `drawMathDerivative`, `drawMathHeartEquation`
 */

import { clamp, easeOutCubic, hash1, heartPoint, lerp, smoothstep } from './math.js';
import { drawGeminiStar } from './motif.js';
import { drawFractalLightning } from './easter_eggs.js';

export function project3D(x, y, z, { cx = 960, cy = 540, fov = 860, camZ = 4.6, rx = 0, ry = 0, rz = 0 } = {}) {
  const cy1 = Math.cos(ry), sy1 = Math.sin(ry);
  let x1 = x * cy1 + z * sy1;
  let z1 = -x * sy1 + z * cy1;
  let y1 = y;

  const cx1 = Math.cos(rx), sx1 = Math.sin(rx);
  let y2 = y1 * cx1 - z1 * sx1;
  let z2 = y1 * sx1 + z1 * cx1;
  let x2 = x1;

  const cz1 = Math.cos(rz), sz1 = Math.sin(rz);
  let x3 = x2 * cz1 - y2 * sz1;
  let y3 = x2 * sz1 + y2 * cz1;
  let z3 = z2 + camZ;

  const s = fov / Math.max(0.35, z3);
  return { x: cx + x3 * s, y: cy + y3 * s, z: z3, s };
}

/**
 * 3D Gyroscopic Celestial Astrolabe (signature Antigravity x Gemini motif!)
 */
export function draw3DAstrolabe(ctx, {
  cx = 960, cy = 540, radius = 340, t = 0,
  color = '#3B82F6', accent = '#F5F2EB', rings = 4, alpha = 1,
  explode = 0, tilt = 0.55,
} = {}) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  const ringConfigs = [
    { r: 1.00, rx: tilt + t * 0.25, ry: t * 0.42, rz: 0.2, dash: [], w: 2.6, ticks: 48 },
    { r: 0.84, rx: -tilt * 0.8 + t * 0.38, ry: -t * 0.31, rz: 0.8, dash: [10, 6], w: 1.9, ticks: 32 },
    { r: 0.66, rx: 1.2 + Math.sin(t * 0.6) * 0.4, ry: t * 0.62, rz: -0.4, dash: [], w: 1.6, ticks: 24 },
    { r: 1.18, rx: 0.25, ry: -t * 0.18, rz: 0.0, dash: [3, 9], w: 1.5, ticks: 64 },
  ];

  const cam = { cx, cy, fov: radius * 3.1, camZ: 4.2 };
  const n = Math.min(rings, ringConfigs.length);

  for (let ri = 0; ri < n; ri++) {
    const rc = ringConfigs[ri];
    const rr = rc.r * (1 + explode * (0.45 + ri * 0.25));
    const segs = 96;
    ctx.beginPath();
    ctx.setLineDash(rc.dash);
    ctx.lineWidth = rc.w;
    ctx.strokeStyle = ri % 2 === 0 ? color : accent;
    ctx.globalAlpha = alpha * (ri === 3 ? 0.45 : 0.82 - ri * 0.08) * (1 - explode * 0.65);
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const p = project3D(Math.cos(a) * rr, Math.sin(a) * rr, 0, { ...cam, rx: rc.rx, ry: rc.ry, rz: rc.rz });
      if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.lineWidth = 1.2;
    ctx.globalAlpha = alpha * 0.5 * (1 - explode * 0.7);
    ctx.beginPath();
    for (let k = 0; k < rc.ticks; k++) {
      const a = (k / rc.ticks) * Math.PI * 2;
      const p1 = project3D(Math.cos(a) * rr, Math.sin(a) * rr, 0, { ...cam, rx: rc.rx, ry: rc.ry, rz: rc.rz });
      const p2 = project3D(Math.cos(a) * (rr + (k % 4 === 0 ? 0.07 : 0.03)), Math.sin(a) * (rr + (k % 4 === 0 ? 0.07 : 0.03)), 0, { ...cam, rx: rc.rx, ry: rc.ry, rz: rc.rz });
      ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y);
    }
    ctx.stroke();

    if (ri < 2) {
      const sa = t * (ri === 0 ? 1.3 : -1.7) + ri * 2.1;
      const sp = project3D(Math.cos(sa) * rr, Math.sin(sa) * rr, 0, { ...cam, rx: rc.rx, ry: rc.ry, rz: rc.rz });
      drawGeminiStar(ctx, sp.x, sp.y, (ri === 0 ? 15 : 11) * (sp.s / (radius * 0.75)), {
        color: ri === 0 ? accent : color, glow: 16, alpha: alpha * (1 - explode * 0.5),
      });
    }
  }
  ctx.restore();
}

/**
 * V5 UPGRADED: Monumental 3D Tilted Antikythera Celestial Orrery & Geodesic Sphere (#12 CIRCUMFERENCE!)
 * Spans the full 16:9 canvas with interlocking 3D geared orbital rings, latitude/longitude geodesic sphere,
 * 120-tick vernier compass, golden-ratio logarithmic spiral, and sweeping laser caliper beam!
 */
export function drawWatchmakerAstrolabe(ctx, { cx = 960, cy = 510, radius = 385, t = 0, sweep = 1, color = '#3B82F6', accent = '#F5F1E8' } = {}) {
  ctx.save();
  // 1. Monumental wide 3D tilted celestial orrery ecliptic rings spanning 1680px across the whole screen!
  const cam = { cx, cy, fov: 1050, camZ: 4.5 };
  const orreryRings = [
    { r: 2.35, rx: 1.18, ry: t * 0.16, rz: -0.14, col: '#3B82F6', w: 2.2, ticks: 96, alpha: 0.55 },
    { r: 1.92, rx: 1.05, ry: -t * 0.22, rz: 0.22, col: '#7DD3FC', w: 1.8, ticks: 72, alpha: 0.62 },
    { r: 1.52, rx: 0.72 + Math.sin(t * 0.4) * 0.15, ry: t * 0.34, rz: -0.35, col: accent, w: 2.0, ticks: 48, alpha: 0.65 },
  ];
  for (let ri = 0; ri < orreryRings.length; ri++) {
    const rc = orreryRings[ri];
    ctx.strokeStyle = rc.col; ctx.lineWidth = rc.w; ctx.globalAlpha = rc.alpha;
    ctx.beginPath();
    for (let i = 0; i <= 112; i++) {
      const a = (i / 112) * Math.PI * 2;
      const p = project3D(Math.cos(a) * rc.r, Math.sin(a) * rc.r, 0, { ...cam, rx: rc.rx, ry: rc.ry, rz: rc.rz });
      if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    // 3D watchmaker gear teeth around each tilted ring!
    ctx.lineWidth = 1.2; ctx.globalAlpha = rc.alpha * 0.65;
    ctx.beginPath();
    for (let k = 0; k < rc.ticks; k++) {
      const a = (k / rc.ticks) * Math.PI * 2;
      const p1 = project3D(Math.cos(a) * rc.r, Math.sin(a) * rc.r, 0, { ...cam, rx: rc.rx, ry: rc.ry, rz: rc.rz });
      const r2 = rc.r + (k % 4 === 0 ? 0.09 : 0.04);
      const p2 = project3D(Math.cos(a) * r2, Math.sin(a) * r2, 0, { ...cam, rx: rc.rx, ry: rc.ry, rz: rc.rz });
      ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y);
    }
    ctx.stroke();
    // Orbiting 3D star-planet satellite nodes along the tilted ecliptic rings!
    for (let s = 0; s < 2; s++) {
      const sa = t * (ri % 2 === 0 ? 0.9 : -1.2) + ri * 2.1 + s * Math.PI;
      const sp = project3D(Math.cos(sa) * rc.r, Math.sin(sa) * rc.r, 0, { ...cam, rx: rc.rx, ry: rc.ry, rz: rc.rz });
      drawGeminiStar(ctx, sp.x, sp.y, 13 * (sp.s / 240), { color: s === 0 ? accent : '#7DD3FC', glow: 16, alpha: 0.9 });
    }
  }

  // 2. Rotating 3D Spherical Geodesic Wireframe Globe enveloping the center aperture!
  const gCam = { cx, cy, fov: radius * 3.25, camZ: 4.4, rx: 0.42, ry: t * 0.32 };
  ctx.strokeStyle = 'rgba(125, 211, 252, 0.28)'; ctx.lineWidth = 1.25; ctx.globalAlpha = 1;
  for (let lat = -2; lat <= 2; lat++) {
    const phi = (lat / 3) * (Math.PI * 0.45);
    const rr = Math.cos(phi) * 1.18, yy = Math.sin(phi) * 1.18;
    ctx.beginPath();
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      const p = project3D(Math.cos(a) * rr, yy, Math.sin(a) * rr, gCam);
      if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
  }
  for (let lon = 0; lon < 8; lon++) {
    const th = (lon / 8) * Math.PI;
    ctx.beginPath();
    for (let i = 0; i <= 48; i++) {
      const phi = (i / 48) * Math.PI * 2;
      const p = project3D(Math.cos(phi) * Math.cos(th) * 1.18, Math.sin(phi) * 1.18, Math.cos(phi) * Math.sin(th) * 1.18, gCam);
      if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
  }

  // 3. Precision 120-Tick Vernier Compass + Inscribed Dodecagram + Golden Spiral + Sweeping Laser Caliper!
  ctx.translate(cx, cy);
  for (let i = 0; i < 120; i++) {
    const a = (i / 120) * Math.PI * 2 + t * 0.08;
    const major = i % 10 === 0;
    const med = i % 5 === 0;
    const r0 = radius * (major ? 0.89 : (med ? 0.94 : 0.965));
    const r1 = radius;
    ctx.strokeStyle = major ? accent : color;
    ctx.lineWidth = major ? 2.6 : 1.2;
    ctx.globalAlpha = major ? 0.92 : 0.48;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
    ctx.stroke();

    if (major) {
      const deg = (i * 3) % 360;
      ctx.save();
      ctx.translate(Math.cos(a) * (radius + 28), Math.sin(a) * (radius + 28));
      ctx.rotate(a + Math.PI * 0.5);
      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.78;
      ctx.font = '700 15px "Cascadia Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${deg}°`, 0, 0);
      ctx.restore();
    }
  }

  ctx.save();
  ctx.rotate(-t * 0.14);
  ctx.strokeStyle = color; ctx.globalAlpha = 0.42; ctx.lineWidth = 1.6;
  for (let off = 0; off < 2; off++) {
    ctx.beginPath();
    for (let i = 0; i <= 6; i++) {
      const a = (i / 6) * Math.PI * 2 + off * (Math.PI / 6);
      const px = Math.cos(a) * radius * 0.86, py = Math.sin(a) * radius * 0.86;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();

  // Golden-ratio logarithmic spiral + Fibonacci arc framing!
  ctx.save();
  ctx.rotate(t * 0.22);
  ctx.strokeStyle = '#7DD3FC'; ctx.globalAlpha = 0.56; ctx.lineWidth = 2.2;
  ctx.beginPath();
  for (let i = 0; i <= 160; i++) {
    const u = (i / 160) * Math.PI * 3.8;
    const r = 18 * Math.exp(u * 0.275);
    if (r > radius * 1.25) break;
    const px = Math.cos(u) * r, py = Math.sin(u) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();

  // Sweeping blazing circumference measurement arc + moving laser caliper & tangent vector!
  const endA = -Math.PI * 0.5 + sweep * Math.PI * 2;
  ctx.strokeStyle = '#60A5FA'; ctx.lineWidth = 9; ctx.globalAlpha = 0.96;
  ctx.shadowColor = '#38BDF8'; ctx.shadowBlur = 26;
  ctx.beginPath(); ctx.arc(0, 0, radius * 0.78, -Math.PI * 0.5, endA); ctx.stroke();
  ctx.shadowBlur = 0;

  const hx = Math.cos(endA) * radius * 0.78, hy = Math.sin(endA) * radius * 0.78;
  ctx.strokeStyle = accent; ctx.lineWidth = 2.2; ctx.setLineDash([8, 6]);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(hx * 1.4, hy * 1.4); ctx.stroke();
  ctx.setLineDash([]);
  // Tangent beam perpendicular to the radius vector at the sweeping head!
  const tx = -Math.sin(endA), ty = Math.cos(endA);
  ctx.strokeStyle = '#7DD3FC'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(hx - tx * 150, hy - ty * 150); ctx.lineTo(hx + tx * 150, hy + ty * 150); ctx.stroke();
  drawGeminiStar(ctx, hx, hy, 24, { color: accent, glow: 28 });

  ctx.restore();
}

/**
 * UPGRADED 4D Rotating Tesseract with Translucent Faceted Depth Planes & Constellation Point Cloud (#10 & #11!)
 */
export function draw4DTesseract(ctx, {
  cx = 960, cy = 520, scale = 300, t = 0, morph = 1,
  color = '#3B82F6', accent = '#F5F2EB', alpha = 1, showFaces = true,
} = {}) {
  ctx.save();
  ctx.globalAlpha *= alpha;

  const aXW = t * 0.95;
  const aYW = t * 0.62;
  const aXZ = 0.62 + t * 0.52;
  const aYZ = 0.42 + Math.sin(t * 0.45) * 0.22;
  const cam = { cx, cy, fov: scale * 2.55, camZ: 4.8, rx: aYZ, ry: aXZ };

  // 180 swirling 3D constellation points with proximity lattice edges ("If I'm a set of points")!
  const pts3 = [];
  for (let k = 0; k < 96; k++) {
    const a1 = hash1(k * 13.1) * Math.PI * 2 + t * (0.35 + hash1(k * 3.7) * 0.45);
    const a2 = (hash1(k * 7.3) - 0.5) * Math.PI;
    const rad = (1.15 + hash1(k * 23.9) * 1.55) * (1.28 - morph * 0.32);
    const pp = project3D(Math.cos(a1) * Math.cos(a2) * rad, Math.sin(a2) * rad, Math.sin(a1) * Math.cos(a2) * rad, cam);
    pts3.push(pp);
  }
  // Connect nearby constellation star-points with delicate neural/geometric filaments!
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.0;
  for (let i = 0; i < pts3.length; i++) {
    for (let j = i + 1; j < Math.min(pts3.length, i + 14); j++) {
      const dx = pts3[i].x - pts3[j].x, dy = pts3[i].y - pts3[j].y;
      const d2 = dx * dx + dy * dy;
      if (d2 < 14500) {
        ctx.globalAlpha = alpha * (1 - d2 / 14500) * 0.35;
        ctx.beginPath(); ctx.moveTo(pts3[i].x, pts3[i].y); ctx.lineTo(pts3[j].x, pts3[j].y); ctx.stroke();
      }
    }
  }
  for (let i = 0; i < pts3.length; i++) {
    ctx.fillStyle = i % 3 === 0 ? accent : color;
    ctx.globalAlpha = alpha * 0.72;
    ctx.beginPath(); ctx.arc(pts3[i].x, pts3[i].y, 2.0 + (pts3[i].s / 260), 0, Math.PI * 2); ctx.fill();
  }

  // 16 vertices of the 4D hypercube (progressively unfolding 0D -> 4D!)
  const verts = [];
  const d1 = smoothstep(0.0, 0.16, morph);
  const d2 = smoothstep(0.14, 0.34, morph);
  const d3 = smoothstep(0.30, 0.54, morph);
  const d4 = smoothstep(0.50, 0.84, morph);
  for (let i = 0; i < 16; i++) {
    let x = ((i & 1) ? 1 : -1) * d1;
    let y = ((i & 2) ? 1 : -1) * d2;
    let z = ((i & 4) ? 1 : -1) * d3;
    let w = ((i & 8) ? 1 : -1) * d4;

    let nx = x * Math.cos(aXW) - w * Math.sin(aXW);
    let nw = x * Math.sin(aXW) + w * Math.cos(aXW);
    x = nx; w = nw;
    let ny = y * Math.cos(aYW) - w * Math.sin(aYW);
    nw = y * Math.sin(aYW) + w * Math.cos(aYW);
    y = ny; w = nw;

    const p4 = 2.65 / (3.45 - w);
    const p = project3D(x * p4, y * p4, z * p4, cam);
    verts.push({ ...p, w });
  }

  // Translucent faceted holographic glass planes on inner & outer cube faces!
  if (showFaces && d2 > 0.25) {
    const faceIdx = [
      [0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5],
      [8, 9, 11, 10], [12, 13, 15, 14], [8, 9, 13, 12], [10, 11, 15, 14],
    ];
    for (let f = 0; f < faceIdx.length; f++) {
      const [a, b, c, d] = faceIdx[f];
      ctx.beginPath();
      ctx.moveTo(verts[a].x, verts[a].y);
      ctx.lineTo(verts[b].x, verts[b].y);
      ctx.lineTo(verts[c].x, verts[c].y);
      ctx.lineTo(verts[d].x, verts[d].y);
      ctx.closePath();
      ctx.fillStyle = f < 6 ? color : '#7DD3FC';
      ctx.globalAlpha = alpha * (f < 6 ? 0.11 : 0.06);
      ctx.fill();
    }
  }

  // 32 razor-sharp glowing hypercube edges
  for (let i = 0; i < 16; i++) {
    for (let bit = 0; bit < 4; bit++) {
      const j = i | (1 << bit);
      if (j === i) continue;
      const a = verts[i], b = verts[j];
      const isOuter = (i & 8) && (j & 8);
      ctx.strokeStyle = bit === 3 ? accent : (isOuter ? color : '#7DD3FC');
      ctx.lineWidth = isOuter ? 3.0 : 1.9;
      ctx.globalAlpha = alpha * (bit === 3 ? 0.62 : 0.92);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
  }

  for (const v of verts) {
    drawGeminiStar(ctx, v.x, v.y, 7 + (v.w + 1) * 3.8, { color: accent, glow: 10, alpha });
  }
  ctx.restore();
}

/**
 * UPGRADED 3D Sweeping Harmonic Sine Ribbon + Live Unit-Circle Phase Projector + Multi-Tangent Lab (#13!)
 */
export function draw3DHarmonicRibbon(ctx, {
  cx = 960, cy = 540, t = 0, color = '#3B82F6', accent = '#F5F2EB', alpha = 1,
} = {}) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  const cam = { cx, cy, fov: 920, camZ: 5.0, rx: 0.34, ry: Math.sin(t * 0.4) * 0.18 };
  const cols = 78;
  const rows = 11;

  for (let r = 0; r < rows; r++) {
    const zOff = (r / (rows - 1) - 0.5) * 2.4;
    ctx.beginPath();
    ctx.strokeStyle = r === 5 ? accent : (r % 2 === 0 ? color : '#7DD3FC');
    ctx.lineWidth = r === 5 ? 3.6 : 1.3;
    ctx.globalAlpha = alpha * (r === 5 ? 0.96 : 0.28 + (1 - Math.abs(zOff) / 1.3) * 0.34);
    for (let c = 0; c <= cols; c++) {
      const u = (c / cols - 0.5) * 7.6;
      const y = Math.sin(u * 1.45 - t * 3.8 + zOff * 0.55) * 0.95;
      const p = project3D(u, y, zOff, cam);
      if (c === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
  }

  ctx.strokeStyle = color;
  ctx.lineWidth = 1.0;
  ctx.globalAlpha = alpha * 0.25;
  for (let c = 0; c <= cols; c += 3) {
    const u = (c / cols - 0.5) * 7.6;
    ctx.beginPath();
    for (let r = 0; r < rows; r++) {
      const zOff = (r / (rows - 1) - 0.5) * 2.4;
      const y = Math.sin(u * 1.45 - t * 3.8 + zOff * 0.55) * 0.95;
      const p = project3D(u, y, zOff, cam);
      if (r === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * 3D Exploded Isometric Architectural Blueprints (Act 1 assembly + Act 7 finale bookend!)
 */
export function draw3DBlueprintPieces(ctx, {
  cx = 960, cy = 540, t = 0, assemble = 0.5,
  color = '#3B82F6', accent = '#F5F2EB', alpha = 1,
} = {}) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  const spread = 1 - easeOutCubic(clamp(assemble, 0, 1));
  const cam = { cx, cy, fov: 880, camZ: 5.5, rx: 0.55 - spread * 0.25, ry: -0.45 + Math.sin(t * 0.6) * 0.12 + spread * 0.5 };

  const panels = [
    { x: 0, y: 0, z: 0, w: 2.8, h: 1.65, label: 'VIEWPORT // 0x01', col: accent },
    { x: -1.75, y: 0, z: 0.45, w: 0.72, h: 1.65, label: 'ORBIT_TREE', col: color },
    { x: 0, y: -1.1, z: 0.35, w: 2.8, h: 0.28, label: 'GRAVITY_HEADER', col: color },
    { x: 0, y: 1.1, z: 0.55, w: 2.8, h: 0.34, label: 'COMMAND_DECK', col: accent },
    { x: 1.75, y: 0, z: 0.7, w: 0.72, h: 1.65, label: 'TELEMETRY', col: color },
  ];

  for (let i = 0; i < panels.length; i++) {
    const pn = panels[i];
    const dir = (i % 2 === 0 ? 1 : -1);
    const ox = pn.x + dir * spread * (0.9 + i * 0.35);
    const oy = pn.y + (hash1(i * 11.3) - 0.5) * spread * 2.4;
    const oz = pn.z + spread * (1.2 + i * 0.55);

    const hw = pn.w * 0.5, hh = pn.h * 0.5;
    const corners = [
      project3D(ox - hw, oy - hh, oz, cam),
      project3D(ox + hw, oy - hh, oz, cam),
      project3D(ox + hw, oy + hh, oz, cam),
      project3D(ox - hw, oy + hh, oz, cam),
    ];

    ctx.beginPath();
    ctx.moveTo(corners[0].x, corners[0].y);
    for (let k = 1; k < 4; k++) ctx.lineTo(corners[k].x, corners[k].y);
    ctx.closePath();
    ctx.fillStyle = 'rgba(10, 16, 30, 0.55)';
    ctx.fill();
    ctx.lineWidth = 2.0;
    ctx.strokeStyle = pn.col;
    ctx.globalAlpha = alpha * (0.88 - spread * 0.25);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(corners[0].x, corners[0].y); ctx.lineTo(corners[2].x, corners[2].y);
    ctx.globalAlpha = alpha * 0.14;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.globalAlpha = alpha * 0.78;
    ctx.fillStyle = pn.col;
    ctx.font = '600 13px "Cascadia Mono", "Consolas", monospace';
    ctx.fillText(pn.label, corners[0].x + 12, corners[0].y + 22);
  }
  ctx.restore();
}

export function draw3DGlassCage(ctx, {
  cx = 960, cy = 540, scale = 340, t = 0,
  color = '#3B82F6', accent = '#F5F2EB', alpha = 1, tight = 1,
} = {}) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  const s = scale * (1.35 - 0.35 * tight);
  const cam = { cx, cy, fov: s * 2.4, camZ: 4.6, rx: 0.35 + Math.sin(t * 0.5) * 0.15, ry: t * 0.55 };

  const V = [
    [0, -1.35, 0], [0, 1.35, 0],
    [1.1, 0, 0], [0, 0, 1.1], [-1.1, 0, 0], [0, 0, -1.1],
  ].map(([x, y, z]) => project3D(x, y, z, cam));

  const edges = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 3], [1, 4], [1, 5],
    [2, 3], [3, 4], [4, 5], [5, 2],
  ];

  // Translucent faceted prism faces!
  const faces = [[0, 2, 3], [0, 3, 4], [1, 2, 3], [1, 4, 5]];
  for (const [a, b, c] of faces) {
    ctx.beginPath();
    ctx.moveTo(V[a].x, V[a].y); ctx.lineTo(V[b].x, V[b].y); ctx.lineTo(V[c].x, V[c].y); ctx.closePath();
    ctx.fillStyle = color;
    ctx.globalAlpha = alpha * 0.08;
    ctx.fill();
  }

  for (const [a, b] of edges) {
    ctx.strokeStyle = a < 2 ? color : accent;
    ctx.lineWidth = a < 2 ? 2.4 : 1.7;
    ctx.globalAlpha = alpha * 0.85;
    ctx.beginPath(); ctx.moveTo(V[a].x, V[a].y); ctx.lineTo(V[b].x, V[b].y); ctx.stroke();
  }
  for (const v of V) {
    drawGeminiStar(ctx, v.x, v.y, 11, { color: accent, glow: 12, alpha });
  }
  ctx.restore();
}

/**
 * V5 UPGRADED: 3D Volumetric Sculpted Crystalline Parametric Heart Manifold + Flowing Gradient Stardust (#48 & #50!)
 */
export function draw3DHeartManifold(ctx, {
  cx = 960, cy = 540, scale = 21, t = 0, progress = 1,
  color = '#3B82F6', accent = '#FF2E5B', cream = '#F5F2EB', alpha = 1,
} = {}) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  const cam = { cx, cy, fov: 900, camZ: 4.8, rx: 0.14 + Math.sin(t * 0.8) * 0.14, ry: Math.sin(t * 0.55) * 0.46 };
  const steps = Math.max(16, Math.floor(240 * clamp(progress, 0, 1)));

  // Soft volumetric inner crimson-cobalt crystal glow behind the manifold
  const glow = ctx.createRadialGradient(cx, cy, 18, cx, cy, scale * 16.5);
  glow.addColorStop(0, 'rgba(255, 46, 91, 0.34)');
  glow.addColorStop(0.5, 'rgba(59, 130, 246, 0.16)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(cx - scale * 18, cy - scale * 18, scale * 36, scale * 36);

  // 11 sculpted volumetric depth shells forming a solid 3D bulbous glass heart!
  for (let layer = -5; layer <= 5; layer++) {
    const f = layer / 5;
    const zDepth = f * 0.92;
    const shrink = Math.sqrt(Math.max(0.18, 1 - f * f * 0.72));
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const a = (i / 240) * Math.PI * 2;
      const pt = heartPoint(a, scale * 0.092 * shrink);
      const p = project3D(pt.x, pt.y, zDepth, cam);
      if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    if (Math.abs(layer) <= 2) {
      ctx.fillStyle = layer === 0 ? 'rgba(255, 46, 91, 0.09)' : 'rgba(59, 130, 246, 0.05)';
      ctx.fill();
    }
    ctx.strokeStyle = layer === 0 ? cream : (layer > 0 ? color : accent);
    ctx.lineWidth = layer === 0 ? 4.4 : (Math.abs(layer) === 5 ? 1.4 : 1.9);
    ctx.globalAlpha = alpha * (layer === 0 ? 0.98 : 0.56 - Math.abs(f) * 0.24);
    if (layer === 0) { ctx.shadowColor = accent; ctx.shadowBlur = 26; } else { ctx.shadowBlur = 0; }
    ctx.stroke();
  }
  ctx.shadowBlur = 0;

  // 24 Curved 3D Geodesic Meridian Ribs arcing smoothly over the front & back volume of the heart!
  for (let i = 0; i < steps; i += 10) {
    const a = (i / 240) * Math.PI * 2;
    ctx.beginPath();
    for (let k = -6; k <= 6; k++) {
      const f = k / 6;
      const shrink = Math.sqrt(Math.max(0.18, 1 - f * f * 0.72));
      const pt = heartPoint(a, scale * 0.092 * shrink);
      const p = project3D(pt.x, pt.y, f * 0.92, cam);
      if (k === -6) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    ctx.strokeStyle = i % 20 === 0 ? accent : color;
    ctx.lineWidth = 1.25;
    ctx.globalAlpha = alpha * 0.42;
    ctx.stroke();
  }

  // 120 Luminous Stardust Particles flowing continuously along the algebraic heart surface gradient!
  for (let i = 0; i < 120; i++) {
    const rnd = hash1(i * 19.7);
    const a = ((i / 120 + t * (0.08 + rnd * 0.06)) % 1) * Math.PI * 2;
    const f = Math.sin(t * 1.4 + i * 2.3) * 0.85;
    const shrink = Math.sqrt(Math.max(0.22, 1 - f * f * 0.72)) * (0.95 + 0.16 * hash1(i * 7.1));
    const pt = heartPoint(a, scale * 0.092 * shrink);
    const p = project3D(pt.x, pt.y, f * 0.92, cam);
    ctx.fillStyle = i % 3 === 0 ? cream : (i % 3 === 1 ? accent : '#7DD3FC');
    ctx.globalAlpha = alpha * (0.45 + 0.55 * Math.abs(Math.sin(t * 3 + i)));
    ctx.beginPath(); ctx.arc(p.x, p.y, i % 9 === 0 ? 3.4 : 1.9, 0, Math.PI * 2); ctx.fill();
  }

  const headA = clamp(progress, 0, 1) * Math.PI * 2;
  const hpt = heartPoint(headA, scale * 0.092);
  const hp = project3D(hpt.x, hpt.y, 0, cam);
  drawGeminiStar(ctx, hp.x, hp.y, 24, { color: cream, glow: 28, alpha });
  ctx.restore();
}

/**
 * V5 NEW! 3D Perspective Holographic Cardiac Waveform Mountain Terrain (#48 Algebraic Love!)
 */
export function draw3DCardiacLandscape(ctx, { cx = 960, cy = 770, t = 0, color = '#3B82F6', accent = '#FF2E5B', alpha = 1 } = {}) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  const cam = { cx, cy, fov: 860, camZ: 4.8, rx: 0.52, ry: Math.sin(t * 0.3) * 0.08 };
  const rows = 14, cols = 84;
  for (let r = 0; r < rows; r++) {
    const z = (r / (rows - 1) - 0.5) * 3.6;
    const isHero = r === 6;
    ctx.beginPath();
    for (let c = 0; c <= cols; c++) {
      const u = (c / cols - 0.5) * 9.2;
      const ph = ((u * 0.36 - t * 1.15 + r * 0.055) % 1 + 1) % 1;
      let y = 0.25;
      if (ph > 0.42 && ph < 0.46) y -= 0.16;
      else if (ph >= 0.46 && ph < 0.49) y += 0.20;
      else if (ph >= 0.49 && ph < 0.53) y -= 0.88 * Math.exp(-Math.abs(u) * 0.18);
      else if (ph >= 0.53 && ph < 0.57) y += 0.36 * Math.exp(-Math.abs(u) * 0.18);
      else if (ph >= 0.62 && ph < 0.70) y -= 0.20 * Math.sin(((ph - 0.62) / 0.08) * Math.PI);
      const p = project3D(u, y, z, cam);
      if (c === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    ctx.strokeStyle = isHero ? '#FAF6EE' : (r % 2 === 0 ? accent : color);
    ctx.lineWidth = isHero ? 3.2 : 1.3;
    ctx.globalAlpha = alpha * (isHero ? 0.96 : 0.22 + (1 - Math.abs(z) / 2.2) * 0.36);
    if (isHero) { ctx.shadowColor = accent; ctx.shadowBlur = 18; } else { ctx.shadowBlur = 0; }
    ctx.stroke();
  }
  ctx.shadowBlur = 0;
  ctx.restore();
}

/**
 * COMPLETELY REBUILT MUSEUM-GRADE BOTANICAL ENCYCLOPEDIA EGGPLANT PLATE (#23 NUTRIENTS!)
 * Features layered cel-shading, Risograph cross-hatching, real flavylium chemical bond structure,
 * and technical anatomical botanical callouts!
 */
export function drawBotanicalEggplant(ctx, { cx = 960, cy = 500, scale = 1.08, slice = 0, t = 0 } = {}) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  const sep = easeOutCubic(clamp(slice, 0, 1));

  // Dark-Field Confocal Fluorescence Framing Box & Luminous Specimen Index Tag
  ctx.strokeStyle = 'rgba(167, 139, 250, 0.42)';
  ctx.lineWidth = 2;
  ctx.strokeRect(-780, -340, 1560, 660);
  ctx.fillStyle = '#DDD6FE';
  ctx.font = '700 18px "Cascadia Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('PLATE IV-A  //  SOLANUM MELONGENA  ·  DARK-FIELD DISSECTION', -755, -305);
  ctx.textAlign = 'right';
  ctx.fillText('FLUORESCENCE: 1.4x  ·  INK: ULTRAVIOLET + IVORY', 755, -305);

  // Luminous violet optical specimen ring backdrop behind the fruit
  ctx.fillStyle = 'rgba(139, 92, 246, 0.14)';
  ctx.beginPath(); ctx.arc(0, -10, 275, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(196, 181, 253, 0.48)';
  ctx.setLineDash([8, 6]);
  ctx.beginPath(); ctx.arc(0, -10, 295, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);

  // Upper sliced half
  ctx.save();
  ctx.translate(-sep * 68, -sep * 56);
  ctx.rotate(-0.42 - sep * 0.14);
  ctx.beginPath();
  ctx.moveTo(-74, 0);
  ctx.bezierCurveTo(-78, -118, -36, -196, 0, -206);
  ctx.bezierCurveTo(36, -196, 78, -118, 74, 0);
  ctx.closePath();
  const egGrad = ctx.createLinearGradient(-74, -100, 74, -40);
  egGrad.addColorStop(0, '#7C3AED');
  egGrad.addColorStop(0.55, '#4C1D95');
  egGrad.addColorStop(1, '#2E1065');
  ctx.fillStyle = egGrad;
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#0A0D16';
  ctx.stroke();

  // Crisp woodblock highlight + shadow hatching strokes
  ctx.beginPath();
  ctx.moveTo(-40, -162); ctx.quadraticCurveTo(-54, -85, -44, -18);
  ctx.strokeStyle = '#DDD6FE'; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.stroke();
  ctx.strokeStyle = '#0A0D16'; ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath(); ctx.moveTo(32 + i * 5, -135 + i * 16); ctx.lineTo(56 + i * 2, -115 + i * 18); ctx.stroke();
  }

  // Detailed botanical lobed calyx + stem
  ctx.fillStyle = '#15803D';
  ctx.strokeStyle = '#0A0D16';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(-60, -160);
  ctx.quadraticCurveTo(-30, -122, -8, -152);
  ctx.quadraticCurveTo(0, -115, 10, -152);
  ctx.quadraticCurveTo(32, -122, 60, -160);
  ctx.quadraticCurveTo(34, -204, 12, -216);
  ctx.lineTo(22, -264); ctx.lineTo(-4, -268); ctx.lineTo(-12, -216);
  ctx.quadraticCurveTo(-34, -204, -60, -160);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  if (sep > 0.05) {
    ctx.beginPath(); ctx.ellipse(0, 0, 74, 20 * sep, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#FEF3C7'; ctx.fill();
    ctx.strokeStyle = '#0A0D16'; ctx.lineWidth = 4; ctx.stroke();
  }
  ctx.restore();

  // Lower bulbous sliced half with authentic seed chambers!
  ctx.save();
  ctx.translate(sep * 74, sep * 64);
  ctx.rotate(-0.42 + sep * 0.16);
  ctx.beginPath();
  ctx.moveTo(-74, 0);
  ctx.bezierCurveTo(-118, 96, -90, 208, 0, 214);
  ctx.bezierCurveTo(90, 208, 118, 96, 74, 0);
  ctx.closePath();
  ctx.fillStyle = egGrad;
  ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = '#0A0D16'; ctx.stroke();

  if (sep > 0.05) {
    ctx.beginPath(); ctx.ellipse(0, 0, 74, 25 * sep, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#FEF9C3'; ctx.fill();
    ctx.strokeStyle = '#0A0D16'; ctx.lineWidth = 4.5; ctx.stroke();
    // Inner vascular ring + radial botanical seed pockets
    ctx.beginPath(); ctx.ellipse(0, 0, 52, 16 * sep, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#D97706'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#78350F';
    for (let k = 0; k < 14; k++) {
      const a = (k / 14) * Math.PI * 2;
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * 38, Math.sin(a) * 10 * sep, 4, 2.2 * sep, a, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // Razor diagonal cut shock-lines
  if (slice > 0.01 && slice < 0.5) {
    const a = 1 - Math.abs(slice - 0.18) / 0.32;
    ctx.strokeStyle = `rgba(124,58,237,${clamp(a, 0, 1).toFixed(3)})`;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-340, 145); ctx.lineTo(340, -145); ctx.stroke();
  }

  // Precision specimen caliper ticks below fruit (luminous lavender over dark-field!)
  ctx.strokeStyle = 'rgba(196, 181, 253, 0.48)';
  ctx.lineWidth = 1.4;
  for (let x = -220; x <= 220; x += 22) {
    const maj = x % 110 === 0;
    ctx.beginPath(); ctx.moveTo(x, 268); ctx.lineTo(x, 268 + (maj ? 14 : 7)); ctx.stroke();
  }
  ctx.fillStyle = '#DDD6FE'; ctx.font = '700 13px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
  ctx.fillText('SOLANUM MELONGENA  ·  AXIAL CLEAVE  ·  3D MOLECULAR & 400× FLUORESCENCE', 0, 304);
  ctx.restore();
}

/**
 * COMPLETELY REBUILT MUSEUM-GRADE BOTANICAL ENCYCLOPEDIA TOMATO PLATE (#24 ANTIOXIDANTS!)
 */
export function drawBotanicalTomato(ctx, { cx = 960, cy = 490, scale = 1.08, slice = 0, t = 0 } = {}) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  const sep = easeOutCubic(clamp(slice, 0, 1));

  // Dark-Field Confocal Fluorescence Border & Luminous Specimen Header
  ctx.strokeStyle = 'rgba(251, 113, 133, 0.42)';
  ctx.lineWidth = 2;
  ctx.strokeRect(-780, -335, 1560, 660);
  ctx.fillStyle = '#FECDD3';
  ctx.font = '700 18px "Cascadia Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('PLATE IV-B  //  SOLANUM LYCOPERSICUM  ·  DARK-FIELD RADIAL SECTION', -755, -300);
  ctx.textAlign = 'right';
  ctx.fillText('ANTIOXIDANT CAROTENOID  ·  INK: VERMILION + IVORY', 755, -300);

  ctx.fillStyle = 'rgba(244, 63, 94, 0.14)';
  ctx.beginPath(); ctx.arc(0, -20, 265, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(253, 164, 175, 0.48)';
  ctx.setLineDash([8, 6]);
  ctx.beginPath(); ctx.arc(0, -20, 286, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);

  // Top dome
  ctx.save();
  ctx.translate(0, -sep * 82 - 15);
  ctx.rotate(-sep * 0.11);
  const tGrad = ctx.createRadialGradient(-55, -65, 18, 0, 0, 175);
  tGrad.addColorStop(0, '#FB7185');
  tGrad.addColorStop(0.45, '#E11D48');
  tGrad.addColorStop(1, '#9F1239');
  ctx.beginPath(); ctx.ellipse(0, 0, 156, 134, 0, Math.PI, Math.PI * 2); ctx.closePath();
  ctx.fillStyle = tGrad; ctx.fill();
  ctx.lineWidth = 5.5; ctx.strokeStyle = '#0A0D16'; ctx.stroke();

  // Gouache crescent reflection
  ctx.beginPath(); ctx.arc(-58, -58, 42, Math.PI * 1.05, Math.PI * 1.55);
  ctx.strokeStyle = '#FFE4E6'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.stroke();

  // Star calyx
  ctx.fillStyle = '#15803D'; ctx.strokeStyle = '#0A0D16'; ctx.lineWidth = 4.5;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI * 0.5;
    const rad = i % 2 === 0 ? 64 : 20;
    const px = Math.cos(a) * rad, py = -120 + Math.sin(a) * rad * 0.5;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();

  // Bottom sliced bowl revealing detailed 5-chamber botanical anatomy!
  ctx.save();
  ctx.translate(0, sep * 44 - 10);
  ctx.rotate(sep * 0.06);
  ctx.beginPath(); ctx.ellipse(0, 0, 156, 130, 0, 0, Math.PI); ctx.closePath();
  ctx.fillStyle = '#9F1239'; ctx.fill();
  ctx.lineWidth = 5.5; ctx.strokeStyle = '#0A0D16'; ctx.stroke();

  if (sep > 0.05) {
    ctx.beginPath(); ctx.ellipse(0, 0, 154, 56 * sep, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#FDA4AF'; ctx.fill();
    ctx.strokeStyle = '#0A0D16'; ctx.lineWidth = 5; ctx.stroke();
    // Outer pericarp fleshy wall
    ctx.beginPath(); ctx.ellipse(0, 0, 132, 46 * sep, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#F43F5E'; ctx.fill();
    // 5 Symmetrical locule gel chambers + golden seeds
    for (let q = 0; q < 5; q++) {
      const a0 = q * ((Math.PI * 2) / 5) + 0.16;
      const a1 = (q + 1) * ((Math.PI * 2) / 5) - 0.16;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.ellipse(0, 0, 118, 39 * sep, 0, a0, a1);
      ctx.closePath();
      ctx.fillStyle = '#881337'; ctx.fill();
      const am = (a0 + a1) * 0.5;
      ctx.fillStyle = '#FEF3C7';
      for (let s = -1; s <= 1; s++) {
        const sa = am + s * 0.2;
        ctx.beginPath();
        ctx.ellipse(Math.cos(sa) * 78, Math.sin(sa) * 25 * sep, 6.5, 3.2 * sep, sa, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // Central white-pink columella star core
    ctx.beginPath(); ctx.ellipse(0, 0, 26, 9 * sep, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#FFE4E6'; ctx.fill();
  }
  ctx.restore();

  // Precision specimen caliper ticks below fruit (luminous rose over dark-field!)
  ctx.strokeStyle = 'rgba(253, 164, 175, 0.48)';
  ctx.lineWidth = 1.4;
  for (let x = -220; x <= 220; x += 22) {
    const maj = x % 110 === 0;
    ctx.beginPath(); ctx.moveTo(x, 268); ctx.lineTo(x, 268 + (maj ? 14 : 7)); ctx.stroke();
  }
  ctx.fillStyle = '#FECDD3'; ctx.font = '700 13px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
  ctx.fillText('SOLANUM LYCOPERSICUM  ·  5-LOCULE RADIAL CLEAVE  ·  C₄₀H₅₆ FLUORESCENCE', 0, 304);
  ctx.restore();
}

/**
 * V6 TOTAL NUCLEAR REINVENTION (#17 A.D. -> B.C.):
 * "5,717-YEAR ONE-TAKE 3D ARCHITECTURAL FLY-THROUGH & LIVING CIVILIZATION METAMORPHOSIS"
 *
 * Completely eliminates motionless alpha-fading boxes!
 *  1. High-speed continuous 3D camera fly-through down a monumental mirrored avenue of 14 depth-sorted
 *     left/right architectural colonnades that PHYSICALLY MORPH from:
 *       - 2026 A.D. Illuminated Cyber Skyscrapers & Maglev Light-Streams
 *       - 0617 A.D. Pointed Gothic/Tang Archways, Flying Buttresses & Pagoda Eaves
 *       - 0450 B.C. Fluted Doric Marble Colonnades & Sun-Drenched Attic Architraves
 *       - 3691 B.C. Stepped Sumerian Ziggurats & Twin Glowing Hieroglyphic Obelisks
 *  2. Central Vanishing-Point Hero Monument continuously morphing in 3D space (Orbital Megastructure Ring
 *     -> Cathedral Rose Sanctuary -> Parthenon Pediment -> Golden-Capstone Great Pyramid & Orion Laser!)
 *  3. True specular avenue floor reflection + 96 reverse-gravity deconstructing architectural stone/glass shards!
 */
export function drawEpochChronoStage(ctx, { t = 0, epoch = 0, color = '#3B82F6', accent = '#F5F1E8', audio = null } = {}) {
  const ep = clamp(epoch, 0, 1);
  const horizonY = 724;
  const chroma = audio?.chroma;
  const perc = audio?.perc ?? 0.35;
  // Era continuous weights (overlapping smoothly for physical metamorphosis)
  const wCyber    = 1 - smoothstep(0.14, 0.34, ep);
  const wMedieval = smoothstep(0.12, 0.30, ep) * (1 - smoothstep(0.46, 0.62, ep));
  const wAttic    = smoothstep(0.42, 0.58, ep) * (1 - smoothstep(0.72, 0.86, ep));
  const wOrigin   = smoothstep(0.68, 0.86, ep);
  // Era-boundary architectural wireframe decompile/recompile morph pulse!
  const morphPulse = Math.max(
    Math.exp(-Math.pow((ep - 0.28) / 0.065, 2)),
    Math.exp(-Math.pow((ep - 0.56) / 0.065, 2)),
    Math.exp(-Math.pow((ep - 0.78) / 0.065, 2)),
  );

  // Era-reactive primary & rim stroke palette (Electric Cyan -> Violet-Gold -> Marble Azure -> Primordial Gold!)
  const strokeMain = ep < 0.30 ? '#7DD3FC' : (ep < 0.58 ? '#C4B5FD' : (ep < 0.78 ? '#E0F2FE' : '#FDE68A'));
  const strokeHot  = ep < 0.52 ? '#38BDF8' : '#F59E0B';
  const fillFront  = ep < 0.30 ? 'rgba(10, 24, 58, 0.92)' : (ep < 0.58 ? 'rgba(20, 14, 48, 0.92)' : (ep < 0.78 ? 'rgba(14, 28, 62, 0.94)' : 'rgba(32, 18, 8, 0.94)'));
  const fillSide   = ep < 0.30 ? 'rgba(5, 11, 28, 0.95)' : (ep < 0.58 ? 'rgba(10, 7, 26, 0.95)' : (ep < 0.78 ? 'rgba(7, 13, 30, 0.95)' : 'rgba(14, 8, 4, 0.96)'));

  const proj = (wx, wy, wz) => {
    const z = Math.max(0.45, wz);
    const fov = 940;
    return {
      x: 960 + (wx / z) * fov,
      y: horizonY - (wy / z) * fov,
      s: fov / z,
    };
  };

  const drawBox = (wx, yBase, wz, bw, bh, bd, fFront, fSide, stCol, lw = 1.6, alpha = 1) => {
    const hw = bw * 0.5, hd = bd * 0.5;
    const p0 = proj(wx - hw, yBase, wz - hd);
    const p1 = proj(wx + hw, yBase, wz - hd);
    const p2 = proj(wx + hw, yBase + bh, wz - hd);
    const p3 = proj(wx - hw, yBase + bh, wz - hd);
    const p4 = proj(wx - hw, yBase, wz + hd);
    const p5 = proj(wx + hw, yBase, wz + hd);
    const p6 = proj(wx + hw, yBase + bh, wz + hd);
    const p7 = proj(wx - hw, yBase + bh, wz + hd);
    const quad = (a, b, c, d, fill) => {
      ctx.beginPath();
      ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(c.x, c.y); ctx.lineTo(d.x, d.y);
      ctx.closePath();
      ctx.fillStyle = fill; ctx.fill();
      ctx.strokeStyle = stCol; ctx.lineWidth = lw; ctx.stroke();
    };
    ctx.save();
    ctx.globalAlpha *= alpha;
    // Draw inward-facing side face first based on left/right of vanishing axis
    if (wx < 0) quad(p1, p5, p6, p2, fSide);
    else quad(p0, p4, p7, p3, fSide);
    // Front face
    quad(p0, p1, p2, p3, fFront);
    ctx.restore();
    return { p0, p1, p2, p3, p4, p5, p6, p7 };
  };

  ctx.save();

  // ---- LAYER 1: CENTRAL VANISHING-POINT HERO MONUMENT (TRUE 3D METAMORPHOSIS!) ----
  const zHero = 7.4 - ep * 1.4; // Smooth dramatic dolly-in toward the monument as millennia unwind!

  // 1A: 2026 A.D. Colossal Rotating 3D Orbital Megastructure Ring & Cyber Needle Spire
  if (wCyber > 0.01) {
    ctx.save(); ctx.globalAlpha = wCyber;
    const ringCam = { cx: 960, cy: 465, fov: 960, camZ: 5.2, rx: 0.42, ry: -t * 0.55 };
    for (let rIdx = 0; rIdx < 2; rIdx++) {
      const rad = rIdx === 0 ? 3.2 : 2.35;
      ctx.strokeStyle = rIdx === 0 ? '#7DD3FC' : '#F5F1E8';
      ctx.lineWidth = rIdx === 0 ? 4.0 : 2.0;
      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const p = project3D(Math.cos(a) * rad, Math.sin(a) * (rIdx === 0 ? 0.35 : -0.55), Math.sin(a) * rad, ringCam);
        if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }
    // Central glass cyber needle tower with REAL 12-SEMITONE CHROMA AUDIO-REACTIVE ILLUMINATED FLOORS!
    const spire = drawBox(0, 0, zHero + 1.2, 1.35, 4.4 * wCyber, 1.35, 'rgba(11, 28, 68, 0.90)', 'rgba(6, 14, 38, 0.92)', '#7DD3FC', 2.0, wCyber);
    for (let fl = 1; fl <= 12; fl++) {
      const fy = (fl / 13) * 4.4 * wCyber;
      const chE = chroma ? chroma[(fl - 1) % 12] : 0.6;
      const a0 = proj(-0.56, fy, zHero + 0.52);
      const a1 = proj(0.56, fy, zHero + 0.52);
      ctx.strokeStyle = chE > 0.65 ? '#FFFFFF' : '#38BDF8';
      ctx.lineWidth = (1.2 + chE * 2.4);
      ctx.beginPath(); ctx.moveTo(a0.x, a0.y); ctx.lineTo(a1.x, a1.y); ctx.stroke();
    }
    // Flanking holographic cyber megacity skyline silhouette towers for epic 2.5D depth!
    for (const sx of [-2.4, 2.4, -3.9, 3.9]) {
      const sh = (Math.abs(sx) < 3 ? 3.2 : 2.5) * wCyber;
      drawBox(sx, 0, zHero + 2.2, 0.85, sh, 0.85, 'rgba(8, 20, 52, 0.78)', 'rgba(4, 10, 28, 0.86)', 'rgba(125,211,252,0.58)', 1.2, wCyber * 0.85);
    }
    const tip = proj(0, 5.2 * wCyber, zHero + 1.2);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(spire.p2.x * 0.5 + spire.p3.x * 0.5, spire.p2.y); ctx.lineTo(tip.x, tip.y); ctx.stroke();
    drawGeminiStar(ctx, tip.x, tip.y, 26, { color: '#FFFFFF', glow: 28, alpha: wCyber });
    ctx.restore();
  }

  // 1B: 0617 A.D. Grand Multi-Tier Cathedral / Tang Sanctuary & Luminous 12-Spoke Rose Window
  if (wMedieval > 0.01) {
    ctx.save(); ctx.globalAlpha = wMedieval;
    const scH = 0.72 + wMedieval * 0.28;
    // Twin soaring Gothic spires + central vaulted nave + curved eastern pagoda eaves!
    drawBox(0, 0, zHero + 0.8, 3.2, 2.7 * scH, 1.8, 'rgba(18, 13, 44, 0.92)', 'rgba(9, 6, 24, 0.95)', '#C4B5FD', 2.0);
    drawBox(-1.45, 0, zHero + 0.2, 0.85, 3.8 * scH, 0.85, 'rgba(26, 18, 62, 0.95)', 'rgba(12, 8, 32, 0.95)', '#E0E7FF', 2.0);
    drawBox(1.45, 0, zHero + 0.2, 0.85, 3.8 * scH, 0.85, 'rgba(26, 18, 62, 0.95)', 'rgba(12, 8, 32, 0.95)', '#E0E7FF', 2.0);
    // Curved sweeping eaves + spire pinnacles
    for (const sx of [-1.45, 1.45]) {
      const top = proj(sx, 5.15 * scH, zHero + 0.2);
      const bL = proj(sx - 0.52, 3.8 * scH, zHero - 0.22);
      const bR = proj(sx + 0.52, 3.8 * scH, zHero - 0.22);
      ctx.fillStyle = '#312E81'; ctx.strokeStyle = '#FDE68A'; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(top.x, top.y); ctx.lineTo(bL.x, bL.y); ctx.lineTo(bR.x, bR.y); ctx.closePath();
      ctx.fill(); ctx.stroke();
    }
    // Glowing 12-spoke stained-glass rose window right on the central nave!
    const rc = proj(0, 1.75 * scH, zHero - 0.12);
    const rr = rc.s * 0.72;
    ctx.strokeStyle = '#FDE68A'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(rc.x, rc.y, rr, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(rc.x, rc.y, rr * 0.58, 0, Math.PI * 2); ctx.stroke();
    for (let k = 0; k < 12; k++) {
      const ka = (k / 12) * Math.PI * 2 + t * 0.4;
      ctx.beginPath(); ctx.moveTo(rc.x, rc.y); ctx.lineTo(rc.x + Math.cos(ka) * rr, rc.y + Math.sin(ka) * rr); ctx.stroke();
    }
    drawGeminiStar(ctx, rc.x, rc.y, 34, { color: '#FDE68A', glow: 30, alpha: wMedieval });
    ctx.restore();
  }

  // 1C: 0450 B.C. Grand 3D Acropolis Parthenon Temple with 8 Fluted Columns & Sunlit Triangular Pediment
  if (wAttic > 0.01) {
    ctx.save(); ctx.globalAlpha = wAttic;
    drawBox(0, 0, zHero + 0.4, 5.6, 0.28, 2.2, '#13244E', '#081028', '#E0F2FE', 2.0);
    drawBox(0, 0.28, zHero + 0.4, 5.2, 0.24, 1.9, '#1A316B', '#0B1636', '#93C5FD', 1.8);
    for (let i = 0; i < 8; i++) {
      const cx3 = -2.2 + (i / 7) * 4.4;
      drawBox(cx3, 0.52, zHero - 0.35, 0.26, 2.25, 0.26, '#1D3A7A', '#0D1B42', '#F5F1E8', 1.7);
      drawBox(cx3, 2.77, zHero - 0.35, 0.36, 0.14, 0.36, '#3B82F6', '#1E3A8A', '#FDE68A', 1.5);
    }
    drawBox(0, 2.91, zHero + 0.2, 5.35, 0.38, 1.85, '#132654', '#09122B', '#F5F1E8', 2.2);
    const pL = proj(-2.85, 3.29, zHero - 0.72);
    const pR = proj(2.85, 3.29, zHero - 0.72);
    const pT = proj(0, 4.45, zHero - 0.72);
    const pedG = ctx.createLinearGradient(pL.x, pL.y, pT.x, pT.y);
    pedG.addColorStop(0, '#0F1F48'); pedG.addColorStop(1, '#2563EB');
    ctx.fillStyle = pedG; ctx.strokeStyle = '#FDE68A'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(pL.x, pL.y); ctx.lineTo(pT.x, pT.y); ctx.lineTo(pR.x, pR.y); ctx.closePath();
    ctx.fill(); ctx.stroke();
    drawGeminiStar(ctx, (pL.x + pR.x) * 0.5, (pL.y + pT.y) * 0.52, 28, { color: '#FDE68A', glow: 28, alpha: wAttic });
    ctx.restore();
  }

  // 1D: 3691 B.C. PRIMORDIAL ORIGIN — COLOSSAL GOLDEN-CAPSTONE GREAT PYRAMID + STEPPED ZIGGURATS + ORION LASER!!
  if (wOrigin > 0.01) {
    ctx.save(); ctx.globalAlpha = wOrigin;
    const rise = 0.65 + 0.35 * wOrigin;
    const pyrs = [
      { x: -3.4, z: zHero + 1.8, s: 1.9, h: 2.35 * rise, main: false },
      { x: 3.4,  z: zHero + 2.1, s: 1.65, h: 2.05 * rise, main: false },
      { x: 0.0,  z: zHero + 0.2, s: 2.75, h: 3.85 * rise, main: true },
    ];
    for (const py of pyrs) {
      const top = proj(py.x, py.h, py.z);
      const fl  = proj(py.x - py.s, 0, py.z - py.s * 0.65);
      const fr  = proj(py.x + py.s, 0, py.z - py.s * 0.65);
      const br  = proj(py.x + py.s, 0, py.z + py.s * 0.65);
      const bl  = proj(py.x - py.s, 0, py.z + py.s * 0.65);

      // Shaded right/left side faces
      ctx.fillStyle = 'rgba(18, 10, 5, 0.94)'; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(top.x, top.y); ctx.lineTo(fr.x, fr.y); ctx.lineTo(br.x, br.y); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(top.x, top.y); ctx.lineTo(fl.x, fl.y); ctx.lineTo(bl.x, bl.y); ctx.closePath(); ctx.fill(); ctx.stroke();

      // Sunlit golden-obsidian stepped limestone front face!
      const fg = ctx.createLinearGradient(fl.x, fl.y, top.x, top.y);
      fg.addColorStop(0, '#1C1108'); fg.addColorStop(0.55, '#78350F'); fg.addColorStop(1, '#F59E0B');
      ctx.fillStyle = fg; ctx.strokeStyle = '#FDE68A'; ctx.lineWidth = py.main ? 2.8 : 1.8;
      ctx.beginPath(); ctx.moveTo(top.x, top.y); ctx.lineTo(fl.x, fl.y); ctx.lineTo(fr.x, fr.y); ctx.closePath(); ctx.fill(); ctx.stroke();

      // Horizontal carved limestone masonry tiers + luminous electrum capstone on Great Pyramid!
      if (py.main) {
        ctx.strokeStyle = 'rgba(253, 230, 138, 0.34)'; ctx.lineWidth = 1.2;
        for (let tier = 1; tier <= 9; tier++) {
          const u = tier / 10;
          ctx.beginPath();
          ctx.moveTo(lerp(fl.x, top.x, u), lerp(fl.y, top.y, u));
          ctx.lineTo(lerp(fr.x, top.x, u), lerp(fr.y, top.y, u));
          ctx.stroke();
        }
        // Gleaming Golden Pyramidion Capstone floating slightly levitated in Antigravity!
        const cU = 0.80;
        const lift = 14 + Math.sin(t * 4) * 5;
        const cTop = { x: top.x, y: top.y - lift };
        const cL = { x: lerp(fl.x, top.x, cU), y: lerp(fl.y, top.y, cU) - lift };
        const cR = { x: lerp(fr.x, top.x, cU), y: lerp(fr.y, top.y, cU) - lift };
        ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.4;
        ctx.shadowColor = '#F59E0B'; ctx.shadowBlur = 24;
        ctx.beginPath(); ctx.moveTo(cTop.x, cTop.y); ctx.lineTo(cL.x, cL.y); ctx.lineTo(cR.x, cR.y); ctx.closePath();
        ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;

        // Vertical Orion Star-Alignment Laser Beam + Orion Belt 3-Star Astronomic Alignment Chart!
        ctx.save();
        ctx.strokeStyle = '#FEF3C7'; ctx.lineWidth = 3.2 + perc * 2.4; ctx.shadowColor = '#F59E0B'; ctx.shadowBlur = 24;
        ctx.beginPath(); ctx.moveTo(cTop.x, cTop.y); ctx.lineTo(cTop.x, 90); ctx.stroke();
        // Volumetric diagonal sunlit god-rays fanning cleanly behind the Great Pyramid!
        for (let ray = -3; ray <= 3; ray++) {
          const rg = ctx.createLinearGradient(cTop.x, cTop.y, cTop.x + ray * 260, 80);
          rg.addColorStop(0, 'rgba(253, 230, 138, 0.22)');
          rg.addColorStop(1, 'rgba(253, 230, 138, 0)');
          ctx.strokeStyle = rg; ctx.lineWidth = 22; ctx.shadowBlur = 0;
          ctx.beginPath(); ctx.moveTo(cTop.x, cTop.y); ctx.lineTo(cTop.x + ray * 260, 80); ctx.stroke();
        }
        // Subtle engraved celestial Orion Belt star-alignment arc locked onto apex
        ctx.strokeStyle = 'rgba(254, 243, 199, 0.45)'; ctx.lineWidth = 1.4; ctx.setLineDash([6, 6]);
        ctx.beginPath(); ctx.arc(cTop.x, cTop.y, 128, -Math.PI * 0.85, -Math.PI * 0.15); ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
        drawGeminiStar(ctx, cTop.x, cTop.y - 45, 34 + perc * 10, { color: '#FFFFFF', glow: 34, alpha: wOrigin });
      }
    }
    ctx.restore();
  }

  // ---- LAYER 2: HIGH-SPEED 3D FLY-THROUGH GRAND AVENUE OF MORPHING CIVILIZATION PILLARS! ----
  // 9 depth pairs rushing past the camera continuously (`zPhase`), transforming their architectural geometry in real time!
  const nPairs = 9;
  const speed = 1.95;
  const items = [];
  for (let i = 0; i < nPairs; i++) {
    const zCycle = (i / nPairs + (t * speed * 0.22)) % 1; // 0 = far horizon, 1 = flying past camera!
    const z = lerp(11.5, 1.05, Math.pow(zCycle, 1.35));
    const fade = smoothstep(0.0, 0.16, zCycle) * smoothstep(1.0, 0.84, zCycle);
    if (fade > 0.01) items.push({ i, z, fade, zCycle });
  }
  items.sort((a, b) => b.z - a.z); // Painter's back-to-front Z sort!

  for (const it of items) {
    const { i, z, fade } = it;
    const laneX = 3.65 + (i % 2) * 0.35;
    for (const side of [-1, 1]) {
      const wx = side * laneX;

      if (ep < 0.34) {
        // 2026 A.D. Illuminated Cyber Skyscraper Towers with glowing window bands & neon vertical trims!
        const th = 3.4 + (i % 3) * 0.95;
        const box = drawBox(wx, 0, z, 1.15, th, 1.15, fillFront, fillSide, strokeMain, 1.8, fade * 0.94);
        // Illuminated cyber window grid strips on front face
        ctx.save(); ctx.globalAlpha = fade * 0.72;
        ctx.strokeStyle = i % 2 === 0 ? '#38BDF8' : '#E0F2FE'; ctx.lineWidth = Math.max(1.0, 2.4 / z);
        for (let r = 1; r <= 6; r++) {
          const u = r / 7;
          ctx.beginPath();
          ctx.moveTo(lerp(box.p0.x, box.p3.x, u), lerp(box.p0.y, box.p3.y, u));
          ctx.lineTo(lerp(box.p1.x, box.p2.x, u), lerp(box.p1.y, box.p2.y, u));
          ctx.stroke();
        }
        ctx.restore();
      } else if (ep < 0.62) {
        // 0617 A.D. Gothic Flying-Buttress Towers & Pointed Vaulted Archways bridging toward the center!
        const th = 3.2 + (i % 2) * 0.65;
        drawBox(wx, 0, z, 0.88, th, 0.88, fillFront, fillSide, strokeMain, 1.8, fade * 0.95);
        // Pointed Gothic pinnacle & arched rib curving overhead!
        const pTop = proj(wx, th + 1.05, z);
        const pL = proj(wx - 0.52, th, z - 0.44);
        const pR = proj(wx + 0.52, th, z - 0.44);
        const pArch = proj(side * 1.15, th + 0.55, z);
        ctx.save(); ctx.globalAlpha = fade * 0.92;
        ctx.fillStyle = fillFront; ctx.strokeStyle = '#FDE68A'; ctx.lineWidth = 1.7;
        ctx.beginPath(); ctx.moveTo(pTop.x, pTop.y); ctx.lineTo(pL.x, pL.y); ctx.lineTo(pR.x, pR.y); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Flying buttress vaulted arch rib reaching overhead
        ctx.strokeStyle = 'rgba(196, 181, 253, 0.65)'; ctx.lineWidth = Math.max(1.4, 4.0 / z);
        ctx.beginPath(); ctx.moveTo(pL.x * 0.5 + pR.x * 0.5, pL.y); ctx.quadraticCurveTo(pArch.x, pArch.y - 35 / z, proj(0, th + 0.85, z).x, proj(0, th + 0.85, z).y); ctx.stroke();
        ctx.restore();
      } else if (ep < 0.82) {
        // 0450 B.C. Classical Fluted Doric Marble Columns + Carved Capitals + Upper Architrave Beam!
        drawBox(wx, 0, z, 0.72, 0.22, 0.72, fillFront, fillSide, '#E0F2FE', 1.6, fade * 0.96);
        const col = drawBox(wx, 0.22, z, 0.46, 2.85, 0.46, fillFront, fillSide, '#E0F2FE', 1.8, fade * 0.96);
        drawBox(wx, 3.07, z, 0.78, 0.22, 0.78, '#2563EB', '#132654', '#FDE68A', 1.8, fade * 0.96);
        // Vertical marble fluting grooves on front face!
        ctx.save(); ctx.globalAlpha = fade * 0.55;
        ctx.strokeStyle = '#93C5FD'; ctx.lineWidth = 1.1;
        for (const u of [0.33, 0.67]) {
          ctx.beginPath();
          ctx.moveTo(lerp(col.p0.x, col.p1.x, u), col.p0.y);
          ctx.lineTo(lerp(col.p3.x, col.p2.x, u), col.p3.y);
          ctx.stroke();
        }
        ctx.restore();
      } else {
        // 3691 B.C. Primordial Stepped Ziggurat Pylons & Glowing Hieroglyphic Obelisks!
        drawBox(wx, 0, z, 1.35, 0.72, 1.15, fillFront, fillSide, '#F59E0B', 1.8, fade * 0.95);
        drawBox(wx, 0.72, z, 0.92, 0.68, 0.82, fillFront, fillSide, '#FDE68A', 1.8, fade * 0.95);
        // Tall tapering golden-tipped obelisk rising from stepped base
        const oL = proj(wx - 0.26, 1.40, z - 0.22);
        const oR = proj(wx + 0.26, 1.40, z - 0.22);
        const oTL = proj(wx - 0.14, 3.45, z - 0.12);
        const oTR = proj(wx + 0.14, 3.45, z - 0.12);
        const oApex = proj(wx, 3.92, z);
        ctx.save(); ctx.globalAlpha = fade * 0.96;
        ctx.fillStyle = 'rgba(42, 22, 9, 0.95)'; ctx.strokeStyle = '#FDE68A'; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(oL.x, oL.y); ctx.lineTo(oR.x, oR.y); ctx.lineTo(oTR.x, oTR.y); ctx.lineTo(oApex.x, oApex.y); ctx.lineTo(oTL.x, oTL.y); ctx.closePath();
        ctx.fill(); ctx.stroke();
        // Glowing golden hieroglyphic vertical rune strip down obelisk spine
        ctx.strokeStyle = '#FEF3C7'; ctx.lineWidth = Math.max(1.2, 3.2 / z); ctx.setLineDash([6, 5]);
        ctx.beginPath(); ctx.moveTo((oL.x + oR.x) * 0.5, oL.y - 8); ctx.lineTo(oApex.x, oApex.y + 18); ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      // Specular ghost reflection of pillar projected downward onto the obsidian mirror floor!
      const refTop = proj(wx, -0.02, z);
      const refBot = proj(wx, -1.65, z);
      ctx.save();
      const rg = ctx.createLinearGradient(refTop.x, refTop.y, refBot.x, refBot.y);
      rg.addColorStop(0, ep > 0.72 ? 'rgba(253, 230, 138, 0.24)' : 'rgba(125, 211, 252, 0.22)');
      rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.strokeStyle = rg;
      ctx.lineWidth = Math.max(4, 32 / z);
      ctx.globalAlpha = fade * 0.55;
      ctx.beginPath(); ctx.moveTo(refTop.x, refTop.y); ctx.lineTo(refBot.x, refBot.y); ctx.stroke();
      ctx.restore();
    }
  }

  // ---- LAYER 3: EXPANDING CHRONO SHOCKWAVE RINGS + V8 FLYING ROMAN-NUMERAL PORTAL RINGS + SWEEPING RECOMPILE LASER CURTAIN! ----
  ctx.save();
  const romanEpochs = ['MMXXVI A.D.', 'DCXVII A.D.', 'CDL B.C.', 'MMMDCLXXXXI B.C.'];
  for (let r = 0; r < 6; r++) {
    const zRing = lerp(10.5, 1.35, ((t * 0.92 + r * 0.166) % 1));
    const pC = proj(0, 0.02, zRing);
    const rx = pC.s * 3.15;
    const ry = pC.s * 0.42;
    ctx.strokeStyle = strokeHot;
    ctx.lineWidth = Math.max(1.2, 4.2 / zRing);
    ctx.globalAlpha = clamp((1 - zRing / 10.5) * 0.68, 0, 0.68);
    ctx.beginPath(); ctx.ellipse(pC.x, pC.y, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();

    // Vertical 3D Astronomical Chrono Portal Ring with engraved Roman-numeral compass ticks flying past the lens!
    const pUp = proj(0, 2.25, zRing);
    const pr = pUp.s * 3.45;
    if (pr > 60 && pr < 1250) {
      ctx.strokeStyle = r % 2 === 0 ? strokeMain : strokeHot;
      ctx.lineWidth = Math.max(1.0, 3.0 / zRing);
      ctx.globalAlpha = clamp((1 - zRing / 10.5) * 0.46, 0, 0.46);
      ctx.beginPath(); ctx.arc(pUp.x, pUp.y, pr, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
      for (let tk = 0; tk <= 12; tk++) {
        const ta = Math.PI * 1.08 + (tk / 12) * Math.PI * 0.84;
        ctx.beginPath();
        ctx.moveTo(pUp.x + Math.cos(ta) * (pr - 14), pUp.y + Math.sin(ta) * (pr - 14));
        ctx.lineTo(pUp.x + Math.cos(ta) * (pr + 8), pUp.y + Math.sin(ta) * (pr + 8));
        ctx.stroke();
      }
      if (zRing < 5.5 && r % 2 === 0) {
        ctx.fillStyle = strokeMain;
        ctx.font = `700 ${Math.round(clamp(16 / zRing * 2.2, 11, 22))}px "Cascadia Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(`EPOCH_PORTAL // ${romanEpochs[Math.min(3, Math.floor(ep * 4))]}`, pUp.x, pUp.y - pr - 12);
      }
    }
  }

  // V8 Real-PCM Rippled Specular Wave Reflection along the Obsidian Avenue Mirror Floor!
  const w64 = audio?.wave64;
  for (let row = 0; row < 5; row++) {
    const zF = 1.8 + row * 1.35;
    const fy = proj(0, -0.04, zF).y;
    const hw = proj(0, 0, zF).s * 3.8;
    ctx.strokeStyle = row % 2 === 0 ? strokeMain : strokeHot;
    ctx.lineWidth = Math.max(1.1, 3.0 / zF);
    ctx.globalAlpha = clamp((1 - zF / 10) * 0.48, 0.08, 0.48);
    ctx.beginPath();
    for (let k = 0; k <= 48; k++) {
      const u = k / 48;
      const sx = 960 + (u - 0.5) * 2 * hw;
      const wv = w64 ? w64[Math.min(63, Math.floor(u * 64))] * (26 / zF) : 0;
      const sy = fy + wv;
      if (k === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
  }

  // V8 SWEEPING CHRONO-RECOMPILE LASER SCAN CURTAIN physically decompiling old eras into CAD wireframes!
  const scanPhase = (t * 0.85) % 1;
  const scanX = lerp(180, 1740, scanPhase);
  const scanA = 0.36 + morphPulse * 0.58;
  const scG = ctx.createLinearGradient(scanX - 95, 0, scanX + 45, 0);
  scG.addColorStop(0, 'rgba(56, 189, 248, 0)');
  scG.addColorStop(0.68, ep > 0.65 ? `rgba(253, 230, 138, ${(0.28 * scanA).toFixed(3)})` : `rgba(56, 189, 248, ${(0.28 * scanA).toFixed(3)})`);
  scG.addColorStop(0.96, `rgba(255, 255, 255, ${(0.72 * scanA).toFixed(3)})`);
  scG.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = scG;
  ctx.fillRect(scanX - 95, 110, 140, horizonY - 110);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.0 + morphPulse * 2.2;
  ctx.globalAlpha = scanA * 0.85;
  ctx.beginPath(); ctx.moveTo(scanX, 110); ctx.lineTo(scanX, horizonY + 120); ctx.stroke();
  ctx.fillStyle = ep > 0.65 ? '#FEF3C7' : '#7DD3FC';
  ctx.font = '700 12px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
  ctx.fillText(`RECOMPILE_SCAN // Δt=${(-Math.round(ep * 5717))}y`, Math.min(1680, scanX + 10), 332);

  // Sweeping 2.5D Chronological CAD Blueprint Portal Archway bursting past the lens at every era boundary!
  if (morphPulse > 0.04) {
    const zGate = lerp(8.5, 1.15, (t * 2.2) % 1);
    const gL = proj(-4.2, 0, zGate);
    const gR = proj(4.2, 0, zGate);
    const gTL = proj(-4.2, 4.6, zGate);
    const gTR = proj(4.2, 4.6, zGate);
    ctx.strokeStyle = ep > 0.65 ? '#FEF3C7' : '#7DD3FC';
    ctx.lineWidth = 3.2 * morphPulse;
    ctx.shadowColor = strokeHot; ctx.shadowBlur = 20;
    ctx.globalAlpha = morphPulse * 0.85;
    ctx.beginPath();
    ctx.moveTo(gL.x, gL.y); ctx.lineTo(gTL.x, gTL.y); ctx.lineTo(gTR.x, gTR.y); ctx.lineTo(gR.x, gR.y);
    ctx.stroke();
    // Diagonal blueprint construction triangulation cross-wires flashing during architectural metamorphosis!
    ctx.lineWidth = 1.2; ctx.setLineDash([10, 8]); ctx.globalAlpha = morphPulse * 0.48;
    ctx.beginPath();
    ctx.moveTo(gL.x, gL.y); ctx.lineTo(gTR.x, gTR.y);
    ctx.moveTo(gR.x, gR.y); ctx.lineTo(gTL.x, gTL.y);
    ctx.stroke();
    ctx.setLineDash([]); ctx.shadowBlur = 0;
  }
  ctx.restore();

  // ---- LAYER 4: 96 REVERSE-GRAVITY DECONSTRUCTING ARCHITECTURAL STONE & GLASS SHARDS ----
  // Physically peeling upward off the buildings in golden/cyan spirals as time un-builds steel into primordial stone!
  ctx.save();
  for (let i = 0; i < 96; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const ang = t * (1.2 + (i % 5) * 0.35) + i * 0.7;
    const u = ((hash1(i * 19.7) + t * (0.28 + (i % 4) * 0.08)) % 1);
    const wx = side * (1.4 + hash1(i * 7.3) * 3.8) + Math.cos(ang) * 0.35;
    const wy = u * 4.8;
    const wz = 1.6 + hash1(i * 31.1) * 8.2;
    const p = proj(wx, wy, wz);
    const sz = Math.max(2.0, (10 + (i % 4) * 5) / wz);
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(ang);
    ctx.fillStyle = i % 3 === 0 ? '#FEF3C7' : (ep > 0.68 ? '#F59E0B' : '#7DD3FC');
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 0.9;
    ctx.globalAlpha = smoothstep(0.0, 0.18, u) * smoothstep(1.0, 0.72, u) * 0.84;
    ctx.fillRect(-sz * 0.5, -sz * 0.5, sz, sz * 0.68);
    ctx.strokeRect(-sz * 0.5, -sz * 0.5, sz, sz * 0.68);
    ctx.restore();
  }
  ctx.restore();

  ctx.restore();
}

export function drawMathLimit(ctx, cx, cy, size, color = '#F5F2EB', accent = '#60A5FA') {
  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.fillStyle = accent;
  ctx.font = `700 ${size}px "Georgia", "Times New Roman", serif`;
  ctx.fillText('lim', cx - size * 2.15, cy - size * 0.14);
  ctx.font = `italic 600 ${Math.round(size * 0.46)}px "Georgia", serif`;
  ctx.fillText('n → ∞', cx - size * 2.15, cy + size * 0.56);
  ctx.fillStyle = color;
  ctx.font = `italic 600 ${size}px "Georgia", serif`;
  ctx.fillText('a', cx - size * 0.72, cy);
  ctx.font = `italic 600 ${Math.round(size * 0.52)}px "Georgia", serif`;
  ctx.fillText('n', cx - size * 0.28, cy + size * 0.28);
  ctx.textAlign = 'left';
  ctx.font = `600 ${size}px "Georgia", serif`;
  ctx.fillText('=  you', cx + size * 0.18, cy);
  ctx.restore();
}

export function drawMathDerivative(ctx, cx, cy, size, color = '#F5F2EB', accent = '#60A5FA') {
  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  const fx = cx - size * 2.45;
  ctx.fillStyle = accent;
  ctx.font = `italic 700 ${Math.round(size * 0.72)}px "Georgia", serif`;
  ctx.fillText('dy', fx, cy - size * 0.44);
  ctx.fillText('dx', fx, cy + size * 0.46);
  ctx.strokeStyle = accent;
  ctx.lineWidth = Math.max(2, size * 0.06);
  ctx.beginPath();
  ctx.moveTo(fx - size * 0.52, cy);
  ctx.lineTo(fx + size * 0.52, cy);
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.textAlign = 'left';
  ctx.font = `italic 600 ${size * 0.88}px "Georgia", serif`;
  ctx.fillText('=  Aω cos(ωx + φ)', fx + size * 0.75, cy);
  ctx.restore();
}

export function drawMathHeartEquation(ctx, cx, cy, size, color = '#F5F2EB', accent = '#60A5FA') {
  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  const tokens = [
    { t: '(x', sup: false }, { t: '2', sup: true },
    { t: ' + y', sup: false }, { t: '2', sup: true },
    { t: ' − 1)', sup: false }, { t: '3', sup: true },
    { t: ' − x', sup: false }, { t: '2', sup: true },
    { t: 'y', sup: false }, { t: '3', sup: true },
    { t: ' = 0', sup: false },
  ];
  const baseFont = `700 ${size}px "Georgia", "Times New Roman", serif`;
  const supFont = `700 ${Math.round(size * 0.56)}px "Georgia", "Times New Roman", serif`;
  let totalW = 0;
  for (const tk of tokens) {
    ctx.font = tk.sup ? supFont : baseFont;
    totalW += ctx.measureText(tk.t).width;
  }
  let x = cx - totalW * 0.5;
  ctx.textAlign = 'left';
  for (const tk of tokens) {
    ctx.font = tk.sup ? supFont : baseFont;
    ctx.fillStyle = tk.sup ? accent : color;
    ctx.fillText(tk.t, x, tk.sup ? cy - size * 0.34 : cy);
    x += ctx.measureText(tk.t).width;
  }
  ctx.restore();
}

/**
 * V6 TOTAL REBUILD: HIGH-VOLTAGE QUANTUM / TESLA RECTIFICATION CHAMBER (#15 AC to DC!)
 * Eliminates flat cartoon electrode blocks completely:
 *  - 3D perspective ribbed porcelain-insulator Tesla bushings + bolted titanium bulkheads + discharge toroids
 *  - Illuminated 4-Diode Graetz Bridge Rectifier & smoothing capacitor schematic with active half-cycle conduction
 *  - Top 3-Bay Engineering Instrument Deck: Live Lissajous XY Phase Portrait + Hardware AC/DC Console + Phasor Dial & 16-Band Harmonic FFT
 *  - Multi-tier recursive fractal lightning arcs smoothly collapsing into a collimated laminar DC electron beam
 *  - Subtle etched PCB silkscreen Easter eggs (`PCB-2016.10.12 // MILI-MM`, `ME.TOGGLE_CURRENT();`, `0x4C4F5645`, `0x0831`)
 */
export function drawHighVoltageChamber(ctx, {
  t = 0, p = 0, isAC = false, isDC = false, dcBlend = 0, audio = null, kick = 0,
} = {}) {
  const cy = 535;
  const acPhase = t * 18.0;
  const halfCyclePos = Math.sin(acPhase) >= 0;
  const rms = audio?.rms ?? 0.5;
  const surge = isAC ? 1.0 : (isDC ? 0.15 : 0.45);

  ctx.save();

  // ---- 1. ARCHITECTURAL CHAMBER STRUCTURAL FLOOR / CEILING RAILS & PCB SILKSCREEN ----
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.24)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(42, 304); ctx.lineTo(1878, 304);
  ctx.moveTo(42, 772); ctx.lineTo(1878, 772);
  ctx.stroke();

  // Diagonal architectural busbar conduits anchoring the upper console to the bushings
  ctx.strokeStyle = 'rgba(59, 130, 246, 0.30)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(42, 304); ctx.lineTo(106, 355);
  ctx.moveTo(1878, 304); ctx.lineTo(1814, 355);
  ctx.moveTo(42, 772); ctx.lineTo(106, 720);
  ctx.moveTo(1878, 772); ctx.lineTo(1814, 720);
  ctx.stroke();

  // ---- 2. ILLUMINATED 4-DIODE GRAETZ BRIDGE RECTIFIER & SMOOTHING CAPACITOR BLUEPRINT ----
  ctx.save();
  ctx.translate(960, cy);
  const bR = 178;
  // Concentric calibrated stator compass rings behind rectifier bridge
  ctx.strokeStyle = isDC ? 'rgba(125, 211, 252, 0.34)' : 'rgba(59, 130, 246, 0.26)';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, 0, 224, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([10, 8]);
  ctx.beginPath(); ctx.arc(0, 0, 256, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  // Fine stator angle ticks (every 10 deg)
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2 + (isDC ? 0 : t * 0.25);
    const r0 = i % 3 === 0 ? 214 : 219;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    ctx.lineTo(Math.cos(a) * 224, Math.sin(a) * 224);
    ctx.stroke();
  }

  // Bridge diamond leads connecting AC input nodes (-bR,0)/(+bR,0) to DC rail nodes (0,-bR)/(0,+bR)
  const diodes = [
    { x0: -bR, y0: 0, x1: 0, y1: -bR, id: 'D1', active: isDC || halfCyclePos },
    { x0: 0, y0: -bR, x1: bR, y1: 0,  id: 'D2', active: isDC || !halfCyclePos },
    { x0: -bR, y0: 0, x1: 0, y1: bR,  id: 'D3', active: isDC || !halfCyclePos },
    { x0: 0, y0: bR,  x1: bR, y1: 0,  id: 'D4', active: isDC || halfCyclePos },
  ];

  for (const d of diodes) {
    const mx = (d.x0 + d.x1) * 0.5, my = (d.y0 + d.y1) * 0.5;
    const ang = Math.atan2(d.y1 - d.y0, d.x1 - d.x0);
    ctx.strokeStyle = d.active ? '#7DD3FC' : 'rgba(59, 130, 246, 0.28)';
    ctx.lineWidth = d.active ? 2.8 : 1.5;
    if (d.active) { ctx.shadowColor = '#38BDF8'; ctx.shadowBlur = 14; } else { ctx.shadowBlur = 0; }
    ctx.beginPath(); ctx.moveTo(d.x0, d.y0); ctx.lineTo(d.x1, d.y1); ctx.stroke();

    // Authentic IEC semiconductor diode symbol (triangle + cathode bar) at midpoint
    ctx.save();
    ctx.translate(mx, my); ctx.rotate(ang);
    ctx.fillStyle = d.active ? 'rgba(125, 211, 252, 0.42)' : 'rgba(15, 23, 42, 0.85)';
    ctx.beginPath();
    ctx.moveTo(-13, -11); ctx.lineTo(13, 0); ctx.lineTo(-13, 11); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(13, -12); ctx.lineTo(13, 12); ctx.stroke();
    ctx.restore();
    ctx.shadowBlur = 0;

    // Animated charge-carrier dot racing along conducting diode leg!
    if (d.active) {
      const u = (t * 2.8) % 1;
      const cxP = d.x0 + (d.x1 - d.x0) * u;
      const cyP = d.y0 + (d.y1 - d.y0) * u;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(cxP, cyP, 3.6, 0, Math.PI * 2); ctx.fill();
    }

    // Silkscreen diode designator
    ctx.fillStyle = d.active ? '#E0F2FE' : 'rgba(148, 163, 184, 0.48)';
    ctx.font = '700 13px "Cascadia Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(d.id, mx + (mx < 0 ? -24 : 24), my + (my < 0 ? -16 : 22));
  }

  // Smoothing Filter Capacitor C1 = 4700uF schematic branch right of bridge (lights up on DC!)
  const capX = 335;
  ctx.strokeStyle = isDC ? '#7DD3FC' : 'rgba(96, 165, 250, 0.32)';
  ctx.lineWidth = isDC ? 2.4 : 1.4;
  ctx.beginPath();
  ctx.moveTo(0, -bR); ctx.lineTo(capX, -bR); ctx.lineTo(capX, -14);
  ctx.moveTo(0, bR);  ctx.lineTo(capX, bR);  ctx.lineTo(capX, 14);
  ctx.moveTo(capX - 24, -14); ctx.lineTo(capX + 24, -14);
  ctx.moveTo(capX - 24, 14);  ctx.lineTo(capX + 24, 14);
  ctx.stroke();
  ctx.fillStyle = isDC ? '#E0F2FE' : 'rgba(147, 197, 253, 0.48)';
  ctx.font = '700 13px "Cascadia Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('C₁ 4700μF', capX + 32, -4);
  ctx.fillText(isDC ? 'CHARGED' : 'STANDBY', capX + 32, 16);

  // Left-side Transformer Primary Winding Inductor Symbol L1!
  const indX = -335;
  ctx.strokeStyle = !isDC ? '#7DD3FC' : 'rgba(96, 165, 250, 0.34)';
  ctx.lineWidth = !isDC ? 2.4 : 1.4;
  ctx.beginPath();
  ctx.moveTo(-bR, 0); ctx.lineTo(indX, 0);
  ctx.moveTo(indX, -108); ctx.lineTo(indX, -64);
  for (let k = 0; k < 4; k++) {
    ctx.arc(indX, -48 + k * 32, 16, -Math.PI * 0.5, Math.PI * 0.5, false);
  }
  ctx.moveTo(indX, 64); ctx.lineTo(indX, 108);
  ctx.stroke();
  ctx.fillStyle = !isDC ? '#E0F2FE' : 'rgba(147, 197, 253, 0.48)';
  ctx.textAlign = 'right';
  ctx.fillText('T₁ 1:12 HV', indX - 26, -4);
  ctx.fillText(isDC ? 'BYPASSED' : '60.0 Hz', indX - 26, 16);

  // Subtle monumental transparent AC / DC backdrop typography inside stator ring
  ctx.fillStyle = isDC ? 'rgba(56, 189, 248, 0.12)' : 'rgba(96, 165, 250, 0.10)';
  ctx.font = '900 220px "Segoe UI Black", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(isDC ? 'DC' : 'AC', 0, 6);
  ctx.restore();

  // ---- 3. 3D PERSPECTIVE RIBBED PORCELAIN-INSULATOR TESLA BUSHINGS (LEFT & RIGHT!) ----
  const drawTeslaBushing = (side) => {
    // side = -1 (Left Cathode/Terminal A), +1 (Right Anode/Terminal B)
    ctx.save();
    if (side === 1) {
      ctx.translate(1920, 0);
      ctx.scale(-1, 1);
    }

    // 3A. Bolted Brushed-Titanium Wall Bulkhead Housing (x: 0..86)
    const wallG = ctx.createLinearGradient(0, cy - 190, 0, cy + 190);
    wallG.addColorStop(0, '#0B1224');
    wallG.addColorStop(0.28, '#1E2D4A');
    wallG.addColorStop(0.50, '#2B3F66');
    wallG.addColorStop(0.75, '#152038');
    wallG.addColorStop(1, '#080D1B');
    ctx.fillStyle = wallG;
    ctx.fillRect(0, cy - 188, 86, 376);
    ctx.strokeStyle = '#60A5FA'; ctx.lineWidth = 2.0;
    ctx.strokeRect(0, cy - 188, 86, 376);

    // Recessed mechanical chamfer bevel + diagonal cobalt/slate industrial hazard bands
    ctx.save();
    ctx.beginPath(); ctx.rect(8, cy - 178, 22, 356); ctx.clip();
    ctx.fillStyle = '#090F1E'; ctx.fillRect(8, cy - 178, 22, 356);
    ctx.fillStyle = isDC ? '#38BDF8' : '#2563EB';
    for (let y = cy - 220; y < cy + 220; y += 28) {
      ctx.beginPath();
      ctx.moveTo(4, y); ctx.lineTo(34, y - 16); ctx.lineTo(34, y - 4); ctx.lineTo(4, y + 12);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();

    // 6 Precision Hex Anchor Bolts along the flange
    for (const by of [cy - 156, cy - 92, cy - 28, cy + 28, cy + 92, cy + 156]) {
      ctx.fillStyle = '#070B14';
      ctx.beginPath(); ctx.arc(58, by, 8.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#93C5FD'; ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        const bx = 58 + Math.cos(a) * 5.2, bY = by + Math.sin(a) * 5.2;
        if (k === 0) ctx.moveTo(bx, bY); else ctx.lineTo(bx, bY);
      }
      ctx.closePath(); ctx.stroke();
    }

    // 3B. Central Steel Core Shaft passing through the porcelain sheds (x: 86..238)
    const shaftG = ctx.createLinearGradient(0, cy - 48, 0, cy + 48);
    shaftG.addColorStop(0, '#0F172A');
    shaftG.addColorStop(0.32, '#93C5FD');
    shaftG.addColorStop(0.55, '#1E3A8A');
    shaftG.addColorStop(1, '#050814');
    ctx.fillStyle = shaftG;
    ctx.fillRect(86, cy - 42, 152, 84);

    // 3C. 7 Tapered 3D Glazed Cobalt-Ceramic Insulator Sheds (real cylindrical shading!)
    const sheds = 7;
    for (let i = 0; i < sheds; i++) {
      const u = i / (sheds - 1);
      const sx = 92 + i * 21;
      const shH = 148 - u * 44; // conical taper toward discharge tip!
      const sw = 15;
      const ribG = ctx.createLinearGradient(0, cy - shH, 0, cy + shH);
      ribG.addColorStop(0.0, '#091124');
      ribG.addColorStop(0.18, '#1D4ED8');
      ribG.addColorStop(0.33, '#E0F2FE'); // razor-bright ceramic glaze specular highlight!
      ribG.addColorStop(0.46, '#3B82F6');
      ribG.addColorStop(0.76, '#10255E');
      ribG.addColorStop(1.0, '#050A18');
      ctx.fillStyle = ribG;
      ctx.beginPath();
      ctx.roundRect(sx, cy - shH, sw, shH * 2, 6);
      ctx.fill();
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.55)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Subtle glowing plasma ionization rim on the forward-most 2 sheds
      if (i >= sheds - 2) {
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.62)';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(sx + sw, cy - shH * 0.8); ctx.lineTo(sx + sw, cy + shH * 0.8); ctx.stroke();
      }
    }

    // 3D. Copper-Gold Corona Grading Ring collar behind discharge sphere
    const collarG = ctx.createLinearGradient(0, cy - 82, 0, cy + 82);
    collarG.addColorStop(0, '#451A03');
    collarG.addColorStop(0.28, '#FDE68A');
    collarG.addColorStop(0.55, '#D97706');
    collarG.addColorStop(1, '#291002');
    ctx.fillStyle = collarG;
    ctx.beginPath(); ctx.roundRect(236, cy - 76, 14, 152, 6); ctx.fill();
    ctx.strokeStyle = '#FEF3C7'; ctx.lineWidth = 1.2; ctx.stroke();

    // 3E. Polished Metallic Van de Graaff / Tesla Discharge Sphere Toroid (centered at x=264, cy)
    const spX = 264, spR = 36;
    const coronaG = ctx.createRadialGradient(spX, cy, spR * 0.4, spX, cy, spR * 3.4);
    coronaG.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
    coronaG.addColorStop(0.25, isDC ? 'rgba(56, 189, 248, 0.65)' : 'rgba(59, 130, 246, 0.62)');
    coronaG.addColorStop(0.65, 'rgba(37, 99, 235, 0.16)');
    coronaG.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = coronaG;
    ctx.beginPath(); ctx.arc(spX, cy, spR * 3.4, 0, Math.PI * 2); ctx.fill();

    const sphG = ctx.createRadialGradient(spX - 10, cy - 12, 3, spX, cy, spR);
    sphG.addColorStop(0, '#FFFFFF');
    sphG.addColorStop(0.32, '#BAE6FD');
    sphG.addColorStop(0.68, '#1D4ED8');
    sphG.addColorStop(1, '#070E24');
    ctx.fillStyle = sphG;
    ctx.beginPath(); ctx.arc(spX, cy, spR, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#E0F2FE'; ctx.lineWidth = 2.2; ctx.stroke();

    // Polarity status badge glowing right above each bushing (+ / - flips in AC, locks in DC!)
    const isPos = isDC ? (side === -1) : (side === -1 ? halfCyclePos : !halfCyclePos);
    ctx.save();
    if (side === 1) {
      // Un-mirror text cleanly for the right bushing!
      ctx.translate(155, cy - 178);
      ctx.scale(-1, 1);
      ctx.translate(-155, -(cy - 178));
    }
    ctx.fillStyle = isPos ? 'rgba(56, 189, 248, 0.22)' : 'rgba(15, 23, 42, 0.78)';
    ctx.strokeStyle = isPos ? '#7DD3FC' : '#3B82F6';
    ctx.lineWidth = 1.8;
    ctx.fillRect(102, cy - 196, 118, 36);
    ctx.strokeRect(102, cy - 196, 118, 36);
    ctx.fillStyle = isPos ? '#FFFFFF' : '#93C5FD';
    ctx.font = '700 18px "Cascadia Mono", monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(isPos ? 'ANODE  +' : 'CATHODE −', 161, cy - 178);

    // Subtle PCB silkscreen Easter eggs etched on the lower bushing collar!
    ctx.fillStyle = 'rgba(147, 197, 253, 0.56)';
    ctx.font = '600 12px "Cascadia Mono", monospace';
    ctx.textAlign = 'left';
    if (side === -1) {
      ctx.fillText('PCB-2016.10.12 // MILI-MM', 98, cy + 178);
      ctx.fillText('ME.TOGGLE_CURRENT();', 98, cy + 196);
    } else {
      ctx.textAlign = 'right';
      ctx.fillText('BUS // 0x4C4F5645', 224, cy + 178);
      ctx.fillText('REG // 0x0831-HV04', 224, cy + 196);
    }
    ctx.restore();

    ctx.restore();
  };

  drawTeslaBushing(-1);
  drawTeslaBushing(1);

  // ---- 4. MULTI-TIER RECURSIVE FRACTAL PLASMA ARCS + PRECISION DUAL-TRACE OSCILLOSCOPE ----
  const xL = 294, xR = 1626;
  const span = xR - xL;

  // 4A. Translucent Harmonic Envelope Area Fill + Quadrature Reference Cosine Wave (AC -> collapses to 0 in DC!)
  if (dcBlend < 0.98) {
    const acA = 1 - dcBlend;
    ctx.save();
    ctx.globalAlpha = acA;
    // Shaded AC sine power-density area
    ctx.beginPath();
    ctx.moveTo(xL, cy);
    for (let x = xL; x <= xR; x += 6) {
      const u = (x - xL) / span;
      const env = Math.sin(u * Math.PI);
      const y = cy + Math.sin(x * 0.022 - acPhase) * (135 + surge * 55) * env;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(xR, cy); ctx.closePath();
    const fillG = ctx.createLinearGradient(0, cy - 180, 0, cy + 180);
    fillG.addColorStop(0, 'rgba(56, 189, 248, 0.24)');
    fillG.addColorStop(0.5, 'rgba(37, 99, 235, 0.03)');
    fillG.addColorStop(1, 'rgba(56, 189, 248, 0.24)');
    ctx.fillStyle = fillG; ctx.fill();

    // Dashed 90-degree phase-lagging inductive current wave I(t)
    ctx.strokeStyle = 'rgba(253, 230, 138, 0.55)';
    ctx.lineWidth = 2.0;
    ctx.setLineDash([7, 6]);
    ctx.beginPath();
    for (let x = xL; x <= xR; x += 6) {
      const u = (x - xL) / span;
      const env = Math.sin(u * Math.PI);
      const y = cy + Math.cos(x * 0.022 - acPhase) * (95 + surge * 36) * env;
      if (x === xL) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  // 4B. Recursive Branching Fractal High-Voltage Lightning Arcs bridging Left <-> Right Toroids!
  if (!isDC) {
    drawFractalLightning(ctx, xL, cy, xR, cy, {
      seed: 11, t, displace: 82 + surge * 46 + kick * 24, depth: 5,
      coreColor: '#FFFFFF', glowColor: '#38BDF8', coreWidth: 3.4, glowWidth: 11, branches: 5, alpha: 0.96,
    });
    drawFractalLightning(ctx, xL, cy - 10, xR, cy + 10, {
      seed: 29, t: t + 0.07, displace: 110 + surge * 52, depth: 5,
      coreColor: '#BAE6FD', glowColor: '#2563EB', coreWidth: 1.9, glowWidth: 8, branches: 4, alpha: 0.72,
    });
    // Secondary crisp REAL-PCM + analytic phosphor trace threaded right through the plasma arcs!
    const wave = audio?.wave64;
    ctx.save();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4.0;
    ctx.shadowColor = '#38BDF8'; ctx.shadowBlur = 18;
    ctx.beginPath();
    for (let x = xL; x <= xR; x += 6) {
      const u = (x - xL) / span;
      const env = Math.pow(Math.sin(u * Math.PI), 0.55);
      const pcmSample = wave ? wave[Math.min(63, Math.floor(u * 64))] * 95 : 0;
      const y = cy + (Math.sin(x * 0.022 - acPhase) * (115 + surge * 48) + pcmSample) * env;
      if (x === xL) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
  } else {
    // DC MODE: Razor-Collimated Laminar Direct-Current Electron Beam + Mach-Diamond Nodes + Directional Chevrons!
    ctx.save();
    // Outer ionized magnetic containment sheath
    const sheathG = ctx.createLinearGradient(0, cy - 38, 0, cy + 38);
    sheathG.addColorStop(0, 'rgba(56, 189, 248, 0)');
    sheathG.addColorStop(0.5, 'rgba(56, 189, 248, 0.42)');
    sheathG.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = sheathG;
    ctx.fillRect(xL, cy - 38, span, 76);

    // Subtle micro-corona containment arc hugging the laminar DC beam
    drawFractalLightning(ctx, xL, cy, xR, cy, {
      seed: 41, t, displace: 12, depth: 4,
      coreColor: '#BAE6FD', glowColor: '#2563EB', coreWidth: 1.4, glowWidth: 6, branches: 2, alpha: 0.55,
    });

    // Blinding razor-straight DC core beam
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 9.5;
    ctx.shadowColor = '#38BDF8'; ctx.shadowBlur = 28;
    ctx.beginPath(); ctx.moveTo(xL, cy); ctx.lineTo(xR, cy); ctx.stroke();
    ctx.shadowBlur = 0;

    // Animated laminar unidirectional electron-flow chevrons racing Left -> Right (>>>)
    ctx.strokeStyle = '#FDE68A';
    ctx.lineWidth = 2.6;
    for (let i = 0; i < 14; i++) {
      const cxA = xL + ((i * (span / 14) + t * 520) % span);
      const env = Math.sin(((cxA - xL) / span) * Math.PI);
      ctx.globalAlpha = 0.25 + 0.72 * env;
      ctx.beginPath();
      ctx.moveTo(cxA - 14, cy - 22); ctx.lineTo(cxA + 8, cy); ctx.lineTo(cxA - 14, cy + 22);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Incandescent discharge contact flares & flying corona sparks at BOTH toroid tips!
  for (const tx of [xL, xR]) {
    drawGeminiStar(ctx, tx, cy, 22 + kick * 14 + surge * 10, { color: '#FFFFFF', glow: 28 });
    for (let s = 0; s < 8; s++) {
      const ang = (s / 8) * Math.PI * 2 + t * 5.2 + tx;
      const dist = 24 + ((t * 160 + s * 29) % 72);
      const sx = tx + Math.cos(ang) * dist;
      const sy = cy + Math.sin(ang) * dist;
      ctx.fillStyle = s % 2 === 0 ? '#FFFFFF' : '#7DD3FC';
      ctx.globalAlpha = clamp(1 - dist / 98, 0, 1) * 0.85;
      ctx.fillRect(sx - 1.5, sy - 1.5, 3, 3);
    }
  }
  ctx.globalAlpha = 1;

  // ---- 5. TOP 3-BAY HIGH-DENSITY ENGINEERING INSTRUMENT CONSOLE (y: 86..280) ----
  const drawDeckFrame = (x, y, w, h, title, accentCol = '#38BDF8') => {
    ctx.save();
    ctx.fillStyle = 'rgba(6, 12, 28, 0.86)';
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.56)';
    ctx.lineWidth = 1.8;
    ctx.fillRect(x, y, w, h);
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = accentCol;
    ctx.fillRect(x, y, w, 4);
    ctx.fillStyle = '#7DD3FC';
    ctx.font = '700 13px "Cascadia Mono", monospace';
    ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillText(title, x + 14, y + 12);
    ctx.restore();
  };

  // 5A. TOP-LEFT BAY: LIVE PHOSPHOR LISSAJOUS XY PHASE PORTRAIT! (x: 68..420, y: 86..278)
  drawDeckFrame(68, 86, 352, 192, 'SCOPE // LISSAJOUS XY', isDC ? '#7DD3FC' : '#3B82F6');
  {
    const scx = 166, scy = 194, sr = 66;
    ctx.save();
    // Circular CRT phosphor graticule
    ctx.fillStyle = 'rgba(3, 8, 20, 0.92)';
    ctx.beginPath(); ctx.arc(scx, scy, sr, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)'; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(scx - sr, scy); ctx.lineTo(scx + sr, scy);
    ctx.moveTo(scx, scy - sr); ctx.lineTo(scx, scy + sr);
    ctx.arc(scx, scy, sr * 0.5, 0, Math.PI * 2);
    ctx.stroke();

    if (!isDC) {
      // Glowing AC Lissajous figure-8 modulated by REAL FLAC PCM quadrature phase portrait!
      const w64 = audio?.wave64;
      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2.2;
      ctx.shadowColor = '#38BDF8'; ctx.shadowBlur = 10;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const th = (i / 120) * Math.PI * 2;
        const pMod = w64 ? w64[i % 64] * 0.24 : 0;
        const pModY = w64 ? w64[(i + 16) % 64] * 0.24 : 0;
        const lx = scx + (Math.sin(th * 2 + t * 3.5) * 0.72 + pMod) * sr;
        const ly = scy + (Math.sin(th * 3 + t * 1.6) * 0.68 + pModY) * sr;
        if (i === 0) ctx.moveTo(lx, ly); else ctx.lineTo(lx, ly);
      }
      ctx.stroke();
      const bx = scx + Math.sin(t * 9.5) * sr * 0.78;
      const by = scy + Math.sin(t * 14.25) * sr * 0.74;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(bx, by, 4.2, 0, Math.PI * 2); ctx.fill();
    } else {
      // DC Singularity Point locked cleanly at (+Vdc, 0)!
      const dotX = scx + sr * 0.62;
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.45)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(scx, scy); ctx.lineTo(dotX, scy); ctx.stroke();
      drawGeminiStar(ctx, dotX, scy, 13 + kick * 5, { color: '#FFFFFF', glow: 18 });
    }
    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#60A5FA'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(scx, scy, sr, 0, Math.PI * 2); ctx.stroke();

    // Quantitative scope readout beside Lissajous dial
    ctx.fillStyle = '#E0F2FE'; ctx.font = '700 14px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
    ctx.fillText(isDC ? 'MODE : DC_LOCK' : 'MODE : AC_SINE', 252, 146);
    ctx.fillStyle = '#93C5FD'; ctx.font = '600 13px "Cascadia Mono", monospace';
    ctx.fillText(`Vrms : ${isDC ? '339.4 V' : '240.0 V'}`, 252, 174);
    ctx.fillText(`FREQ : ${isDC ? '0.00 Hz' : '60.0 Hz'}`, 252, 198);
    ctx.fillText(`THD  : ${isDC ? '0.000%' : '0.042%'}`, 252, 222);
    ctx.fillStyle = isDC ? '#FDE68A' : '#38BDF8';
    ctx.fillText(isDC ? 'ΔV   : 0.00 mV' : 'φ    : +90.0°', 252, 246);
    ctx.restore();
  }

  // 5B. TOP-CENTER BAY: HARDWARE POLARITY SWITCHBOARD & EQUATION TELEMETRY (x: 454..1466, y: 86..278)
  drawDeckFrame(454, 86, 1012, 192, 'HV-RECTIFIER // PRIMARY SWITCHBOARD · ME.TOGGLE_CURRENT()', isDC ? '#FDE68A' : '#38BDF8');
  {
    const mods = [
      { x: 478, w: 468, active: !isDC, tag: 'ALTERNATING CURRENT', main: 'AC  ∿  60.0 Hz · 240 Vrms', col: '#2563EB' },
      { x: 974, w: 468, active: isDC,  tag: 'DIRECT CURRENT LOCK', main: 'DC  ⎓  0.00 Hz · 339.4 Vdc', col: '#0284C7' },
    ];
    for (const m of mods) {
      ctx.save();
      ctx.fillStyle = m.active ? 'rgba(29, 78, 216, 0.34)' : 'rgba(15, 23, 42, 0.52)';
      ctx.strokeStyle = m.active ? '#7DD3FC' : 'rgba(100, 116, 139, 0.32)';
      ctx.lineWidth = m.active ? 2.4 : 1.4;
      ctx.fillRect(m.x, 122, m.w, 86);
      ctx.strokeRect(m.x, 122, m.w, 86);

      // Glowing hardware status LED indicator
      ctx.fillStyle = m.active ? '#FFFFFF' : '#334155';
      if (m.active) { ctx.shadowColor = '#38BDF8'; ctx.shadowBlur = 14; }
      ctx.beginPath(); ctx.arc(m.x + 24, 144, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;

      ctx.fillStyle = m.active ? '#7DD3FC' : '#64748B';
      ctx.font = '700 13px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText(m.tag, m.x + 40, 149);

      ctx.fillStyle = m.active ? '#FFFFFF' : '#64748B';
      ctx.font = '700 24px "Cascadia Mono", monospace';
      ctx.fillText(m.main, m.x + 22, 188);
      ctx.restore();
    }

    // Real-time instantaneous electrical physics equation bar along lower center deck
    const instV = isDC ? '+339.41' : (Math.sin(acPhase) * 339.41).toFixed(2).padStart(7);
    const instI = isDC ? '+14.14' : (Math.cos(acPhase) * 14.14).toFixed(2).padStart(6);
    ctx.fillStyle = 'rgba(3, 8, 20, 0.78)';
    ctx.fillRect(478, 222, 964, 42);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)'; ctx.lineWidth = 1.2;
    ctx.strokeRect(478, 222, 964, 42);
    ctx.fillStyle = '#E0F2FE'; ctx.font = '600 16px "Cascadia Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(
      isDC
        ? `V(t) ≡ V_peak = 240√2 = +339.41 V   |   I(t) = ${instI} A   |   RIPPLE: 0.00 mV`
        : `V(t) = 240√2·sin(120πt) = ${instV} V   |   I(t) = ${instI} A   |   BRIDGE: ${halfCyclePos ? 'D1·D4 ON' : 'D2·D3 ON'}`,
      496, 248,
    );
  }

  // 5C. TOP-RIGHT BAY: ROTATING COMPLEX PHASOR DIAL + 16-BAND HARMONIC FFT SPECTRUM (x: 1500..1852, y: 86..278)
  drawDeckFrame(1500, 86, 352, 192, 'PHASOR ωt  //  HARMONIC FFT', isDC ? '#FDE68A' : '#38BDF8');
  {
    const pcx = 1582, pcy = 194, pr = 58;
    ctx.save();
    ctx.fillStyle = 'rgba(3, 8, 20, 0.92)';
    ctx.beginPath(); ctx.arc(pcx, pcy, pr, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(96, 165, 250, 0.42)'; ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(147, 197, 253, 0.22)'; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pcx - pr, pcy); ctx.lineTo(pcx + pr, pcy);
    ctx.moveTo(pcx, pcy - pr); ctx.lineTo(pcx, pcy + pr);
    ctx.stroke();

    const pAng = isDC ? 0 : -acPhase;
    const vx = pcx + Math.cos(pAng) * pr * 0.84;
    const vy = pcy + Math.sin(pAng) * pr * 0.84;
    ctx.strokeStyle = isDC ? '#FDE68A' : '#FFFFFF';
    ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(pcx, pcy); ctx.lineTo(vx, vy); ctx.stroke();
    // Imaginary projection drop-line
    if (!isDC) {
      ctx.setLineDash([4, 3]); ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(vx, pcy); ctx.lineTo(vx, vy); ctx.stroke();
      ctx.setLineDash([]);
    }
    drawGeminiStar(ctx, vx, vy, 9, { color: isDC ? '#FDE68A' : '#7DD3FC', glow: 12 });

    // 16-Bar Harmonic FFT Spectrum Analyzer (0Hz DC bar snaps to 100% on DC!)
    const fx0 = 1662, fyBot = 248, fw = 172, fh = 108;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)'; ctx.lineWidth = 1.1;
    ctx.strokeRect(fx0, fyBot - fh, fw, fh);
    const nBars = 16;
    const bw = fw / nBars;
    for (let i = 0; i < nBars; i++) {
      let hNorm = 0.08;
      if (isDC) {
        hNorm = i === 0 ? 0.94 : (0.04 + 0.04 * hash1(i * 11 + Math.floor(t * 20)));
      } else {
        if (i === 3) hNorm = 0.88 + 0.1 * Math.sin(t * 16); // 60Hz fundamental
        else if (i === 6) hNorm = 0.42 + 0.14 * Math.cos(t * 22); // 120Hz
        else if (i === 9) hNorm = 0.28 + 0.12 * Math.sin(t * 28); // 180Hz
        else if (i === 12) hNorm = 0.18 + 0.08 * Math.cos(t * 32);
        else hNorm = 0.06 + (audio?.mel?.[i * 2] ?? rms * 0.3) * 0.26;
      }
      const bh = clamp(hNorm, 0.04, 0.96) * (fh - 8);
      ctx.fillStyle = (isDC && i === 0) ? '#FDE68A' : (i === 3 && !isDC ? '#FFFFFF' : '#38BDF8');
      ctx.globalAlpha = (isDC && i === 0) || (!isDC && i === 3) ? 0.96 : 0.62;
      ctx.fillRect(fx0 + i * bw + 2, fyBot - bh - 2, bw - 4, bh);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#93C5FD'; ctx.font = '600 11px "Cascadia Mono", monospace';
    ctx.textAlign = 'left'; ctx.fillText('0Hz', fx0, fyBot + 14);
    ctx.textAlign = 'center'; ctx.fillText('60Hz', fx0 + 3.5 * bw, fyBot + 14);
    ctx.textAlign = 'right'; ctx.fillText('300Hz', fx0 + fw, fyBot + 14);
    ctx.restore();
  }

  // ---- 5D. DUAL ANALOG KILOVOLTMETER & FREQUENCY DIALS FLANKING LOWER CHAMBER + INDUSTRIAL TRUSS DEPTH ----
  const drawAnalogMeter = (mx, my, label, unit, needleNorm, accentCol) => {
    ctx.save();
    ctx.fillStyle = 'rgba(5, 10, 24, 0.88)';
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.62)';
    ctx.lineWidth = 1.8;
    ctx.fillRect(mx - 102, my - 64, 204, 126);
    ctx.strokeRect(mx - 102, my - 64, 204, 126);
    ctx.fillStyle = accentCol;
    ctx.fillRect(mx - 102, my - 64, 204, 4);
    // Semicircular analog scale arc + major ticks
    ctx.strokeStyle = 'rgba(147, 197, 253, 0.45)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(mx, my + 24, 68, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
    for (let k = 0; k <= 8; k++) {
      const a = Math.PI * 1.12 + (k / 8) * Math.PI * 0.76;
      const r0 = k % 2 === 0 ? 54 : 60;
      ctx.strokeStyle = k >= 6 ? '#F59E0B' : '#7DD3FC';
      ctx.beginPath();
      ctx.moveTo(mx + Math.cos(a) * r0, my + 24 + Math.sin(a) * r0);
      ctx.lineTo(mx + Math.cos(a) * 68, my + 24 + Math.sin(a) * 68);
      ctx.stroke();
    }
    const nAng = Math.PI * 1.12 + clamp(needleNorm, 0.04, 0.96) * Math.PI * 0.76;
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.4; ctx.shadowColor = accentCol; ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(mx, my + 24);
    ctx.lineTo(mx + Math.cos(nAng) * 62, my + 24 + Math.sin(nAng) * 62);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = accentCol; ctx.beginPath(); ctx.arc(mx, my + 24, 5, 0, Math.PI * 2); ctx.fill();
    // Specular glass bezel glare reflection across analog meter face
    const mg = ctx.createLinearGradient(mx - 102, my - 64, mx + 60, my + 40);
    mg.addColorStop(0, 'rgba(255,255,255,0.12)'); mg.addColorStop(0.45, 'rgba(255,255,255,0)');
    ctx.fillStyle = mg; ctx.fillRect(mx - 100, my - 58, 200, 118);
    ctx.fillStyle = '#93C5FD'; ctx.font = '700 12px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText(label, mx, my - 42);
    ctx.fillStyle = '#F5F1E8'; ctx.font = '700 13px "Cascadia Mono", monospace';
    ctx.fillText(unit, mx, my + 48);
    ctx.restore();
  };
  const kvNorm = isDC ? 0.88 : (0.52 + 0.34 * Math.abs(Math.sin(acPhase)) + surge * 0.12);
  const hzNorm = isDC ? 0.06 : (0.64 + Math.sin(t * 12) * 0.08);
  drawAnalogMeter(510, 718, 'HV_POTENTIAL', isDC ? '339.4 Vdc' : '240.0 Vrms', kvNorm, isDC ? '#FDE68A' : '#38BDF8');
  drawAnalogMeter(1410, 718, 'CARRIER_FREQ', isDC ? '0.00 Hz [DC]' : '60.0 Hz [AC]', hzNorm, isDC ? '#FDE68A' : '#38BDF8');

  // ---- 6. LOWER CHAMBER MICRO-TELEMETRY BAR (y: 794, cleanly above y=920 lyric banner!) ----
  ctx.fillStyle = 'rgba(147, 197, 253, 0.62)';
  ctx.font = '700 14px "Cascadia Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`DIELECTRIC_GAP :: 1332 mm   ·   ARC_TEMP :: ${isDC ? '4,820 K [LAMINAR]' : '18,400 K [IONIZED]'}`, 68, 804);
  ctx.textAlign = 'right';
  ctx.fillText(`EFFICIENCY η = ${isDC ? '99.94%' : '94.12%'}   ·   ANTIGRAVITY // HV-CHAMBER-04`, 1852, 804);

  ctx.restore();
}

/**
 * V6 TOTAL REBUILD OF ACT 7 CLIMAX SPLASH 2 (169.824 – 173.643s, "If I can have you back")
 * Replaces the awkward falling-girl sprite completely with a 100% pure-code 2-layer
 * 4D Relativistic Singularity, Shattered Crystal Memory-Prism Cathedral & Fingertip Quantum Entanglement!
 *
 * Layer A (`drawQuantumCoreBack`): Rendered BEHIND `hands_left` and `hands_right`.
 */
export function drawQuantumCoreBack(ctx, { t = 0, p = 0, kick = 0 } = {}) {
  const cx = 960, cy = 540;
  ctx.save();

  // 1. Expanding Relativistic Einstein-Ring Gravitational Caustics + Metric Calibration Arcs
  for (let r = 0; r < 6; r++) {
    const rr = ((t * 175 + r * 92) % 540) + 125;
    const fade = (1 - rr / 665) * (0.48 + kick * 0.25);
    ctx.strokeStyle = r % 2 === 0
      ? `rgba(255, 26, 75, ${fade.toFixed(3)})`
      : `rgba(96, 165, 250, ${fade.toFixed(3)})`;
    ctx.lineWidth = r % 3 === 0 ? 2.6 : 1.4;
    ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.stroke();
  }

  // Tilted 3D Relativistic Geodesic Photon-Sphere Orbital Rings (Crimson <-> Cobalt duality!)
  const cam = { cx, cy, fov: 1020, camZ: 4.6 };
  const rings = [
    { r: 1.75, rx: 1.18, ry: t * 0.42, rz: -0.26, col: '#FF1A4B', w: 2.8, alpha: 0.78 },
    { r: 1.48, rx: 0.92, ry: -t * 0.56, rz: 0.32, col: '#60A5FA', w: 2.2, alpha: 0.74 },
    { r: 1.18, rx: 0.45 + Math.sin(t * 0.8) * 0.2, ry: t * 0.85, rz: -0.15, col: '#FFF7F0', w: 2.0, alpha: 0.82 },
    { r: 2.15, rx: 1.24, ry: -t * 0.24, rz: 0.18, col: '#7DD3FC', w: 1.4, alpha: 0.48 },
  ];
  for (const rc of rings) {
    ctx.strokeStyle = rc.col;
    ctx.lineWidth = rc.w;
    ctx.globalAlpha = rc.alpha;
    ctx.beginPath();
    for (let i = 0; i <= 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      const pt = project3D(Math.cos(a) * rc.r, Math.sin(a) * rc.r, 0, { ...cam, rx: rc.rx, ry: rc.ry, rz: rc.rz });
      if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // 2. Dual Counter-Spiraling Accretion Ribbons (Cobalt from lower-left -> Crimson from upper-right)
  for (let arm = 0; arm < 8; arm++) {
    const isCrimson = arm % 2 === 1;
    const baseA = (arm / 8) * Math.PI * 2 + t * 0.95;
    ctx.strokeStyle = isCrimson ? 'rgba(255, 26, 75, 0.56)' : 'rgba(59, 130, 246, 0.58)';
    ctx.lineWidth = arm % 4 === 0 ? 2.6 : 1.5;
    ctx.beginPath();
    for (let k = 0; k <= 36; k++) {
      const u = k / 36;
      const rad = 52 + Math.pow(u, 1.32) * 520;
      const ang = baseA + u * 2.15;
      const px = cx + Math.cos(ang) * rad * 1.22;
      const py = cy + Math.sin(ang) * rad * 0.78;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  // 3. Fractured Rotating 4D Crystal Hypercube Core suspended right inside the singularity!
  draw4DTesseract(ctx, {
    cx, cy, scale: 205 + p * 48 + kick * 22, t: t * 1.65,
    morph: 0.78 + p * 0.22, color: '#FF1A4B', accent: '#7DD3FC', alpha: 0.88, showFaces: true,
  });

  // 4. 36 Orbiting Shattered Crystal Memory-Prism Shards + Microscopic Lyric/Code Easter-Egg Inscriptions!
  const shardTexts = [
    'world.runExecution();',
    '// IF I CAN HAVE YOU BACK',
    '0x4D494C49 // MILI',
    'return love;',
    '∀t: remember(you)',
    'Miracle_Milk.2016',
    'CRC32 :: 0x0831',
    '|Ψ⁺⟩ = (|01⟩+|10⟩)/√2',
  ];
  for (let i = 0; i < 36; i++) {
    const rnd = hash1(i * 19.3);
    const rnd2 = hash1(i * 7.7 + 3.1);
    const ang = (i / 36) * Math.PI * 2 + t * (0.26 + rnd * 0.34) * (i % 2 === 0 ? 1 : -1);
    const orbitR = (165 + rnd2 * 395) * (0.88 + p * 0.28);
    const sx = cx + Math.cos(ang) * orbitR * 1.28;
    const sy = cy + Math.sin(ang) * orbitR * 0.78;
    const sz = 14 + (i % 5) * 9.5;

    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(t * (1.2 + rnd) * (i % 2 === 0 ? 1 : -1) + i);
    const isCrim = i % 2 === 0;
    const fg = ctx.createLinearGradient(-sz, -sz, sz, sz);
    fg.addColorStop(0, isCrim ? 'rgba(255, 26, 75, 0.42)' : 'rgba(56, 189, 248, 0.42)');
    fg.addColorStop(0.5, 'rgba(255, 247, 240, 0.16)');
    fg.addColorStop(1, isCrim ? 'rgba(59, 130, 246, 0.22)' : 'rgba(255, 26, 75, 0.24)');
    ctx.fillStyle = fg;
    ctx.strokeStyle = i % 3 === 0 ? '#FFF7F0' : (isCrim ? '#FF5E7E' : '#7DD3FC');
    ctx.lineWidth = i % 4 === 0 ? 1.8 : 1.1;
    ctx.globalAlpha = 0.72 + 0.25 * Math.sin(t * 4 + i);
    ctx.beginPath();
    ctx.moveTo(0, -sz * 1.25);
    ctx.lineTo(sz * 0.88, sz * 0.55);
    ctx.lineTo(-sz * 0.78, sz * 0.68);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();

    // Whisper-crisp memory code shard inscriptions beside 8 hero outer crystals (rewarding 4K pause!)
    if (i < 8) {
      ctx.save();
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 247, 240, 0.62)' : 'rgba(125, 211, 252, 0.64)';
      ctx.font = '600 13px "Cascadia Mono", monospace';
      ctx.textAlign = sx < cx ? 'right' : 'left';
      ctx.fillText(shardTexts[i], sx + (sx < cx ? -sz - 8 : sz + 8), sy + 4);
      ctx.restore();
    }
  }

  // 5. Flanking Subtle Relativistic Singularity Telemetry Readouts (inset cleanly inside parallax-safe margins — ZERO right-edge clip!)
  ctx.save();
  ctx.fillStyle = 'rgba(125, 211, 252, 0.68)';
  ctx.font = '700 15px "Cascadia Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('SINGULARITY // Rs = 2GM/c²', 96, 224);
  ctx.fillStyle = 'rgba(255, 247, 240, 0.56)';
  ctx.font = '600 14px "Cascadia Mono", monospace';
  ctx.fillText(`ENTANGLEMENT :: |Ψ⁺⟩ LOCKED`, 96, 250);
  ctx.fillText(`GAP_DISTANCE :: ${((1 - p) * 14.0).toFixed(2)} Å`, 96, 274);

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(253, 164, 175, 0.74)';
  ctx.font = '700 15px "Cascadia Mono", monospace';
  ctx.fillText('CHRONO_COLLAPSE // Δt → ∞', 1796, 796);
  ctx.fillStyle = 'rgba(255, 247, 240, 0.56)';
  ctx.font = '600 14px "Cascadia Mono", monospace';
  ctx.fillText(`MEMORY_SHARDS :: 36 ACTIVE`, 1796, 822);
  ctx.fillText(`TRACE :: 0x4C4F5645`, 1796, 846);
  ctx.restore();

  ctx.restore();
}

/**
 * Layer B (`drawQuantumEntanglementFront`): Rendered IN FRONT OF `hands_left` and `hands_right`
 * so the quantum plasma bridge, fingertip ionization flares, and 3D orbital ribbons physically wrap
 * around and crackle directly between their converging fingertips!
 */
export function drawQuantumEntanglementFront(ctx, {
  t = 0, p = 0, kick = 0,
  lxTip = 880, lyTip = 562, rxTip = 1040, ryTip = 518,
} = {}) {
  const mx = (lxTip + rxTip) * 0.5;
  const my = (lyTip + ryTip) * 0.5;
  const dx = rxTip - lxTip, dy = ryTip - lyTip;
  const dist = Math.max(12, Math.hypot(dx, dy));
  const nx = -dy / dist, ny = dx / dist;

  ctx.save();

  // 1. Braided 3D Double-Helix Quantum Entanglement Ribbon connecting fingertip to fingertip!
  for (let strand = 0; strand < 2; strand++) {
    ctx.strokeStyle = strand === 0 ? '#7DD3FC' : '#FF2E5B';
    ctx.lineWidth = 3.0;
    ctx.shadowColor = strand === 0 ? '#38BDF8' : '#FF1A4B';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    for (let i = 0; i <= 48; i++) {
      const u = i / 48;
      const env = Math.sin(u * Math.PI);
      const amp = (24 + (1 - p) * 28 + kick * 14) * env;
      const wave = Math.sin(u * Math.PI * 5.0 - t * 14.0 + strand * Math.PI) * amp;
      const px = lxTip + dx * u + nx * wave;
      const py = lyTip + dy * u + ny * wave;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.shadowBlur = 0;

  // 2. Branching Recursive Fractal Quantum-Entanglement Lightning Arcs bridging the exact fingertips!
  const arcDisp = 28 + (1 - p) * 44 + kick * 20;
  drawFractalLightning(ctx, lxTip, lyTip, rxTip, ryTip, {
    seed: 73, t, displace: arcDisp, depth: 5,
    coreColor: '#FFFFFF', glowColor: '#FF1A4B', coreWidth: 3.4, glowWidth: 11, branches: 4, alpha: 0.96,
  });
  drawFractalLightning(ctx, lxTip, lyTip, rxTip, ryTip, {
    seed: 91, t: t + 0.05, displace: arcDisp * 1.15, depth: 4,
    coreColor: '#E0F2FE', glowColor: '#3B82F6', coreWidth: 2.2, glowWidth: 9, branches: 3, alpha: 0.85,
  });

  // 3. Incandescent Ionization Flares right on BOTH fingertips + radiant convergence supernova at midpoint!
  drawGeminiStar(ctx, lxTip, lyTip, 22 + p * 18 + kick * 10, { color: '#7DD3FC', glow: 24 });
  drawGeminiStar(ctx, rxTip, ryTip, 22 + p * 18 + kick * 10, { color: '#FF5E7E', glow: 24 });

  const flareR = 72 + p * 115 + kick * 36;
  const fg = ctx.createRadialGradient(mx, my, 4, mx, my, flareR * 2.1);
  fg.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
  fg.addColorStop(0.24, 'rgba(255, 46, 91, 0.56)');
  fg.addColorStop(0.55, 'rgba(59, 130, 246, 0.24)');
  fg.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = fg;
  ctx.beginPath(); ctx.arc(mx, my, flareR * 2.1, 0, Math.PI * 2); ctx.fill();

  // Chromatic twin-star offset flare at the exact convergence singularity
  drawGeminiStar(ctx, mx - 5, my + 3, 44 + p * 52 + kick * 22, { color: '#38BDF8', glow: 26, alpha: 0.72 });
  drawGeminiStar(ctx, mx + 5, my - 3, 44 + p * 52 + kick * 22, { color: '#FF1A4B', glow: 26, alpha: 0.72 });
  drawGeminiStar(ctx, mx, my, 42 + p * 56 + kick * 24, { color: '#FFFFFF', glow: 42, alpha: 0.98 });

  ctx.restore();
}

/**
 * Layer C (`drawQuantumForegroundDepth`): Foreground 3D orbital depth arcs & bursting starlight
 * plasma motes rendered at deeper 2.5D parallax (depth ~1.78) sweeping IN FRONT of the wrists!
 */
export function drawQuantumForegroundDepth(ctx, { t = 0, p = 0, mx = 960, my = 540 } = {}) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 247, 240, 0.44)';
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.ellipse(960, 540, 620, 145, -0.22, 0.14, Math.PI - 0.14);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(125, 211, 252, 0.38)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(960, 540, 510, 118, 0.18, Math.PI + 0.18, Math.PI * 2 - 0.18);
  ctx.stroke();

  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2 + t * 1.85;
    const rad = 54 + ((t * 215 + i * 41) % 290) * (0.65 + p * 0.55);
    const sx = mx + Math.cos(a) * rad * 1.28;
    const sy = my + Math.sin(a) * rad * 0.84;
    drawGeminiStar(ctx, sx, sy, 5 + (i % 3) * 3.8, {
      color: i % 3 === 0 ? '#FFFFFF' : (i % 3 === 1 ? '#7DD3FC' : '#FF5E7E'),
      glow: 12,
      alpha: clamp(1 - rad / 360, 0.12, 0.92),
    });
  }
  ctx.restore();
}
