/**
 * Deterministic Math, Easing, 130 BPM Beat Grid & Algebraic Curve Utilities.
 * Zero Math.random() anywhere — every frame t is a 100% reproducible pure function!
 */

export const BPM = 130.0;
export const BEAT_SEC = 60.0 / BPM; // 0.461538s
export const BEAT0 = 0.344;

export const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const invLerp = (a, b, x) => (b === a ? 0 : clamp((x - a) / (b - a)));
export const smoothstep = (a, b, x) => {
  const t = invLerp(a, b, x);
  return t * t * (3 - 2 * t);
};

// Crisp editorial easing curves (Motion Graphics feel — snappy attack, silky settle!)
export const easeOutCubic = (x) => {
  const t = clamp(x);
  return 1 - (1 - t) ** 3;
};
export const easeOutExpo = (x) => {
  const t = clamp(x);
  return t >= 1 ? 1 : 1 - 2 ** (-10 * t);
};
export const easeInOutCubic = (x) => {
  const t = clamp(x);
  return t < 0.5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2;
};
export const easeInOutQuart = (x) => {
  const t = clamp(x);
  return t < 0.5 ? 8 * t ** 4 : 1 - ((-2 * t + 2) ** 4) / 2;
};
export const easeOutBack = (x, s = 1.45) => {
  const t = clamp(x) - 1;
  return 1 + (s + 1) * t ** 3 + s * t ** 2;
};

// Deterministic hash [0, 1)
export function hash1(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}
export function hash2(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// Beat helpers anchored to song time
export const beatAt = (t) => (t - BEAT0) / BEAT_SEC;
export const barAt = (t) => beatAt(t) / 4.0;
export const beatFrac = (t) => {
  const b = beatAt(t);
  return b - Math.floor(b);
};
export const beatPhase = beatFrac;
export const beatImpulse = (t, decay = 7.0) => Math.exp(-beatFrac(t) * decay);

// Anime stepped-frame look (e.g. 12 fps dramatic hold)
export const dropFrames = (t, fps = 12) => Math.floor(t * fps) / fps;

export function heartPoint(a, scale = 1) {
  const sx = 16 * Math.pow(Math.sin(a), 3);
  const sy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
  return { x: (sx / 16) * scale, y: (sy / 16) * scale };
}

/**
 * Classic Parametric Heart Curve closely matching (x^2 + y^2 - 1)^3 - x^2 y^3 = 0
 * Returns array of {x, y} centered around (cx, cy) with scale R.
 */
export function sampleHeartCurve(cx, cy, scale, count = 180) {
  const pts = [];
  for (let i = 0; i <= count; i++) {
    const a = (i / count) * Math.PI * 2;
    const sx = 16 * Math.pow(Math.sin(a), 3);
    const sy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
    pts.push({
      x: cx + (sx / 16) * scale,
      y: cy + (sy / 16) * scale,
    });
  }
  return pts;
}

/**
 * Exact implicit heart curve evaluation for grid/contour scanning:
 * F(x, y) = (x^2 + y^2 - 1)^3 - x^2 * y^3
 */
export function implicitHeartF(nx, ny) {
  const r2 = nx * nx + ny * ny - 1;
  return r2 * r2 * r2 - nx * nx * ny * ny * ny;
}
