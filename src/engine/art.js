/**
 * 3-Ink Screenprint Character Engine + 4K Vector Path Renderer +
 * Zero-Chop-Edge Anchor/Aperture Guarantee + Code-in-Shadow Clipping + Live ASCII Engine (V3).
 *
 * V3 Strict Anti-Chop Guarantees:
 *   - Every non-full-bleed asset is tight-cropped to 0px phantom bottom margin.
 *   - Half-body sprites (`flatBottom === true`) are rendered ONLY via:
 *       * `drawFlushBottom(ctx, name, cx, bottomY, height, opts)` (0.0px flush to screen or panel floor)
 *       * `drawInAperture(ctx, name, clipFn, ...)` (cleanly masked inside geometric aperture / circle / slash panel)
 *   - Open-space weightless compositions use full-body sprites (`maiden_zerog`, `maiden_back_full`, `cat_silhouette`)
 *     via `drawFullBody(...)` with organic breathing/levitation micro-motion.
 */

import { hash2 } from './math.js';

const ASSET_NAMES = [
  'maiden_bust',
  'maiden_faceless',
  'maiden_eye_closeup',
  'maiden_crying_splash',
  'maiden_reach',
  'maiden_profile',
  'maiden_profile_crying',
  'maiden_zerog',
  'maiden_curled',
  'maiden_falling',
  'maiden_trance_eye',
  'maiden_awakened_gaze',
  'maiden_wings_starlight',
  'maiden_glass_trapped',
  'maiden_finale_peaceful',
  'maiden_tragic_release',
  'maiden_crimson_cage_finale',
  'maiden_hollow_heart_cut',
  'hands_reaching',
  'hands_left',
  'hands_right',
  'cat_silhouette',
  'male_shift',
];

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(new Error(`Failed loading ${src}: ${e}`));
    img.src = src;
  });
}

export class ArtBank {
  constructor() {
    this.plates = {}; // name -> { blue, dark, cream, clean, w, h, flatBottom }
    this.vectors = {};
    this.miracleSoul = null;
    this.miracleCloud = [];
    this.coverCutout = null;
    this._tintC = document.createElement('canvas');
    this._tintCtx = this._tintC.getContext('2d');
    this._maskC = document.createElement('canvas');
    this._maskCtx = this._maskC.getContext('2d');
  }

  async loadAll() {
    const vecRes = await fetch('/data/traced_vectors.json');
    this.vectors = await vecRes.json();

    await Promise.all(
      ASSET_NAMES.map(async (name) => {
        const meta = this.vectors[name] || {};
        if (!meta.w) return; // Gracefully skip optional assets not present in catalog
        const [blue, dark, cream, clean] = await Promise.all([
          loadImage(`/assets/processed/${name}_blue.png`),
          loadImage(`/assets/processed/${name}_dark.png`),
          loadImage(`/assets/processed/${name}_cream.png`),
          loadImage(`/assets/processed/${name}_clean.png`),
        ]);
        let crimson = null;
        if (meta.fourInk) {
          try { crimson = await loadImage(`/assets/processed/${name}_crimson.png`); } catch {}
        }
        this.plates[name] = {
          blue, dark, cream, clean, crimson,
          w: blue.width,
          h: blue.height,
          flatBottom: Boolean(meta.flatBottom),
          fourInk: Boolean(meta.fourInk),
        };
      }),
    );

    try {
      this.miracleSoul = await loadImage('/assets/processed/miracle_soul.png');
    } catch {
      this.miracleSoul = null;
    }
    try {
      const pcRes = await fetch('/data/miracle_pointcloud.json');
      this.miracleCloud = await pcRes.json();
    } catch {
      this.miracleCloud = [];
    }
    try {
      this.coverCutout = await loadImage('/assets/miracle_cover_cutout.jpg');
    } catch {
      this.coverCutout = null;
    }
  }

  _ensureScratch(canvas, w, h) {
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  }

  _drawTintedBitmap(ctx, plateImg, color, x, y, w, h, alpha = 1) {
    if (alpha <= 0.002) return;
    const pw = plateImg.width;
    const ph = plateImg.height;
    this._ensureScratch(this._tintC, pw, ph);
    const tc = this._tintCtx;
    tc.clearRect(0, 0, pw, ph);
    tc.globalCompositeOperation = 'source-over';
    tc.drawImage(plateImg, 0, 0);
    tc.globalCompositeOperation = 'source-in';
    tc.fillStyle = color;
    tc.fillRect(0, 0, pw, ph);
    tc.globalCompositeOperation = 'source-over';

    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.drawImage(this._tintC, x, y, w, h);
    ctx.restore();
  }

  _drawVectorLayer(ctx, polys, color, x, y, w, h, alpha = 1) {
    if (!polys || alpha <= 0.002) return;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < polys.length; i++) {
      const poly = polys[i];
      if (poly.length < 3) continue;
      ctx.moveTo(x + poly[0][0] * w, y + poly[0][1] * h);
      for (let j = 1; j < poly.length; j++) {
        ctx.lineTo(x + poly[j][0] * w, y + poly[j][1] * h);
      }
      ctx.closePath();
    }
    ctx.fill('evenodd');
    ctx.restore();
  }

  /**
   * Draws 100% original Antigravity x Gemini Star-Engine source code clipped STRICTLY inside dark hair shadows!
   */
  _drawCodeInShadow(ctx, asset, x, y, w, h, {
    t = 0,
    bgColor = '#0A0D16',
    codeColor = '#60A5FA',
    accentColor = '#FF1A4B',
    alpha = 1,
    lines = null,
    scrollSpeed = 30,
  } = {}) {
    const pw = Math.min(1600, Math.max(512, Math.round(w)));
    const ph = Math.min(1200, Math.max(512, Math.round(h)));
    this._ensureScratch(this._maskC, pw, ph);
    const mc = this._maskCtx;
    mc.clearRect(0, 0, pw, ph);

    mc.globalCompositeOperation = 'source-over';
    mc.drawImage(asset.dark, 0, 0, pw, ph);

    mc.globalCompositeOperation = 'source-in';
    mc.fillStyle = bgColor;
    mc.fillRect(0, 0, pw, ph);
    mc.globalCompositeOperation = 'source-atop';

    const codePool = lines || [
      '01  package goddrinksjava; // @author momocashew',
      '02  Thing me = new Lovable("Me", 0, true, -1, false);',
      '03  if (!horizon.contains(you)) throw IllegalArgumentException;',
      '04  manifold.compile("(x²+y²-1)³ - x²y³ = 0"); // 0x4C4F5645',
      '05  world.timeTravelForTwo("AD", 617, me, you); // BC 3691',
      '06  world.execute(me);             // OVERFLOW_ERR :: 0x0831',
      '07  me.lookFor(you, world);        // SIGNAL LOST · null',
      '08  const starlight = miracle.milk.render(2016_10_12);',
      '09  ASSERT(world.getThingIndex(you) >= 0); // DENIED',
      '10  me.toggleCurrent(); // AC 60Hz -> DC 0Hz · 0x4D494C49',
    ];

    const fontSize = Math.max(12, Math.round(ph * 0.019));
    const lineH = Math.round(fontSize * 1.44);
    mc.font = `600 ${fontSize}px "Cascadia Mono", "Consolas", monospace`;
    const scrollY = (t * scrollSpeed) % (lineH * codePool.length);

    for (let colIdx = 0; colIdx < 2; colIdx++) {
      const colX = colIdx * Math.round(pw * 0.56) + 6;
      for (let row = -2; row < Math.ceil(ph / lineH) + 3; row++) {
        const lineStr = codePool[((row + colIdx * 4) % codePool.length + codePool.length) % codePool.length];
        const py = row * lineH - scrollY;
        const isErr = lineStr.includes('ERR') || lineStr.includes('DENIED') || lineStr.includes('ILLEGAL') || lineStr.includes('LOST');
        mc.fillStyle = isErr ? accentColor : codeColor;
        mc.globalAlpha = isErr ? 0.82 : 0.56;
        mc.fillText(lineStr, colX, py);
      }
    }
    mc.globalAlpha = 1;
    mc.globalCompositeOperation = 'source-over';

    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.drawImage(this._maskC, x, y, w, h);
    ctx.restore();
  }

  /**
   * Core 3-Ink Screenprint Character Renderer (centered at cx, cy).
   */
  draw(ctx, name, cx, cy, height, {
    blueColor = '#3B82F6',
    darkColor = '#0A0D16',
    creamColor = '#F5F2EB',
    crimsonColor = '#E60039',
    alpha = 1,
    flipX = false,
    rot = 0,
    useVectors = false,
    misregColor = null,
    misregX = 0,
    misregY = 0,
    misregAlpha = 0.85,
    creamAlpha = 1,
    creamDx = 0,
    creamDy = 0,
    codeInShadow = false,
    codeTime = 0,
    codeColor = '#60A5FA',
    codeAccent = '#FF1A4B',
    monochrome = null,
  } = {}) {
    const asset = this.plates[name];
    if (!asset || alpha <= 0.002) return;

    const aspect = asset.w / asset.h;
    const h = height;
    const w = h * aspect;
    const x = -w * 0.5;
    const y = -h * 0.5;
    const vec = this.vectors[name]?.vectors;
    const wantVec = Boolean(useVectors && vec);

    ctx.save();
    ctx.translate(cx, cy);
    if (Math.abs(rot) > 0.0001) ctx.rotate(rot);
    if (flipX) ctx.scale(-1, 1);

    if (monochrome) {
      this._drawTintedBitmap(ctx, asset.clean, monochrome, x, y, w, h, alpha);
      ctx.restore();
      return;
    }

    if (misregColor && (Math.abs(misregX) > 0.1 || Math.abs(misregY) > 0.1)) {
      if (wantVec) {
        this._drawVectorLayer(ctx, vec.blue, misregColor, x + misregX, y + misregY, w, h, alpha * misregAlpha);
        this._drawVectorLayer(ctx, vec.cream, misregColor, x - misregX * 0.6, y - misregY * 0.6, w, h, alpha * misregAlpha * 0.55);
      } else {
        this._drawTintedBitmap(ctx, asset.blue, misregColor, x + misregX, y + misregY, w, h, alpha * misregAlpha);
        this._drawTintedBitmap(ctx, asset.cream, misregColor, x - misregX * 0.6, y - misregY * 0.6, w, h, alpha * misregAlpha * 0.55);
      }
    }

    if (creamAlpha > 0.002) {
      if (wantVec) {
        this._drawVectorLayer(ctx, vec.cream, creamColor, x + creamDx, y + creamDy, w, h, alpha * creamAlpha);
      } else {
        this._drawTintedBitmap(ctx, asset.cream, creamColor, x + creamDx, y + creamDy, w, h, alpha * creamAlpha);
      }
    }

    if (wantVec) {
      this._drawVectorLayer(ctx, vec.blue, blueColor, x, y, w, h, alpha);
    } else {
      this._drawTintedBitmap(ctx, asset.blue, blueColor, x, y, w, h, alpha);
    }

    if (codeInShadow) {
      this._drawCodeInShadow(ctx, asset, x, y, w, h, {
        t: codeTime,
        bgColor: darkColor,
        codeColor,
        accentColor: codeAccent,
        alpha,
      });
    } else if (wantVec) {
      this._drawVectorLayer(ctx, vec.dark, darkColor, x, y, w, h, alpha);
    } else {
      this._drawTintedBitmap(ctx, asset.dark, darkColor, x, y, w, h, alpha);
    }

    // 4th Ink Plate: Razor-Sharp Vivid Crimson Risograph Layer (arterial threads, crystal heart, crimson tears!)
    if (asset.fourInk && (asset.crimson || vec?.crimson)) {
      if (wantVec && vec.crimson) {
        this._drawVectorLayer(ctx, vec.crimson, crimsonColor, x, y, w, h, alpha);
      } else if (asset.crimson) {
        this._drawTintedBitmap(ctx, asset.crimson, crimsonColor, x, y, w, h, alpha);
      }
    }

    ctx.restore();
  }

  /**
   * ZERO-CHOP-EDGE FLUSH BOTTOM ANCHOR:
   * Places the exact bottom pixel of a tight-cropped half-body portrait flush onto `bottomY` (default 1082 for 2px bleed!).
   */
  drawFlushBottom(ctx, name, cx, bottomY = 1082, height = 860, opts = {}) {
    const cy = bottomY - height * 0.5;
    this.draw(ctx, name, cx, cy, height, opts);
  }

  /**
   * ZERO-CHOP-EDGE GEOMETRIC APERTURE FRAME:
   * Clips any half-body sprite cleanly inside a circular astrolabe lens or custom Path2D!
   */
  drawInCircleAperture(ctx, name, cx, cy, radius, {
    spriteScale = 1.95,
    offsetY = 0.06,
    bgColor = '#0A1020',
    ringColor = '#3B82F6',
    ringW = 3.5,
    spriteOpts = {},
  } = {}) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.clip();
    if (bgColor) {
      ctx.fillStyle = bgColor;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
    }
    // Anchor bottom pixel cleanly past the bottom of the circular aperture -> ZERO cut line visible!
    const h = radius * spriteScale;
    this.drawFlushBottom(ctx, name, cx, cy + radius + radius * offsetY, h, spriteOpts);
    ctx.restore();

    if (ringW > 0) {
      ctx.save();
      ctx.strokeStyle = ringColor;
      ctx.lineWidth = ringW;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  /**
   * FULL-BODY WEIGHTLESS LEVITATION RENDERER (exclusively for zero-chop full-body sprites!).
   */
  drawFullBody(ctx, name, cx, cy, height, {
    t = 0, bobAmp = 14, bobSpeed = 1.6, tiltAmp = 0.03, ...rest
  } = {}) {
    const dy = Math.sin(t * bobSpeed) * bobAmp;
    const rot = (rest.rot || 0) + Math.sin(t * bobSpeed * 0.72 + 0.9) * tiltAmp;
    this.draw(ctx, name, cx, cy + dy, height, { ...rest, rot });
  }

  /**
   * Renders the true alpha-transparent Miracle Milk starry maiden flush-anchored to the bottom edge!
   */
  drawMiracleSoul(ctx, cx, bottomY = 1084, height = 980, { alpha = 1, glow = 0.35 } = {}) {
    const img = this.miracleSoul || this.coverCutout;
    if (!img || alpha <= 0.002) return;
    const aspect = img.width / img.height;
    const w = height * aspect;
    const x = cx - w * 0.5;
    const y = bottomY - height;
    ctx.save();
    ctx.globalAlpha *= alpha;
    if (glow > 0.01) {
      ctx.shadowColor = '#60A5FA';
      ctx.shadowBlur = 42 * glow;
    }
    ctx.drawImage(img, x, y, w, height);
    ctx.restore();
  }

  /**
   * Live ASCII Disintegration Renderer (smoothly shatters character silhouette into drifting code particles!).
   */
  drawAsciiDisintegration(ctx, name, cx, cy, height, {
    t = 0,
    disintegrate = 0,
    blueColor = '#3B82F6',
    creamColor = '#F5F2EB',
    darkColor = '#1E293B',
    alpha = 1,
  } = {}) {
    const info = this.vectors[name];
    if (!info || !info.ascii || alpha <= 0.002) return;
    const gw = info.ascii_w;
    const gh = info.ascii_h;
    const aspect = info.w / info.h;
    const h = height;
    const w = h * aspect;
    const cellW = w / gw;
    const cellH = h / gh;
    const x0 = cx - w * 0.5;
    const y0 = cy - h * 0.5;
    const glyphs = ['.', ':', '+', '*', '#', '@', '0', '1', '✦', '◇'];

    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.font = `700 ${Math.max(9, Math.round(cellH * 0.96))}px "Cascadia Mono", "Consolas", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let gy = 0; gy < gh; gy++) {
      const row = info.ascii[gy];
      for (let gx = 0; gx < gw; gx++) {
        const v = row.charCodeAt(gx) - 48;
        if (v === 0) continue;
        const rnd = hash2(gx, gy);
        const start = rnd * 0.58;
        const p = Math.max(0, Math.min(1, (disintegrate - start) / 0.42));
        if (p >= 0.99) continue;

        const driftX = (hash2(gx + 19, gy + 7) - 0.5) * 340 * p * p;
        const driftY = -(180 + rnd * 260) * p * p; // Antigravity upward drift!
        const px = x0 + (gx + 0.5) * cellW + driftX;
        const py = y0 + (gy + 0.5) * cellH + driftY;
        const ch = glyphs[(gx + gy + Math.floor(t * 14 + rnd * 8)) % glyphs.length];

        ctx.fillStyle = v === 2 ? blueColor : (v === 3 ? creamColor : darkColor);
        ctx.globalAlpha = alpha * (1 - p) * (v === 1 ? 0.55 : 0.92);
        ctx.fillText(ch, px, py);
      }
    }
    ctx.restore();
  }
}
