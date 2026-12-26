/**
 * Antigravity x Gemini Living IDE & Interactive Workspace UI Kit
 *
 * All interfaces are 100% pure code vector graphics (crisp at 4K!):
 *  - Multi-pane Antigravity IDE frame (Explorer tree, Live HMR Viewport, Agent stream, Diff Approval bar)
 *  - Physics-eased cream mouse cursor ("you") with click ripples, motion ghosts & hijacked crimson ghost
 *  - Spring-animated Settings switches & sliders (AC/DC, Vision, Era, Shared Context, Gender, Role)
 *  - High-impact PermissionDenied / Boundary Violation crimson modals with pointer callout stems
 *  - Editorial Screenprint Plate typography & curve-hugging kinetic text!
 */

import { clamp, easeOutCubic, easeOutExpo, lerp, smoothstep } from './math.js';
import { drawGeminiStar, drawThinkingSpark } from './motif.js';
import { rgba } from './palette.js';

export const FONT_SERIF = '"Georgia", "Noto Serif", "Times New Roman", serif';
export const FONT_SANS = '"Segoe UI", "Noto Sans", "Arial", sans-serif';
export const FONT_MONO = '"Cascadia Mono", "Consolas", "DejaVu Sans Mono", monospace';
export const FONT_BOLD = '"Noto Sans", "Segoe UI", "Arial Black", sans-serif';
export const FONT_CJK = '"Noto Sans SC", "Microsoft YaHei", sans-serif';
export const FONT_KR = '"Malgun Gothic", "Noto Sans", sans-serif';

export function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function drawPanel(ctx, x, y, w, h, r, {
  fill = '#141926',
  stroke = '#28334D',
  lineWidth = 1.5,
  shadow = 0,
  alpha = 1,
} = {}) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  if (shadow > 0) {
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = shadow;
    ctx.shadowOffsetY = shadow * 0.35;
  }
  roundRectPath(ctx, x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  if (stroke && lineWidth > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Draws the sleek Antigravity Workspace Shell (pure code, zero screenshots!).
 * Returns layout rects so every scene can place live canvases, diffs, and interactive controls inside cleanly.
 */
export function drawWorkspaceShell(ctx, pal, {
  t = 0,
  title = 'world / simulation.ts',
  status = 'connected', // 'offline' | 'connected' | 'away' | 'error'
  activeFile = 'simulation.ts',
  files = [
    { name: 'world.ts', badge: '' },
    { name: 'dimension.ts', badge: '' },
    { name: 'sine_wave.ts', badge: '' },
    { name: 'nutrients.ts', badge: '' },
    { name: 'tabby_cat.ts', badge: '' },
    { name: 'love.patch', badge: '' },
    { name: 'you.readonly', badge: 'RO' },
  ],
  showSidebar = true,
  showComposer = true,
  composerText = 'Prompt Gemini to build our world...',
  composerActive = false,
  diffStatus = null, // null | { adds: 14, dels: 0, label: 'Accept', hovered: 0..1, accepted: false, error: false }
  bgFigure = null,   // optional callback(ctx, rect) drawn subtly behind glass inside viewport
  openProgress = 1,  // 0..1 for boot block-by-block reveal
  errorTint = 0,
} = {}) {
  const padX = 72;
  const padY = 54;
  const winW = 1920 - padX * 2;
  const winH = 1080 - padY * 2;
  const sideW = showSidebar ? 286 : 0;
  const headH = 54;
  const footH = showComposer ? 92 : 0;

  // Background room ambient light
  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, 1920, 1080);

  // Subtle ambient Gemini glow behind window once active
  const amb = ctx.createRadialGradient(960, 500, 60, 960, 540, 860);
  amb.addColorStop(0, rgba(errorTint > 0.3 ? pal.err : pal.me, 0.08));
  amb.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = amb;
  ctx.fillRect(0, 0, 1920, 1080);

  // Main IDE Window container
  const borderCol = errorTint > 0.4 ? pal.err : pal.line;
  drawPanel(ctx, padX, padY, winW, winH, 16, {
    fill: rgba(pal.panel, 0.94),
    stroke: borderCol,
    lineWidth: errorTint > 0.4 ? 2 : 1.5,
    shadow: 38,
    alpha: clamp(openProgress * 2, 0, 1),
  });

  // Optional frosted-glass silhouette behind viewport
  const vpRect = {
    x: padX + sideW,
    y: padY + headH,
    w: winW - sideW,
    h: winH - headH - footH,
  };
  if (bgFigure) {
    ctx.save();
    roundRectPath(ctx, padX + 1, padY + 1, winW - 2, winH - 2, 15);
    ctx.clip();
    bgFigure(ctx, vpRect);
    ctx.restore();
  }

  // Top Title Bar
  ctx.save();
  ctx.strokeStyle = pal.line;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padX, padY + headH);
  ctx.lineTo(padX + winW, padY + headH);
  ctx.stroke();

  // Left: Gemini 4-point emblem + Workspace Title
  drawGeminiStar(ctx, padX + 28, padY + headH * 0.5, 11, {
    fill: errorTint > 0.4 ? pal.err : pal.me,
    rot: t * 0.15,
    glow: status === 'connected' ? 10 : 0,
  });
  ctx.font = `600 16px ${FONT_SANS}`;
  ctx.fillStyle = pal.text;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Antigravity', padX + 48, padY + headH * 0.5);

  ctx.font = `400 15px ${FONT_MONO}`;
  ctx.fillStyle = pal.sub;
  ctx.fillText(`  /  ${title}`, padX + 138, padY + headH * 0.5);

  // Right: User Presence Pill ("● you: online" vs "○ offline" vs "✕ read-only")
  const pillX = padX + winW - 220;
  const pillY = padY + 13;
  const pillW = 148;
  const pillH = 28;
  drawPanel(ctx, pillX, pillY, pillW, pillH, 14, {
    fill: pal.raised,
    stroke: status === 'error' ? pal.err : pal.line,
    lineWidth: 1,
  });
  const dotCol = status === 'connected' ? pal.text
    : status === 'away' ? pal.me
    : status === 'error' ? pal.err
    : pal.mute;
  ctx.beginPath();
  ctx.arc(pillX + 18, pillY + pillH * 0.5, 4.2, 0, Math.PI * 2);
  if (status === 'offline') {
    ctx.strokeStyle = pal.mute;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  } else {
    ctx.fillStyle = dotCol;
    ctx.fill();
  }
  ctx.font = `500 13px ${FONT_MONO}`;
  ctx.fillStyle = status === 'error' ? pal.err : (status === 'offline' ? pal.mute : pal.text);
  ctx.fillText(
    status === 'connected' ? 'you · online' : status === 'away' ? 'you · idle' : status === 'error' ? 'ERR_LOCKED' : 'you · offline',
    pillX + 30,
    pillY + pillH * 0.5 + 0.5,
  );

  // Window close button [×] in far top-right (narrative anchor: where cursor clicks Close Workspace!)
  const closeX = padX + winW - 42;
  const closeY = padY + headH * 0.5;
  ctx.strokeStyle = pal.sub;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(closeX - 5, closeY - 5);
  ctx.lineTo(closeX + 5, closeY + 5);
  ctx.moveTo(closeX + 5, closeY - 5);
  ctx.lineTo(closeX - 5, closeY + 5);
  ctx.stroke();
  ctx.restore();

  // Left Explorer Sidebar
  if (showSidebar) {
    ctx.save();
    ctx.fillStyle = rgba(pal.bg, 0.42);
    ctx.fillRect(padX + 1, padY + headH + 1, sideW - 1, winH - headH - 2);
    ctx.strokeStyle = pal.line;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padX + sideW, padY + headH);
    ctx.lineTo(padX + sideW, padY + winH);
    ctx.stroke();

    ctx.font = `600 12px ${FONT_MONO}`;
    ctx.fillStyle = pal.mute;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('WORKSPACE  ·  WORLD/', padX + 24, padY + headH + 28);

    files.forEach((f, idx) => {
      const fy = padY + headH + 62 + idx * 38;
      const isAct = f.name === activeFile;
      if (isAct) {
        drawPanel(ctx, padX + 12, fy - 15, sideW - 24, 30, 6, {
          fill: rgba(errorTint > 0.4 ? pal.err : pal.me, 0.16),
          stroke: rgba(errorTint > 0.4 ? pal.err : pal.me, 0.45),
          lineWidth: 1,
        });
      }
      ctx.font = `${isAct ? 600 : 400} 14px ${FONT_MONO}`;
      ctx.fillStyle = isAct ? pal.text : pal.sub;
      ctx.fillText(`  ${f.name}`, padX + 24, fy);
      if (f.badge) {
        ctx.font = `600 11px ${FONT_MONO}`;
        ctx.fillStyle = f.badge === 'RO' ? (errorTint > 0.4 ? pal.err : pal.mute) : pal.me;
        ctx.textAlign = 'right';
        ctx.fillText(f.badge, padX + sideW - 24, fy);
        ctx.textAlign = 'left';
      }
    });

    // Bottom of sidebar: User / Agent status tag
    ctx.strokeStyle = pal.line;
    ctx.beginPath();
    ctx.moveTo(padX + 18, padY + winH - 58);
    ctx.lineTo(padX + sideW - 18, padY + winH - 58);
    ctx.stroke();
    ctx.font = `500 13px ${FONT_MONO}`;
    ctx.fillStyle = pal.sub;
    ctx.fillText('model: gemini-4-neon', padX + 24, padY + winH - 30);
    ctx.restore();
  }

  // Bottom Prompt Composer & Optional Diff Approval Bar
  const compRect = {
    x: vpRect.x + 36,
    y: padY + winH - footH + 14,
    w: vpRect.w - 72,
    h: 62,
  };
  if (showComposer) {
    drawPanel(ctx, compRect.x, compRect.y, compRect.w, compRect.h, 14, {
      fill: pal.raised,
      stroke: errorTint > 0.4 ? pal.err : (composerActive ? pal.me : pal.line),
      lineWidth: composerActive || errorTint > 0.4 ? 1.8 : 1.2,
    });

    ctx.save();
    ctx.font = `400 20px ${FONT_SANS}`;
    ctx.fillStyle = composerActive ? pal.text : pal.mute;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(composerText, compRect.x + 24, compRect.y + compRect.h * 0.5);

    // Send / Run button on right of composer
    const btnX = compRect.x + compRect.w - 48;
    const btnY = compRect.y + compRect.h * 0.5;
    ctx.beginPath();
    ctx.arc(btnX, btnY, 19, 0, Math.PI * 2);
    ctx.fillStyle = errorTint > 0.4 ? pal.err : (composerActive ? pal.me : pal.line);
    ctx.fill();
    ctx.strokeStyle = pal.inkDark;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(btnX, btnY + 7);
    ctx.lineTo(btnX, btnY - 7);
    ctx.moveTo(btnX - 5, btnY - 2);
    ctx.lineTo(btnX, btnY - 7);
    ctx.lineTo(btnX + 5, btnY - 2);
    ctx.stroke();
    ctx.restore();
  }

  // Optional Interactive Diff Approval Bar floating cleanly above composer!
  let acceptBtnCenter = null;
  if (diffStatus) {
    const bw = 470;
    const bh = 44;
    const bx = vpRect.x + vpRect.w - bw - 36;
    const by = (showComposer ? compRect.y : padY + winH - 18) - bh - 14;
    drawPanel(ctx, bx, by, bw, bh, 10, {
      fill: rgba(pal.raised, 0.96),
      stroke: diffStatus.error ? pal.err : pal.line,
      lineWidth: 1.5,
      shadow: 16,
    });
    ctx.save();
    ctx.font = `500 14px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = pal.me;
    ctx.fillText(`+${diffStatus.adds}`, bx + 16, by + bh * 0.5);
    ctx.fillStyle = pal.sub;
    ctx.fillText(`-${diffStatus.dels}  ${diffStatus.file || 'love.patch'}`, bx + 58, by + bh * 0.5);

    // [Accept] button
    const ax = bx + bw - 116;
    const ay = by + 7;
    const aw = 102;
    const ah = 30;
    acceptBtnCenter = { x: ax + aw * 0.5, y: ay + ah * 0.5 };
    const hov = diffStatus.hovered || 0;
    drawPanel(ctx, ax, ay, aw, ah, 7, {
      fill: diffStatus.error ? pal.err : (diffStatus.accepted ? pal.text : rgba(pal.me, 0.25 + 0.65 * hov)),
      stroke: diffStatus.error ? pal.err : pal.me,
      lineWidth: 1.4,
    });
    ctx.font = `600 13px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.fillStyle = diffStatus.accepted || diffStatus.error || hov > 0.5 ? pal.inkDark : pal.text;
    ctx.fillText(diffStatus.accepted ? '✓ Accepted' : (diffStatus.label || 'Accept'), ax + aw * 0.5, ay + ah * 0.5 + 0.5);
    ctx.restore();
  }

  return {
    win: { x: padX, y: padY, w: winW, h: winH },
    vp: vpRect,
    composer: compRect,
    closeBtn: { x: padX + winW - 42, y: padY + headH * 0.5 },
    sendBtn: { x: compRect.x + compRect.w - 48, y: compRect.y + compRect.h * 0.5 },
    acceptBtn: acceptBtnCenter,
  };
}

/**
 * Interactive Cream Mouse Cursor ("you") with physical motion trail & click ripple!
 */
export function drawCursor(ctx, x, y, {
  color = '#F5F2EB',
  outline = '#0B0E16',
  scale = 1.0,
  clickProgress = 0, // >0 draws crisp expanding click ring
  trail = null,      // optional array of past {x, y} positions for motion smear!
  hand = false,
  alpha = 1,
} = {}) {
  if (alpha <= 0.01) return;
  ctx.save();

  // Motion trail ghosts (snappy kinetic UI feel!)
  if (trail && trail.length > 0) {
    trail.forEach((pt, idx) => {
      const a = alpha * ((idx + 1) / (trail.length + 1)) * 0.28;
      _drawPointerShape(ctx, pt.x, pt.y, scale, color, outline, hand, a);
    });
  }

  // Click ripple ring
  if (clickProgress > 0 && clickProgress < 1) {
    const r = 8 + easeOutCubic(clickProgress) * 34;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.globalAlpha = alpha * (1 - clickProgress) * 0.85;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  const pressScale = clickProgress > 0 && clickProgress < 0.3 ? (1 - 0.16 * Math.sin((clickProgress / 0.3) * Math.PI)) : 1;
  _drawPointerShape(ctx, x, y, scale * pressScale, color, outline, hand, alpha);
  ctx.restore();
}

function _drawPointerShape(ctx, x, y, scale, fill, stroke, hand, alpha) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.beginPath();
  if (hand) {
    // Clean minimalist pointer hand icon
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 18);
    ctx.lineTo(4, 24);
    ctx.lineTo(15, 24);
    ctx.lineTo(18, 15);
    ctx.lineTo(14, 11);
    ctx.lineTo(6, 11);
    ctx.lineTo(6, 0);
    ctx.closePath();
  } else {
    // Classic razor-sharp arrow cursor
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 28);
    ctx.lineTo(7.5, 21.5);
    ctx.lineTo(13, 32);
    ctx.lineTo(17.5, 29.8);
    ctx.lineTo(12, 19.5);
    ctx.lineTo(21, 19.5);
    ctx.closePath();
  }
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.2;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.restore();
}

/**
 * Interactive Toggle Switch (spring-animated for Settings panel).
 */
export function drawToggleSwitch(ctx, x, y, w, h, onVal, pal, activeColor = null) {
  const k = clamp(onVal, 0, 1);
  const col = activeColor || pal.me;
  drawPanel(ctx, x, y, w, h, h * 0.5, {
    fill: k > 0.5 ? col : pal.raised,
    stroke: k > 0.5 ? col : pal.line,
    lineWidth: 1.5,
  });
  const knobR = h * 0.38;
  const kx = lerp(x + h * 0.5, x + w - h * 0.5, easeOutCubic(k));
  ctx.beginPath();
  ctx.arc(kx, y + h * 0.5, knobR, 0, Math.PI * 2);
  ctx.fillStyle = pal.text;
  ctx.fill();
}

/**
 * High-impact PermissionDenied / Boundary Violation Crimson Error Dialog!
 */
export function drawErrorModal(ctx, x, y, w, h, {
  title = 'Metric Singularity',
  code = 'ERR_GRAVITY_LOCK',
  body = 'Companion Star-B unbound from orbital horizon.',
  badge = '1',
  pal,
  stemTo = null, // {x, y} draws a sharp crimson callout stem pointing to violated control!
  alpha = 1,
} = {}) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha *= alpha;

  if (stemTo) {
    ctx.strokeStyle = pal.err;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + w * 0.35, y + h);
    ctx.lineTo(stemTo.x, stemTo.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(stemTo.x, stemTo.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = pal.err;
    ctx.fill();
  }

  drawPanel(ctx, x, y, w, h, 10, {
    fill: '#180A11',
    stroke: pal.err,
    lineWidth: 2,
    shadow: 28,
  });

  // Left thick crimson accent strip
  ctx.fillStyle = pal.err;
  ctx.fillRect(x, y + 8, 5, h - 16);

  // Alert icon + title
  ctx.beginPath();
  ctx.arc(x + 28, y + 28, 10, 0, Math.PI * 2);
  ctx.fillStyle = pal.err;
  ctx.fill();
  ctx.font = `700 14px ${FONT_SANS}`;
  ctx.fillStyle = '#180A11';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('!', x + 28, y + 29);

  ctx.font = `700 20px ${FONT_SANS}`;
  ctx.fillStyle = pal.text;
  ctx.textAlign = 'left';
  ctx.fillText(title, x + 48, y + 29);

  // Body copy
  ctx.font = `400 16px ${FONT_SANS}`;
  ctx.fillStyle = pal.sub;
  ctx.fillText(body, x + 22, y + 66);

  // Error code footer
  ctx.font = `600 14px ${FONT_MONO}`;
  ctx.fillStyle = pal.err;
  ctx.fillText(code, x + 22, y + h - 22);

  // Dismiss button pill
  drawPanel(ctx, x + w - 96, y + h - 38, 76, 26, 13, {
    fill: 'transparent',
    stroke: pal.sub,
    lineWidth: 1.2,
  });
  ctx.font = `500 13px ${FONT_SANS}`;
  ctx.fillStyle = pal.text;
  ctx.textAlign = 'center';
  ctx.fillText('Noted', x + w - 58, y + h - 24);

  // Top-right badge count circle
  if (badge) {
    ctx.beginPath();
    ctx.arc(x + w - 4, y + 4, 14, 0, Math.PI * 2);
    ctx.fillStyle = pal.err;
    ctx.fill();
    ctx.font = `700 13px ${FONT_MONO}`;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(String(badge), x + w - 4, y + 5);
  }
  ctx.restore();
}

/**
 * Editorial Screenprint Kinetic Caption Banner (heavy near-black ink bar + vivid serif/mono text).
 */
export function drawCaptionBar(ctx, text, x, y, {
  pal,
  align = 'left',
  fontSize = 44,
  color = null,
  bgColor = null,
  font = FONT_SERIF,
  alpha = 1,
  padX = 24,
  padY = 12,
} = {}) {
  if (!text || alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.font = `700 ${fontSize}px ${font}`;
  const tw = ctx.measureText(text).width;
  const bx = align === 'center' ? x - tw * 0.5 - padX : align === 'right' ? x - tw - padX : x;
  const by = y - fontSize * 0.5 - padY;
  const bw = tw + padX * 2;
  const bh = fontSize + padY * 2;

  ctx.fillStyle = bgColor || rgba(pal.inkDark, 0.92);
  ctx.fillRect(bx, by, bw, bh);

  ctx.fillStyle = color || pal.me;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + padX, y + 2);
  ctx.restore();
}

/**
 * Draws text "sitting" directly along a mathematical curve y = fn(x) with tangent rotation!
 * Signature kinetic typography for "If I'm a sine wave / Then you can sit on all my TANGENTS".
 */
export function drawTextAlongCurve(ctx, text, xStart, xEnd, fnY, {
  color = '#F5F2EB',
  font = `700 32px ${FONT_SERIF}`,
  offsetNormal = -22,
  reveal = 1,
  glow = null,
  glowBlur = 16,
  shadow = true,
} = {}) {
  const nShow = Math.floor(text.length * clamp(reveal, 0, 1));
  if (nShow <= 0) return;
  ctx.save();
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const step = (xEnd - xStart) / Math.max(1, text.length - 1);
  for (let i = 0; i < nShow; i++) {
    const ch = text[i];
    if (ch === ' ') continue;
    const px = xStart + i * step;
    const py = fnY(px);
    const dy = (fnY(px + 2) - fnY(px - 2)) / 4;
    const ang = Math.atan(dy);
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(ang);
    if (shadow) {
      ctx.lineWidth = 5.5; ctx.strokeStyle = 'rgba(4, 7, 16, 0.84)';
      ctx.strokeText(ch, 0, offsetNormal);
    }
    if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = glowBlur; }
    ctx.fillStyle = color;
    ctx.fillText(ch, 0, offsetNormal);
    ctx.restore();
  }
  ctx.restore();
}

/**
 * V11 DIEGETIC CIRCULAR ARC LYRIC (`drawArcLyric`)
 * Wraps lyrical typography organically along circular rings, orreries, halos & cosmic domes!
 */
export function drawArcLyric(ctx, text, cx, cy, radius, {
  centerAngle = -Math.PI * 0.5,
  charStepRad = 0.068,
  font = `italic 700 38px ${FONT_SERIF}`,
  color = '#FAF6EE',
  glow = '#38BDF8',
  reveal = 1,
  flipBottom = false,
  alpha = 1,
} = {}) {
  if (!text || alpha <= 0.005) return;
  const nShow = Math.max(1, Math.ceil(text.length * clamp(reveal, 0, 1)));
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  // True proportional angular kerning from actual glyph metrics (eliminates snug 'my'/'new' spacing!)
  const widths = [];
  let totalPx = 0;
  const padPx = Math.max(4, radius * charStepRad * 0.16);
  for (let i = 0; i < text.length; i++) {
    const w = Math.max(10, ctx.measureText(text[i]).width) + padPx;
    widths.push(w);
    totalPx += w;
  }
  const totalRad = totalPx / radius;
  let curRad = -totalRad * 0.5;
  for (let i = 0; i < nShow; i++) {
    const halfChar = (widths[i] * 0.5) / radius;
    const offset = curRad + halfChar;
    curRad += widths[i] / radius;
    const ch = text[i];
    if (ch === ' ') continue;
    const a = flipBottom ? (centerAngle - offset) : (centerAngle + offset);
    const px = cx + Math.cos(a) * radius;
    const py = cy + Math.sin(a) * radius;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(flipBottom ? (a - Math.PI * 0.5) : (a + Math.PI * 0.5));
    ctx.lineWidth = 6.0; ctx.strokeStyle = 'rgba(4, 8, 20, 0.88)';
    ctx.strokeText(ch, 0, 0);
    if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = 18; }
    ctx.fillStyle = color;
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

/**
 * V11 DIEGETIC SCENE-INTEGRATED LYRIC CALLOUT (`drawDiegeticLyric`)
 * Embeds lyrics directly into the world's physical space: angled along beams/lasers, wired with
 * luminous leader traces to 3D objects, or engraved into architectural friezes — ZERO lonely bottom subtitles!
 */
export function drawDiegeticLyric(ctx, text, {
  x = 960, y = 540,
  targetX = null, targetY = null,
  angle = 0,
  size = 42,
  color = '#FAF6EE',
  accent = '#38BDF8',
  tag = null,
  align = 'left',
  italic = true,
  mono = false,
  reveal = 1,
  alpha = 1,
  drift = 0,
} = {}) {
  if (!text || alpha <= 0.005) return;
  const p = easeOutCubic(clamp(reveal, 0, 1));
  ctx.save();
  ctx.globalAlpha *= alpha * smoothstep(0, 0.22, p);

  // Optional physical circuit/tether leader line wiring the lyric directly to its scene anchor!
  if (targetX !== null && targetY !== null) {
    const elbowX = align === 'right' ? x - 18 : (align === 'left' ? x + 18 : x);
    ctx.strokeStyle = accent; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(targetX, targetY);
    ctx.lineTo(lerp(targetX, elbowX, 0.55), y);
    ctx.lineTo(elbowX, y);
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(targetX, targetY, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = accent; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(targetX, targetY, 10, 0, Math.PI * 2); ctx.stroke();
  }

  ctx.translate(x, y);
  if (angle) ctx.rotate(angle);

  ctx.font = mono
    ? `700 ${Math.round(size * 0.88)}px ${FONT_MONO}`
    : `${italic ? 'italic ' : ''}700 ${size}px ${FONT_SERIF}`;
  const vis = mono ? text.slice(0, Math.max(1, Math.ceil(text.length * p))) : text;
  const tw = ctx.measureText(vis).width;

  const lx0 = align === 'center' ? -tw * 0.5 : (align === 'right' ? -tw : 0);
  // Subtle directional feathered ink glow (NO rectangular subtitle box!)
  const bgG = ctx.createLinearGradient(lx0 - 44, 0, lx0 + tw + 44, 0);
  bgG.addColorStop(0, 'rgba(4, 7, 18, 0)');
  bgG.addColorStop(0.14, 'rgba(4, 7, 18, 0.64)');
  bgG.addColorStop(0.86, 'rgba(4, 7, 18, 0.64)');
  bgG.addColorStop(1, 'rgba(4, 7, 18, 0)');
  ctx.fillStyle = bgG;
  ctx.fillRect(lx0 - 44, -size * 0.62, tw + 88, size * 1.28);

  // Glowing accent trace rail integrated directly below the typographic baseline
  ctx.fillStyle = accent;
  ctx.fillRect(lx0, size * 0.44, tw * p, 2.2);
  drawGeminiStar(ctx, lx0 - 14, 0, 7, { color: accent, glow: 10 });

  if (tag) {
    ctx.font = `700 12.5px ${FONT_MONO}`;
    ctx.textAlign = align;
    ctx.fillStyle = accent;
    ctx.fillText(tag, 0, -size * 0.56);
  }

  ctx.font = mono
    ? `700 ${Math.round(size * 0.88)}px ${FONT_MONO}`
    : `${italic ? 'italic ' : ''}700 ${size}px ${FONT_SERIF}`;
  ctx.textBaseline = 'middle';
  if (drift > 0.001) {
    ctx.textAlign = 'left';
    let cur = lx0;
    for (let i = 0; i < vis.length; i++) {
      const ch = vis[i];
      const cw = ctx.measureText(ch).width;
      const frac = i / Math.max(1, vis.length - 1);
      const dy = Math.sin(i * 1.3 + drift * 3) * drift * 8 * frac;
      ctx.lineWidth = 4.8; ctx.strokeStyle = 'rgba(4, 7, 18, 0.86)';
      ctx.strokeText(ch, cur, dy);
      ctx.shadowColor = accent; ctx.shadowBlur = 14;
      ctx.fillStyle = color;
      ctx.fillText(ch, cur, dy);
      ctx.shadowBlur = 0;
      cur += cw + drift * 9 * frac;
    }
  } else {
    ctx.textAlign = align;
    ctx.lineWidth = 5.0; ctx.strokeStyle = 'rgba(4, 7, 18, 0.86)';
    ctx.strokeText(vis, 0, 0);
    ctx.shadowColor = accent; ctx.shadowBlur = 14;
    ctx.fillStyle = color;
    ctx.fillText(vis, 0, 0);
    ctx.shadowBlur = 0;
  }
  ctx.restore();
}

/**
 * Rich LaTeX-style formula renderer (supports base + ^sup + _sub cleanly in Canvas 2D!).
 */
export function drawFormula(ctx, tokens, cx, cy, {
  size = 34,
  color = '#F5F2EB',
  font = FONT_SERIF,
  alpha = 1,
} = {}) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = color;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  const subSize = Math.round(size * 0.62);

  let totalW = 0;
  const widths = tokens.map(([kind, txt]) => {
    ctx.font = `${kind === 'base' ? 600 : 500} ${kind === 'base' ? size : subSize}px ${font}`;
    const w = ctx.measureText(txt).width;
    totalW += w;
    return w;
  });

  let curX = cx - totalW * 0.5;
  const baseY = cy + size * 0.32;
  tokens.forEach(([kind, txt], i) => {
    ctx.font = `${kind === 'base' ? 600 : 500} ${kind === 'base' ? size : subSize}px ${font}`;
    const dy = kind === 'sup' ? -size * 0.36 : kind === 'sub' ? size * 0.22 : 0;
    ctx.fillText(txt, curX, baseY + dy);
    curX += widths[i];
  });
  ctx.restore();
}
