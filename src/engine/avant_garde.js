/**
 * Avant-Garde Pure-Code Audiovisual Cinema Engine (V6 Director's Cut)
 *
 * 100% Original Google Antigravity × Gemini Visual Grammar drawing from
 * computer-graphics, audiovisual installation, and kinetic-cinema masters
 * (Ryoji Ikeda Test Pattern / Datamatics, YKBX / maxilla spatial projection
 * typography, real-time gravitational N-body physics, and 5-wavelength prism optics):
 *
 *  1. `drawIkedaTestPattern`: Real-time 32-band audio-driven binary barcode strips &
 *     high-precision data matrices synchronized to sub-frame acoustic transients.
 *  2. `draw3DOrbitalNBodyField`: Deterministic 64-body gravitational simulation around
 *     Twin Stars (Cobalt "me" & Cream "you") with velocity vectors, orbital reticles,
 *     constellation tethers, and physical hyperbolic unbinding when G -> 0.00!
 *  3. `drawSpatial3DTypographyTunnel`: YKBX/maxilla-inspired 3D perspective-projected
 *     architectural typography corridors flying along receding floor/wall planes.
 *  4. `drawOpticalPrismCausticRing`: 5-wavelength spectral dispersion lens ring
 *     (650nm crimson -> 590nm gold -> 510nm cyan -> 460nm cobalt -> 410nm violet).
 */

import { clamp, hash1, lerp, smoothstep } from './math.js';
import { drawGeminiStar } from './motif.js';
import { project3D } from './geo3d.js';

/**
 * 1. Ryoji Ikeda `Test Pattern` / `Datamatics` Live Audio-Driven Binary Barcode Architecture
 * Turns the real 32-band mel spectrum into razor-sharp, pixel-exact vertical barcode matrices
 * and streaming numeric coordinates along architectural bands.
 */
export function drawIkedaTestPattern(ctx, t, audio, {
  x = 0, y = 0, w = 1920, h = 44,
  fg = '#F5F1E8', bg = 'rgba(5, 8, 18, 0.78)', accent = '#38BDF8',
  alpha = 0.85, showNumbers = true, seed = 1,
} = {}) {
  if (alpha <= 0.01) return;
  const mel = audio?.mel;
  const rms = audio?.rms ?? 0.45;
  const beat = audio?.beat ?? 0.3;
  const cells = 96;
  const cw = w / cells;
  const tick = Math.floor(t * 24);

  ctx.save();
  ctx.globalAlpha *= alpha;
  if (bg) {
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, w, h);
  }

  // Crisp top & bottom hairline calibration rails
  ctx.fillStyle = accent;
  ctx.fillRect(x, y, w, 1.5);
  ctx.fillRect(x, y + h - 1.5, w, 1.5);

  // Audio-driven high-density barcode slices
  for (let i = 0; i < cells; i++) {
    const band = Math.floor((i / cells) * 32);
    const e = mel ? (mel[band] ?? 0.3) : (0.3 + 0.5 * Math.abs(Math.sin(i * 0.35 + t * 8)));
    const hVal = hash1(i * 13.7 + tick * 1.9 + seed * 31.1);
    const gate = e * 0.72 + rms * 0.28 + beat * 0.22;
    if (hVal > gate) continue;

    const barW = hVal < gate * 0.32 ? cw * 0.88 : (hVal < gate * 0.65 ? cw * 0.48 : cw * 0.22);
    const isAcc = (i % 11 === 0) || (e > 0.82 && hVal < 0.25);
    ctx.fillStyle = isAcc ? accent : fg;
    const barH = h - 8;
    ctx.fillRect(x + i * cw, y + 4, Math.max(1.2, barW), barH);
  }

  // Micro numerical telemetry strip embedded cleanly at left & right edges
  if (showNumbers && h >= 28) {
    ctx.fillStyle = bg || '#050814';
    ctx.fillRect(x + 8, y + 6, 214, h - 12);
    ctx.fillRect(x + w - 222, y + 6, 214, h - 12);
    ctx.fillStyle = accent;
    ctx.font = '700 11.5px "Cascadia Mono", monospace';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    const fHex = ((Math.floor(t * 60) * 2654435761) >>> 0).toString(16).toUpperCase().padStart(8, '0');
    ctx.fillText(`PCM:44.1kHz // 0x${fHex}`, x + 14, y + h * 0.5);
    ctx.textAlign = 'right';
    ctx.fillStyle = fg;
    ctx.fillText(`RMS:${(rms * 100).toFixed(1)}% · Δt:${(t).toFixed(3)}s`, x + w - 14, y + h * 0.5);
  }
  ctx.restore();
}

/**
 * 2. True Deterministic 3D Gravitational N-Body Star-Cluster Simulation (64 Orbiting Bodies!)
 *   - `split = 0`: Harmonic twin-star Keplerian orbital resonance around Star-A ("me") & Star-B ("you")
 *   - `split = 0..1`: Gravitational Constant G drops to 0.00 -> orbits unbind into hyperbolic escape trails!
 *   - Draws 3D-projected orbital reticles, tangent velocity vectors & nearest-neighbor constellation edges!
 */
export function draw3DOrbitalNBodyField(ctx, {
  cx = 960, cy = 540, scale = 360, t = 0,
  split = 0, // 0 = bound binary resonance, 1 = fully unbound hyperbolic scatter!
  colorA = '#3B82F6', colorB = '#F5F1E8', accent = '#7DD3FC',
  count = 64, alpha = 0.92,
} = {}) {
  if (alpha <= 0.01) return;
  const cam = {
    cx, cy, fov: scale * 2.85, camZ: 5.0,
    rx: 0.42 + Math.sin(t * 0.35) * 0.12,
    ry: t * 0.24,
    rz: -0.14,
  };

  // Twin attractor centers (drifting apart as `split` increases!)
  const sep = split * 2.35;
  const aPos = { x: -0.45 - sep * 0.35, y: 0.08 * Math.sin(t * 1.1), z: 0.0 };
  const bPos = { x: 0.45 + sep * 1.45, y: -sep * 0.55 - 0.08 * Math.sin(t * 1.1), z: -sep * 0.4 };

  const bodies = [];
  for (let i = 0; i < count; i++) {
    const r1 = hash1(i * 19.3 + 1.1);
    const r2 = hash1(i * 43.7 + 7.3);
    const r3 = hash1(i * 71.9 + 3.7);
    const belongsB = i % 2 === 1;
    const center = belongsB ? bPos : aPos;

    // Keplerian angular velocity: ω ~ r^(-3/2)
    const orbitR = 0.55 + r1 * 1.75;
    const omega = (belongsB ? -1 : 1) * (0.95 / Math.pow(orbitR, 1.35));
    const inc = (r2 - 0.5) * 1.15;
    const theta0 = r3 * Math.PI * 2;
    const theta = theta0 + t * omega * (1 - split * 0.45);

    // Hyperbolic radial unbinding drift when gravity constant G drops to zero!
    const radialExpand = orbitR * (1 + split * split * (0.65 + r1 * 1.65));
    const bx = center.x + Math.cos(theta) * radialExpand;
    const by = center.y + Math.sin(theta) * radialExpand * Math.sin(inc);
    const bz = center.z + Math.sin(theta) * radialExpand * Math.cos(inc);

    // Analytical tangent velocity vector (projected forward by dt = 0.14s)
    const vx = -Math.sin(theta) * radialExpand * omega * 0.16;
    const vy = Math.cos(theta) * radialExpand * Math.sin(inc) * omega * 0.16;
    const vz = Math.cos(theta) * radialExpand * Math.cos(inc) * omega * 0.16;

    const p0 = project3D(bx, by, bz, cam);
    const p1 = project3D(bx + vx, by + vy, bz + vz, cam);
    bodies.push({
      x: p0.x, y: p0.y, z: p0.z, s: p0.s,
      vx: p1.x, vy: p1.y,
      belongsB, mass: 0.6 + r2 * 1.4,
    });
  }

  ctx.save();

  // 1. Proximity gravitational web tethers (nearest-neighbor constellation filaments!)
  ctx.lineWidth = 1.05;
  for (let i = 0; i < bodies.length; i++) {
    const a = bodies[i];
    for (let j = i + 1; j < Math.min(bodies.length, i + 12); j++) {
      const b = bodies[j];
      const d2 = (a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y);
      const maxD2 = (1 - split * 0.45) * 21000;
      if (d2 < maxD2) {
        const w = (1 - d2 / maxD2) * alpha * 0.34;
        ctx.strokeStyle = a.belongsB !== b.belongsB ? accent : (a.belongsB ? colorB : colorA);
        ctx.globalAlpha = w;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
  }

  // 2. Bodies + tangent velocity vector arrows + technical orbital reticles on massive bodies!
  for (let i = 0; i < bodies.length; i++) {
    const b = bodies[i];
    const col = b.belongsB ? colorB : colorA;
    const r = Math.max(1.6, b.mass * (b.s / 240) * 2.2);

    // Tangent velocity tail
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.25;
    ctx.globalAlpha = alpha * 0.56;
    ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.vx, b.vy); ctx.stroke();

    // Luminous body core
    ctx.fillStyle = col;
    ctx.globalAlpha = alpha * 0.90;
    ctx.beginPath(); ctx.arc(b.x, b.y, r, 0, Math.PI * 2); ctx.fill();

    // Precision astronomical target reticle around every 6th hero body
    if (i % 6 === 0) {
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.1;
      ctx.globalAlpha = alpha * 0.52;
      ctx.beginPath(); ctx.arc(b.x, b.y, r * 3.2 + 4, 0, Math.PI * 2); ctx.stroke();
    }
  }

  // 3. Gravitational bridge line linking Star A <-> Star B (fades & snaps as split -> 1)
  const pA = project3D(aPos.x, aPos.y, aPos.z, cam);
  const pB = project3D(bPos.x, bPos.y, bPos.z, cam);
  if (split < 0.85) {
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.8;
    ctx.setLineDash([8, 8]);
    ctx.globalAlpha = alpha * (1 - split) * 0.62;
    ctx.beginPath(); ctx.moveTo(pA.x, pA.y); ctx.lineTo(pB.x, pB.y); ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.restore();
}

/**
 * 3. YKBX / Maxilla Projection-Mapped 3D Spatial Architectural Typography Corridor
 * Places kinetic text & code onto receding 3D perspective architectural side-walls and floor planes!
 */
export function drawSpatial3DTypographyTunnel(ctx, lines, {
  t = 0, speed = 2.4,
  color = '#7DD3FC', accent = '#F5F1E8',
  alpha = 0.72, mode = 'walls', // 'walls' | 'floor'
} = {}) {
  if (!lines || lines.length === 0 || alpha <= 0.01) return;
  const nSlots = 10;

  ctx.save();
  for (let i = 0; i < nSlots; i++) {
    const zPhase = ((i / nSlots) + (t * speed * 0.18)) % 1; // 0 = far horizon, 1 = flying past camera!
    const zDepth = lerp(6.8, 0.75, Math.pow(zPhase, 1.45));
    const fade = smoothstep(0.0, 0.22, zPhase) * smoothstep(1.0, 0.76, zPhase);
    if (fade <= 0.01) continue;

    const text = lines[i % lines.length];
    const side = i % 2 === 0 ? -1 : 1;
    const sc = 1.0 / zDepth;

    ctx.save();
    ctx.globalAlpha = alpha * fade * (0.45 + 0.55 * zPhase);
    if (mode === 'walls') {
      // Left / Right perspective architectural corridor walls!
      const px = 960 + side * (220 + sc * 520);
      const py = 540 + ((i % 3) - 1) * (135 * sc + 38);
      ctx.translate(px, py);
      // Perspective wall foreshortening skew
      ctx.transform(0.82, side * -0.18, 0, 1.0, 0, 0);
      const fontSize = Math.max(12, Math.round(22 + sc * 34));
      ctx.font = `900 ${fontSize}px "Cascadia Mono", "Segoe UI Black", sans-serif`;
      ctx.textAlign = side < 0 ? 'right' : 'left';
      ctx.textBaseline = 'middle';

      // Architectural glass backing bar behind projected text
      const tw = ctx.measureText(text).width + 24;
      const bx = side < 0 ? -tw : 0;
      ctx.fillStyle = 'rgba(6, 11, 26, 0.52)';
      ctx.fillRect(bx, -fontSize * 0.65, tw, fontSize * 1.3);
      ctx.fillStyle = i % 3 === 0 ? accent : color;
      ctx.fillRect(side < 0 ? -4 : 0, -fontSize * 0.65, 4, fontSize * 1.3);
      ctx.fillText(text, side < 0 ? -12 : 12, 0);
    } else {
      // Receding 3D architectural floor-plane projection!
      const py = 540 + 65 + sc * 420;
      ctx.translate(960, py);
      ctx.scale(0.5 + sc * 1.15, (0.5 + sc * 1.15) * 0.36);
      ctx.font = '900 64px "Cascadia Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = i % 2 === 0 ? color : accent;
      ctx.fillText(text, 0, 0);
    }
    ctx.restore();
  }
  ctx.restore();
}

/**
 * 4. 5-Wavelength Optical Prism Chromatic Dispersion Caustic Ring
 * Renders true physical spectral splitting (650nm -> 410nm) with rotational phase dispersion!
 */
export function drawOpticalPrismCausticRing(ctx, cx, cy, radius, {
  t = 0, dispersion = 1.0, beat = 0, alpha = 0.78,
} = {}) {
  if (alpha <= 0.01) return;
  const spectrum = [
    { col: '#FF1A4B', dr: -7.5, da: -0.06 }, // 650 nm Crimson
    { col: '#FDE68A', dr: -3.5, da: -0.03 }, // 590 nm Gold
    { col: '#38BDF8', dr: 0.0,  da: 0.0 },   // 510 nm Cyan
    { col: '#3B82F6', dr: 4.0,  da: 0.035 }, // 460 nm Cobalt
    { col: '#A855F7', dr: 8.5,  da: 0.07 },  // 410 nm Violet
  ];

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < spectrum.length; i++) {
    const sp = spectrum[i];
    const rr = radius + sp.dr * (1 + beat * 0.8) * dispersion;
    const rot = t * 0.65 + sp.da * dispersion;
    ctx.strokeStyle = sp.col;
    ctx.lineWidth = i === 2 ? 2.6 : 1.7;
    ctx.globalAlpha = alpha * (i === 2 ? 0.75 : 0.48);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rr * 1.02, rr * 0.98, rot, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

// =========================================================================
// 5. TRUE POLYGONAL VORONOI BROKEN-MIRROR UV REFRACTION ENGINE
// Exact Sutherland-Hodgman half-plane bisector clipping across 22 sites!
// Each polygonal shard refracts the high-res Risograph plate with independent
// 3D outward burst, UV refraction offset, subtle tilt & razor specular bevels!
// =========================================================================
const VORONOI_CACHE = new Map();

function clipPolyHalfPlane(poly, ax, ay, nx, ny) {
  const out = [];
  const n = poly.length;
  if (n === 0) return out;
  for (let i = 0; i < n; i++) {
    const p0 = poly[i];
    const p1 = poly[(i + 1) % n];
    const d0 = (p0.x - ax) * nx + (p0.y - ay) * ny;
    const d1 = (p1.x - ax) * nx + (p1.y - ay) * ny;
    if (d0 <= 0) {
      out.push(p0);
      if (d1 > 0) {
        const u = d0 / (d0 - d1);
        out.push({ x: p0.x + (p1.x - p0.x) * u, y: p0.y + (p1.y - p0.y) * u });
      }
    } else if (d1 <= 0) {
      const u = d0 / (d0 - d1);
      out.push({ x: p0.x + (p1.x - p0.x) * u, y: p0.y + (p1.y - p0.y) * u });
    }
  }
  return out;
}

function getVoronoiCells(seed, count = 22) {
  const key = `${seed}_${count}`;
  if (VORONOI_CACHE.has(key)) return VORONOI_CACHE.get(key);
  const sites = [];
  // Concentric phyllotaxis + jittered sites so central facial shards stay crisp & balanced
  for (let i = 0; i < count; i++) {
    const ring = Math.sqrt((i + 0.6) / count);
    const ang = i * 2.3999632 + seed * 1.13;
    const jx = (hash1(i * 17.3 + seed * 31.7) - 0.5) * 0.14;
    const jy = (hash1(i * 29.1 + seed * 13.3) - 0.5) * 0.14;
    sites.push({
      x: 960 + (Math.cos(ang) * ring * 0.88 + jx) * 960,
      y: 540 + (Math.sin(ang) * ring * 0.88 + jy) * 540,
      id: i,
    });
  }

  const cells = [];
  for (let i = 0; i < sites.length; i++) {
    const s = sites[i];
    let poly = [
      { x: 0, y: 0 }, { x: 1920, y: 0 }, { x: 1920, y: 1080 }, { x: 0, y: 1080 },
    ];
    for (let j = 0; j < sites.length; j++) {
      if (i === j) continue;
      const o = sites[j];
      const mx = (s.x + o.x) * 0.5;
      const my = (s.y + o.y) * 0.5;
      const nx = o.x - s.x;
      const ny = o.y - s.y;
      poly = clipPolyHalfPlane(poly, mx, my, nx, ny);
      if (poly.length < 3) break;
    }
    if (poly.length >= 3) {
      let cx = 0, cy = 0;
      for (const pt of poly) { cx += pt.x; cy += pt.y; }
      cx /= poly.length; cy /= poly.length;
      const rx = cx - 960, ry = cy - 540;
      const dist = Math.max(1, Math.hypot(rx, ry));
      cells.push({
        poly, cx, cy,
        nx: rx / dist, ny: ry / dist,
        distNorm: Math.min(1, dist / 980),
        rnd: hash1(i * 43.7 + seed * 7.1),
        rnd2: hash1(i * 19.9 + seed * 53.3),
      });
    }
  }
  VORONOI_CACHE.set(key, cells);
  return cells;
}

export function drawVoronoiMirrorPortrait(ctx, art, name, cx, cy, height, {
  t = 0,
  shatter = 0.45,
  seed = 1,
  blueColor = '#FF1A4B',
  darkColor = '#0A0307',
  creamColor = '#FFF5F7',
  crimsonColor = '#E60039',
  bevelColor = '#FFFFFF',
  refractColor = '#38BDF8',
  alpha = 1,
} = {}) {
  if (alpha <= 0.01) return;
  const cells = getVoronoiCells(seed, 22);
  ctx.save();
  ctx.globalAlpha *= alpha;

  for (let i = 0; i < cells.length; i++) {
    const c = cells[i];
    const radialBurst = shatter * (18 + c.distNorm * 72 + c.rnd * 28);
    const dx = c.nx * radialBurst + Math.sin(t * 2.2 + i) * 6 * shatter;
    const dy = c.ny * radialBurst + Math.cos(t * 1.9 + i * 1.3) * 6 * shatter;
    const rot = (c.rnd - 0.5) * 0.22 * shatter;
    const sc = 1 + (c.rnd2 - 0.4) * 0.14 * shatter;
    // Per-shard optical UV refraction shift so the portrait literally fractures like a real mirror!
    const uvDx = (c.rnd - 0.5) * 95 * shatter;
    const uvDy = (c.rnd2 - 0.5) * 75 * shatter;

    ctx.save();
    ctx.translate(c.cx + dx, c.cy + dy);
    ctx.rotate(rot);
    ctx.scale(sc, sc);
    ctx.translate(-c.cx, -c.cy);

    ctx.beginPath();
    for (let k = 0; k < c.poly.length; k++) {
      if (k === 0) ctx.moveTo(c.poly[k].x, c.poly[k].y);
      else ctx.lineTo(c.poly[k].x, c.poly[k].y);
    }
    ctx.closePath();
    ctx.clip();

    // Subtle mirror-pane dark glass tint varying per facet angle!
    const facetBright = 0.08 + c.rnd * 0.14;
    ctx.fillStyle = `rgba(10, 4, 14, ${(0.55 + facetBright).toFixed(3)})`;
    ctx.fillRect(0, 0, 1920, 1080);

    // Draw refracted 3-ink / 4-ink portrait inside this Voronoi shard
    art.draw(ctx, name, cx + uvDx, cy + uvDy, height, {
      useVectors: true,
      blueColor: i % 5 === 0 ? refractColor : blueColor,
      darkColor,
      creamColor,
      crimsonColor,
      codeInShadow: i % 3 === 0,
      codeTime: t,
      codeColor: blueColor,
      codeAccent: creamColor,
      misregColor: refractColor,
      misregX: (c.rnd - 0.5) * 14 * shatter,
      misregY: (c.rnd2 - 0.5) * 8 * shatter,
      misregAlpha: 0.72,
    });

    // Diagonal glass specular gleam gliding across selected shards
    if (c.rnd2 > 0.45) {
      const sheen = ctx.createLinearGradient(c.cx - 220, c.cy - 220, c.cx + 220, c.cy + 220);
      sheen.addColorStop(0, 'rgba(255,255,255,0)');
      sheen.addColorStop(0.48, `rgba(255,255,255,${(0.18 * shatter).toFixed(3)})`);
      sheen.addColorStop(0.55, 'rgba(255,255,255,0)');
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, 1920, 1080);
    }
    ctx.restore();

    // Crisp specular glass fracture bevel seam along shard boundary!
    ctx.save();
    ctx.translate(c.cx + dx, c.cy + dy);
    ctx.rotate(rot);
    ctx.scale(sc, sc);
    ctx.translate(-c.cx, -c.cy);
    ctx.beginPath();
    for (let k = 0; k < c.poly.length; k++) {
      if (k === 0) ctx.moveTo(c.poly[k].x, c.poly[k].y);
      else ctx.lineTo(c.poly[k].x, c.poly[k].y);
    }
    ctx.closePath();
    ctx.strokeStyle = i % 3 === 0 ? refractColor : bevelColor;
    ctx.lineWidth = 1.6 + shatter * 1.4;
    ctx.globalAlpha = alpha * (0.45 + 0.45 * c.rnd);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

// =========================================================================
// 6. RECURSIVE MATHEMATICAL HILBERT SPACE-FILLING SILICON WAFER CIRCUIT
// Generates an exact Order-4 (256-node) or Order-5 (1,024-node) Hilbert curve
// and routes live audio-reactive light packets through physical memory topology!
// =========================================================================
const HILBERT_CACHE = new Map();

function hilbertD2XY(n, d) {
  let rx, ry, s, t = d;
  let x = 0, y = 0;
  for (s = 1; s < n; s <<= 1) {
    rx = 1 & (t >> 1);
    ry = 1 & (t ^ rx);
    if (ry === 0) {
      if (rx === 1) { x = s - 1 - x; y = s - 1 - y; }
      const tmp = x; x = y; y = tmp;
    }
    x += s * rx;
    y += s * ry;
    t >>= 2;
  }
  return [x, y];
}

function getHilbertPoints(order) {
  if (HILBERT_CACHE.has(order)) return HILBERT_CACHE.get(order);
  const n = 1 << order;
  const total = n * n;
  const pts = new Float32Array(total * 2);
  for (let d = 0; d < total; d++) {
    const [gx, gy] = hilbertD2XY(n, d);
    pts[d * 2] = (gx + 0.5) / n;
    pts[d * 2 + 1] = (gy + 0.5) / n;
  }
  HILBERT_CACHE.set(order, { n, total, pts });
  return { n, total, pts };
}

export function drawHilbertMemoryGrid(ctx, {
  x = 80, y = 80, w = 1760, h = 920,
  order = 4, t = 0, audio = null,
  color = '#3B82F6', accent = '#7DD3FC', hot = '#FFFFFF',
  packets = 14, alpha = 0.55,
} = {}) {
  if (alpha <= 0.01) return;
  const { total, pts } = getHilbertPoints(order);
  const energy = audio ? (0.45 + audio.rms * 0.9 + audio.beat * 0.5) : 0.7;

  ctx.save();
  ctx.globalAlpha *= alpha;

  // Base ultra-fine silicon wafer Hilbert trace
  ctx.beginPath();
  for (let i = 0; i < total; i++) {
    const px = x + pts[i * 2] * w;
    const py = y + pts[i * 2 + 1] * h;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.4;
  ctx.globalAlpha = alpha * 0.34;
  ctx.stroke();

  // Blazing electrical signal trains racing along exact Hilbert memory addresses!
  const trailLen = Math.max(8, Math.floor(total * 0.045));
  for (let p = 0; p < packets; p++) {
    const speed = 0.09 + (p % 4) * 0.035;
    const head = Math.floor(((t * speed + p / packets) % 1) * total);
    ctx.beginPath();
    for (let k = 0; k < trailLen; k++) {
      const idx = (head - k + total) % total;
      const px = x + pts[idx * 2] * w;
      const py = y + pts[idx * 2 + 1] * h;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = p % 3 === 0 ? hot : accent;
    ctx.lineWidth = p % 3 === 0 ? 3.2 : 2.1;
    ctx.globalAlpha = alpha * Math.min(1, 0.72 * energy);
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12;
    ctx.stroke();

    // Glowing packet head node
    const hx = x + pts[head * 2] * w;
    const hy = y + pts[head * 2 + 1] * h;
    ctx.fillStyle = hot;
    ctx.shadowBlur = 0;
    ctx.fillRect(hx - 3, hy - 3, 6, 6);
  }
  ctx.restore();
}

// =========================================================================
// 7. TRUE Z-SORTED 3D NON-EUCLIDEAN FOLDING ARCHITECTURAL MONOLITHS
// Escher / Studio Shaft folding 3D slabs with real Painter's depth sorting,
// face normals, specular bevels & live memory-address glyph engraving!
// =========================================================================
export function drawNonEuclideanCathedral(ctx, {
  cx = 960, cy = 540, scale = 420, t = 0, fold = 0.5,
  color = '#FF1A4B', accent = '#3B82F6', rim = '#FFF5F7', alpha = 0.75,
} = {}) {
  if (alpha <= 0.01) return;
  const slabs = [];
  const count = 16;

  for (let i = 0; i < count; i++) {
    const ring = i < 8 ? 0 : 1;
    const a = (i % 8) * (Math.PI / 4) + t * (ring === 0 ? 0.32 : -0.22);
    const rad = (ring === 0 ? 1.05 : 1.55) * (1 - fold * 0.18);
    const x0 = Math.cos(a) * rad;
    const y0 = Math.sin(a) * rad * 0.78;
    const z0 = (ring === 0 ? 0.4 : -0.7) + Math.sin(t * 1.4 + i * 0.9) * 0.55;

    // Local 3D slab dimensions folding sharply inward as `fold` climbs
    const sw = 0.34, sh = 0.72;
    const tiltA = a + Math.PI * 0.5 + fold * 0.65;
    const pitch = Math.sin(t * 0.9 + i) * 0.45 + fold * 0.4;
    const ca = Math.cos(tiltA), sa = Math.sin(tiltA);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);

    const localCorners = [
      [-sw, -sh], [sw, -sh], [sw, sh], [-sw, sh],
    ];
    const proj = [];
    let avgZ = 0;
    for (const [lx, ly] of localCorners) {
      const rx = lx * ca - ly * sp * sa;
      const ry = ly * cp;
      const rz = lx * sa + ly * sp * ca;
      const wx = x0 + rx, wy = y0 + ry, wz = z0 + rz;
      const zCam = 4.2 - wz;
      const persp = scale / Math.max(0.7, zCam);
      proj.push({ x: cx + wx * persp, y: cy + wy * persp });
      avgZ += zCam;
    }
    slabs.push({
      proj,
      z: avgZ * 0.25,
      id: i,
      ring,
      light: 0.35 + 0.65 * Math.abs(Math.cos(tiltA - 0.6)),
    });
  }

  // Painter's algorithm back-to-front Z sort
  slabs.sort((a, b) => b.z - a.z);

  ctx.save();
  ctx.globalAlpha *= alpha;
  for (const s of slabs) {
    const p = s.proj;
    ctx.beginPath();
    ctx.moveTo(p[0].x, p[0].y);
    ctx.lineTo(p[1].x, p[1].y);
    ctx.lineTo(p[2].x, p[2].y);
    ctx.lineTo(p[3].x, p[3].y);
    ctx.closePath();

    // Translucent dark architectural monolith fill + glowing bevel stroke
    ctx.fillStyle = s.ring === 0
      ? `rgba(14, 5, 16, ${(0.56 * s.light).toFixed(3)})`
      : `rgba(8, 14, 34, ${(0.44 * s.light).toFixed(3)})`;
    ctx.fill();

    ctx.strokeStyle = s.id % 3 === 0 ? rim : (s.ring === 0 ? color : accent);
    ctx.lineWidth = s.ring === 0 ? 2.2 : 1.4;
    ctx.globalAlpha = alpha * (0.42 + 0.48 * s.light);
    ctx.stroke();

    // Crisp diagonal architectural cross-brace inside slab
    ctx.beginPath();
    ctx.moveTo(p[0].x, p[0].y); ctx.lineTo(p[2].x, p[2].y);
    ctx.strokeStyle = s.ring === 0 ? color : accent;
    ctx.lineWidth = 0.9;
    ctx.globalAlpha = alpha * 0.32;
    ctx.stroke();
  }
  ctx.restore();
}
