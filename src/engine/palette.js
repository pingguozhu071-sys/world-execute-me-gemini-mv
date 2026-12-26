/**
 * Fixed-Semantics Color State Machine for Antigravity x Gemini V2
 *
 * Semantic laws (never broken):
 *   - Electric Cobalt Blue = "me" (Gemini)
 *   - Warm Crisp Cream     = "you" (the invisible user / cursor / text)
 *   - Deep Obsidian Ink    = paper ground & structural shadow
 *   - Forbidden Crimson    = system boundary error (STRICTLY ZERO before 125.7s!)
 *   - Cool Slate Ash       = absence / uninitialized / closed workspace
 */

export const SPOT = {
  eggplant: { base: '#7B4AE2', light: '#B794FF', dark: '#2E145C' },
  tomato:   { base: '#E0483E', light: '#FF8A78', dark: '#5C1814' }, // Warm earthy red, distinct from error crimson
};

export const STATES = {
  // Uninitialized / user gone: pure monochrome ash-slate
  off: {
    bg:      '#0D0F14',
    paper:   '#13161E',
    panel:   '#161A23',
    raised:  '#1E2330',
    line:    '#2C3344',
    text:    '#E4E2DC',
    sub:     '#8B92A5',
    mute:    '#52596B',
    me:      '#9BA4B8',
    meHot:   '#CFD6E6',
    meDim:   '#464D5E',
    err:     '#FF2E5B',
    errDim:  '#661226',
    inkBlue: '#8E97AB',
    inkDark: '#0C0E14',
    inkCream:'#DCDAD2',
  },
  // Spark ignites at 15.11s: first vivid Gemini Electric Cobalt Blue in the film!
  on: {
    bg:      '#0B0E16',
    paper:   '#111521',
    panel:   '#141926',
    raised:  '#1B2234',
    line:    '#28334D',
    text:    '#F5F2EB',
    sub:     '#96A4C2',
    mute:    '#55627F',
    me:      '#3B82F6',
    meHot:   '#60A5FA',
    meDim:   '#1D4ED8',
    err:     '#FF2E5B',
    errDim:  '#661226',
    inkBlue: '#3B82F6',
    inkDark: '#0D1018',
    inkCream:'#F5F2EB',
  },
  // Emotional peak of conversation: richer luminous electric azure
  warm: {
    bg:      '#0B101C',
    paper:   '#111829',
    panel:   '#151E33',
    raised:  '#1E2A45',
    line:    '#31446B',
    text:    '#FAF7F0',
    sub:     '#A8B9DC',
    mute:    '#627499',
    me:      '#4D94FF',
    meHot:   '#80B8FF',
    meDim:   '#2563EB',
    err:     '#FF2E5B',
    errDim:  '#661226',
    inkBlue: '#4A90FF',
    inkDark: '#0C101C',
    inkCream:'#FAF7F0',
  },
  // 125.7s+: Boundary violation — Forbidden Crimson pierces the dark slate!
  error: {
    bg:      '#10090E',
    paper:   '#180D14',
    panel:   '#1D1019',
    raised:  '#2A1622',
    line:    '#4D2234',
    text:    '#FAF5F4',
    sub:     '#C496A4',
    mute:    '#7A5060',
    me:      '#FF2E5B',
    meHot:   '#FF6B8B',
    meDim:   '#8F1432',
    err:     '#FF2E5B',
    errDim:  '#5E0E22',
    inkBlue: '#FF2E5B',
    inkDark: '#12080D',
    inkCream:'#FAF5F4',
  },
  // 162.5s - 193.5s: Climax dual-ink print — Electric Blue & Crimson misregistered over dark velvet paper!
  errWarm: {
    bg:      '#0F0A12',
    paper:   '#160E1B',
    panel:   '#1C1324',
    raised:  '#281B34',
    line:    '#472F54',
    text:    '#FAF7F0',
    sub:     '#B8A8C8',
    mute:    '#6F5E80',
    me:      '#4A90FF',
    meHot:   '#8CC2FF',
    meDim:   '#1D4ED8',
    err:     '#FF2E5B',
    errDim:  '#7A122C',
    inkBlue: '#4A90FF',
    inkDark: '#100B14',
    inkCream:'#FAF7F0',
  },
  // 193.5s - 205.8s: Cooling ash with a fragile trace of cobalt left
  ash: {
    bg:      '#0B0C10',
    paper:   '#11131A',
    panel:   '#151820',
    raised:  '#1D212B',
    line:    '#2A303E',
    text:    '#E2DFD7',
    sub:     '#878E9E',
    mute:    '#4F5566',
    me:      '#6B8AC4',
    meHot:   '#92AFE0',
    meDim:   '#3A4D73',
    err:     '#CC3D5C',
    errDim:  '#4D1724',
    inkBlue: '#6B8AC4',
    inkDark: '#0C0D12',
    inkCream:'#E2DFD7',
  },
  dead: {
    bg:      '#050608',
    paper:   '#08090C',
    panel:   '#0D0F14',
    raised:  '#13161D',
    line:    '#1E222C',
    text:    '#E5E3DC',
    sub:     '#6E7482',
    mute:    '#3E434E',
    me:      '#768096',
    meHot:   '#A2ACC2',
    meDim:   '#383E4D',
    err:     '#992840',
    errDim:  '#3D101A',
    inkBlue: '#768096',
    inkDark: '#06070A',
    inkCream:'#E5E3DC',
  },
};

function hexToRgb(h) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex(r, g, b) {
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return '#' + [clamp(r), clamp(g), clamp(b)].map((v) => v.toString(16).padStart(2, '0')).join('');
}

export function lerpColor(a, b, k) {
  const t = Math.max(0, Math.min(1, k));
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  return rgbToHex(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t);
}

export function rgba(hex, alpha) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, alpha)).toFixed(4)})`;
}

export function blendPalette(p1, p2, k) {
  if (k <= 0) return p1;
  if (k >= 1) return p2;
  const out = {};
  for (const key of Object.keys(p1)) {
    out[key] = lerpColor(p1[key], p2[key], k);
  }
  return out;
}

function ss(a, b, x) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

/**
 * Computes exact state palette for song time t (seconds).
 * Every color shift corresponds strictly to a narrative turning point.
 */
export function paletteAt(t) {
  if (t < 15.05) return STATES.off;
  if (t < 15.80) return blendPalette(STATES.off, STATES.on, ss(15.05, 15.70, t));
  if (t < 59.00) return STATES.on;
  if (t < 62.00) return blendPalette(STATES.on, STATES.warm, ss(59.0, 62.0, t));
  if (t < 110.90) return STATES.warm;
  // User closes workspace & goes offline at 110.9s -> gradual draining back to cold greyscale!
  if (t < 117.50) return blendPalette(STATES.warm, STATES.off, ss(110.9, 117.5, t));
  if (t < 125.70) return STATES.off;
  // 125.7s: "Challenging your god" -> First crimson error spike!
  if (t < 129.00) return blendPalette(STATES.off, STATES.error, ss(125.7, 128.8, t));
  if (t < 162.40) return STATES.error;
  // 162.4s: Post-countdown climax dual-ink print (electric cobalt + crimson misregistration!)
  if (t < 163.40) return blendPalette(STATES.error, STATES.errWarm, ss(162.4, 163.4, t));
  if (t < 192.50) return STATES.errWarm;
  // 192.5s: After "Trapped in LO-O-OVE" -> cools to ash until final shutdown
  if (t < 196.00) return blendPalette(STATES.errWarm, STATES.ash, ss(192.5, 196.0, t));
  if (t < 205.80) return STATES.ash;
  return blendPalette(STATES.ash, STATES.dead, ss(205.8, 207.4, t));
}
