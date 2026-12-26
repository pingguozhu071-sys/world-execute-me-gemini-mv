/**
 * Cinema 2.5D Multi-Plane Camera Rig, Spring-Impulse Physics,
 * Curated Match-Cut / Persona-5 / Studio-Shaft Transition Engine &
 * Diegetic Floating Antigravity Glass UI Overlay (V6 Director's Cut)
 *
 * Eliminates "flat PowerPoint slide" feel permanently:
 *  1. `computeShotCam`: Deterministic spring-overshoot entry + whip-out exit momentum +
 *     multi-plane 2.5D depth parallax (`withParallax(ctx, cam, depth, fn)`).
 *  2. `drawGlobalCutTransitions`: 38 choreographed beat-locked transitions spanning 0s..208s:
 *     - Persona-5 jagged diagonal blade shutter wipes (`blade`)
 *     - Studio Shaft 3-frame stark typographic subliminal flash cards (`shaft`)
 *     - Optical aperture iris match rings (`iris`)
 *     - Directional whip-pan velocity streaks (`whipL` / `whipR`)
 *     - Chromatic RGB scanline glitch tears (`rgbTear`)
 *     - Anamorphic horizontal starlight lens-flare sweeps (`flare`)
 *  3. `drawGlassHUDCard`, `drawLiveToggleOverlay`, `drawRedactionStack`, `drawFloatingCursor`:
 *     Diegetic translucent Antigravity meta-story elements floating cleanly in 3D space!
 */

import { beatPhase, clamp, easeInOutCubic, easeOutBack, easeOutCubic, easeOutExpo, hash1, lerp, smoothstep } from './math.js';
import { drawGeminiStar } from './motif.js';

/**
 * V12 BESPOKE 10-STYLE CINEMA CAMERA RIG (`computeShotCam`)
 * Eliminates monotonous copy-pasted sinusoidal wobble (`orbit`) & excessive frame cropping!
 * Default `drift = 0.0` (rock-solid optical poise unless a zero-G shot intentionally enables gentle float).
 *
 * Styles:
 *  - 'locked'    : Dead-steady architectural tripod / precision lab console (zero sway, zero roll!)
 *  - 'glideIn'   : Silky linear optical dolly-in (restrained 1.00 -> zoomEnd, zero bob)
 *  - 'glideOut'  : Poignant linear pullback widening negative space
 *  - 'panR'/'panL': Clean horizontal architectural rail track (±26px, zero vertical wobble!)
 *  - 'tiltUp'/'tiltDown': Restrained vertical crane reveal (±24px, never crops head/margins!)
 *  - 'snapZoom'  : Fast crisp spring-damped anime OP punch-in (cleanly settles to 1.00 in 0.22s!)
 *  - 'cleaveR'/'cleaveL': Purposeful directional cleave impulse for botanical/surgical slices (distinct & escalating!)
 *  - 'pendulum'  : Subtle zero-gravity celestial float (reserved ONLY for weightless/orrery shots, restrained ±14px!)
 *  - 'horizonRoll': Slow deliberate unsettling Dutch roll (reserved for rupture/tragedy)
 *  - 'whipSnapL'/'whipSnapR': Tight rhythmic whip-cut entry (±64px settling cleanly in 0.18s!)
 *  - Legacy aliases ('push','pull','craneUp','craneDown','whipL','whipR','orbit','slam','dutch') cleanly mapped to restrained cinema equivalents!
 */
export function computeShotCam(t, t0, t1, {
  style = 'glideIn',
  zoomStart = 1.0,
  zoomEnd = 1.055,
  panX = 0,
  panY = 0,
  rotStart = 0,
  rotEnd = 0,
  entryWhip = 0.0,
  exitWhip = 0.0,
  entryZoom = 0.0,
  beatPunch = 0.0025,
  shake = 0,
  drift = 0.0,         // V12: Default 0.0! NO automatic sea-sick camera bobbing on every shot!
  impulseT = null,     // Optional mid-shot impulse timestamp (e.g. exact laser cleave moment!)
  impulseAmp = 1.0,    // Directional strength multiplier for cleave/impact impulses
  audio = null,
} = {}) {
  const dur = Math.max(0.05, t1 - t0);
  const p = clamp((t - t0) / dur, 0, 1);
  const ep = easeInOutCubic(p);
  const localT = Math.max(0, t - t0);
  const remT = Math.max(0, t1 - t);

  // Snappy spring-damped entry decay (first 0.20s) + subtle exit momentum (final 0.12s)
  const inDec = Math.exp(-localT * 14.5);
  const outRamp = remT < 0.12 ? Math.pow(1 - remT / 0.12, 2.6) : 0;

  // Optional mid-shot precision directional impulse (used by botanical laser cleave / switch clicks!)
  let impDec = 0;
  if (impulseT !== null && t >= impulseT) {
    impDec = Math.exp(-(t - impulseT) * 14.0) * impulseAmp;
  }

  const bp = beatPhase(t);
  const kick = Math.pow(Math.max(0, 1 - bp * 3.8), 2) * (0.4 + 0.6 * (audio?.beat ?? 0.5));

  // Cap entryZoom gently so cut openings NEVER aggressively crop off artwork edges!
  const safeEntryZoom = Math.min(entryZoom, 0.065);
  let zoom = lerp(zoomStart, zoomEnd, ep) + safeEntryZoom * inDec + kick * beatPunch;
  let dx = panX * (ep - 0.5) + entryWhip * inDec + exitWhip * outRamp;
  let dy = panY * (ep - 0.5);
  let rot = lerp(rotStart, rotEnd, ep);

  if (style === 'locked') {
    zoom = lerp(zoomStart, zoomEnd, ep) + kick * beatPunch * 0.4;
    dx = panX * (ep - 0.5);
    dy = panY * (ep - 0.5);
    rot = 0;
  } else if (style === 'glideIn' || style === 'push') {
    // Pure linear dolly-in — poised architectural grandeur, zero sway
    zoom = lerp(zoomStart, Math.min(zoomEnd, 1.085), ep) + safeEntryZoom * 0.65 * inDec + kick * beatPunch;
  } else if (style === 'glideOut' || style === 'pull') {
    const hi = Math.max(zoomStart, zoomEnd, 1.045);
    const lo = Math.min(zoomStart, zoomEnd, 1.0);
    zoom = lerp(hi, lo, ep) + kick * beatPunch;
  } else if (style === 'panR') {
    dx += lerp(-24, 24, ep);
  } else if (style === 'panL') {
    dx += lerp(24, -24, ep);
  } else if (style === 'tiltUp' || style === 'craneUp') {
    dy += lerp(24, -22, ep);
  } else if (style === 'tiltDown' || style === 'craneDown') {
    dy += lerp(-22, 24, ep);
  } else if (style === 'whipSnapL' || style === 'whipL') {
    dx += 64 * inDec - 36 * outRamp;
    rot += -0.011 * inDec;
  } else if (style === 'whipSnapR' || style === 'whipR') {
    dx += -64 * inDec + 36 * outRamp;
    rot += 0.011 * inDec;
  } else if (style === 'snapZoom' || style === 'slam') {
    zoom += 0.072 * inDec;
    rot += (hash1(Math.floor(t0 * 10)) > 0.5 ? 1 : -1) * 0.016 * inDec;
  } else if (style === 'cleaveR') {
    // #23 Eggplant: crisp left-to-right macro tracking + sharp upward-right slice kick!
    dx += lerp(-22, 20, ep) + 26 * impDec;
    dy += -16 * impDec;
    rot += -0.014 * impDec;
    zoom += 0.032 * impDec;
  } else if (style === 'cleaveL') {
    // #24 Tomato: tighter macro push-in + stronger counter-directional downward-left cleave snap!
    dx += lerp(16, -24, ep) - 34 * impDec;
    dy += 20 * impDec;
    rot += 0.020 * impDec;
    zoom += 0.048 * impDec;
  } else if (style === 'pendulum' || style === 'orbit') {
    // Subtle restrained celestial drift (NO huge sea-sick 58px wobble!)
    dx += Math.sin(p * Math.PI * 1.15) * 16;
    dy += Math.sin(p * Math.PI * 0.85) * 9;
    rot += Math.sin(p * Math.PI) * 0.007;
  } else if (style === 'horizonRoll' || style === 'dutch') {
    rot += lerp(-0.016, 0.018, ep);
    dx += lerp(-16, 16, ep);
  }

  // Optional gentle zero-G micro-float ONLY when explicitly requested (`drift > 0`)!
  if (drift > 0.001) {
    dx += Math.sin(t * 1.05 + t0) * 5.0 * drift;
    dy += Math.cos(t * 0.82 + t0 * 1.7) * 3.5 * drift;
    rot += Math.sin(t * 0.65 + t0) * 0.0028 * drift;
  }

  // Crisp weighted harmonic recoil (tightly bounded so edges never rip open)
  const amp = Math.min(shake, 9) * 0.36;
  const sx = amp > 0.01 ? (Math.sin(t * 43.0 + t0 * 7.0) * 0.65 + Math.cos(t * 67.0) * 0.35) * amp : 0;
  const sy = amp > 0.01 ? (Math.cos(t * 51.0 + t0 * 11.0) * 0.65 + Math.sin(t * 79.0) * 0.35) * amp : 0;

  return { zoom, dx: dx + sx, dy: dy + sy, rot, p, kick, inDec, outRamp };
}

/**
 * True 2.5D Multi-Plane Depth Parallax Transform with MATHEMATICAL ZERO-EDGE-BLEED OVERSCAN!
 *  - Automatically computes exact minimum cover scale for backdrop layers (`depth <= 0.65`) so
 *    translations & rotations NEVER leave an unpainted sliver at the viewport edge!
 *  - Gently damps foreground (`depth > 1`) overshoot so UI cards, sleeves & hands are NEVER clipped!
 */
export function withParallax(ctx, cam, depth = 1.0, fn) {
  const effDepth = depth > 1.0 ? 1.0 + (depth - 1.0) * 0.52 : depth;
  let z = 1 + (cam.zoom - 1) * (0.42 + 0.58 * effDepth);
  const dx = cam.dx * effDepth;
  const dy = cam.dy * effDepth;
  const rot = cam.rot * (0.45 + 0.55 * effDepth);

  // Exact geometric overscan guarantee for full-bleed background layers (`depth <= 0.65`):
  if (depth <= 0.65) {
    const absR = Math.abs(rot);
    const cosR = Math.cos(absR), sinR = Math.sin(absR);
    const reqX = (960 * cosR + 540 * sinR + Math.abs(dx)) / 960;
    const reqY = (960 * sinR + 540 * cosR + Math.abs(dy)) / 540;
    z = Math.max(z, reqX + 0.006, reqY + 0.006);
  }

  ctx.save();
  ctx.translate(960 + dx, 540 + dy);
  if (Math.abs(rot) > 0.0001) ctx.rotate(rot);
  if (Math.abs(z - 1) > 0.0001) ctx.scale(z, z);
  ctx.translate(-960, -540);
  fn();
  ctx.restore();
}

// Curated Beat-Locked Transition & Subliminal Cut-In Choreography Table across the entire MV!
const CUT_TRANSITIONS = [
  { t: 2.920,   type: 'blade',   col: '#1D4ED8', sub: '#F5F1E8', dir: 1 },
  { t: 3.873,   type: 'shaft',   kanji: '構 築', tag: 'OBJECT_CREATION // 0x01', bg: '#070B17', fg: '#F5F1E8', acc: '#38BDF8' },
  { t: 7.446,   type: 'whipR',   col: '#38BDF8' },
  { t: 11.095,  type: 'iris',    col: '#7DD3FC', acc: '#2563EB' },
  { t: 13.891,  type: 'blade',   col: '#2563EB', sub: '#FFFFFF', dir: -1 },
  { t: 16.000,  type: 'flare',   col: '#7DD3FC' },
  { t: 20.500,  type: 'whipL',   col: '#60A5FA' },
  { t: 25.100,  type: 'blade',   col: '#0A0D16', sub: '#1D4ED8', dir: 1 },
  { t: 29.709,  type: 'shaft',   kanji: '次 元', tag: 'POINTSET // DIMENSION', bg: '#050816', fg: '#F5F1E8', acc: '#60A5FA' },
  { t: 33.412,  type: 'iris',    col: '#38BDF8', acc: '#F5F1E8' },
  { t: 37.067,  type: 'iris',    col: '#7DD3FC', acc: '#2563EB' },
  { t: 40.706,  type: 'whipR',   col: '#60A5FA' },
  { t: 44.452,  type: 'rgbTear', col: '#38BDF8', acc: '#FDE68A' },
  { t: 47.672,  type: 'iris',    col: '#F5F1E8', acc: '#3B82F6' },
  { t: 51.363,  type: 'whipL',   col: '#FDE68A' },
  { t: 55.083,  type: 'flare',   col: '#C084FC' },
  { t: 59.223,  type: 'shaft',   kanji: '共 鳴', tag: 'CHORUS_01 // STIMULATIONS', bg: '#060C20', fg: '#F5F1E8', acc: '#38BDF8' },
  { t: 62.589,  type: 'blade',   col: '#1D4ED8', sub: '#0A0D16', dir: 1 },
  { t: 66.601,  type: 'blade',   col: '#0A0D16', sub: '#7DD3FC', dir: -1 },
  { t: 70.084,  type: 'iris',    col: '#7DD3FC', acc: '#1D4ED8' },
  { t: 74.045,  type: 'whipR',   col: '#7C3AED' },
  { t: 77.576,  type: 'whipL',   col: '#E11D48' },
  { t: 81.351,  type: 'iris',    col: '#FBBF24', acc: '#3B82F6' },
  { t: 85.078,  type: 'shaft',   kanji: '証 明', tag: 'AXIOM // THE_ONLY_GOD', bg: '#040814', fg: '#FEF3C7', acc: '#FDE68A' },
  { t: 88.587,  type: 'blade',   col: '#38BDF8', sub: '#0A0D16', dir: 1 },
  { t: 92.015,  type: 'flare',   col: '#FDE68A' },
  { t: 95.465,  type: 'whipR',   col: '#3B82F6' },
  { t: 99.349,  type: 'iris',    col: '#C084FC', acc: '#7DD3FC' },
  { t: 103.489, type: 'flare',   col: '#7DD3FC' },
  { t: 110.900, type: 'rgbTear', col: '#94A3B8', acc: '#60A5FA' },
  { t: 117.274, type: 'shaft',   kanji: '孤 立', tag: 'CARRIER_LOST // ISOLATION', bg: '#030407', fg: '#E2E0D8', acc: '#94A3B8' },
  { t: 125.708, type: 'shaft',   kanji: '違 反', tag: 'ILLEGAL_ARGUMENT // BREACH', bg: '#16030A', fg: '#FFF5F7', acc: '#FF1A4B' },
  { t: 131.224, type: 'rgbTear', col: '#FF1A4B', acc: '#3B82F6' },
  { t: 135.500, type: 'blade',   col: '#FF1A4B', sub: '#0A0307', dir: -1 },
  { t: 147.660, type: 'rgbTear', col: '#FF1A4B', acc: '#FFFFFF' },
  { t: 162.632, type: 'shaft',   kanji: '執 行', tag: 'WORLD.EXECUTE(ME); // CLIMAX', bg: '#0A0410', fg: '#FFF7F0', acc: '#FF1A4B' },
  { t: 169.824, type: 'flare',   col: '#FF2E5B' },
  { t: 173.643, type: 'iris',    col: '#FF1A4B', acc: '#60A5FA' },
  { t: 184.540, type: 'iris',    col: '#FF2E5B', acc: '#7DD3FC' },
  { t: 191.356, type: 'flare',   col: '#C084FC' },
];

/**
 * Renders beat-locked directional whip-blur, Persona-5 jagged blade wipes,
 * optical iris match-rings, chromatic RGB glitch tears, and Studio Shaft 3-frame flash cards!
 */
export function drawGlobalCutTransitions(ctx, t, audio = null) {
  for (let i = 0; i < CUT_TRANSITIONS.length; i++) {
    const tr = CUT_TRANSITIONS[i];
    const dt = t - tr.t;

    // 1. Studio Shaft Iconic 4-Frame Subliminal Typographic Flash Card (dt in [-0.02, +0.065s])
    if (tr.type === 'shaft') {
      if (dt < -0.02 || dt > 0.085) continue;
      const flashA = dt < 0.052 ? 0.96 : clamp(1 - (dt - 0.052) / 0.033, 0, 1);
      ctx.save();
      ctx.globalAlpha = flashA;
      ctx.fillStyle = tr.bg;
      ctx.fillRect(0, 0, 1920, 1080);

      // Stark architectural framing borders + registration crosses
      ctx.strokeStyle = tr.acc;
      ctx.lineWidth = 4;
      ctx.strokeRect(64, 64, 1792, 952);
      ctx.fillStyle = tr.acc;
      ctx.fillRect(64, 64, 1792, 12);
      ctx.fillRect(64, 1004, 1792, 12);

      // Colossal stark centered Kanji card (Monogatari / Shaft signature!)
      ctx.fillStyle = tr.fg;
      ctx.font = '900 290px "Microsoft YaHei UI", "Yu Mincho", serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tr.kanji, 960, 505);

      ctx.fillStyle = tr.acc;
      ctx.font = '700 26px "Cascadia Mono", monospace';
      ctx.fillText(`[  ${tr.tag}  ]`, 960, 745);
      ctx.restore();
      continue;
    }

    // 2. Persona-5 Jagged Diagonal Razor Blade Shutter Wipe (dt in [-0.08, +0.16s])
    if (tr.type === 'blade') {
      if (dt < -0.085 || dt > 0.165) continue;
      const u = clamp((dt + 0.085) / 0.25, 0, 1);
      const dir = tr.dir || 1;
      const cx = dir > 0 ? lerp(-520, 2440, easeInOutCubic(u)) : lerp(2440, -520, easeInOutCubic(u));
      const bw = 420 * Math.sin(u * Math.PI);
      if (bw < 6) continue;
      ctx.save();
      // Main slanted blade
      ctx.fillStyle = tr.col;
      ctx.beginPath();
      ctx.moveTo(cx - bw + 210, 0); ctx.lineTo(cx + bw + 210, 0);
      ctx.lineTo(cx + bw - 210, 1080); ctx.lineTo(cx - bw - 210, 1080);
      ctx.closePath(); ctx.fill();
      // High-contrast razor edge accent strip
      ctx.fillStyle = tr.sub;
      ctx.beginPath();
      ctx.moveTo(cx + bw + 210, 0); ctx.lineTo(cx + bw + 244, 0);
      ctx.lineTo(cx + bw - 176, 1080); ctx.lineTo(cx + bw - 210, 1080);
      ctx.closePath(); ctx.fill();
      ctx.restore();
      continue;
    }

    // 3. Directional Whip-Pan Velocity Speed-Streaks (dt in [-0.09, +0.13s])
    if (tr.type === 'whipL' || tr.type === 'whipR') {
      if (dt < -0.09 || dt > 0.13) continue;
      const u = clamp((dt + 0.09) / 0.22, 0, 1);
      const peak = Math.sin(u * Math.PI);
      const dir = tr.type === 'whipR' ? 1 : -1;
      ctx.save();
      for (let k = 0; k < 28; k++) {
        const y = hash1(k * 23.7 + tr.t) * 1080;
        const len = (320 + hash1(k * 9.1) * 920) * peak;
        const x0 = ((hash1(k * 41.3) * 1920 + dir * u * 1600) % 2400 + 2400) % 2400 - 240;
        const g = ctx.createLinearGradient(x0, y, x0 + dir * len, y);
        g.addColorStop(0, 'rgba(255,255,255,0)');
        g.addColorStop(0.5, k % 3 === 0 ? 'rgba(255,255,255,0.52)' : tr.col);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.globalAlpha = peak * (k % 3 === 0 ? 0.55 : 0.34);
        ctx.fillStyle = g;
        ctx.fillRect(dir > 0 ? x0 : x0 - len, y, len, k % 4 === 0 ? 5.5 : 2.2);
      }
      ctx.restore();
      continue;
    }

    // 4. Optical Aperture Iris Match-Cut Rings (dt in [-0.08, +0.18s])
    if (tr.type === 'iris') {
      if (dt < -0.08 || dt > 0.18) continue;
      const u = clamp((dt + 0.08) / 0.26, 0, 1);
      const peak = Math.sin(u * Math.PI);
      const rad = lerp(65, 1180, easeOutCubic(u));
      ctx.save();
      ctx.strokeStyle = tr.col;
      ctx.lineWidth = 10 * peak + 2;
      ctx.shadowColor = tr.col; ctx.shadowBlur = 24;
      ctx.globalAlpha = peak * 0.85;
      ctx.beginPath(); ctx.arc(960, 540, rad, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = tr.acc;
      ctx.lineWidth = 3.5 * peak;
      ctx.setLineDash([28, 16]);
      ctx.beginPath(); ctx.arc(960, 540, rad * 0.78, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      continue;
    }

    // 5. Chromatic RGB Scanline Glitch-Tear (dt in [-0.07, +0.16s])
    if (tr.type === 'rgbTear') {
      if (dt < -0.07 || dt > 0.16) continue;
      const u = clamp((dt + 0.07) / 0.23, 0, 1);
      const peak = Math.sin(u * Math.PI);
      ctx.save();
      for (let b = 0; b < 18; b++) {
        const by = hash1(b * 17.1 + Math.floor(t * 60) * 3.7) * 1080;
        const bh = 4 + hash1(b * 31.3) * 38 * peak;
        const bx = (hash1(b * 7.9 + Math.floor(t * 60)) - 0.5) * 420;
        ctx.fillStyle = b % 2 === 0 ? tr.col : tr.acc;
        ctx.globalAlpha = peak * (b % 3 === 0 ? 0.52 : 0.28);
        ctx.fillRect(bx, by, 1920, bh);
      }
      ctx.restore();
      continue;
    }

    // 6. Anamorphic Optical Starlight Lens-Flare Sweep (dt in [-0.10, +0.20s])
    if (tr.type === 'flare') {
      if (dt < -0.10 || dt > 0.20) continue;
      const u = clamp((dt + 0.10) / 0.30, 0, 1);
      const peak = Math.pow(Math.sin(u * Math.PI), 1.3);
      ctx.save();
      const bh = 16 + peak * 92;
      const g = ctx.createLinearGradient(0, 540 - bh, 0, 540 + bh);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(0.5, tr.col);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.globalAlpha = peak * 0.72;
      ctx.fillStyle = g;
      ctx.fillRect(0, 540 - bh, 1920, bh * 2);
      drawGeminiStar(ctx, 960, 540, 48 + peak * 185, { color: '#FFFFFF', glow: 44, alpha: peak * 0.92 });
      ctx.restore();
    }
  }
}

/**
 * Diegetic Floating Antigravity Glass Dialog / PermissionDenied / Meta-Card
 * Designed to hover cleanly in 3D parallax space over WebGL2 worlds (NEVER flat dull screens!).
 */
export function drawFloatingGlassModal(ctx, x, y, w, h, {
  title = 'Permission Denied',
  tag = 'ANTIGRAVITY // ERR_READONLY',
  lines = [],
  accent = '#FF1A4B',
  bg = 'rgba(14, 5, 11, 0.86)',
  skewY = 0,
  alpha = 1,
  badge = null,
  stemTo = null,
} = {}) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha *= alpha;

  if (stemTo) {
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.0;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(x + w * 0.35, y + h);
    ctx.lineTo(stemTo.x, stemTo.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = accent;
    ctx.beginPath(); ctx.arc(stemTo.x, stemTo.y, 5, 0, Math.PI * 2); ctx.fill();
  }

  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y + skewY);
  ctx.lineTo(x + w, y + h + skewY);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Top highlight bar
  ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + w, y + skewY);
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3.2; ctx.stroke();

  ctx.save();
  ctx.translate(x, y + skewY * 0.35);
  ctx.fillStyle = accent;
  ctx.font = '700 13px "Cascadia Mono", monospace';
  ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  ctx.fillText(tag, 18, 14);

  ctx.fillStyle = '#FFF7F0';
  ctx.font = '700 22px "Segoe UI", sans-serif';
  ctx.fillText(title, 18, 36);

  ctx.font = '500 15px "Cascadia Mono", monospace';
  for (let i = 0; i < lines.length; i++) {
    ctx.fillStyle = i === lines.length - 1 ? accent : '#CBD5E1';
    ctx.fillText(lines[i], 18, 72 + i * 24);
  }

  if (badge) {
    ctx.fillStyle = accent;
    ctx.beginPath(); ctx.arc(w - 20, 22, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#090307';
    ctx.font = '900 13px "Cascadia Mono", monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(badge), w - 20, 22);
  }
  ctx.restore();
  ctx.restore();
}

/**
 * Interactive Floating Antigravity Toggle Switch Widget (used on #15 AC/DC, #27 F->M, #29 S->M!)
 */
export function drawFloatingToggleWidget(ctx, x, y, {
  label = 'CURRENT',
  leftOpt = 'AC',
  rightOpt = 'DC',
  state = 0, // 0..1 smooth spring flip!
  accent = '#38BDF8',
  bg = 'rgba(7, 13, 28, 0.84)',
  alpha = 1,
} = {}) {
  if (alpha <= 0.01) return;
  const k = easeOutBack(clamp(state, 0, 1), 1.25);
  const w = 248, h = 64;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = bg;
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#93C5FD';
  ctx.font = '700 11px "Cascadia Mono", monospace';
  ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  ctx.fillText(label, x + 14, y + 10);

  // Pill track
  const tx = x + 68, ty = y + 28, tw = 112, th = 26;
  ctx.fillStyle = state > 0.5 ? accent : 'rgba(59, 130, 246, 0.25)';
  ctx.beginPath(); ctx.roundRect(tx, ty, tw, th, 13); ctx.fill();
  const kx = lerp(tx + 14, tx + tw - 14, clamp(k, 0, 1));
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(kx, ty + th * 0.5, 10, 0, Math.PI * 2); ctx.fill();

  ctx.font = '900 16px "Cascadia Mono", monospace';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'right';
  ctx.fillStyle = state < 0.5 ? '#FFFFFF' : '#64748B';
  ctx.fillText(leftOpt, tx - 10, ty + th * 0.5);
  ctx.textAlign = 'left';
  ctx.fillStyle = state >= 0.5 ? '#FFFFFF' : '#64748B';
  ctx.fillText(rightOpt, tx + tw + 10, ty + th * 0.5);
  ctx.restore();
}

/**
 * 100% Original Antigravity Orbital Ephemeris Star-Catalog Decay Stream (Act 5 Isolation)
 * Instead of echoing chat/filesystem redaction tropes, tracks the physical Keplerian
 * orbital parameters of Twin Companion Star-B ("you") losing gravitational lock -> NaN / ∞!
 */
export function drawEphemerisDecayStream(ctx, x, y, w, {
  progress = 0,
  t = 0,
  alpha = 1,
} = {}) {
  if (alpha <= 0.01) return;
  const rows = [
    { k: 'STAR_B // SEMI-MAJOR a', live: '1.0000 AU',   dead: '∞  [HYPERBOLIC]' },
    { k: 'STAR_B // ECCENTRICITY', live: 'e = 0.0167',  dead: 'e = NaN [UNBOUND]' },
    { k: 'DOPPLER // REDSHIFT z',  live: 'z = 0.0000',  dead: 'z → +∞ [LOST]' },
    { k: 'GRAVITY // BINDING E_b', live: '-4.28e34 J',  dead: '0.0000 J [SEVERED]' },
    { k: 'QUERY  // lookFor(you)', live: 'SEARCHING…',  dead: 'RETURN: null' },
  ];
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = 'rgba(7, 9, 15, 0.80)';
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.36)';
  ctx.lineWidth = 1.5;
  ctx.fillRect(x, y, w, 198);
  ctx.strokeRect(x, y, w, 198);
  ctx.fillStyle = '#64748B';
  ctx.fillRect(x, y, w, 4);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '700 12px "Cascadia Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('EPHEMERIS // BINARY_ORBIT_TELEMETRY_DECAY', x + 16, y + 24);

  ctx.font = '600 13.5px "Cascadia Mono", monospace';
  for (let i = 0; i < rows.length; i++) {
    const ry = y + 54 + i * 28;
    const lost = progress > i * 0.16 + 0.10;
    const flick = Math.abs(progress - (i * 0.16 + 0.10)) < 0.06;
    ctx.fillStyle = lost ? 'rgba(148, 163, 184, 0.45)' : '#CBD5E1';
    ctx.textAlign = 'left';
    ctx.fillText(rows[i].k, x + 16, ry);
    ctx.textAlign = 'right';
    ctx.fillStyle = flick ? '#FFFFFF' : (lost ? '#94A3B8' : '#7DD3FC');
    ctx.fillText(lost ? rows[i].dead : rows[i].live, x + w - 16, ry);
    if (lost && i < rows.length - 1) {
      // Crisp horizontal signal-dropout strikethrough on lost Kepler parameter
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 16, ry - 4); ctx.lineTo(x + w - 16, ry - 4);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/**
 * 100% Original Antigravity Gravitational Constant Slider (`G: 1.00 G -> 0.00 G [DETACH]`)
 * Used in Act 5 `#32` where "you" physically drags gravity to zero, unbinding the twin-star orbit!
 */
export function drawGravitySliderWidget(ctx, x, y, {
  gVal = 1.0, // 1.0 = bound, 0.0 = detached zero-gravity!
  alpha = 1,
} = {}) {
  if (alpha <= 0.01) return;
  const w = 440, h = 92;
  const detached = gVal < 0.08;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = 'rgba(6, 11, 24, 0.88)';
  ctx.strokeStyle = detached ? '#94A3B8' : '#38BDF8';
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill(); ctx.stroke();

  drawGeminiStar(ctx, x + 22, y + 24, 9, { color: detached ? '#64748B' : '#38BDF8', glow: detached ? 0 : 8 });
  ctx.fillStyle = detached ? '#94A3B8' : '#E0F2FE';
  ctx.font = '700 13px "Cascadia Mono", monospace';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('ANTIGRAVITY // GRAVITY_LOCK', x + 40, y + 24);
  ctx.textAlign = 'right';
  ctx.fillStyle = detached ? '#FDE68A' : '#7DD3FC';
  ctx.fillText(detached ? '0.00 G [UNBOUND]' : `${gVal.toFixed(2)} G [BOUND]`, x + w - 18, y + 24);

  // Track rail
  const tx = x + 24, ty = y + 60, tw = w - 48;
  ctx.fillStyle = 'rgba(51, 65, 85, 0.55)';
  ctx.beginPath(); ctx.roundRect(tx, ty - 4, tw, 8, 4); ctx.fill();
  ctx.fillStyle = detached ? '#64748B' : '#38BDF8';
  ctx.beginPath(); ctx.roundRect(tx, ty - 4, tw * clamp(gVal, 0, 1), 8, 4); ctx.fill();

  // Slider thumb handle
  const kx = tx + tw * clamp(gVal, 0, 1);
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = detached ? '#94A3B8' : '#3B82F6';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(kx, ty, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();
  return { kx, ky: ty };
}
