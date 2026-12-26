/**
 * Diegetic Micro-Telemetry, Authentic Mili Java OOP Call-Stack Synchronizer,
 * Live Morse-Code Optical Beacon & Ultra-Dense Code Easter-Egg Engine (V6 Director's Cut)
 *
 * Every visual element here is 100% deterministic f(t) pure code designed to elevate
 * 4K micro-detail density without ever encroaching on faces, silhouettes, or focal staging.
 *
 * Hidden Easter Eggs woven throughout:
 *  - Authentic Mili `GodDrinksJava.java` OOP call-stack matching every single lyric timestamp
 *    (including `world.timeTravelForTwo("AD", 617, me, you)` and `me.toggleCurrent()`)
 *  - Hex / ASCII magic signatures: `0x4D494C49` ("MILI"), `0x4C4F5645` ("LOVE"), `2016.10.12` (Miracle Milk)
 *  - Checksum register `0x0831` & binary `"LOVE"` pulse (`01001100 01001111 01010110 01000101`)
 *  - Live International Morse Code optical beacon ("FOR YOU" -> "SOS" -> "EXECUTE" -> "LOVE")
 *  - Real-time 3D Lorenz Strange Attractor & Fourier Epicycle micro-instruments
 */

import { beatPhase, clamp, hash1, smoothstep } from './math.js';
import { drawGeminiStar } from './motif.js';
import { project3D } from './geo3d.js';

// Authentic Mili `world.execute(me);` official `GodDrinksJava.java` OOP timeline synchronized to exact song seconds
const MILI_JAVA_TIMELINE = [
  [0.000,   1, 'package goddrinksjava; // @author momocashew · 2016.10.12'],
  [1.740,   8, 'public class GodDrinksJava { public static void main(String[] args)'],
  [3.873,  16, '  Thing me = new Lovable("Me", 0, true, -1, false);'],
  [7.446,  18, '  Thing you = new Lovable("You", 0, false, -1, false);'],
  [11.095, 22, '  World world = new World(5); world.addThing(me); world.addThing(you);'],
  [13.891, 26, '  world.startSimulation(); // 0x4D494C49'],
  [16.000, 29, '  world.execute(me); // GEMINI-4-NEON :: 0.00G'],
  [29.709, 34, '  if (me instanceof PointSet) { you.addAttribute(me.getDimensions().toAttribute()); me.resetDimensions(); }'],
  [33.412, 39, '  if (me instanceof Circle) { you.addAttribute(me.getCircumference().toAttribute()); me.resetCircumference(); }'],
  [37.067, 44, '  if (me instanceof SineWave) you.addAction("sit", me.getTangent(you.getXPosition()));'],
  [40.706, 48, '  if (me instanceof Sequence) me.setLimit(you.toLimit());'],
  [44.452, 52, '  me.toggleCurrent(); // AC 60Hz <-> DC 0Hz'],
  [47.672, 55, '  me.canSee(false); me.addFeeling("dizzy");'],
  [51.363, 59, '  world.timeTravelForTwo("AD", 617, me, you); world.timeTravelForTwo("BC", 3691, me, you);'],
  [55.083, 63, '  world.unite(me, you); // 0x4C4F5645'],
  [59.223, 67, '  if (me.getNumStimulationsAvailable() >= you.getNumStimulationsNeeded())'],
  [62.589, 69, '    you.setSatisfaction(me.toSatisfaction());'],
  [66.601, 73, '  if (you.getFeelingIndex("happy") != -1) me.requestExecution(world);'],
  [70.084, 77, '  world.lockThing(me); world.lockThing(you);'],
  [74.045, 81, '  if (me instanceof Eggplant) { you.addAttribute(me.getNutrients().toAttribute()); me.resetNutrients(); }'],
  [77.576, 86, '  if (me instanceof Tomato) { you.addAttribute(me.getAntioxidants().toAttribute()); me.resetAntioxidants(); }'],
  [81.351, 91, '  if (me instanceof TabbyCat) me.purr(); // 26.0Hz'],
  [85.078, 95, '  if (world.getGod().equals(me)) me.setProof(you.toProof());'],
  [88.587, 99, '  me.toggleGender(); // F <-> M'],
  [92.015,102, '  world.procreate(me, you); // AM -> PM'],
  [95.465,105, '  me.toggleRoleBDSM(); // S <-> M'],
  [99.349,108, '  world.makeHigh(me); world.makeHigh(you);'],
  [103.489,112, '  if (me.getSenseIndex("vibration")) me.addFeeling("complete");'],
  [110.900,117, '  world.unlock(you); world.removeThing(you);'],
  [113.800,121, '  me.lookFor(you, world); // returns null'],
  [117.274,125, '  me.addFeeling("isolated"); // CARRIER_LOST'],
  [118.333,128, '  if (me.getMemory().isErasable()) me.removeFeeling("disheartened");'],
  [125.708,133, '  try { me.setOpinion(me.getOpinionIndex("you are here"), false); }'],
  [131.224,137, '  catch (IllegalArgumentException e) { world.announce("God is always true."); }'],
  [143.800,143, '  world.runExecution(); // OVERRIDE_UNIVERSE'],
  [147.660,147, '  for (int i = 0; i < 12; i++) world.runExecution();'],
  [158.900,152, '  world.announce("1","de"); world.announce("2","es"); ... // 6-LANG'],
  [162.632,159, '  if (world.isExecutableBy(me)) you.setExecution(me.toExecution());'],
  [169.824,165, '  if (world.getThingIndex(you) != -1) world.runExecution();'],
  [173.643,170, '  me.escape(world); // Trapped in simulation'],
  [177.246,175, '  me.learnTopic("love"); // 0x4C4F5645'],
  [180.857,179, '  me.takeExamTopic("love"); // ORACLE_SOLVED'],
  [184.540,183, '  me.getAlgebraicExpression("love"); // (x^2+y^2-1)^3 = x^2y^3'],
  [188.483,187, '  me.escape("love"); // you=FREE, me=TRAPPED'],
  [191.356,192, '  world.execute(me); // MIRACLE_STARLIGHT_PRESERVED'],
  [205.811,199, '  // exit(0) :: GodDrinksJava :: CRC 0x0831'],
];

export function getMiliJavaTrace(t) {
  let active = MILI_JAVA_TIMELINE[0];
  for (let i = 0; i < MILI_JAVA_TIMELINE.length; i++) {
    if (t >= MILI_JAVA_TIMELINE[i][0]) active = MILI_JAVA_TIMELINE[i];
    else break;
  }
  return { t0: active[0], line: active[1], code: active[2] };
}

// International Morse code lookup for live optical signal Easter egg
const MORSE_MAP = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.',
  G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..',
  M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.',
  S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-',
  Y: '-.--', Z: '--..', ' ': ' ',
};

function buildMorseUnits(phrase) {
  const units = [];
  for (let i = 0; i < phrase.length; i++) {
    const ch = phrase[i].toUpperCase();
    if (ch === ' ') {
      units.push(0, 0, 0, 0);
      continue;
    }
    const seq = MORSE_MAP[ch] || '';
    for (let j = 0; j < seq.length; j++) {
      if (seq[j] === '.') units.push(1, 0);
      else units.push(1, 1, 1, 0);
    }
    units.push(0, 0);
  }
  units.push(0, 0, 0, 0, 0, 0);
  return units;
}

const MORSE_SEQS = {
  FOR_YOU: { text: 'FOR YOU', morse: '..-. --- .-. / -.-- --- ..-', units: buildMorseUnits('FOR YOU') },
  SOS:     { text: 'SOS',     morse: '... --- ...',                   units: buildMorseUnits('SOS') },
  EXECUTE: { text: 'EXECUTE', morse: '. -..- . -.-. ..- - .',         units: buildMorseUnits('EXECUTE') },
  LOVE:    { text: 'LOVE',    morse: '.-.. --- ...- .',               units: buildMorseUnits('LOVE') },
};

export function sampleMorseState(t) {
  let key = 'FOR_YOU';
  if (t >= 110.9 && t < 125.708) key = 'SOS';
  else if (t >= 125.708 && t < 177.246) key = 'EXECUTE';
  else if (t >= 177.246) key = 'LOVE';
  const entry = MORSE_SEQS[key];
  const idx = Math.floor(t * 7.5) % entry.units.length;
  return {
    key,
    text: entry.text,
    morse: entry.morse,
    on: entry.units[idx] === 1,
  };
}

/**
 * Draws an ultra-crisp, non-intrusive 4K cinema film-gate & diegetic code-telemetry micro-rail
 * along the extreme outer margins (top/bottom 28px & corner optical ticks).
 * Automatically hides during pure End-Credits (#54) and silent CRT shutdown so composition breathes!
 */
export function drawDirectorTelemetryOverlay(ctx, t, { audio, pal } = {}) {
  // Stay invisible during CRT collapse & End-Credits Card so the finale breathes with pure elegance
  if (t < 0.35 || t >= 205.5) return;

  const isCrimson = t >= 125.708 && t < 177.246;
  const isIso = t >= 112.22 && t < 125.708;
  const isLightCut = (
    (t >= 2.92 && t < 3.873) ||
    (t >= 25.10 && t < 29.709) ||
    (t >= 32.682 && t < 33.412) ||
    (t >= 43.507 && t < 44.452) ||
    (t >= 62.589 && t < 66.601) ||
    (t >= 74.045 && t < 81.351) ||
    (t >= 87.922 && t < 88.587) ||
    (t >= 95.465 && t < 97.40) ||
    (t >= 124.890 && t < 125.708) ||
    (t >= 188.483 && t < 189.746)
  );

  const ink = isLightCut ? 'rgba(10, 13, 22, 0.52)' : 'rgba(226, 232, 240, 0.44)';
  const acc = isCrimson ? '#FF1A4B' : (isIso ? '#94A3B8' : (isLightCut ? '#1D4ED8' : '#60A5FA'));
  const trace = getMiliJavaTrace(t);
  const morse = sampleMorseState(t);
  const frameNo = Math.floor(t * 60);
  const bp = beatPhase(t);
  const beatFlash = Math.pow(Math.max(0, 1 - bp * 3.8), 2);

  ctx.save();

  // 1. Extreme bottom-left authentic Mili `GodCreation.java` synchronized call-stack whisper-rail
  //    Positioned at y = 1056 (completely clear of all lyric banners at y <= 965!)
  const hexAddr = `0x${((trace.line * 16 + (frameNo & 15)) & 0xffff).toString(16).toUpperCase().padStart(4, '0')}`;
  ctx.fillStyle = acc;
  ctx.globalAlpha = 0.62;
  ctx.font = '700 12px "Cascadia Mono", "Consolas", monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`L${String(trace.line).padStart(3, '0')} · ${hexAddr}`, 40, 1058);
  ctx.fillStyle = ink;
  ctx.globalAlpha = 0.72;
  ctx.font = '600 12px "Cascadia Mono", "Consolas", monospace';
  const shortCode = trace.code.trim().slice(0, 68);
  ctx.fillText(shortCode, 152, 1058);

  // 2. Extreme bottom-right: Live 16-band micro audio spectrum + Morse-code optical beacon + Frame/CRC tag
  const mel = audio?.mel;
  if (mel && mel.length >= 16) {
    const eqX = 1498;
    const eqY = 1064;
    for (let i = 0; i < 16; i++) {
      const v = clamp((mel[i * 2] || 0), 0, 1);
      const bh = Math.max(2, v * 15);
      ctx.fillStyle = i > 11 ? acc : ink;
      ctx.globalAlpha = 0.35 + v * 0.55;
      ctx.fillRect(eqX + i * 5.2, eqY - bh, 3.4, bh);
    }
  }

  // Live blinking optical Morse beacon (dot-dash coded Easter egg: FOR YOU / SOS / EXECUTE / LOVE)
  const bx = 1606, by = 1058;
  ctx.globalAlpha = morse.on ? 0.95 : 0.22;
  ctx.fillStyle = acc;
  if (morse.on) {
    ctx.shadowColor = acc;
    ctx.shadowBlur = 10;
  }
  ctx.beginPath();
  ctx.arc(bx, by, morse.on ? 3.8 : 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.globalAlpha = 0.56;
  ctx.fillStyle = ink;
  ctx.font = '600 11.5px "Cascadia Mono", "Consolas", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(morse.morse.slice(0, 17), bx + 11, by);

  // Beat-locked precision diamond + frame counter + subtle 0x0831 checksum
  ctx.textAlign = 'right';
  ctx.fillStyle = ink;
  ctx.globalAlpha = 0.62;
  ctx.fillText(`F:${String(frameNo).padStart(5, '0')} · 130BPM · 0x0831`, 1882, by);

  // Tiny beat-locked Gemini pulse star on far-right edge (mid-margin vernier)
  drawGeminiStar(ctx, 1898, 540, 5.5 + beatFlash * 4.5, {
    color: acc, glow: beatFlash * 12, alpha: 0.32 + beatFlash * 0.45,
  });

  // Subtle vertical optical film-gate vernier ticks on left/right edges (x = 14 / 1906)
  ctx.strokeStyle = ink;
  ctx.globalAlpha = 0.22;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  for (let i = -4; i <= 4; i++) {
    const yy = 540 + i * 52;
    const len = i === 0 ? 12 : (i % 2 === 0 ? 7 : 4);
    ctx.moveTo(12, yy); ctx.lineTo(12 + len, yy);
    ctx.moveTo(1908 - len, yy); ctx.lineTo(1908, yy);
  }
  ctx.stroke();

  ctx.restore();
}

/**
 * Pure-Code 3D Lorenz Strange Attractor Micro-Instrument (used in Act 1 Observatory & Act 2 Science!)
 * Solves dx/dt = σ(y-x), dy/dt = x(ρ-z)-y, dz/dt = xy - βz deterministically in real time!
 */
export function drawLorenzAttractor(ctx, {
  cx = 1650, cy = 790, scale = 5.4, t = 0,
  color = '#38BDF8', accent = '#F5F1E8', alpha = 0.85,
} = {}) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  const sigma = 10, rho = 28, beta = 8 / 3;
  const dt = 0.009;
  let x = 0.1, y = 0.0, z = 0.0;
  // Deterministic spin-up
  for (let i = 0; i < 160; i++) {
    const dx = sigma * (y - x);
    const dy = x * (rho - z) - y;
    const dz = x * y - beta * z;
    x += dx * dt; y += dy * dt; z += dz * dt;
  }

  const cam = { cx, cy, fov: scale * 72, camZ: 48, rx: 0.35 + Math.sin(t * 0.4) * 0.15, ry: t * 0.55 };
  const steps = 380;
  const headIdx = Math.floor((t * 90) % steps);

  ctx.beginPath();
  let hx = cx, hy = cy;
  for (let i = 0; i < steps; i++) {
    const dx = sigma * (y - x);
    const dy = x * (rho - z) - y;
    const dz = x * y - beta * z;
    x += dx * dt; y += dy * dt; z += dz * dt;
    const p = project3D(x * 0.55, (z - 25) * 0.55, y * 0.55, cam);
    if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    if (i === headIdx) { hx = p.x; hy = p.y; }
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.45;
  ctx.shadowColor = color;
  ctx.shadowBlur = 8;
  ctx.stroke();
  ctx.shadowBlur = 0;

  drawGeminiStar(ctx, hx, hy, 8, { color: accent, glow: 12, alpha });
  ctx.restore();
}

/**
 * Pure-Code Multi-Harmonic Fourier Epicycle Compass (adds authentic DSP craft to #25 Cymatics & #13 Sine!)
 */
export function drawFourierEpicycle(ctx, {
  cx = 235, cy = 495, radius = 84, t = 0,
  color = '#FBBF24', accent = '#FEF3C7', harmonics = 4, alpha = 0.85,
} = {}) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  let x = cx, y = cy;
  const freqs = [1, 3, 5, 7];
  for (let k = 0; k < Math.min(harmonics, freqs.length); k++) {
    const n = freqs[k];
    const r = (radius * 4) / (n * Math.PI) * 0.72;
    const ang = n * t * 2.2;
    ctx.strokeStyle = k === 0 ? color : 'rgba(125, 211, 252, 0.55)';
    ctx.lineWidth = k === 0 ? 2.0 : 1.3;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    const nx = x + Math.cos(ang) * r;
    const ny = y + Math.sin(ang) * r;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny); ctx.stroke();
    x = nx; y = ny;
  }
  drawGeminiStar(ctx, x, y, 9, { color: '#FFFFFF', glow: 12, alpha });

  // Trace the synthesized Fourier curve trailing to the right
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  for (let i = 0; i <= 70; i++) {
    const u = i / 70;
    const tt = t - u * 1.4;
    let sy = cy;
    for (let k = 0; k < Math.min(harmonics, freqs.length); k++) {
      const n = freqs[k];
      const r = (radius * 4) / (n * Math.PI) * 0.72;
      sy += Math.sin(n * tt * 2.2) * r;
    }
    const sx = cx + radius * 1.15 + u * 140;
    if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
  }
  ctx.stroke();

  // Horizontal connecting laser from epicycle tip to waveform lead point
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = 'rgba(254, 243, 199, 0.55)';
  ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(cx + radius * 1.15, y); ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

/**
 * Pure-Code Recursive Fractal Lightning Bolt Generator (for #15 High-Voltage Chamber & Act 7 Climax!)
 * Deterministic seeded midpoint displacement with optional forked secondary plasma branches!
 */
export function drawFractalLightning(ctx, x0, y0, x1, y1, {
  seed = 1,
  t = 0,
  displace = 68,
  depth = 5,
  coreColor = '#FFFFFF',
  glowColor = '#38BDF8',
  coreWidth = 3.0,
  glowWidth = 9.0,
  branches = 3,
  alpha = 1,
} = {}) {
  const timeBucket = Math.floor(t * 24);
  let pts = [{ x: x0, y: y0 }, { x: x1, y: y1 }];
  let disp = displace;

  for (let d = 0; d < depth; d++) {
    const next = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const mx = (a.x + b.x) * 0.5;
      const my = (a.y + b.y) * 0.5;
      const dx = b.x - a.x, dy = b.y - a.y;
      const len = Math.max(1, Math.hypot(dx, dy));
      const nx = -dy / len, ny = dx / len;
      const rnd = (hash1(seed * 97.3 + timeBucket * 13.7 + d * 41.1 + i * 7.9) - 0.5) * 2.0;
      next.push({ x: mx + nx * rnd * disp, y: my + ny * rnd * disp });
      next.push(b);
    }
    pts = next;
    disp *= 0.54;
  }

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Wide atmospheric plasma glow pass
  ctx.strokeStyle = glowColor;
  ctx.lineWidth = glowWidth;
  ctx.globalAlpha = alpha * 0.34;
  ctx.shadowColor = glowColor;
  ctx.shadowBlur = 24;
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    if (i === 0) ctx.moveTo(pts[i].x, pts[i].y); else ctx.lineTo(pts[i].x, pts[i].y);
  }
  ctx.stroke();

  // Razor-sharp incandescent ionized core
  ctx.strokeStyle = coreColor;
  ctx.lineWidth = coreWidth;
  ctx.globalAlpha = alpha * 0.96;
  ctx.shadowBlur = 12;
  ctx.stroke();

  // Forked secondary dielectric branches snapping off along the arc!
  if (branches > 0 && pts.length > 6) {
    ctx.shadowBlur = 10;
    for (let b = 0; b < branches; b++) {
      const rIdx = hash1(seed * 23.1 + timeBucket * 17.3 + b * 53.7);
      const idx = Math.max(2, Math.min(pts.length - 3, Math.floor(rIdx * pts.length)));
      const p0 = pts[idx];
      const ang = Math.atan2(y1 - y0, x1 - x0) + (hash1(seed * 11 + b * 29 + timeBucket * 7) > 0.5 ? 1 : -1) * (0.45 + hash1(b * 19 + timeBucket) * 0.65);
      const blen = (42 + hash1(seed * 31 + b * 17 + timeBucket * 5) * 115) * (displace / 68 + 0.35);
      let bx = p0.x, by = p0.y;
      ctx.strokeStyle = glowColor;
      ctx.lineWidth = Math.max(1.1, coreWidth * 0.52);
      ctx.globalAlpha = alpha * 0.68;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      for (let s = 1; s <= 4; s++) {
        const j = (hash1(seed * 7 + b * 41 + s * 13 + timeBucket * 3) - 0.5) * 0.55;
        bx += Math.cos(ang + j) * (blen * 0.25);
        by += Math.sin(ang + j) * (blen * 0.25);
        ctx.lineTo(bx, by);
      }
      ctx.stroke();
    }
  }
  ctx.restore();
}

/**
 * Museum-Grade Pure-Code Biochemistry Specimen Card for Act 4 Botanical Spreads (#23 Eggplant / #24 Tomato).
 * Draws authentic skeletal molecular formulas (Nasunin C27H31O16+ / Lycopene C40H56) + live caliper telemetry!
 */
export function drawMolecularSpecimen(ctx, kind, x, y, t = 0, slice = 0, alpha = 1) {
  const isEgg = kind === 'eggplant';
  const accent = isEgg ? '#4C1D95' : '#BE123C';
  const ink = '#0A0D16';
  const sub = isEgg ? '#6D28D9' : '#E11D48';

  ctx.save();
  ctx.globalAlpha *= alpha;

  // Editorial specimen frame card
  const w = 396, h = 292;
  ctx.fillStyle = 'rgba(245, 241, 232, 0.90)';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.0;
  ctx.fillRect(x, y, w, h);
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = accent;
  ctx.fillRect(x, y, w, 7);

  ctx.fillStyle = accent;
  ctx.font = '700 13px "Cascadia Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(isEgg ? 'BIOCHEM // ANTHOCYANIN · NASUNIN' : 'BIOCHEM // CAROTENOID · LYCOPENE', x + 16, y + 30);

  ctx.fillStyle = ink;
  ctx.font = '700 20px "Georgia", serif';
  ctx.fillText(isEgg ? 'C₂₇H₃₁O₁₆⁺  (Delphinidin Core)' : 'C₄₀H₅₆  (All-Trans Polyene)', x + 16, y + 58);

  // Draw crisp skeletal chemical structure in center of card
  const mx = x + w * 0.5, my = y + 148;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.0;
  if (isEgg) {
    // Authentic fused benzopyrylium + phenyl B-ring anthocyanidin skeleton!
    const drawHex = (cx, cy, r, aromatic = true) => {
      ctx.beginPath();
      for (let i = 0; i <= 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      if (aromatic) {
        ctx.save();
        ctx.strokeStyle = sub; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.56, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
    };
    const r = 34;
    const dx = r * Math.sqrt(3);
    drawHex(mx - dx * 0.92, my + 4, r, true);
    drawHex(mx, my + 4, r, false);
    // Single bond connecting pyrylium C2 -> phenyl B-ring
    ctx.beginPath(); ctx.moveTo(mx + dx * 0.5, my + 4); ctx.lineTo(mx + dx * 0.85, my - 12); ctx.stroke();
    drawHex(mx + dx * 1.28, my - 12, r * 0.92, true);
    // O+ heteroatom & -OH hydroxyl markers
    ctx.fillStyle = accent; ctx.font = '700 13px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText('O⁺', mx, my - r + 14);
    ctx.fillText('HO', mx - dx * 1.55, my - 12);
    ctx.fillText('OH', mx + dx * 1.92, my - 12);
    ctx.fillText('OH', mx + dx * 1.32, my - 52);
  } else {
    // Authentic conjugated zig-zag polyene chain of Lycopene (11 conjugated double bonds)!
    ctx.beginPath();
    const nSeg = 14;
    const x0 = x + 36, segW = (w - 72) / nSeg;
    for (let i = 0; i <= nSeg; i++) {
      const px = x0 + i * segW;
      const py = my + (i % 2 === 0 ? -16 : 16);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    // Alternating conjugated C=C double-bond parallel strokes highlighted in crimson!
    ctx.strokeStyle = sub; ctx.lineWidth = 1.8;
    for (let i = 1; i < nSeg - 1; i += 2) {
      const px0 = x0 + i * segW, py0 = my + (i % 2 === 0 ? -16 : 16);
      const px1 = x0 + (i + 1) * segW, py1 = my + ((i + 1) % 2 === 0 ? -16 : 16);
      ctx.beginPath(); ctx.moveTo(px0 + 2, py0 - 6); ctx.lineTo(px1 - 2, py1 - 6); ctx.stroke();
    }
    // Methyl side-branches (-CH3)
    ctx.strokeStyle = ink; ctx.lineWidth = 1.6;
    for (const idx of [2, 6, 10, 12]) {
      const px = x0 + idx * segW, py = my - 16;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py - 20); ctx.stroke();
    }
    ctx.fillStyle = accent; ctx.font = '700 12px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText('11 CONJUGATED C=C  ·  λmax = 472 nm', mx, my + 48);
  }

  // Animated spectral absorption / nutrient yield bar
  const yieldPct = Math.round((0.68 + slice * 0.31 + 0.01 * Math.sin(t * 7)) * 100);
  ctx.fillStyle = 'rgba(10, 13, 22, 0.12)';
  ctx.fillRect(x + 16, y + 218, w - 32, 12);
  ctx.fillStyle = accent;
  ctx.fillRect(x + 16, y + 218, (w - 32) * (yieldPct / 100), 12);

  ctx.fillStyle = ink;
  ctx.font = '700 12px "Cascadia Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(isEgg ? `NUTRIENT_YIELD :: ${yieldPct}%` : `ROS_SCAVENGE   :: ${yieldPct}%`, x + 16, y + 250);
  ctx.fillStyle = sub;
  ctx.font = '600 11.5px "Cascadia Mono", monospace';
  ctx.fillText(
    isEgg ? 'you.addAttribute(me.getNutrients());' : 'you.addAttribute(me.getAntioxidants());',
    x + 16, y + 274,
  );
  ctx.restore();
}
