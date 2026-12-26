/**
 * V8 Hyper-Tech Pure-Code Graphic Cinema Engine (`hyper_code_fx.js`)
 *
 * 100% Pure Code · Zero Blender · Zero Generic Sci-Fi Slop:
 *  1. `drawMultiRealityVoronoi`: 22-cell Sutherland-Hodgman Voronoi mirror shattering into
 *     3 simultaneous graphic realities (4-Ink Portrait + X-Ray Blueprint + Live ASCII Code)!
 *  2. `drawBotanicalLabV8`: Kinetic 3D Z-sorted rotating Nasunin / Lycopene molecular models,
 *     exploded CT cross-section discs, Voronoi cellular microscope & real-audio HPLC spectrum!
 *  3. `drawClockworkGears3D`: Exact angular-ratio interlocking mechanical escapement gear trains!
 *  4. `drawFourierWaterfallTerrain`: 18-row 3D receding FFT / real-PCM spectral mountain ridge!
 *  5. `drawEntropyPorcelainDecay`: Recursive cracking porcelain fractures, falling withered ash
 *     petals & eroding memory-block dust columns for Act 5 desolation & withering!
 *  6. `drawArchitecturalDraftingRoom`: Razor-sharp Swiss architectural vanishing grid & rulers!
 */

import { clamp, easeOutCubic, hash1, lerp, smoothstep } from './math.js';
import { project3D } from './geo3d.js';
import { drawGeminiStar } from './motif.js';

// =========================================================================
// 1. MULTI-REALITY 22-CELL VORONOI REFRACTION ENGINE
//    Each shard randomly switches reality: 4-Ink Portrait | X-Ray Vector | Live ASCII!
// =========================================================================
const MR_VORONOI_CACHE = new Map();

function clipHalfPlane(poly, ax, ay, nx, ny) {
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const p0 = poly[i], p1 = poly[(i + 1) % poly.length];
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

function getMultiRealityCells(seed, count = 22) {
  const key = `${seed}_${count}`;
  if (MR_VORONOI_CACHE.has(key)) return MR_VORONOI_CACHE.get(key);
  const sites = [];
  for (let i = 0; i < count; i++) {
    const ring = Math.sqrt((i + 0.55) / count);
    const ang = i * 2.3999632 + seed * 1.17;
    const jx = (hash1(i * 19.3 + seed * 29.7) - 0.5) * 0.14;
    const jy = (hash1(i * 31.1 + seed * 11.3) - 0.5) * 0.14;
    sites.push({
      x: 960 + (Math.cos(ang) * ring * 0.88 + jx) * 960,
      y: 540 + (Math.sin(ang) * ring * 0.88 + jy) * 540,
    });
  }
  const cells = [];
  for (let i = 0; i < sites.length; i++) {
    const s = sites[i];
    let poly = [{ x: 0, y: 0 }, { x: 1920, y: 0 }, { x: 1920, y: 1080 }, { x: 0, y: 1080 }];
    for (let j = 0; j < sites.length; j++) {
      if (i === j) continue;
      const o = sites[j];
      poly = clipHalfPlane(poly, (s.x + o.x) * 0.5, (s.y + o.y) * 0.5, o.x - s.x, o.y - s.y);
      if (poly.length < 3) break;
    }
    if (poly.length >= 3) {
      let cx = 0, cy = 0;
      for (const pt of poly) { cx += pt.x; cy += pt.y; }
      cx /= poly.length; cy /= poly.length;
      const rx = cx - 960, ry = cy - 540;
      const dist = Math.max(1, Math.hypot(rx, ry));
      const dNorm = Math.min(1, dist / 980);
      cells.push({
        poly, cx, cy, nx: rx / dist, ny: ry / dist,
        distNorm: dNorm,
        rnd: hash1(i * 41.7 + seed * 7.3),
        rnd2: hash1(i * 17.9 + seed * 53.1),
        // V9 BALANCED RATIO: Keep 75%+ vibrant 4-Ink Portrait, 3 peripheral X-Ray Blueprint shards, & ONLY 2 small outer-edge ASCII shards (ZERO giant black voids!)
        reality: (dNorm > 0.56 && (i === 5 || i === 16))
          ? 2
          : ((dNorm > 0.44 && (i === 4 || i === 10 || i === 19)) ? 1 : 0),
      });
    }
  }
  MR_VORONOI_CACHE.set(key, cells);
  return cells;
}

export function drawMultiRealityVoronoi(ctx, art, fx, name, cx, cy, height, {
  t = 0, shatter = 0.42, seed = 42,
  blueColor = '#FF1A4B', darkColor = '#0A0307', creamColor = '#FFF5F7', crimsonColor = '#E60039',
  xrayColor = '#38BDF8', bevelColor = '#FFFFFF', alpha = 1,
} = {}) {
  if (alpha <= 0.01) return;
  const cells = getMultiRealityCells(seed, 22);
  ctx.save();
  ctx.globalAlpha *= alpha;

  for (let i = 0; i < cells.length; i++) {
    const c = cells[i];
    const burst = shatter * (16 + c.distNorm * 68 + c.rnd * 26);
    const dx = c.nx * burst + Math.sin(t * 2.4 + i) * 5 * shatter;
    const dy = c.ny * burst + Math.cos(t * 2.0 + i * 1.4) * 5 * shatter;
    const rot = (c.rnd - 0.5) * 0.20 * shatter;
    const sc = 1 + (c.rnd2 - 0.4) * 0.13 * shatter;
    const uvDx = (c.rnd - 0.5) * 88 * shatter;
    const uvDy = (c.rnd2 - 0.5) * 70 * shatter;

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

    if (c.reality === 1) {
      // REALITY B: Inverted X-Ray Blueprint Shard (Deep Cobalt-Obsidian + Laser Vector Skeleton + Blueprint Grid!)
      ctx.fillStyle = '#050C1F';
      ctx.fillRect(0, 0, 1920, 1080);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.lineWidth = 1;
      for (let gx = Math.floor((c.cx - 320) / 36) * 36; gx < c.cx + 320; gx += 36) {
        ctx.beginPath(); ctx.moveTo(gx, c.cy - 320); ctx.lineTo(gx, c.cy + 320); ctx.stroke();
      }
      art.draw(ctx, name, cx + uvDx, cy + uvDy, height, {
        useVectors: true, blueColor: '#0A1B42', darkColor: xrayColor, creamColor: '#060A16', crimsonColor: '#FFFFFF',
      });
      if (fx) {
        fx.drawVectorLaserContour(ctx, art, name, cx + uvDx, cy + uvDy, height, {
          anchor: 'center', t: t * 2.5, progress: 1, color: '#FFFFFF', lineWidth: 2.0, alpha: 0.88,
        });
      }
    } else if (c.reality === 2) {
      // REALITY C (V9 REFINED): Deep translucent crimson-velvet glass + faint portrait ghost + crisp fine micro-code (NO ugly solid pitch-black holes!)
      ctx.fillStyle = '#1E0612';
      ctx.fillRect(0, 0, 1920, 1080);
      ctx.save(); ctx.globalAlpha *= 0.42;
      art.draw(ctx, name, cx + uvDx, cy + uvDy, height, {
        useVectors: true, blueColor: crimsonColor, darkColor: '#14030B', creamColor: '#FF8FA3', crimsonColor: '#FF1A4B',
      });
      ctx.restore();
      art.drawAsciiDisintegration(ctx, name, cx + uvDx, cy + uvDy, height, {
        t: t * 1.4, disintegrate: 0.04 + shatter * 0.10,
        blueColor: '#FF4D79', creamColor: '#FFF5F7', darkColor: xrayColor, alpha: 0.72,
      });
      ctx.fillStyle = 'rgba(255, 245, 247, 0.52)';
      ctx.font = '700 10px "Cascadia Mono", monospace';
      ctx.fillText(`0x${(i + 10).toString(16).toUpperCase()} // ASCII`, c.cx - 48, c.cy);
    } else {
      // REALITY A: Razor-Sharp 4-Ink Risograph Portrait + Glass Specular Sheen
      ctx.fillStyle = `rgba(10, 4, 14, ${(0.60 + c.rnd * 0.14).toFixed(3)})`;
      ctx.fillRect(0, 0, 1920, 1080);
      art.draw(ctx, name, cx + uvDx, cy + uvDy, height, {
        useVectors: true,
        blueColor, darkColor, creamColor, crimsonColor,
        codeInShadow: i % 3 === 0, codeTime: t, codeColor: blueColor, codeAccent: creamColor,
        misregColor: xrayColor, misregX: (c.rnd - 0.5) * 14 * shatter, misregY: (c.rnd2 - 0.5) * 8 * shatter, misregAlpha: 0.78,
      });
    }

    // Specular optical facet reflection
    if (c.rnd2 > 0.42) {
      const sh = ctx.createLinearGradient(c.cx - 210, c.cy - 210, c.cx + 210, c.cy + 210);
      sh.addColorStop(0, 'rgba(255,255,255,0)');
      sh.addColorStop(0.49, `rgba(255,255,255,${(0.20 * shatter).toFixed(3)})`);
      sh.addColorStop(0.55, 'rgba(255,255,255,0)');
      ctx.fillStyle = sh; ctx.fillRect(0, 0, 1920, 1080);
    }
    ctx.restore();

    // Specular glass bevel border + optical diffraction glint on shard corners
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
    ctx.strokeStyle = c.reality === 1 ? xrayColor : (c.reality === 2 ? crimsonColor : bevelColor);
    ctx.lineWidth = c.reality === 0 ? 1.8 + shatter * 1.4 : 2.6;
    ctx.globalAlpha = alpha * (0.58 + 0.38 * c.rnd);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

// =========================================================================
// 2. KINETIC 3D CYBER-BOTANICAL LAB V8 (#23 EGGPLANT & #24 TOMATO!)
//    3D Z-sorted rotating molecule + Voronoi Cellular Microscope + CT-Slices + Real Audio HPLC!
// =========================================================================
function buildMolecule3D(kind) {
  const atoms = [];
  const bonds = [];
  if (kind === 'eggplant') {
    // Nasunin Anthocyanin Flavylium 3-Ring Core + 3D Conjugated Side Ring & Oxygen Bridges!
    const ringA = [[0,0,0],[1,0,0.15],[1.5,0.86,0.22],[1,1.72,0.12],[0,1.72,-0.06],[-0.5,0.86,-0.12]];
    ringA.forEach(([x,y,z], i) => atoms.push({ x: x - 1.4, y: y - 0.85, z, el: i === 2 ? 'O' : 'C' }));
    for (let i = 0; i < 6; i++) bonds.push([i, (i + 1) % 6, i % 2 === 0 ? 2 : 1]);
    // Ring C (fused pyrylium ring with O+)
    const ringC = [[2.5,0.86,0.34],[2.95,0.0,0.25],[2.45,-0.86,0.08],[1.45,-0.86,-0.02]];
    ringC.forEach(([x,y,z], i) => atoms.push({ x: x - 1.4, y: y - 0.85, z, el: i === 0 ? 'O+' : 'C' }));
    bonds.push([2, 6, 1], [6, 7, 2], [7, 8, 1], [8, 9, 2], [9, 1, 1]);
    // Tilted 3D Phenyl B-Ring attached at C7 with 3 phenolic -OH groups!
    const bBase = 10;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      atoms.push({ x: 2.35 + Math.cos(a) * 0.92, y: -0.65 + Math.sin(a) * 0.85, z: 0.45 + Math.sin(a) * 0.55, el: 'C' });
      bonds.push([bBase + i, bBase + ((i + 1) % 6), i % 2 === 0 ? 2 : 1]);
    }
    bonds.push([7, bBase, 1]);
    // Hydroxyl oxygens
    atoms.push({ x: -2.45, y: 0.05, z: -0.35, el: 'OH' }, { x: 3.65, y: -0.65, z: 0.72, el: 'OH' }, { x: 2.85, y: 0.65, z: 1.05, el: 'OH' });
    bonds.push([5, 16, 1], [bBase + 1, 17, 1], [bBase + 2, 18, 1]);
  } else {
    // Lycopene (C40H56) Authentic 3D Helical Alternating Conjugated Polyene Carotenoid Chain!
    const n = 22;
    for (let i = 0; i < n; i++) {
      const u = (i / (n - 1)) * 2 - 1;
      const x = u * 3.1;
      const y = (i % 2 === 0 ? 0.34 : -0.34) + Math.sin(u * 2.6) * 0.35;
      const z = Math.cos(u * 3.2) * 0.55 + (i % 2 === 0 ? 0.14 : -0.14);
      atoms.push({ x, y, z, el: 'C' });
      if (i > 0) bonds.push([i - 1, i, i % 2 === 1 ? 2 : 1]);
      // Methyl side-chains at characteristic carotenoid positions!
      if (i === 3 || i === 7 || i === 11 || i === 15 || i === 18) {
        const mIdx = atoms.length;
        atoms.push({ x: x + 0.08, y: y + (i % 2 === 0 ? 0.85 : -0.85), z: z + 0.25, el: 'CH3' });
        bonds.push([i, mIdx, 1]);
      }
    }
  }
  return { atoms, bonds };
}
const MOL_EGGPLANT = buildMolecule3D('eggplant');
const MOL_TOMATO = buildMolecule3D('tomato');

export function drawBotanicalLabV8(ctx, {
  kind = 'eggplant', // 'eggplant' | 'tomato'
  t = 0, slice = 0, audio = null,
} = {}) {
  const isEgg = kind === 'eggplant';
  const inkMain = isEgg ? '#4C1D95' : '#BE123C';
  const inkBright = isEgg ? '#7C3AED' : '#E11D48';
  const inkAccent = isEgg ? '#1D4ED8' : '#EA580C';
  const mol = isEgg ? MOL_EGGPLANT : MOL_TOMATO;
  const perc = audio?.perc ?? 0.3;
  const chroma = audio?.chroma;

  ctx.save();

  // ---- 1. KINETIC ARCHITECTURAL TELEMETRY FRAMES & EXPLODED CT-SCAN CROSS-SECTION RINGS ----
  if (slice > 0.05) {
    // Diagonal surgical laser cut-plane beam slicing straight through the specimen at (960, 500)!
    const cutA = smoothstep(0.05, 0.28, slice) * (1 - smoothstep(0.82, 1.0, slice) * 0.4);
    ctx.save();
    ctx.strokeStyle = inkBright;
    ctx.lineWidth = 3.2;
    ctx.shadowColor = inkBright; ctx.shadowBlur = 16;
    ctx.globalAlpha = cutA * 0.85;
    ctx.beginPath(); ctx.moveTo(640, 680); ctx.lineTo(1280, 320); ctx.stroke();
    ctx.shadowBlur = 0;

    // 5 Exploded 3D Perspective Botanical CT Cross-Section Discs floating along the slice axis!
    for (let k = -2; k <= 2; k++) {
      if (k === 0) continue;
      const dist = k * slice * 62;
      const sx = 960 + dist * 0.92;
      const sy = 500 - dist * 0.52;
      const rx = 62 - Math.abs(k) * 10;
      const ry = 104 - Math.abs(k) * 16;
      ctx.strokeStyle = inkMain;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([6, 4]);
      ctx.globalAlpha = slice * (0.48 - Math.abs(k) * 0.08);
      ctx.beginPath(); ctx.ellipse(sx, sy, rx, ry, -0.52, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.setLineDash([]);

    // Kinetic Botanical Risograph Pigment Juice Splatters & Halftone Droplets bursting on cleave!
    for (let i = 0; i < 22; i++) {
      const a = hash1(i * 19.3 + (isEgg ? 1 : 9)) * Math.PI * 2;
      const d = (85 + hash1(i * 37.1) * 265) * easeOutCubic(slice);
      const px = 960 + Math.cos(a) * d;
      const py = 500 + Math.sin(a) * d * 0.72;
      const r = (2.5 + hash1(i * 11.7) * 7.5) * (0.5 + 0.5 * slice);
      ctx.fillStyle = i % 3 === 0 ? inkAccent : inkBright;
      ctx.globalAlpha = slice * (0.28 + 0.42 * hash1(i * 7.3));
      ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  // ---- 2. TRUE 3D Z-SORTED ROTATING MOLECULAR MODEL PANEL (V10 DARK-FIELD FLUORESCENCE SMOKED OBSIDIAN GLASS!) ----
  const mCx = 365, mCy = 520;
  ctx.save();
  ctx.fillStyle = isEgg ? 'rgba(11, 7, 28, 0.88)' : 'rgba(24, 5, 13, 0.88)';
  ctx.strokeStyle = isEgg ? '#A78BFA' : '#FB7185'; ctx.lineWidth = 2.0;
  ctx.fillRect(102, 238, 526, 518); ctx.strokeRect(102, 238, 526, 518);
  ctx.fillStyle = isEgg ? '#5B21B6' : '#BE123C'; ctx.fillRect(102, 238, 526, 36);
  ctx.fillStyle = '#FAF6EE'; ctx.font = '700 14px "Cascadia Mono", monospace'; ctx.textAlign = 'left';
  ctx.fillText(isEgg ? '3D_MOL // NASUNIN (C₄₂H₄₁O₂₁⁺) · DARK-FIELD' : '3D_MOL // LYCOPENE (C₄₀H₅₆) · FLUORESCENCE', 118, 261);

  // Luminous calibration grid inside smoked-glass 3D molecule viewport
  ctx.strokeStyle = isEgg ? 'rgba(167, 139, 250, 0.14)' : 'rgba(251, 113, 133, 0.14)';
  ctx.lineWidth = 1;
  for (let gx = 140; gx < 620; gx += 44) { ctx.beginPath(); ctx.moveTo(gx, 274); ctx.lineTo(gx, 756); ctx.stroke(); }
  for (let gy = 300; gy < 756; gy += 44) { ctx.beginPath(); ctx.moveTo(102, gy); ctx.lineTo(628, gy); ctx.stroke(); }

  // Project 3D rotating molecule + Painter's back-to-front Z sort!
  const camM = {
    cx: mCx, cy: mCy - 18, fov: 460, camZ: isEgg ? 6.2 : 6.8,
    rx: 0.35 + Math.sin(t * 0.9) * 0.25,
    ry: t * 1.15 + slice * 1.4,
    rz: Math.cos(t * 0.6) * 0.18,
  };
  const projA = mol.atoms.map((a, idx) => ({ ...a, idx, p: project3D(a.x, a.y, a.z, camM) }));

  // Orbiting 3D valence π-electron rings
  for (let orb = 0; orb < 2; orb++) {
    ctx.strokeStyle = orb === 0 ? 'rgba(125, 211, 252, 0.42)' : (isEgg ? 'rgba(196, 181, 253, 0.44)' : 'rgba(253, 164, 175, 0.44)');
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    for (let k = 0; k <= 48; k++) {
      const th = (k / 48) * Math.PI * 2;
      const rO = orb === 0 ? 2.6 : 2.1;
      const pt = project3D(Math.cos(th) * rO, Math.sin(th) * rO * (orb === 0 ? 0.45 : -0.65), Math.sin(th) * rO, camM);
      if (k === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
    }
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Draw glowing dark-field chemical bonds (double bonds clearly rendered as luminous neon-pastel rails!)
  for (const [i, j, order] of mol.bonds) {
    const a = projA[i].p, b = projA[j].p;
    const dx = b.x - a.x, dy = b.y - a.y;
    const len = Math.max(1, Math.hypot(dx, dy));
    const nx = (-dy / len) * 3.2, ny = (dx / len) * 3.2;
    ctx.strokeStyle = order === 2 ? (isEgg ? '#C4B5FD' : '#FDA4AF') : '#E2E8F0';
    ctx.lineWidth = order === 2 ? 2.6 : 2.0;
    if (order === 2) {
      ctx.beginPath(); ctx.moveTo(a.x + nx, a.y + ny); ctx.lineTo(b.x + nx, b.y + ny);
      ctx.moveTo(a.x - nx, a.y - ny); ctx.lineTo(b.x - nx, b.y - ny); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
  }

  // Z-sorted 3D luminous fluorescence atomic spheres!
  const sortedAtoms = [...projA].sort((a, b) => b.p.z - a.p.z);
  for (const at of sortedAtoms) {
    const r = (at.el === 'O' || at.el === 'O+' || at.el === 'OH' ? 13 : (at.el === 'CH3' ? 11 : 9.5)) * clamp(at.p.s / 78, 0.65, 1.45);
    const fill = at.el.startsWith('O') ? '#FB7185' : (at.el === 'CH3' ? '#38BDF8' : (isEgg ? '#A78BFA' : '#F43F5E'));
    const g = ctx.createRadialGradient(at.p.x - r * 0.32, at.p.y - r * 0.32, r * 0.12, at.p.x, at.p.y, r);
    g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.4, fill); g.addColorStop(1, '#120820');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(at.p.x, at.p.y, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 1.1; ctx.stroke();
  }

  // Real-Time Audio-Driven Luminous HPLC Fluorescence Emission Chromatogram inside bottom of Molecular Deck!
  const hX = 122, hY = 736, hW = 486, hH = 74;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.fillRect(hX, hY - hH, hW, hH);
  ctx.strokeStyle = isEgg ? '#A78BFA' : '#FB7185'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(hX, hY); ctx.lineTo(hX + hW, hY); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(hX, hY);
  for (let i = 0; i <= 48; i++) {
    const u = i / 48;
    const chVal = chroma ? chroma[Math.floor(u * 11.99)] : 0.4;
    const peak = Math.exp(-Math.pow((u - 0.32) / 0.055, 2)) * 0.85
               + Math.exp(-Math.pow((u - 0.68) / 0.045, 2)) * (0.65 + perc * 0.45)
               + chVal * 0.42;
    const py = hY - clamp(peak, 0.04, 1.0) * (hH - 8);
    ctx.lineTo(hX + u * hW, py);
  }
  ctx.lineTo(hX + hW, hY); ctx.closePath();
  ctx.fillStyle = isEgg ? 'rgba(167, 139, 250, 0.28)' : 'rgba(251, 113, 133, 0.28)';
  ctx.fill();
  ctx.strokeStyle = isEgg ? '#DDD6FE' : '#FECDD3'; ctx.lineWidth = 2.0; ctx.stroke();
  ctx.fillStyle = '#FAF6EE'; ctx.font = '700 11px "Cascadia Mono", monospace';
  ctx.fillText(isEgg ? 'HPLC_FLUOR // λ_em = 535 nm · REAL_CHROMA_SYNC' : 'HPLC_FLUOR // λ_em = 472 nm · ANTIOXIDANT_FLUX', hX + 6, hY - hH + 14);
  ctx.restore();

  // ---- 3. LIVE MAGNIFIED VORONOI CELLULAR MICROSCOPE LENS (RIGHT SIDE, x=1525, y=495) ----
  const lx = 1525, ly = 495, lr = 192;
  ctx.save();
  // Luminous optical leader lines linking sliced flesh to the fluorescence microscope lens!
  ctx.strokeStyle = isEgg ? '#C4B5FD' : '#FDA4AF'; ctx.lineWidth = 1.8; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(1060, 495); ctx.lineTo(lx - lr, ly - 55); ctx.moveTo(1040, 565); ctx.lineTo(lx - lr, ly + 65); ctx.stroke();
  ctx.setLineDash([]);

  // Circular microscope clip
  ctx.save();
  ctx.beginPath(); ctx.arc(lx, ly, lr, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = isEgg ? '#140826' : '#24050E';
  ctx.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);

  // 28 Procedural Organic Anthocyanin / Chromoplast Plant Tissue Cells pulsing inside the lens!
  const pts = [];
  for (let i = 0; i < 28; i++) {
    const a = i * 2.3999632 + t * 0.14;
    const rr = Math.sqrt((i + 0.5) / 28) * (lr * 0.92);
    pts.push({
      x: lx + Math.cos(a) * rr + Math.sin(t * 2.1 + i) * 6,
      y: ly + Math.sin(a) * rr + Math.cos(t * 1.9 + i) * 6,
      r: 22 + (i % 4) * 7 + perc * 6,
    });
  }
  for (let i = 0; i < pts.length; i++) {
    const pt = pts[i];
    // Polygonal hexagonal cell wall
    ctx.fillStyle = isEgg
      ? (i % 2 === 0 ? 'rgba(124, 58, 237, 0.55)' : 'rgba(76, 29, 149, 0.72)')
      : (i % 2 === 0 ? 'rgba(225, 29, 72, 0.58)' : 'rgba(159, 18, 57, 0.72)');
    ctx.strokeStyle = '#F5F1E8'; ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let k = 0; k <= 6; k++) {
      const ka = (k / 6) * Math.PI * 2 + i * 0.3;
      const rad = pt.r * (0.85 + 0.25 * hash1(i * 13 + k));
      const vx = pt.x + Math.cos(ka) * rad, vy = pt.y + Math.sin(ka) * rad;
      if (k === 0) ctx.moveTo(vx, vy); else ctx.lineTo(vx, vy);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Glowing pigment vacuole nucleus inside cell
    ctx.fillStyle = isEgg ? '#DDD6FE' : '#FECDD3';
    ctx.beginPath(); ctx.arc(pt.x + 3, pt.y - 2, pt.r * 0.26, 0, Math.PI * 2); ctx.fill();
  }
  // Optical reticle crosshair inside microscope lens
  ctx.strokeStyle = 'rgba(245, 241, 232, 0.52)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(lx - lr, ly); ctx.lineTo(lx + lr, ly); ctx.moveTo(lx, ly - lr); ctx.lineTo(lx, ly + lr); ctx.stroke();
  ctx.restore();

  // Machined luminous dark-field vernier microscope bezel + tick ring
  ctx.strokeStyle = isEgg ? '#DDD6FE' : '#FECDD3'; ctx.lineWidth = 4.5;
  ctx.shadowColor = inkBright; ctx.shadowBlur = 18;
  ctx.beginPath(); ctx.arc(lx, ly, lr, 0, Math.PI * 2); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = inkBright; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(lx, ly, lr + 14, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2 + t * 0.25;
    const r0 = i % 3 === 0 ? lr + 14 : lr + 18;
    ctx.beginPath(); ctx.moveTo(lx + Math.cos(a) * r0, ly + Math.sin(a) * r0);
    ctx.lineTo(lx + Math.cos(a) * (lr + 26), ly + Math.sin(a) * (lr + 26)); ctx.stroke();
  }
  ctx.fillStyle = isEgg ? 'rgba(91, 33, 182, 0.85)' : 'rgba(190, 18, 60, 0.85)'; ctx.fillRect(lx - 175, ly + lr + 34, 350, 32);
  ctx.strokeStyle = '#FAF6EE'; ctx.lineWidth = 1.2; ctx.strokeRect(lx - 175, ly + lr + 34, 350, 32);
  ctx.fillStyle = '#FAF6EE'; ctx.font = '700 13.5px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
  ctx.fillText(isEgg ? '400× FLUOR // ANTHOCYANIN VACUOLES' : '400× FLUOR // CHROMOPLAST LYCOPENE', lx, ly + lr + 55);
  ctx.restore();

  ctx.restore();
}

// =========================================================================
// 3. EXACT ANGULAR-RATIO MECHANICAL CLOCKWORK GEAR TRAIN (#12 & #51)
// =========================================================================
export function drawClockworkGears3D(ctx, {
  cx = 960, cy = 500, t = 0,
  color = '#3B82F6', accent = '#7DD3FC', alpha = 0.45,
} = {}) {
  if (alpha <= 0.01) return;
  const gears = [
    { x: cx - 340, y: cy - 160, r: 165, teeth: 28, speed:  0.42, dir:  1 },
    { x: cx - 155, y: cy - 265, r:  92, teeth: 16, speed:  0.42 * (28 / 16), dir: -1 },
    { x: cx + 355, y: cy + 140, r: 185, teeth: 32, speed:  0.38, dir: -1 },
    { x: cx + 160, y: cy + 255, r:  96, teeth: 16, speed:  0.38 * (32 / 16), dir:  1 },
    { x: cx + 340, y: cy - 210, r: 120, teeth: 20, speed:  0.55, dir:  1 },
    { x: cx - 350, y: cy + 210, r: 128, teeth: 22, speed:  0.50, dir: -1 },
  ];

  ctx.save();
  ctx.globalAlpha *= alpha;
  for (const g of gears) {
    ctx.save();
    ctx.translate(g.x, g.y);
    ctx.rotate(t * g.speed * g.dir);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.8;
    // Outer involute gear teeth contour
    ctx.beginPath();
    const step = (Math.PI * 2) / g.teeth;
    for (let i = 0; i < g.teeth; i++) {
      const a0 = i * step;
      const rIn = g.r - 10, rOut = g.r + 8;
      ctx.lineTo(Math.cos(a0) * rIn, Math.sin(a0) * rIn);
      ctx.lineTo(Math.cos(a0 + step * 0.18) * rOut, Math.sin(a0 + step * 0.18) * rOut);
      ctx.lineTo(Math.cos(a0 + step * 0.52) * rOut, Math.sin(a0 + step * 0.52) * rOut);
      ctx.lineTo(Math.cos(a0 + step * 0.70) * rIn, Math.sin(a0 + step * 0.70) * rIn);
    }
    ctx.closePath();
    ctx.stroke();

    // Inner rim + 6 machined spokes + center pinion jewel
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(0, 0, g.r * 0.76, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, g.r * 0.24, 0, Math.PI * 2); ctx.stroke();
    for (let s = 0; s < 6; s++) {
      const sa = (s / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(sa) * g.r * 0.24, Math.sin(sa) * g.r * 0.24);
      ctx.lineTo(Math.cos(sa) * g.r * 0.76, Math.sin(sa) * g.r * 0.76);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

// =========================================================================
// 4. 3D PERSPECTIVE RECEDING FOURIER SPECTRAL WATERFALL TERRAIN (#13 & #15)
// =========================================================================
export function drawFourierWaterfallTerrain(ctx, audio, {
  horizonY = 390, floorY = 920, t = 0,
  color = '#2563EB', accent = '#7DD3FC', alpha = 0.48,
} = {}) {
  if (alpha <= 0.01) return;
  const wave = audio?.wave64;
  const chroma = audio?.chroma;
  const rows = 16;
  const cols = 48;

  ctx.save();
  ctx.globalAlpha *= alpha;
  for (let r = 0; r < rows; r++) {
    const zNorm = (r / (rows - 1));
    const persp = Math.pow(zNorm, 1.55);
    const yBase = lerp(horizonY, floorY, persp);
    const halfW = lerp(420, 1220, persp);
    const amp = lerp(18, 84, persp);

    ctx.beginPath();
    for (let c = 0; c <= cols; c++) {
      const u = c / cols;
      const x = 960 + (u - 0.5) * 2 * halfW;
      const wSample = wave ? wave[Math.min(63, Math.floor(u * 64))] : 0;
      const cSample = chroma ? chroma[Math.floor(u * 11.99)] : 0.3;
      const ridge = (Math.sin(u * Math.PI * 6 - t * 3.8 + r * 0.55) * 0.45 + wSample * 0.65 + cSample * 0.45) * Math.sin(u * Math.PI);
      const y = yBase - Math.abs(ridge) * amp;
      if (c === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = r % 3 === 0 ? accent : color;
    ctx.lineWidth = lerp(0.9, 2.0, persp);
    ctx.globalAlpha = alpha * smoothstep(0.0, 0.25, zNorm) * (0.45 + 0.55 * persp);
    ctx.stroke();
  }
  ctx.restore();
}

// =========================================================================
// 5. WITHERING, CRACKED PORCELAIN & ENTROPY DECAY FIELD (#37 & #38)
//    Pure desolate decay: fractal porcelain cracks, falling withered ash petals & eroding NULL dust!
// =========================================================================
function drawCrackBranch(ctx, x, y, ang, len, depth, seed, col, alpha) {
  if (depth <= 0 || len < 14) return;
  let cx = x, cy = y, a = ang;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  const segs = 4;
  for (let s = 0; s < segs; s++) {
    a += (hash1(seed * 19.3 + depth * 11.1 + s * 7.7) - 0.5) * 0.62;
    cx += Math.cos(a) * (len / segs);
    cy += Math.sin(a) * (len / segs);
    ctx.lineTo(cx, cy);
  }
  ctx.strokeStyle = col;
  ctx.lineWidth = depth * 0.72;
  ctx.globalAlpha = alpha * (0.32 + depth * 0.16);
  ctx.stroke();
  if (depth > 1) {
    drawCrackBranch(ctx, cx, cy, a + 0.48, len * 0.66, depth - 1, seed + 3.1, col, alpha);
    if (hash1(seed * 29.7 + depth) > 0.35) {
      drawCrackBranch(ctx, cx, cy, a - 0.54, len * 0.58, depth - 1, seed + 13.7, col, alpha);
    }
  }
}

export function drawEntropyPorcelainDecay(ctx, {
  t = 0, decay = 0.6, // 0..1 withering intensity
  crackColor = '#E2E0D8', ashColor = '#94A3B8', crimsonAccent = '#B8002E',
  alpha = 0.90,
} = {}) {
  if (alpha <= 0.01) return;
  ctx.save();

  // 1. Fractal Cracking Porcelain Spiderwebs creeping inward from edges & central fracture origin!
  const crackOrigins = [
    { x: 0,    y: 220, a: 0.25 },
    { x: 1920, y: 180, a: 2.88 },
    { x: 0,    y: 820, a: -0.35 },
    { x: 1920, y: 860, a: -2.75 },
    { x: 960,  y: 500, a: -0.75 },
    { x: 960,  y: 500, a: 2.35 },
    { x: 960,  y: 500, a: 0.65 },
  ];
  for (let i = 0; i < crackOrigins.length; i++) {
    const o = crackOrigins[i];
    const isCrim = i >= 4;
    drawCrackBranch(
      ctx, o.x, o.y, o.a, (165 + decay * 145) * (isCrim ? 0.78 : 1.0),
      4, 70 + i * 19.3, isCrim ? crimsonAccent : crackColor, alpha * (0.45 + 0.55 * decay),
    );
  }

  // 2. Eroding Memory-Buffer Columns (`0x0000 -> NULL`) physically crumbling downward into ash dust!
  const memCols = [145, 295, 1615, 1765];
  ctx.font = '600 13px "Cascadia Mono", monospace';
  ctx.textAlign = 'center';
  for (let c = 0; c < memCols.length; c++) {
    const mx = memCols[c];
    for (let row = 0; row < 14; row++) {
      const drop = Math.max(0, decay - row * 0.045) * (120 + hash1(c * 17 + row * 9) * 180);
      const ry = 175 + row * 50 + drop;
      if (ry > 1040) continue;
      const dead = hash1(c * 31 + row * 13 + Math.floor(t * 6)) < decay;
      ctx.fillStyle = dead ? 'rgba(148, 163, 184, 0.24)' : 'rgba(226, 224, 216, 0.52)';
      ctx.fillText(dead ? '0x0000 · NULL' : `MEM_0x${((c * 40 + row * 7) % 255).toString(16).toUpperCase().padStart(2, '0')}`, mx, ry);
    }
  }

  // 3. 72 Slow-Drifting Withered Ash Petals & Dying Ember Flakes sinking in heavy desolate wind!
  for (let i = 0; i < 72; i++) {
    const r1 = hash1(i * 23.7), r2 = hash1(i * 41.3), r3 = hash1(i * 73.9);
    const px = ((r1 * 2100 - t * (32 + r2 * 48) + Math.sin(t * 1.4 + i) * 35) % 2100 + 2100) % 2100 - 90;
    const py = ((r2 * 1200 + t * (28 + r3 * 52)) % 1200) - 60;
    const sz = 4 + r3 * 13;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(t * (0.8 + r1 * 1.6) + i);
    // Asymmetric withered petal / charred flake silhouette
    ctx.fillStyle = i % 9 === 0 ? crimsonAccent : (i % 3 === 0 ? '#CBD5E1' : ashColor);
    ctx.globalAlpha = alpha * (0.22 + r3 * 0.52);
    ctx.beginPath();
    ctx.ellipse(0, 0, sz, sz * (0.32 + r2 * 0.25), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 4. Hollow Hourglass Starlight Leak pouring downward from center chest into a cold ash heap!
  ctx.save();
  for (let g = 0; g < 36; g++) {
    const u = ((t * 0.45 + g / 36) % 1);
    const sx = 960 + Math.sin(u * 14 + g * 2.1) * (12 + u * 68);
    const sy = 505 + u * 440;
    ctx.fillStyle = g % 5 === 0 ? crimsonAccent : '#E2E0D8';
    ctx.globalAlpha = alpha * (1 - u) * 0.72;
    ctx.fillRect(sx - 1.5, sy - 1.5, 3, 3);
  }
  ctx.restore();

  ctx.restore();
}

// =========================================================================
// 6. SWISS ARCHITECTURAL PERSPECTIVE DRAFTING ROOM (Anti-Slop Precision Geometry!)
//    Replaces blurry Tron neon tunnels with razor-sharp obsidian-and-ivory CAD architecture!
// =========================================================================
export function drawArchitecturalDraftingRoom(ctx, {
  t = 0, cx = 960, cy = 540,
  lineColor = 'rgba(125, 211, 252, 0.26)',
  accentColor = '#F5F1E8',
  speed = 1.6,
  alpha = 0.88,
} = {}) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha *= alpha;

  // 16 Perspective radial architectural guide rays converging cleanly on (cx, cy)
  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 1.1;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 90, cy + Math.sin(a) * 52);
    ctx.lineTo(cx + Math.cos(a) * 1280, cy + Math.sin(a) * 760);
    ctx.stroke();
  }

  // 10 Receding Razor-Sharp Rectangular Drafting Frames (zero blurry neon glow — pure architectural precision!)
  for (let i = 0; i < 10; i++) {
    const z = ((i / 10) + t * speed * 0.14) % 1;
    const sc = Math.pow(z, 1.75);
    const fw = 120 + sc * 1920;
    const fh = fw * (9 / 16);
    const fade = smoothstep(0.0, 0.20, z) * smoothstep(1.0, 0.82, z);
    ctx.strokeStyle = i % 3 === 0 ? accentColor : lineColor;
    ctx.lineWidth = i % 3 === 0 ? 1.8 : 1.1;
    ctx.globalAlpha = alpha * fade * (i % 3 === 0 ? 0.55 : 0.35);
    ctx.strokeRect(cx - fw * 0.5, cy - fh * 0.5, fw, fh);

    // Architectural corner registration crosshairs on hero frames!
    if (i % 3 === 0 && fade > 0.2) {
      const cLen = 12 + sc * 16;
      const x0 = cx - fw * 0.5, y0 = cy - fh * 0.5;
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 2.0;
      for (const [px, py] of [[x0, y0], [x0 + fw, y0], [x0, y0 + fh], [x0 + fw, y0 + fh]]) {
        ctx.beginPath();
        ctx.moveTo(px - cLen, py); ctx.lineTo(px + cLen, py);
        ctx.moveTo(px, py - cLen); ctx.lineTo(px, py + cLen);
        ctx.stroke();
      }
    }
  }

  // Fine top/bottom architectural millimeter drafting rulers
  ctx.strokeStyle = 'rgba(245, 241, 232, 0.24)';
  ctx.lineWidth = 1.0;
  ctx.globalAlpha = alpha * 0.7;
  for (let x = 96; x <= 1824; x += 24) {
    const maj = x % 120 === 0;
    ctx.beginPath();
    ctx.moveTo(x, 62); ctx.lineTo(x, 62 + (maj ? 16 : 7));
    ctx.moveTo(x, 1018); ctx.lineTo(x, 1018 - (maj ? 16 : 7));
    ctx.stroke();
  }
  ctx.restore();
}

// =========================================================================
// 7. V10 DARK-FIELD CONFOCAL FLUORESCENCE MICROSCOPY STAGE (#23 EGGPLANT & #24 TOMATO!)
//    Eliminates harsh jarring white flash between dark #22 Prism Cage & dark #25 Cat Cymatics!
// =========================================================================
export function drawBotanicalParchmentBg(ctx, {
  kind = 'eggplant', t = 0,
} = {}) {
  const isEgg = kind === 'eggplant';
  const hiRGB = isEgg ? '167, 139, 250' : '251, 113, 133';
  const deepRGB = isEgg ? '124, 58, 237' : '225, 29, 72';

  ctx.save();
  // 1. Deep Nocturne Confocal Dark-Field Microscopy Void (100% seamless transition from #22 -> #23 -> #24 -> #25!)
  const bg = ctx.createRadialGradient(960, 500, 80, 960, 540, 1220);
  if (isEgg) {
    bg.addColorStop(0, '#190E36');
    bg.addColorStop(0.58, '#0C071E');
    bg.addColorStop(1, '#05040E');
  } else {
    bg.addColorStop(0, '#2E0916');
    bg.addColorStop(0.58, '#14050B');
    bg.addColorStop(1, '#060308');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1920, 1080);

  // 2. Luminous Backlit Dark-Field Optical Halo directly behind the sliced specimen!
  const wash = ctx.createRadialGradient(960, 500, 30, 960, 500, 480);
  wash.addColorStop(0, `rgba(${hiRGB}, 0.24)`);
  wash.addColorStop(0.55, `rgba(${deepRGB}, 0.08)`);
  wash.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = wash;
  ctx.fillRect(420, 40, 1080, 920);

  // 3. Fine Illuminated Botanical Optical Reticle Grid
  ctx.strokeStyle = `rgba(${hiRGB}, 0.09)`;
  ctx.lineWidth = 1;
  for (let x = 60; x < 1920; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1080); ctx.stroke(); }
  for (let y = 60; y < 1080; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1920, y); ctx.stroke(); }

  // 4. Engraved Golden-Ratio Confocal Aperture Rings + Botanical Woodblock Corner Engravings!
  ctx.strokeStyle = `rgba(${hiRGB}, 0.22)`;
  ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(960, 500, 380, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([6, 8]);
  ctx.beginPath(); ctx.arc(960, 500, 515, -0.55, 0.55); ctx.stroke();
  ctx.beginPath(); ctx.arc(960, 500, 515, Math.PI - 0.55, Math.PI + 0.55); ctx.stroke();
  ctx.setLineDash([]);

  for (const [ox, oy, sx, sy] of [[80, 120, 1, 1], [1840, 120, -1, 1], [80, 960, 1, -1], [1840, 960, -1, -1]]) {
    ctx.save();
    ctx.translate(ox, oy); ctx.scale(sx, sy);
    ctx.strokeStyle = `rgba(${hiRGB}, 0.28)`; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(95, 18, 165, 92); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(72, 34, 24, 9, 0.45, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(122, 62, 20, 8, 0.85, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  // 5. Crisp Luminous Specimen Corner Registration Marks & Italic Latin Watermark
  ctx.strokeStyle = `rgba(${hiRGB}, 0.48)`; ctx.lineWidth = 2.0;
  for (const [rx, ry, dx, dy] of [[44, 44, 1, 1], [1876, 44, -1, 1], [44, 1036, 1, -1], [1876, 1036, -1, -1]]) {
    ctx.beginPath(); ctx.moveTo(rx, ry + dy * 28); ctx.lineTo(rx, ry); ctx.lineTo(rx + dx * 28, ry); ctx.stroke();
  }
  ctx.fillStyle = `rgba(${hiRGB}, 0.065)`;
  ctx.font = 'italic 700 180px "Georgia", serif'; ctx.textAlign = 'center';
  ctx.fillText(isEgg ? 'Solanum' : 'Lycopene', 960, 188);

  // 6. 36 Glowing Bioluminescent Spore / Fluorescence Bokeh Motes!
  for (let i = 0; i < 36; i++) {
    const r1 = hash1(i * 19.3 + (isEgg ? 1 : 5));
    const r2 = hash1(i * 41.7 + (isEgg ? 2 : 7));
    const px = ((r1 * 1920 + Math.sin(t * 0.7 + i) * 42 + t * 16) % 1920 + 1920) % 1920;
    const py = ((r2 * 1080 - t * (14 + r1 * 16)) % 1080 + 1080) % 1080;
    const rad = 2.2 + (i % 4) * 1.6;
    ctx.fillStyle = i % 3 === 0 ? `rgba(${hiRGB}, 0.42)` : (i % 2 === 0 ? 'rgba(253, 230, 138, 0.34)' : 'rgba(125, 211, 252, 0.34)');
    ctx.beginPath(); ctx.arc(px, py, rad, 0, Math.PI * 2); ctx.fill();
  }

  // Top & bottom thin luminous fluorescence accents
  ctx.fillStyle = isEgg ? '#7C3AED' : '#E11D48';
  ctx.fillRect(0, 0, 1920, 6); ctx.fillRect(0, 1074, 1920, 6);
  ctx.restore();
}
