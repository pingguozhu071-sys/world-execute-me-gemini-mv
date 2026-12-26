/**
 * 100% Pure-Code Official Gemini 4-Point Concave Sparkle Motif (✦),
 * Editorial Print Registration Marks, Crosshairs & Geometric Framing.
 */

/**
 * Draws the unmistakable official Gemini 4-pointed concave star (astroid-bezier sparkle).
 * Supports filled, stroked, dual-layer registration, and animated petal breathing.
 */
export function pathGeminiStar(ctx, cx, cy, rx, ry = rx, rot = 0, pinch = 0.22) {
  ctx.save();
  ctx.translate(cx, cy);
  if (rot) ctx.rotate(rot);
  ctx.beginPath();
  // Smooth inward-curved 4-point star using cubic Beziers anchored at the 4 sharp apexes
  const kx = rx * pinch;
  const ky = ry * pinch;
  ctx.moveTo(0, -ry);
  ctx.bezierCurveTo(kx * 0.35, -ky, kx, -ky * 0.35, rx, 0);
  ctx.bezierCurveTo(kx, ky * 0.35, kx * 0.35, ky, 0, ry);
  ctx.bezierCurveTo(-kx * 0.35, ky, -kx, ky * 0.35, -rx, 0);
  ctx.bezierCurveTo(-kx, -ky * 0.35, -kx * 0.35, -ky, 0, -ry);
  ctx.closePath();
  ctx.restore();
}

export function drawGeminiStar(ctx, cx, cy, r, {
  fill = null,
  color = null,
  stroke = null,
  strokeColor = null,
  lineWidth = 2,
  rot = 0,
  pinch = 0.22,
  glow = 0,
  glowColor = null,
  ratio = 1.0,
  alpha = 1,
} = {}) {
  const actualFill = fill ?? color ?? '#3B82F6';
  const actualStroke = stroke ?? strokeColor ?? null;
  if (alpha <= 0.002) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  if (glow > 0) {
    ctx.shadowColor = glowColor || actualFill;
    ctx.shadowBlur = glow;
  }
  pathGeminiStar(ctx, cx, cy, r, r * ratio, rot, pinch);
  if (actualFill) {
    ctx.fillStyle = actualFill;
    ctx.fill();
  }
  if (actualStroke) {
    ctx.strokeStyle = actualStroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Animated Gemini "Thinking" Orbital Star Spinner (for Antigravity Agent panels).
 */
export function drawThinkingSpark(ctx, cx, cy, r, t, color, subColor = '#F5F2EB') {
  const pulse = 1 + 0.12 * Math.sin(t * 5.2);
  const rot = t * 0.85;
  // Subtle outer orbital arc
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.45, rot * 1.8, rot * 1.8 + Math.PI * 1.35);
  ctx.stroke();
  ctx.restore();

  // Primary Gemini 4-point star + smaller orbiting companion star
  drawGeminiStar(ctx, cx, cy, r * pulse, { fill: color, rot: Math.sin(t * 1.8) * 0.14, pinch: 0.20, glow: r * 0.55 });
  const satA = t * 2.4;
  drawGeminiStar(
    ctx,
    cx + Math.cos(satA) * r * 1.05,
    cy + Math.sin(satA) * r * 1.05,
    r * 0.34,
    { fill: subColor, rot: -satA, pinch: 0.22 },
  );
}

/**
 * Screenprint / Editorial Crop & Registration Marks (authentic Risograph plate feel!)
 */
export function drawRegistrationMarks(ctx, w, h, color, alpha = 0.45) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = 1.25;
  const m = 26;
  const len = 18;
  // Four corner crop brackets
  const corners = [
    [m, m, 1, 1],
    [w - m, m, -1, 1],
    [m, h - m, 1, -1],
    [w - m, h - m, -1, -1],
  ];
  for (const [x, y, sx, sy] of corners) {
    ctx.beginPath();
    ctx.moveTo(x, y + sy * len);
    ctx.lineTo(x, y);
    ctx.lineTo(x + sx * len, y);
    ctx.stroke();
  }
  // Bottom-center & side print crosshairs
  const targets = [
    [w * 0.5, h - 22],
    [w * 0.5, 22],
  ];
  for (const [tx, ty] of targets) {
    ctx.beginPath();
    ctx.arc(tx, ty, 6.5, 0, Math.PI * 2);
    ctx.moveTo(tx - 11, ty);
    ctx.lineTo(tx + 11, ty);
    ctx.moveTo(tx, ty - 11);
    ctx.lineTo(tx, ty + 11);
    ctx.stroke();
  }
  ctx.restore();
}

export const drawRegMarks = drawRegistrationMarks;
