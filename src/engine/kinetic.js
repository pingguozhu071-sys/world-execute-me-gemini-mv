/**
 * High-Velocity Editorial Motion Graphics & Polarity Engine (Antigravity x Gemini V3)
 *
 * Delivers genuine high-contrast anime MV energy (Monogatari / Evangelion / Risograph Print):
 *  - Instant Polarity Swings: Obsidian Blueprint <-> Blinding Archival Cream Paper <-> Electric Cobalt Flood <-> Crimson Meltdown
 *  - Spring-Overshoot Kinetic Typography with Risograph ink offset & letter-tracking bursts
 *  - Diagonal Manga Slash Panels & Triptych Shutter Wipes
 *  - Cinematic Camera Rig (zoom punch, whip-pan, dutch tilt, kick shake)
 *  - Editorial Lyric Captions positioned cleanly away from character faces
 */

import { clamp, easeOutBack, easeOutCubic, hash1, smoothstep } from './math.js';
import { drawGeminiStar, drawRegMarks } from './motif.js';

export const POLARITY = {
  obsidian: {
    bg: '#060913',
    fg: '#F5F2EB',
    accent: '#3B82F6',
    accent2: '#7DD3FC',
    sub: '#94A3B8',
    ink: '#090C14',
  },
  cream: {
    bg: '#F5F1E8',
    fg: '#0A0D16',
    accent: '#1D4ED8',
    accent2: '#0284C7',
    sub: '#475569',
    ink: '#0A0D16',
  },
  cobalt: {
    bg: '#0E33B5',
    fg: '#F8FAFC',
    accent: '#0A0D16',
    accent2: '#93C5FD',
    sub: '#BFDBFE',
    ink: '#070B17',
  },
  crimson: {
    bg: '#0C0408',
    fg: '#FFF5F7',
    accent: '#FF1A4B',
    accent2: '#FB7185',
    sub: '#FDA4AF',
    ink: '#0B0307',
  },
  crimsonCream: {
    bg: '#FFF5F6',
    fg: '#0B0407',
    accent: '#E11D48',
    accent2: '#1D4ED8',
    sub: '#881337',
    ink: '#0B0407',
  },
};

/**
 * Applies smooth cinematic camera transform (zoom, pan, dutch tilt, beat kick-shake).
 */
export function withCamera(ctx, { zoom = 1, dx = 0, dy = 0, rot = 0, shake = 0, t = 0 } = {}, fn) {
  ctx.save();
  // Weighted harmonic cinema recoil + exact geometric overscan guarantee so corners NEVER expose black/stale triangles!
  const amp = Math.min(shake, 10) * 0.36;
  const sx = amp > 0.01 ? (Math.sin(t * 43.0) * 0.65 + Math.cos(t * 67.0) * 0.35) * amp : 0;
  const sy = amp > 0.01 ? (Math.cos(t * 51.0) * 0.65 + Math.sin(t * 79.0) * 0.35) * amp : 0;
  const tx = dx + sx, ty = dy + sy;
  const absR = Math.abs(rot);
  const cosR = Math.cos(absR), sinR = Math.sin(absR);
  const minCover = Math.max(
    1.0,
    (960 * cosR + 540 * sinR + Math.abs(tx)) / 960 + 0.004,
    (960 * sinR + 540 * cosR + Math.abs(ty)) / 540 + 0.004,
  );
  const safeZoom = Math.max(zoom, minCover);
  ctx.translate(960 + tx, 540 + ty);
  if (Math.abs(rot) > 0.0001) ctx.rotate(rot);
  if (Math.abs(safeZoom - 1) > 0.0001) ctx.scale(safeZoom, safeZoom);
  ctx.translate(-960, -540);
  fn();
  ctx.restore();
}

/**
 * Draws a razor-sharp Swiss/Risograph paper flood ground with subtle halftone blueprint grid & crop marks.
 */
export function drawEditorialPaper(ctx, pol, { gridAlpha = 0.08, regAlpha = 0.35, accentBar = false } = {}) {
  ctx.fillStyle = pol.bg;
  ctx.fillRect(0, 0, 1920, 1080);

  if (gridAlpha > 0.005) {
    ctx.save();
    ctx.strokeStyle = pol.fg;
    ctx.globalAlpha = gridAlpha;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 96; x < 1920; x += 96) {
      ctx.moveTo(x, 0); ctx.lineTo(x, 1080);
    }
    for (let y = 96; y < 1080; y += 96) {
      ctx.moveTo(0, y); ctx.lineTo(1920, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  if (accentBar) {
    ctx.fillStyle = pol.accent;
    ctx.fillRect(0, 0, 1920, 10);
    ctx.fillRect(0, 1070, 1920, 10);
  }
  if (regAlpha > 0.01) {
    drawRegMarks(ctx, 1920, 1080, pol.fg, regAlpha);
  }
}

/**
 * Kinetic Poster Headline with spring-overshoot entry, Risograph ink drop shadow & optional stamp block!
 */
export function drawKineticWord(ctx, text, cx, cy, {
  size = 112,
  progress = 1,
  color = '#F5F2EB',
  shadowColor = '#3B82F6',
  shadowDx = 6,
  shadowDy = 6,
  boxBg = null,
  font = '"Segoe UI Black", "Arial Black", "Impact", sans-serif',
  tracking = 0,
  align = 'center',
  beat = 0,
  alpha = 1,
} = {}) {
  if (alpha <= 0.002) return;
  const p = clamp(progress, 0, 1);
  const sc = easeOutBack(p) * (1 + beat * 0.035);
  const slideY = (1 - easeOutCubic(p)) * 42;

  ctx.save();
  ctx.globalAlpha *= alpha * smoothstep(0, 0.22, p);
  ctx.translate(cx, cy + slideY);
  ctx.scale(sc, sc);
  ctx.font = `900 ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';

  // Measure width including tracking
  const chars = [...text];
  let totalW = 0;
  const widths = chars.map((ch) => {
    const w = ctx.measureText(ch).width;
    totalW += w + tracking;
    return w;
  });
  if (chars.length > 0) totalW -= tracking;

  if (boxBg) {
    const padX = Math.round(size * 0.34);
    const padY = Math.round(size * 0.16);
    const bx = align === 'center' ? -totalW * 0.5 - padX : (align === 'right' ? -totalW - padX : -padX);
    const by = -size * 0.56 - padY;
    const bw = totalW + padX * 2;
    const bh = size * 1.12 + padY * 2;
    if (shadowColor) {
      ctx.fillStyle = shadowColor;
      ctx.fillRect(bx + shadowDx, by + shadowDy, bw, bh);
    }
    ctx.fillStyle = boxBg;
    ctx.fillRect(bx, by, bw, bh);
  }

  function renderTextPass(fill, ox, oy) {
    ctx.fillStyle = fill;
    if (tracking === 0) {
      ctx.fillText(text, ox, oy);
      return;
    }
    let curX = align === 'center' ? -totalW * 0.5 : (align === 'right' ? -totalW : 0);
    ctx.textAlign = 'left';
    for (let i = 0; i < chars.length; i++) {
      ctx.fillText(chars[i], curX + ox, oy);
      curX += widths[i] + tracking;
    }
  }

  if (!boxBg && shadowColor) {
    renderTextPass(shadowColor, shadowDx, shadowDy);
  }
  renderTextPass(color, 0, 0);
  ctx.restore();
}

/**
 * Dramatic Diagonal / Skewed Manga Slash Panel with clipped custom contents!
 * Guarantees ZERO floating cut edges because characters are cleanly clipped inside the blade!
 */
export function drawSlashPanel(ctx, {
  x, y, w, h, skew = 90,
  bg = '#0B1020', border = '#3B82F6', borderW = 4,
  progress = 1, slideFrom = 'bottom',
  alpha = 1,
} = {}, drawInside) {
  if (alpha <= 0.002 || progress <= 0.005) return;
  const p = easeOutCubic(clamp(progress, 0, 1));
  const offX = slideFrom === 'left' ? -(1 - p) * 420 : (slideFrom === 'right' ? (1 - p) * 420 : 0);
  const offY = slideFrom === 'bottom' ? (1 - p) * 320 : (slideFrom === 'top' ? -(1 - p) * 320 : 0);

  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(offX, offY);

  const path = new Path2D();
  path.moveTo(x + skew, y);
  path.lineTo(x + w + skew, y);
  path.lineTo(x + w - skew, y + h);
  path.lineTo(x - skew, y + h);
  path.closePath();

  ctx.save();
  ctx.clip(path);
  ctx.fillStyle = bg;
  ctx.fill(path);
  if (drawInside) drawInside(ctx);
  ctx.restore();

  if (borderW > 0) {
    ctx.strokeStyle = border;
    ctx.lineWidth = borderW;
    ctx.stroke(path);
  }
  ctx.restore();
}

/**
 * V10 7-MODE STORY-DRIVEN KINETIC LYRIC TYPOGRAPHY ENGINE (`drawLyricBanner`)
 * Eliminates repetitive "AI slop black-box" subtitles by evolving typographic craft with the song's plot!
 *
 * Variants:
 *  - 'terminal'  : GodDrinksJava IDE stream — translucent frosted rail, syntax `//`, live cursor `|`, NO chunky box!
 *  - 'editorial' : Open Japanese artbook cinema subtitle — feathered soft scrim, expanding hairline rules + ✦ star bookends!
 *  - 'blueprint' : Architectural CAD bracket callout (`┌ ┐ └ ┘`), live coordinate index & hex-decode sweep!
 *  - 'magazine'  : Kinetic split-ribbon italic serif with chromatic cyan/crimson echo trails & top accent sweep!
 *  - 'decay'     : Signal-drift expanding-tracking typography hovering over a fading 0 Hz carrier flatline!
 *  - 'breach'    : Glitched dual-channel crimson/cyan CRT horizontal-sliced cut strip!
 *  - 'box'       : Classic Swiss editorial stamp (used sparingly for punch contrast, never dominating!)
 */
export function drawLyricBanner(ctx, text, {
  x = 960, y = 96, align = 'center',
  size = 44, color = '#F5F2EB', bg = 'rgba(6, 9, 19, 0.72)', accent = '#3B82F6',
  progress = 1, monoTag = null, alpha = 1, variant = 'auto', t = 0,
} = {}) {
  if (!text || alpha <= 0.005) return;
  const p = easeOutCubic(clamp(progress, 0, 1));

  // Smart story-driven auto-selection when a caller doesn't pass an explicit variant!
  let mode = variant;
  if (mode === 'auto') {
    const tag = String(monoTag || '').toUpperCase();
    if (tag.includes('IGNITION') || tag.includes('ASSEMBLY') || tag.includes('PARAM')) mode = 'terminal';
    else if (tag.includes('GEOMETRY') || tag.includes('FOURIER') || tag.includes('CONVERG')) mode = 'blueprint';
    else if (tag.includes('BOTANICAL') || tag.includes('CHRONO') || tag.includes('GENESIS') || tag.includes('ORRERY')) mode = 'editorial';
    else if (tag.includes('ANTIGRAV') || tag.includes('SHARD') || tag.includes('ISOLAT')) mode = 'decay';
    else if (tag.includes('BREACH') || tag.includes('PANIC')) mode = 'breach';
    else if (tag.includes('BINARY') || tag.includes('RESON') || tag.includes('CLIMAX') || tag.includes('MANIFOLD')) mode = 'magazine';
    else mode = 'editorial';
  }

  ctx.save();
  ctx.globalAlpha *= alpha * smoothstep(0, 0.25, p);

  // ---- MODE 1: 'terminal' (GodDrinksJava IDE Syntax Stream + Blinking Cursor, ZERO chunky box!) ----
  if (mode === 'terminal') {
    ctx.font = `600 ${Math.round(size * 0.84)}px "Cascadia Mono", "Consolas", monospace`;
    const visChars = Math.max(1, Math.ceil(text.length * clamp(p * 1.15, 0, 1)));
    const visText = text.slice(0, visChars);
    const fullW = ctx.measureText(text).width;
    const visW = ctx.measureText(visText).width;
    const startX = align === 'center' ? x - fullW * 0.5 : (align === 'right' ? x - fullW : x);

    // Feathered subtle dark ink scrim (NO hard rectangle edges!)
    const sg = ctx.createLinearGradient(startX - 90, y, startX + fullW + 90, y);
    sg.addColorStop(0, 'rgba(3, 6, 14, 0)');
    sg.addColorStop(0.14, 'rgba(3, 6, 14, 0.70)');
    sg.addColorStop(0.86, 'rgba(3, 6, 14, 0.70)');
    sg.addColorStop(1, 'rgba(3, 6, 14, 0)');
    ctx.fillStyle = sg;
    ctx.fillRect(startX - 90, y - size * 0.62, fullW + 180, size * 1.24);

    // Thin top/bottom IDE rail hairlines + progressive cyan scan underline
    ctx.fillStyle = 'rgba(125, 211, 252, 0.28)';
    ctx.fillRect(startX - 28, y - size * 0.54, fullW + 56, 1);
    ctx.fillStyle = accent;
    ctx.fillRect(startX - 28, y + size * 0.54, (fullW + 56) * p, 2.2);

    ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.fillStyle = accent;
    ctx.fillText('>>', startX - 58, y);
    ctx.fillStyle = color;
    ctx.fillText(visText, startX, y);
    // Crisp blinking terminal cursor right at the typing head
    if (Math.sin(t * 9.0) > -0.35) {
      ctx.fillStyle = accent;
      ctx.fillRect(startX + visW + 6, y - size * 0.34, 10, size * 0.68);
    }
    if (monoTag) {
      ctx.font = '600 13px "Cascadia Mono", monospace';
      ctx.fillStyle = 'rgba(147, 197, 253, 0.78)';
      ctx.fillText(`// ${monoTag}`, startX - 28, y - size * 0.74);
    }
    ctx.restore();
    return;
  }

  // ---- MODE 2: 'editorial' (Open Japanese Artbook Cinema-Scope Letterpress — ✦ Hairlines, ZERO box!) ----
  if (mode === 'editorial') {
    ctx.font = `italic 700 ${size}px "Georgia", "Times New Roman", serif`;
    const tw = ctx.measureText(text).width;
    const halfW = tw * 0.5;
    // Ultra-soft feathered cinema vignette behind serif text
    const eg = ctx.createRadialGradient(x, y, 20, x, y, halfW + 170);
    eg.addColorStop(0, 'rgba(4, 6, 14, 0.72)');
    eg.addColorStop(0.65, 'rgba(4, 6, 14, 0.34)');
    eg.addColorStop(1, 'rgba(4, 6, 14, 0)');
    ctx.fillStyle = eg;
    ctx.fillRect(x - halfW - 190, y - size * 0.95, tw + 380, size * 1.9);

    // Expanding horizontal editorial hairlines + diamond Gemini star bookends!
    const ruleW = 72 * p;
    ctx.strokeStyle = accent; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x - halfW - 24 - ruleW, y); ctx.lineTo(x - halfW - 24, y);
    ctx.moveTo(x + halfW + 24, y); ctx.lineTo(x + halfW + 24 + ruleW, y);
    ctx.stroke();
    drawGeminiStar(ctx, x - halfW - 32 - ruleW, y, 7, { color: accent, glow: 8, alpha: p });
    drawGeminiStar(ctx, x + halfW + 32 + ruleW, y, 7, { color: accent, glow: 8, alpha: p });

    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.85)'; ctx.shadowBlur = 16;
    ctx.fillStyle = color;
    ctx.fillText(text, x, y + (1 - p) * 10);
    ctx.shadowBlur = 0;

    if (monoTag) {
      ctx.font = '700 13px "Cascadia Mono", monospace';
      ctx.fillStyle = accent;
      ctx.fillText(monoTag, x, y - size * 0.76);
    }
    ctx.restore();
    return;
  }

  // ---- MODE 3: 'blueprint' (Architectural CAD Corner Brackets `┌ ┐ └ ┘` + Coordinate Index — ZERO heavy box!) ----
  if (mode === 'blueprint') {
    ctx.font = `700 ${size}px "Georgia", "Times New Roman", serif`;
    const tw = ctx.measureText(text).width;
    const padX = 44, padY = 14;
    const bx = align === 'center' ? x - tw * 0.5 - padX : (align === 'right' ? x - tw - padX : x - padX);
    const by = y - size * 0.5 - padY;
    const bw = tw + padX * 2, bh = size + padY * 2;

    // Translucent smoked blueprint glass wash (NOT opaque black!)
    ctx.fillStyle = 'rgba(6, 14, 34, 0.52)';
    ctx.fillRect(bx, by, bw, bh);

    // 4 Razor CAD Corner Brackets `┌ ┐ └ ┘` + tick reticle!
    const cl = 16;
    ctx.strokeStyle = accent; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(bx, by + cl); ctx.lineTo(bx, by); ctx.lineTo(bx + cl, by);
    ctx.moveTo(bx + bw - cl, by); ctx.lineTo(bx + bw, by); ctx.lineTo(bx + bw, by + cl);
    ctx.moveTo(bx, by + bh - cl); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + cl, by + bh);
    ctx.moveTo(bx + bw - cl, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by + bh - cl);
    ctx.stroke();

    // Subtle faint chromatic cyan outline + crisp ivory text
    ctx.textAlign = align; ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(56, 189, 248, 0.38)';
    ctx.fillText(text, x + 2, y + (1 - p) * 8);
    ctx.fillStyle = color;
    ctx.fillText(text, x, y + (1 - p) * 8);

    if (monoTag) {
      ctx.font = '700 13px "Cascadia Mono", monospace';
      ctx.fillStyle = accent; ctx.textAlign = 'left';
      ctx.fillText(`§ ${monoTag}`, bx + 4, by - 9);
    }
    ctx.restore();
    return;
  }

  // ---- MODE 4: 'magazine' (Kinetic Split-Ribbon Chromatic Echo Typography!) ----
  if (mode === 'magazine') {
    ctx.font = `italic 800 ${Math.round(size * 1.04)}px "Georgia", serif`;
    const tw = ctx.measureText(text).width;
    const bx = x - tw * 0.5 - 38;
    const bw = tw + 76;
    // Skewed subtle translucent obsidian ribbon
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(bx + 14, y - size * 0.62); ctx.lineTo(bx + bw + 14, y - size * 0.62);
    ctx.lineTo(bx + bw - 14, y + size * 0.62); ctx.lineTo(bx - 14, y + size * 0.62);
    ctx.closePath();
    ctx.fillStyle = 'rgba(7, 10, 22, 0.72)'; ctx.fill();
    ctx.strokeStyle = accent; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(bx + 14, y - size * 0.62); ctx.lineTo(bx + bw + 14, y - size * 0.62); ctx.stroke();
    ctx.restore();

    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = accent; ctx.globalAlpha *= 0.45;
    ctx.fillText(text, x + 4, y + 2);
    ctx.globalAlpha = alpha * smoothstep(0, 0.25, p);
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);

    if (monoTag) {
      ctx.font = '700 13px "Cascadia Mono", monospace';
      ctx.fillStyle = accent; ctx.textAlign = 'center';
      ctx.fillText(`// ${monoTag}`, x, y - size * 0.86);
    }
    ctx.restore();
    return;
  }

  // ---- MODE 5: 'decay' (Act 5 Fading Carrier-Drift Typography — Expanding Tracking + 0 Hz Flatline, NO box!) ----
  if (mode === 'decay') {
    ctx.font = `italic 700 ${size}px "Georgia", "Times New Roman", serif`;
    const chars = [...text];
    const spacing = 3.5 + (1 - p) * 14;
    let totalW = 0;
    const ws = chars.map((ch) => { const w = ctx.measureText(ch).width; totalW += w + spacing; return w; });
    if (chars.length > 0) totalW -= spacing;

    const dg = ctx.createRadialGradient(x, y, 16, x, y, totalW * 0.6 + 140);
    dg.addColorStop(0, 'rgba(3, 5, 12, 0.74)');
    dg.addColorStop(1, 'rgba(3, 5, 12, 0)');
    ctx.fillStyle = dg; ctx.fillRect(x - totalW * 0.6 - 140, y - size, totalW * 1.2 + 280, size * 2);

    // Fading horizontal signal-carrier flatline beneath the drifting words
    const fg = ctx.createLinearGradient(x - totalW * 0.55 - 80, y, x + totalW * 0.55 + 80, y);
    fg.addColorStop(0, 'rgba(125, 211, 252, 0)');
    fg.addColorStop(0.5, 'rgba(125, 211, 252, 0.52)');
    fg.addColorStop(1, 'rgba(125, 211, 252, 0)');
    ctx.strokeStyle = fg; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x - totalW * 0.55 - 80, y + size * 0.58);
    ctx.lineTo(x + totalW * 0.55 + 80, y + size * 0.58);
    ctx.stroke();

    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    let curX = x - totalW * 0.5;
    for (let i = 0; i < chars.length; i++) {
      const driftY = Math.sin(i * 1.7 + t * 2.2) * 2.4;
      ctx.fillStyle = color;
      ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 12;
      ctx.fillText(chars[i], curX, y + driftY);
      curX += ws[i] + spacing;
    }
    ctx.shadowBlur = 0;
    if (monoTag) {
      ctx.font = '600 13px "Cascadia Mono", monospace';
      ctx.fillStyle = 'rgba(148, 163, 184, 0.80)'; ctx.textAlign = 'center';
      ctx.fillText(monoTag, x, y - size * 0.72);
    }
    ctx.restore();
    return;
  }

  // ---- MODE 6: 'breach' (Act 6 Glitched Dual-Channel Crimson/Cyan CRT Cut-Strip!) ----
  if (mode === 'breach') {
    ctx.font = `900 ${size}px "Segoe UI", "Georgia", sans-serif`;
    const tw = ctx.measureText(text).width;
    const bx = align === 'center' ? x - tw * 0.5 - 32 : x - 32;
    const bw = tw + 64, bh = size + 24;
    ctx.fillStyle = 'rgba(14, 2, 8, 0.84)';
    ctx.fillRect(bx, y - bh * 0.5, bw, bh);
    ctx.fillStyle = '#FF1A4B'; ctx.fillRect(bx, y - bh * 0.5, bw, 3);
    ctx.fillStyle = '#38BDF8'; ctx.fillRect(bx, y + bh * 0.5 - 3, bw, 3);
    ctx.textAlign = align; ctx.textBaseline = 'middle';
    const jx = Math.sin(t * 38) * 3.5;
    ctx.fillStyle = 'rgba(56, 189, 248, 0.65)'; ctx.fillText(text, x - 3 + jx, y - 1);
    ctx.fillStyle = 'rgba(255, 26, 75, 0.75)'; ctx.fillText(text, x + 3 - jx, y + 1);
    ctx.fillStyle = '#FFF5F7'; ctx.fillText(text, x, y);
    if (monoTag) {
      ctx.font = '700 13px "Cascadia Mono", monospace';
      ctx.fillStyle = '#FF3366'; ctx.textAlign = 'left';
      ctx.fillText(`! ${monoTag}`, bx, y - bh * 0.5 - 10);
    }
    ctx.restore();
    return;
  }

  // ---- MODE 7: 'box' (Classic Swiss Editorial Stamp — kept sparingly for high-impact contrast!) ----
  ctx.font = `700 ${size}px "Georgia", "Times New Roman", serif`;
  const tw = ctx.measureText(text).width;
  const padX = 32;
  const padY = 14;
  const bx = align === 'center' ? x - tw * 0.5 - padX : (align === 'right' ? x - tw - padX : x - padX);
  const by = y - size * 0.5 - padY;
  const bw = tw + padX * 2;
  const bh = size + padY * 2;

  if (bg) {
    ctx.fillStyle = bg;
    ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = accent;
    ctx.fillRect(bx, by, 5, bh);
  }
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + (1 - p) * 14);

  if (monoTag) {
    ctx.font = '600 15px "Cascadia Mono", "Consolas", monospace';
    ctx.fillStyle = accent;
    ctx.textAlign = 'left';
    ctx.fillText(monoTag, bx + 14, by - 14);
  }
  ctx.restore();
}

/**
 * Full-screen kinetic polarity flash / shutter wipe transition between cuts!
 */
export function drawImpactFlash(ctx, intensity, color = '#F5F1E8') {
  if (intensity <= 0.004) return;
  ctx.save();
  ctx.globalAlpha = clamp(intensity, 0, 1);
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1920, 1080);
  ctx.restore();
}

/**
 * Draws a crisp live Orbital Telemetry / Celestial HUD corner strip (Antigravity x Gemini original UI!)
 */
export function drawCelestialHUD(ctx, {
  t = 0, label = 'STAR-ENGINE // ORBITAL', status = 'GRAVITY 0.00 G',
  color = '#F5F2EB', accent = '#3B82F6', alpha = 0.72,
} = {}) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  const mm = String(Math.floor(t / 60)).padStart(2, '0');
  const ss = (t % 60).toFixed(2).padStart(5, '0');

  // Top-left Gemini star + engine tag
  drawGeminiStar(ctx, 48, 42, 12, { color: accent, glow: 8 });
  ctx.fillStyle = color;
  ctx.font = '700 16px "Cascadia Mono", "Consolas", monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 70, 42);

  // Top-right timecode & gravity status
  ctx.textAlign = 'right';
  ctx.fillStyle = accent;
  ctx.fillText(`${status}  ·  ${mm}:${ss}`, 1872, 42);

  // Thin editorial hairline rules at corners
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha * 0.25;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(36, 62); ctx.lineTo(340, 62);
  ctx.moveTo(1580, 62); ctx.lineTo(1884, 62);
  ctx.stroke();
  ctx.restore();
}
