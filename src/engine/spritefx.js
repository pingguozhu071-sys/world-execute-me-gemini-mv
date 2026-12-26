/**
 * Procedural Sprite-FX & Zero-Sticker-Seam Compositing Engine (Antigravity x Gemini V4)
 *
 * Eliminates "pasted PNG sticker" and "hard horizontal chop edge" forever by treating
 * every character illustration as living procedural code material:
 *   1. `drawIntegratedSprite`: Renders any 3-ink character through an offscreen composer with:
 *        - Seamless bottom-edge dissolution (`bottomDissolve`: 'dither' | 'scanlines' | 'gradient' | 'halftone')
 *          so NO portrait EVER terminates in a harsh floating horizontal cut line!
 *        - Built-in Risograph Ben-Day halftone screen overlay (`halftone: 0..1`)
 *        - Horizontal optical kinetic slicing (`sliceAmp`, `sliceBands` — inspired by #16!)
 *        - Chromatic multi-pass echo trails (`echoes: 0..4`)
 *        - Atmospheric rim tint & ink overprint blending (`rimColor`, `blendMode`)
 *   2. `drawVectorLaserContour`: Draws 4K traced vector outlines as glowing laser blueprint strokes
 *      with animated stroke-dash drawing progress (`progress: 0..1`)!
 *   3. `drawShardExplosion`: Shatters any character silhouette into 3D spinning Voronoi/triangular
 *      glass shards + glowing Antigravity code motes (replacing flat ASCII dots!).
 *   4. `drawLivingMiracleSoul`: Integrates the Miracle Milk starry maiden seamlessly into the 3D
 *      cosmos with soft bottom-edge nebula fade, live pulsing 4-point Gemini stars pinned onto her
 *      exact neck constellation & starry tear, and foreground/background depth integration!
 */

import { clamp, hash1, hash2, smoothstep } from './math.js';
import { drawGeminiStar } from './motif.js';
import { project3D } from './geo3d.js';

export class SpriteFX {
  constructor() {
    this._workC = document.createElement('canvas');
    this._workCtx = this._workC.getContext('2d');
    this._sliceC = document.createElement('canvas');
    this._sliceCtx = this._sliceC.getContext('2d');
    this._htTile = this._makeHalftoneTile();
    this._htPat = null;
  }

  _makeHalftoneTile() {
    const c = document.createElement('canvas');
    c.width = 16;
    c.height = 16;
    const x = c.getContext('2d');
    x.fillStyle = 'rgba(0,0,0,0.38)';
    // 45-degree classic Risograph Ben-Day dot screen
    x.beginPath(); x.arc(4, 4, 2.3, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.arc(12, 12, 2.3, 0, Math.PI * 2); x.fill();
    return c;
  }

  _ensure(canvas, w, h) {
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  }

  /**
   * Renders a character with seamless bottom-edge dissolution, halftone print texture,
   * optical horizontal slicing, chromatic echoes, and atmospheric rim-light integration!
   */
  drawIntegrated(ctx, art, name, cx, cy, height, {
    t = 0,
    anchor = 'bottom', // 'bottom' => cy is bottom edge; 'center' => cy is center
    blueColor = '#3B82F6',
    darkColor = '#0A0D16',
    creamColor = '#F5F1E8',
    crimsonColor = '#E60039',
    alpha = 1,
    flipX = false,
    rot = 0,
    useVectors = false,
    codeInShadow = false,
    codeColor = '#60A5FA',
    codeAccent = '#FF1A4B',
    misregColor = null,
    misregX = 0,
    misregY = 0,
    misregAlpha = 0.8,
    creamAlpha = 1,
    creamDx = 0,
    creamDy = 0,
    // V4 Procedural FX controls:
    bottomDissolve = 'scanlines', // 'none' | 'gradient' | 'scanlines' | 'dither' | 'halftone'
    dissolveFrac = 0.24,          // bottom 24% melts organically into the world!
    halftone = 0.35,              // 0..1 authentic Risograph dot screen texture over ink!
    sliceBands = 0,               // >0 slices sprite into kinetic horizontal optical ribbons!
    sliceAmp = 0,                 // px amplitude of horizontal kinetic ribbon displacement
    echoes = 0,                   // 0..3 trailing chromatic silhouette echo ghosts!
    echoDx = 26,
    echoColor = '#3B82F6',
    rimColor = null,              // subtle atmospheric light wash tying sprite to background!
    rimAlpha = 0.22,
    outlineGlow = null,           // optional neon contour halo pass!
    blendMode = 'source-over',
  } = {}) {
    const asset = art.plates[name];
    if (!asset || alpha <= 0.002) return;

    const aspect = asset.w / asset.h;
    const h = Math.round(height);
    const w = Math.round(h * aspect);
    const pad = Math.ceil(Math.abs(misregX) + Math.abs(creamDx) + Math.abs(sliceAmp) + 32);
    const cw = Math.min(2048, w + pad * 2);
    const ch = Math.min(1600, h + pad * 2);

    this._ensure(this._workC, cw, ch);
    const wc = this._workCtx;
    wc.clearRect(0, 0, cw, ch);

    // 1. Optional trailing chromatic silhouette echoes behind the main sprite!
    if (echoes > 0) {
      for (let e = echoes; e >= 1; e--) {
        const ox = e * echoDx;
        const oy = -e * (echoDx * 0.18);
        art.draw(wc, name, cw * 0.5 + ox, ch * 0.5 + oy, h, {
          monochrome: echoColor,
          alpha: (0.28 / echoes) * (echoes - e + 1),
          flipX,
        });
      }
    }

    // 2. Render core 3-ink / 4-ink screenprint character into offscreen composer
    art.draw(wc, name, cw * 0.5, ch * 0.5, h, {
      blueColor, darkColor, creamColor, crimsonColor, alpha: 1, flipX, useVectors,
      misregColor, misregX, misregY, misregAlpha,
      creamAlpha, creamDx, creamDy,
      codeInShadow, codeTime: t, codeColor, codeAccent,
    });

    // 3. Risograph Ben-Day Halftone Print Texture locked STRICTLY inside sprite alpha!
    if (halftone > 0.02) {
      if (!this._htPat) this._htPat = wc.createPattern(this._htTile, 'repeat');
      wc.save();
      wc.globalCompositeOperation = 'source-atop';
      wc.globalAlpha = halftone;
      wc.fillStyle = this._htPat;
      wc.fillRect(0, 0, cw, ch);
      wc.restore();
    }

    // 4. Atmospheric rim-light / color wash tying sprite into the shader background!
    if (rimColor && rimAlpha > 0.01) {
      wc.save();
      wc.globalCompositeOperation = 'source-atop';
      const rg = wc.createLinearGradient(0, 0, cw, ch);
      rg.addColorStop(0, rimColor);
      rg.addColorStop(0.55, 'rgba(0,0,0,0)');
      rg.addColorStop(1, rimColor);
      wc.globalAlpha = rimAlpha;
      wc.fillStyle = rg;
      wc.fillRect(0, 0, cw, ch);
      wc.restore();
    }

    // 5. ZERO-CHOP-EDGE BOTTOM DISSOLUTION (melts lower edge into scanlines / dither / smooth mist!)
    if (bottomDissolve !== 'none' && dissolveFrac > 0.01) {
      const spriteTop = ch * 0.5 - h * 0.5;
      const spriteBot = ch * 0.5 + h * 0.5;
      const zoneH = h * dissolveFrac;
      const yStart = spriteBot - zoneH;

      wc.save();
      wc.globalCompositeOperation = 'destination-out';

      if (bottomDissolve === 'gradient') {
        const g = wc.createLinearGradient(0, yStart, 0, spriteBot + 4);
        g.addColorStop(0, 'rgba(0,0,0,0)');
        g.addColorStop(0.55, 'rgba(0,0,0,0.45)');
        g.addColorStop(1, 'rgba(0,0,0,1)');
        wc.fillStyle = g;
        wc.fillRect(0, yStart, cw, zoneH + 16);
      } else if (bottomDissolve === 'scanlines') {
        // Graphic Japanese editorial scanline taper -> progressively thinner ink bars until 0px!
        const stripeStep = 10;
        for (let y = yStart; y < spriteBot + 16; y += stripeStep) {
          const u = clamp((y - yStart) / zoneH, 0, 1);
          const cutH = Math.pow(u, 1.15) * stripeStep;
          wc.fillStyle = 'rgba(0,0,0,1)';
          wc.fillRect(0, y, cw, cutH);
        }
        // Plus gentle bottom feather so even remaining micro-slivers fade cleanly to 0
        const g = wc.createLinearGradient(0, spriteBot - zoneH * 0.35, 0, spriteBot + 2);
        g.addColorStop(0, 'rgba(0,0,0,0)');
        g.addColorStop(1, 'rgba(0,0,0,1)');
        wc.fillStyle = g;
        wc.fillRect(0, spriteBot - zoneH * 0.35, cw, zoneH * 0.35 + 16);
      } else if (bottomDissolve === 'dither' || bottomDissolve === 'halftone') {
        // Ordered Bayer-style geometric halftone dot dissolve!
        const cell = 12;
        wc.fillStyle = 'rgba(0,0,0,1)';
        for (let y = yStart; y < spriteBot + 12; y += cell) {
          const u = clamp((y - yStart) / zoneH, 0, 1);
          for (let x = 0; x < cw; x += cell) {
            const jitter = hash2(Math.floor(x / cell), Math.floor(y / cell)) * 0.32;
            const r = clamp((u * 1.18 + jitter - 0.18), 0, 1.1) * (cell * 0.72);
            if (r > 0.5) {
              wc.beginPath();
              wc.arc(x + cell * 0.5, y + cell * 0.5, r, 0, Math.PI * 2);
              wc.fill();
            }
          }
        }
      }
      wc.restore();
    }

    // 6. Optional Optical Kinetic Horizontal Slicing (inspired by #16 Dizzy!)
    let finalCanvas = this._workC;
    if (sliceBands > 0 && Math.abs(sliceAmp) > 0.5) {
      this._ensure(this._sliceC, cw, ch);
      const sc = this._sliceCtx;
      sc.clearRect(0, 0, cw, ch);
      const bandH = ch / sliceBands;
      for (let i = 0; i < sliceBands; i++) {
        const sy = Math.floor(i * bandH);
        const sh = Math.ceil(bandH) + 1;
        const phase = Math.sin(t * 9.5 + i * 1.35) * 0.65 + (hash1(i * 17.3 + Math.floor(t * 18)) - 0.5) * 0.7;
        const dx = phase * sliceAmp;
        sc.drawImage(this._workC, 0, sy, cw, sh, dx, sy, cw, sh);
      }
      finalCanvas = this._sliceC;
    }

    // 7. Blit onto final 4K stage
    const drawCy = anchor === 'bottom' ? cy - h * 0.5 : cy;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.globalCompositeOperation = blendMode;
    ctx.translate(cx, drawCy);
    if (Math.abs(rot) > 0.0001) ctx.rotate(rot);
    if (outlineGlow) {
      ctx.shadowColor = outlineGlow;
      ctx.shadowBlur = 22;
    }
    ctx.drawImage(finalCanvas, -cw * 0.5, -ch * 0.5);
    ctx.restore();
  }

  /**
   * Draws 4K traced vector contour lines as glowing animated laser-blueprint wireframe strokes!
   * Amazing for technical intros, X-ray transitions, and futuristic schematic overlays.
   */
  drawVectorLaserContour(ctx, art, name, cx, cy, height, {
    anchor = 'bottom',
    t = 0,
    progress = 1,
    color = '#60A5FA',
    lineWidth = 2.0,
    alpha = 0.85,
    flipX = false,
    layer = 'blue', // 'blue' | 'dark' | 'cream'
  } = {}) {
    const asset = art.plates[name];
    const vec = art.vectors[name]?.vectors?.[layer];
    if (!asset || !vec || alpha <= 0.002) return;

    const aspect = asset.w / asset.h;
    const h = height;
    const w = h * aspect;
    const drawCy = anchor === 'bottom' ? cy - h * 0.5 : cy;
    const x0 = -w * 0.5;
    const y0 = -h * 0.5;
    const maxPolys = Math.floor(vec.length * clamp(progress, 0, 1));

    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.translate(cx, drawCy);
    if (flipX) ctx.scale(-1, 1);
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.shadowColor = color;
    ctx.shadowBlur = 12;
    ctx.setLineDash([18, 6]);
    ctx.lineDashOffset = -t * 95;
    ctx.beginPath();
    for (let i = 0; i < maxPolys; i++) {
      const poly = vec[i];
      if (poly.length < 3) continue;
      ctx.moveTo(x0 + poly[0][0] * w, y0 + poly[0][1] * h);
      for (let j = 1; j < poly.length; j++) {
        ctx.lineTo(x0 + poly[j][0] * w, y0 + poly[j][1] * h);
      }
      ctx.closePath();
    }
    ctx.stroke();
    ctx.restore();
  }

  /**
   * Shatters a portrait silhouette into spinning 3D geometric glass shards + glowing code fragments!
   * (Replaces static ASCII dots in FRAGMENTS with museum-grade kinetic glass shattering!)
   */
  drawShardExplosion(ctx, art, name, cx, cy, height, {
    t = 0,
    explode = 0.5, // 0 = intact portrait, 1 = fully shattered upward into starlight!
    blueColor = '#60A5FA',
    creamColor = '#F5F1E8',
    accentColor = '#38BDF8',
    alpha = 1,
  } = {}) {
    const info = art.vectors[name];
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

    ctx.save();
    for (let gy = 0; gy < gh; gy += 2) {
      const row = info.ascii[gy];
      for (let gx = 0; gx < gw; gx += 2) {
        const v = row.charCodeAt(gx) - 48;
        if (v === 0) continue;
        const rnd = hash2(gx * 1.7, gy * 2.3);
        const rnd2 = hash2(gx * 3.1 + 7, gy * 1.9 + 11);
        const start = rnd * 0.42;
        const p = clamp((explode - start) / 0.58, 0, 1);
        if (p >= 0.99) continue;

        // Swirl outward & upward in wide cinematic Antigravity vortex!
        const ang = rnd * Math.PI * 2 + p * 3.2;
        const isHeroShard = rnd2 > 0.87;
        const dist = p * p * (isHeroShard ? (280 + rnd * 680) : (160 + rnd * 540));
        const px = x0 + (gx + 1) * cellW + Math.cos(ang) * dist;
        const py = y0 + (gy + 1) * cellH + Math.sin(ang) * dist * 0.58 - p * p * (isHeroShard ? 390 : 310);
        const sz = (isHeroShard ? cellW * 2.75 : cellW * 1.25) * (1 - p * 0.35);

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(t * (2.2 + rnd * 3.8) * (rnd > 0.5 ? 1 : -1) + rnd * 6);
        const facetTilt = 0.45 + 0.55 * Math.abs(Math.cos(t * 4.5 + rnd * 12));
        ctx.scale(1, facetTilt);
        ctx.globalAlpha = alpha * (1 - p * 0.9) * (isHeroShard ? 0.92 : (v === 1 ? 0.58 : 0.88));

        // Razor-sharp crystalline triangular glass shard with bright specular facet edge!
        ctx.beginPath();
        ctx.moveTo(0, -sz * 1.15);
        ctx.lineTo(sz * 0.95, sz * 0.65);
        ctx.lineTo(-sz * 0.82, sz * 0.42);
        ctx.closePath();
        ctx.fillStyle = isHeroShard
          ? (rnd > 0.5 ? creamColor : blueColor)
          : (v === 2 ? blueColor : (v === 3 ? creamColor : '#1E293B'));
        ctx.fill();
        if (isHeroShard || p > 0.14) {
          ctx.strokeStyle = isHeroShard ? '#FFFFFF' : accentColor;
          ctx.lineWidth = isHeroShard ? 1.8 : 1.0;
          ctx.stroke();
        }
        ctx.restore();
      }
    }
    ctx.restore();
  }

  /**
   * Living Miracle Milk Soul Compositor:
   *  - Seamlessly feathers the lower 16% shoulder crop into cosmic stardust mist (ZERO cut seam!)
   *  - Animates 5 live twinkling Gemini 4-point star flares directly along her constellation collar!
   *  - Pulses a soft living starlight halo on her luminous white right eye & falling teardrop!
   */
  drawLivingMiracleSoul(ctx, art, cx, bottomY = 1084, height = 940, {
    t = 0,
    alpha = 1,
    audioRms = 0.2,
    reveal = 1,
  } = {}) {
    const img = art.miracleSoul || art.coverCutout;
    if (!img || alpha <= 0.002) return;

    const aspect = img.width / img.height;
    const h = Math.round(height);
    const w = Math.round(h * aspect);
    this._ensure(this._workC, w, h);
    const wc = this._workCtx;
    wc.clearRect(0, 0, w, h);
    wc.drawImage(img, 0, 0, w, h);

    // Subtle galaxy-tint screen integration & bottom-edge cosmic mist dissolve (ZERO hard seam!)
    wc.save();
    wc.globalCompositeOperation = 'destination-out';
    const g = wc.createLinearGradient(0, h * 0.80, 0, h);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(0.65, 'rgba(0,0,0,0.45)');
    g.addColorStop(1, 'rgba(0,0,0,1)');
    wc.fillStyle = g;
    wc.fillRect(0, h * 0.80, w, h * 0.20 + 4);
    wc.restore();

    const x = cx - w * 0.5;
    const y = bottomY - h;

    ctx.save();
    ctx.globalAlpha *= alpha;
    // Soft ambient cosmic backlight behind her hair
    const bgGlow = ctx.createRadialGradient(cx, y + h * 0.48, 30, cx, y + h * 0.48, h * 0.62);
    bgGlow.addColorStop(0, `rgba(96, 165, 250, ${(0.28 + audioRms * 0.16).toFixed(3)})`);
    bgGlow.addColorStop(0.5, 'rgba(168, 85, 247, 0.10)');
    bgGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = bgGlow;
    ctx.fillRect(x - 200, y - 100, w + 400, h + 200);

    // Draw feathered Miracle Milk starry maiden
    ctx.drawImage(this._workC, x, y, w, h);

    // Live animated Gemini starlight flares pinned to her exact neck constellation collar!
    // (Measured in normalized coordinates on tight-cropped 1800x1600 miracle_soul.png)
    const collarStars = [
      [0.422, 0.822], [0.460, 0.834], [0.502, 0.839], [0.544, 0.834], [0.582, 0.822],
    ];
    for (let i = 0; i < collarStars.length; i++) {
      const [nx, ny] = collarStars[i];
      const pulse = 0.55 + 0.45 * Math.sin(t * 4.2 + i * 0.9);
      drawGeminiStar(ctx, x + nx * w, y + ny * h, (10 + pulse * 10) * reveal, {
        color: '#FFFFFF', glow: 18, alpha: alpha * (0.45 + 0.55 * pulse),
      });
    }

    // Living starlight glint on her luminous white right eye & forehead constellation star!
    const eyePulse = 0.7 + 0.3 * Math.sin(t * 2.8);
    drawGeminiStar(ctx, x + 0.398 * w, y + 0.525 * h, 18 * eyePulse, {
      color: '#FFFFFF', glow: 28, alpha: alpha * 0.72 * reveal,
    });
    drawGeminiStar(ctx, x + 0.452 * w, y + 0.118 * h, 14 * (1.2 - eyePulse * 0.3), {
      color: '#E0F2FE', glow: 22, alpha: alpha * 0.85 * reveal,
    });

    ctx.restore();
  }

  /**
   * V5 MIRACLE MILK PROCEDURAL POINT-CLOUD CONSTELLATION ENGINE!
   * Projects 1,650 starlight samples extracted directly from the Miracle Milk album soul into
   * true 3D rotating orbital space — honoring the album art as a pure code-driven celestial nebula veil
   * that harmonizes 100% with our cohesive 3-ink Risograph finale (`maiden_finale_peaceful`)!
   */
  drawMiraclePointCloud(ctx, art, cx, cy, scale = 420, {
    t = 0,
    alpha = 0.85,
    swirl = 0.35, // 0 = coherent 3D holographic portrait silhouette, 1 = expanding spiral galaxy veil!
    rotY = 0,
    tiltX = 0.14,
  } = {}) {
    const cloud = art.miracleCloud;
    if (!cloud || cloud.length === 0 || alpha <= 0.002) return;
    const cam = { cx, cy, fov: scale * 3.1, camZ: 4.6, rx: tiltX, ry: rotY };

    ctx.save();
    for (let i = 0; i < cloud.length; i++) {
      const [nx, ny, r, g, b, sz] = cloud[i];
      const rnd = hash1(i * 13.7);
      const ang = Math.atan2(ny, nx) + swirl * (2.2 + rnd * 2.8) + t * (0.18 + rnd * 0.25) * swirl;
      const rad = Math.hypot(nx, ny) * (1 + swirl * (0.65 + rnd * 0.95));
      const x3 = (1 - swirl) * nx + swirl * Math.cos(ang) * rad;
      const y3 = (1 - swirl) * ny + swirl * Math.sin(ang) * rad * 0.72 - swirl * rnd * 0.28;
      const z3 = Math.sin(nx * 2.4 + ny * 1.9 + t * 0.7) * (0.35 + swirl * 0.85) + (rnd - 0.5) * swirl * 1.1;

      const p = project3D(x3, y3, z3, cam);
      if (p.z < 0.4) continue;
      const tw = 0.55 + 0.45 * Math.sin(t * (2.5 + rnd * 4.0) + i);
      const pr = Math.max(0.8, sz * (p.s / (scale * 0.85)) * (0.72 + tw * 0.38));

      ctx.globalAlpha = alpha * tw * clamp(1.15 - p.z * 0.14, 0.2, 1.0);
      ctx.fillStyle = `rgb(${Math.min(255, r + 40)},${Math.min(255, g + 55)},${Math.min(255, b + 75)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, pr, 0, Math.PI * 2);
      ctx.fill();
      if (i % 48 === 0 && pr > 1.6) {
        drawGeminiStar(ctx, p.x, p.y, pr * 3.2, { color: '#E0F2FE', glow: 10, alpha: alpha * tw * 0.75 });
      }
    }
    ctx.restore();
  }

  /**
   * V5 MIRACLE MILK CRYSTALLINE MEMORY PRISM ORNAMENT!
   * Encases `miracle_soul.png` inside a spinning faceted 3D crystalline hexagonal memory jewel
   * with chromatic glass dispersion & delicate constellation orbital rings — turning the album
   * artwork into an iconic symbolic heirloom ornament rather than a clashing pasted portrait!
   */
  drawMiraclePrismJewel(ctx, art, cx, cy, radius = 92, {
    t = 0,
    alpha = 0.92,
    spin = 0.25,
    label = 'MEM // MIRACLE_MILK',
  } = {}) {
    if (alpha <= 0.002) return;
    const img = art.miracleSoul || art.coverCutout;

    ctx.save();
    ctx.globalAlpha *= alpha;
    // Soft prismatic crystal halo behind jewel
    const halo = ctx.createRadialGradient(cx, cy, radius * 0.2, cx, cy, radius * 2.1);
    halo.addColorStop(0, 'rgba(125, 211, 252, 0.42)');
    halo.addColorStop(0.5, 'rgba(192, 132, 252, 0.16)');
    halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(cx, cy, radius * 2.1, 0, Math.PI * 2); ctx.fill();

    // Faceted 6-point crystalline jewel aperture (graceful pure-code star core when external cover is omitted)
    const drawFacetPath = (r, rotOff = 0) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5 + rotOff;
        const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
    };

    ctx.save();
    drawFacetPath(radius, Math.sin(t * spin) * 0.12);
    ctx.clip();
    ctx.fillStyle = '#070E24';
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
    if (img) {
      const sz = radius * 2.08;
      const aspect = img.width / img.height;
      const dw = sz * aspect, dh = sz;
      ctx.globalAlpha = alpha * 0.88;
      ctx.drawImage(img, cx - dw * 0.5, cy - dh * 0.48, dw, dh);
      ctx.globalCompositeOperation = 'color';
      ctx.fillStyle = 'rgba(59, 130, 246, 0.72)';
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
    } else {
      drawGeminiStar(ctx, cx, cy, radius * 0.52, { color: '#E0F2FE', glow: 28, alpha });
    }
    ctx.globalCompositeOperation = 'screen';
    const sheen = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
    sheen.addColorStop(0, 'rgba(224,242,254,0.42)');
    sheen.addColorStop(0.35, 'rgba(56,189,248,0.12)');
    sheen.addColorStop(0.68, 'rgba(192,132,252,0.20)');
    sheen.addColorStop(1, 'rgba(255,255,255,0.34)');
    ctx.fillStyle = sheen;
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
    ctx.globalCompositeOperation = 'source-over';
    ctx.restore();

    // Orbiting miniature sapphire halo ring + double beveled crystal border!
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.55)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(cx, cy, radius * 1.48, radius * 0.42, -0.35, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#7DD3FC'; ctx.lineWidth = 2.8;
    drawFacetPath(radius, Math.sin(t * spin) * 0.12); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.78)'; ctx.lineWidth = 1.4;
    drawFacetPath(radius * 1.15, -Math.sin(t * spin) * 0.12 + Math.PI / 6); ctx.stroke();

    // Tiny orbital stars & technical heirloom label
    drawGeminiStar(ctx, cx, cy - radius * 1.14, 14, { color: '#FFFFFF', glow: 16, alpha });
    if (label) {
      ctx.fillStyle = '#93C5FD'; ctx.font = '700 13px "Cascadia Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText(label, cx, cy + radius * 1.42);
    }
    ctx.restore();
  }
}
