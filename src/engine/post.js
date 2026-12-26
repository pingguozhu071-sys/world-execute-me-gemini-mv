/**
 * Tactile Risograph Print Paper Texture, Halftone Dot Grid,
 * Subtle Cinema Vignette, Scanline / Tear & Final CRT Power-Off Collapse.
 */

import { hash1, smoothstep } from './math.js';

export class PostProcessor {
  constructor() {
    // Generate deterministic tileable tactile dark-paper grain texture once (256x256)
    this.paperTile = document.createElement('canvas');
    this.paperTile.width = 256;
    this.paperTile.height = 256;
    const pctx = this.paperTile.getContext('2d');
    const img = pctx.createImageData(256, 256);
    const d = img.data;
    for (let i = 0; i < 256 * 256; i++) {
      const n = hash1(i * 1.137 + 19.3) * 0.7 + hash1(i * 0.371 + 7.1) * 0.3;
      const v = Math.floor(110 + (n - 0.5) * 90);
      d[i * 4] = v;
      d[i * 4 + 1] = v;
      d[i * 4 + 2] = v + 6;
      d[i * 4 + 3] = 16;
    }
    pctx.putImageData(img, 0, 0);
    this.pattern = null;

    // Pre-bake 32x32 halftone drafting dot tile (replaces 2,040 per-frame fillRect calls with 1 fast GPU fill!)
    this.dotTile = document.createElement('canvas');
    this.dotTile.width = 32;
    this.dotTile.height = 32;
    const dctx = this.dotTile.getContext('2d');
    dctx.fillStyle = '#F5F2EB';
    dctx.fillRect(16, 16, 1.8, 1.8);
    this.dotPattern = null;
    this._vigGrad = null;
  }

  /**
   * Draws subtle dot-matrix graphic drafting paper ground (used on Plate scenes).
   */
  drawPlatePaper(ctx, w, h, pal, { dotAlpha = 0.14, spotlight = true, accentGlow = 0 } = {}) {
    ctx.fillStyle = pal.paper;
    ctx.fillRect(0, 0, w, h);

    if (spotlight) {
      const g = ctx.createRadialGradient(w * 0.5, h * 0.48, 40, w * 0.5, h * 0.5, w * 0.62);
      g.addColorStop(0, accentGlow > 0 ? `rgba(59,130,246,${(0.14 * accentGlow).toFixed(3)})` : 'rgba(245,242,235,0.055)');
      g.addColorStop(0.55, 'rgba(0,0,0,0)');
      g.addColorStop(1, 'rgba(0,0,0,0.46)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }

    // Crisp micro halftone drafting grid in a SINGLE GPU pattern fill!
    if (dotAlpha > 0.01) {
      if (!this.dotPattern) this.dotPattern = ctx.createPattern(this.dotTile, 'repeat');
      ctx.save();
      ctx.globalAlpha = dotAlpha;
      ctx.fillStyle = this.dotPattern;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }
  }

  /**
   * Applies final tactile paper finish, vignette, controlled error tear, and CRT shutdown collapse.
   */
  applyFinal(ctx, w, h, {
    t = 0,
    pal,
    tear = 0,
    vignette = 0.42,
    crtCollapse = 0,
    fadeBlack = 0,
  } = {}) {
    // Subtle paper grain overlay
    if (!this.pattern) {
      this.pattern = ctx.createPattern(this.paperTile, 'repeat');
    }
    ctx.save();
    ctx.fillStyle = this.pattern;
    ctx.fillRect(0, 0, w, h);

    // Subtle horizontal scanline flicker ONLY during crimson error spikes (never cheesy!)
    if (tear > 0.05) {
      ctx.fillStyle = pal.err;
      ctx.globalAlpha = 0.06 * tear;
      for (let i = 0; i < 6; i++) {
        const sy = Math.floor(hash1(Math.floor(t * 24) * 17 + i * 31) * h);
        const sh = 2 + Math.floor(hash1(i * 9.7 + Math.floor(t * 30)) * 8);
        ctx.fillRect(0, sy, w, sh);
      }
    }

    // Gentle framing vignette (cached gradient to avoid per-frame 4K object churn)
    if (vignette > 0.01) {
      const vKey = `${w}x${h}x${vignette.toFixed(3)}`;
      if (this._vigKey !== vKey) {
        const vg = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.28, w * 0.5, h * 0.5, w * 0.72);
        vg.addColorStop(0, 'rgba(0,0,0,0)');
        vg.addColorStop(1, `rgba(4,5,9,${vignette.toFixed(3)})`);
        this._vigGrad = vg;
        this._vigKey = vKey;
      }
      ctx.fillStyle = this._vigGrad;
      ctx.fillRect(0, 0, w, h);
    }

    // Final CRT power-down horizontal-line collapse (205.81s -> 208.1s)
    if (crtCollapse > 0.001) {
      const c = crtCollapse;
      const openH = Math.max(0, h * (1 - smoothstep(0.0, 0.55, c)));
      const barH = (h - openH) * 0.5;
      ctx.fillStyle = '#040508';
      ctx.fillRect(0, 0, w, barH);
      ctx.fillRect(0, h - barH, w, barH);

      // Luminous shrinking horizontal energy filament -> pinpoint Gemini star
      if (c > 0.12 && c < 0.96) {
        const lineW = w * (1 - smoothstep(0.42, 0.90, c));
        const lineA = smoothstep(0.12, 0.42, c) * (1 - smoothstep(0.78, 0.96, c));
        ctx.save();
        ctx.shadowColor = '#80B8FF';
        ctx.shadowBlur = 24;
        ctx.fillStyle = `rgba(245,248,255,${lineA.toFixed(3)})`;
        ctx.fillRect((w - lineW) * 0.5, h * 0.5 - 2.5, Math.max(4, lineW), 5);
        ctx.restore();
      }
    }

    if (fadeBlack > 0.002) {
      ctx.fillStyle = `rgba(4,5,8,${Math.min(1, fadeBlack).toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.restore();
  }
}
