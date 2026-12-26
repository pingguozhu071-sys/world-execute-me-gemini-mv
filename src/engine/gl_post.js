/**
 * Real-Time GPU WebGL2 Dual-Buffer Scene Transition & Filmic Optical Compositor (V7)
 *
 * Runs natively on the GPU over the rendered Canvas2D+WebGL2 scene buffers with ZERO
 * CPU-GPU readback (VideoFrame reads straight from this WebGL2 `#stage` canvas!):
 *
 *  7 True Scene-A -> Scene-B GPU GLSL 300 es Morphing Transitions:
 *    1: `slitScan`       — Chronophotography temporal column slit-scan & luma smear
 *    2: `voronoiShatter` — 3D Voronoi crystal glass shard fracture with RGB dispersion
 *    3: `crimsonBleed`   — Domain-warped viscous crimson arterial blood-ink luma dissolve
 *    4: `kerrPortal`     — Relativistic Kerr black-hole Einstein lens wormhole portal
 *    5: `hyperZoom`      — 12-tap radial optical motion-blur architectural hyper-zoom
 *    6: `datamoshTear`   — Block-vector datamosh displacement & phosphor RGB snap
 *    7: `irisMatch`      — Concentric anamorphic chromatic-dispersion aperture lock
 *
 *  Always-On Per-Frame GPU Cinema Optics Pass:
 *    - 12-tap dual-radius anamorphic film halation & CRT phosphor bloom
 *    - Dynamic optical edge chromatic aberration driven by real HPSS percussive flux
 *    - Visceral crimson heartbeat vignette & subtle scan-tear in Acts 5–7
 *    - Tactile Risograph print micro-grain & true GPU horizontal phosphor CRT collapse
 */

const VERT = `#version 300 es
precision highp float;
const vec2 P[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
out vec2 v_uv;
void main() {
  vec2 p = P[gl_VertexID];
  v_uv = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5); // Flip Y for Canvas2D top-left origin!
  gl_Position = vec4(p, 0.0, 1.0);
}
`;

const FRAG = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform sampler2D u_texA;
uniform sampler2D u_texB;
uniform int   u_transType;    // 0=none, 1=slitScan, 2=voronoiShatter, 3=crimsonBleed, 4=kerrPortal, 5=hyperZoom, 6=datamoshTear, 7=irisMatch
uniform float u_transProg;    // 0..1 eased scene blend
uniform float u_transDir;     // +1 or -1
uniform float u_time;
uniform float u_bloom;
uniform float u_ca;           // optical edge chromatic aberration
uniform float u_crimsonPulse; // visceral Act 5-7 crimson vignette & halation warmth
uniform float u_tear;         // controlled scanline tear intensity
uniform float u_vignette;
uniform float u_crtCollapse;
uniform float u_fadeBlack;
uniform vec2  u_res;

const float PI = 3.14159265359;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x),
    mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = m * p * 2.04;
    a *= 0.5;
  }
  return v;
}

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

vec3 sampleA(vec2 uv) {
  return texture(u_texA, clamp(uv, vec2(0.0005), vec2(0.9995))).rgb;
}
vec3 sampleB(vec2 uv) {
  return texture(u_texB, clamp(uv, vec2(0.0005), vec2(0.9995))).rgb;
}

// =========================================================================
// 7 TRUE DUAL-SCENE GPU TRANSITION SHADERS (Scene A -> Scene B)
// =========================================================================
vec3 evalTransition(vec2 uv) {
  float p = clamp(u_transProg, 0.0, 1.0);
  float peak = sin(p * PI);
  vec2 pCentered = (uv - 0.5) * vec2(u_res.x / u_res.y, 1.0);

  // 0: Single-scene active render
  if (u_transType == 0 || p <= 0.001) {
    return sampleA(uv);
  }
  if (p >= 0.999) {
    return sampleB(uv);
  }

  // 1: SLIT-SCAN CHRONOPHOTOGRAPHY OPTICAL WARP (sleek filmic streak, zero neon Moiré!)
  if (u_transType == 1) {
    float dir = u_transDir;
    float sweep = dir > 0.0 ? uv.x : (1.0 - uv.x);
    float bandDelay = sweep * 0.45 + sin(uv.y * 12.0 + u_time * 6.0) * 0.015;
    float localP = clamp((p * 1.45 - bandDelay), 0.0, 1.0);
    float streak = sin(localP * PI);
    float lumaA = luma(sampleA(uv));
    vec2 smearA = vec2(-dir * streak * (0.065 + 0.045 * lumaA), 0.0);
    vec2 smearB = vec2(dir * (1.0 - localP) * 0.055 * streak, 0.0);
    float ca = 0.0065 * streak;
    vec3 colA = vec3(
      sampleA(uv + smearA + vec2(ca, 0.0)).r,
      sampleA(uv + smearA).g,
      sampleA(uv + smearA - vec2(ca, 0.0)).b
    );
    vec3 colB = vec3(
      sampleB(uv + smearB + vec2(ca, 0.0)).r,
      sampleB(uv + smearB).g,
      sampleB(uv + smearB - vec2(ca, 0.0)).b
    );
    vec3 col = mix(colA, colB, smoothstep(0.28, 0.72, localP));
    float slitLine = exp(-abs(localP - 0.5) * 34.0);
    col += mix(vec3(0.45, 0.82, 1.0), vec3(1.0, 0.96, 0.94), 0.45) * slitLine * 0.65;
    return col;
  }

  // 2: 3D VORONOI CRYSTAL SHARD FRACTURE & RGB DISPERSION WIPE
  if (u_transType == 2) {
    vec2 gv = pCentered * 6.5;
    vec2 iCell = floor(gv);
    vec2 fCell = fract(gv);
    float minD = 9.0, secondD = 9.0;
    vec2 bestId = vec2(0.0);
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 nb = vec2(float(x), float(y));
        vec2 rnd = hash22(iCell + nb + vec2(3.1, 7.7));
        vec2 pt = nb + 0.18 + 0.64 * rnd;
        float d = length(fCell - pt);
        if (d < minD) {
          secondD = minD;
          minD = d;
          bestId = iCell + nb;
        } else if (d < secondD) {
          secondD = d;
        }
      }
    }
    float edge = smoothstep(0.06, 0.008, secondD - minD);
    vec2 cellRnd = hash22(bestId + vec2(11.3, 5.9));
    float cellDelay = cellRnd.x * 0.45 + length(pCentered) * 0.16;
    float shardP = clamp((p * 1.62 - cellDelay) / 0.58, 0.0, 1.0);
    if (shardP < 0.78) {
      // Outgoing shard flies outward, tilts & refracts RGB!
      float fly = shardP * shardP;
      vec2 dirOut = normalize(pCentered + (cellRnd - 0.5) * 0.4 + vec2(1e-4));
      vec2 suv = uv - dirOut * fly * 0.22;
      float ca = 0.014 * fly;
      vec3 cA = vec3(sampleA(suv + dirOut * ca).r, sampleA(suv).g, sampleA(suv - dirOut * ca).b);
      vec3 bevel = mix(vec3(0.35, 0.78, 1.0), vec3(1.0, 0.18, 0.34), step(0.5, u_crimsonPulse));
      cA += bevel * edge * (0.55 + 0.85 * fly);
      // Slight fade into Scene B right as shard peels away
      return mix(cA, sampleB(uv), smoothstep(0.52, 0.78, shardP));
    } else {
      vec3 cB = sampleB(uv);
      float residualEdge = edge * (1.0 - smoothstep(0.78, 1.0, shardP));
      return cB + vec3(1.0, 0.94, 0.92) * residualEdge * 0.55;
    }
  }

  // 3: VISCOUS CRIMSON ARTERIAL BLOOD-INK FLUID LUMA DISSOLVE
  if (u_transType == 3) {
    vec2 q = pCentered * 2.6;
    vec2 w1 = vec2(fbm(q + vec2(0.0, u_time * 0.4)), fbm(q + vec2(5.2, 1.3)));
    vec2 w2 = vec2(fbm(q + 3.2 * w1 + vec2(1.7, 9.2)), fbm(q + 3.2 * w1 + vec2(8.3, 2.8)));
    float inkField = fbm(q + 2.8 * w2);
    // Gravity drip bias: ink cascades faster down vertical tendrils!
    float drip = fbm(vec2(uv.x * 16.0, uv.y * 2.4 - p * 2.2)) * 0.24;
    float lA = luma(sampleA(uv));
    float maskVal = inkField * 0.68 + drip + (1.0 - lA) * 0.22;
    float thresh = mix(-0.18, 1.18, p);
    float diff = maskVal - thresh;

    vec2 refractOff = (w2 - 0.5) * 0.055 * peak;
    vec3 colA = sampleA(uv + refractOff * (1.0 - p));
    vec3 colB = sampleB(uv - refractOff * p);

    // Thick wet arterial crimson-black ink meniscus right along the dissolving frontier!
    float bleedBand = smoothstep(0.14, 0.0, abs(diff));
    float coreCrimson = smoothstep(0.065, 0.0, abs(diff));
    vec3 col = diff > 0.0 ? colA : colB;
    vec3 wetInk = mix(vec3(0.45, 0.01, 0.07), vec3(0.96, 0.06, 0.22), coreCrimson);
    col = mix(col, wetInk, bleedBand * 0.92 * peak);
    col += vec3(1.0, 0.85, 0.88) * pow(coreCrimson, 3.0) * 0.48 * peak;
    return col;
  }

  // 4: RELATIVISTIC KERR BLACK-HOLE GRAVITATIONAL LENS WORMHOLE PORTAL
  if (u_transType == 4) {
    float r = length(pCentered);
    float a = atan(pCentered.y, pCentered.x);
    float portalR = mix(0.0, 1.48, pow(p, 1.15));
    float ringDist = r - portalR;

    if (ringDist < 0.0) {
      // Inside expanding wormhole: Scene B zooms smoothly out of the event horizon with lens swirl!
      float innerFade = clamp(-ringDist / max(0.08, portalR), 0.0, 1.0);
      float twist = (1.0 - innerFade) * 0.42 * peak;
      float cs = cos(twist), sn = sin(twist);
      vec2 sp = mat2(cs, -sn, sn, cs) * pCentered * mix(0.84, 1.0, p);
      vec2 buv = sp / vec2(u_res.x / u_res.y, 1.0) + 0.5;
      vec3 cB = sampleB(buv);
      float photonRim = exp(-abs(ringDist) * 26.0);
      vec3 rimCol = mix(vec3(0.32, 0.78, 1.0), vec3(1.0, 0.14, 0.32), u_crimsonPulse);
      return cB + (rimCol * 1.4 + vec3(1.0)) * photonRim * peak;
    } else {
      // Outside wormhole: Scene A gets gravitationally bent & spaghettified around the horizon!
      float pull = (0.095 * peak) / max(0.04, ringDist + 0.06);
      float swirl = pull * 0.65;
      float cs = cos(swirl), sn = sin(swirl);
      vec2 warped = mat2(cs, -sn, sn, cs) * (pCentered * (1.0 - clamp(pull * 0.45, 0.0, 0.6)));
      vec2 auv = warped / vec2(u_res.x / u_res.y, 1.0) + 0.5;
      float ca = pull * 0.08;
      vec2 dir = normalize(pCentered + vec2(1e-4));
      vec3 cA = vec3(sampleA(auv + dir * ca).r, sampleA(auv).g, sampleA(auv - dir * ca).b);
      float photonRim = exp(-abs(ringDist) * 24.0);
      vec3 rimCol = mix(vec3(0.32, 0.78, 1.0), vec3(1.0, 0.14, 0.32), u_crimsonPulse);
      return cA + (rimCol * 1.5 + vec3(1.0, 0.94, 0.90)) * photonRim * peak;
    }
  }

  // 5: 12-TAP RADIAL OPTICAL MOTION-BLUR ARCHITECTURAL HYPER-ZOOM
  if (u_transType == 5) {
    vec2 d = uv - 0.5;
    vec3 accA = vec3(0.0), accB = vec3(0.0);
    float blurAmt = 0.24 * peak;
    for (int i = 0; i < 10; i++) {
      float fi = float(i) / 9.0;
      float scA = 1.0 - fi * blurAmt * (0.4 + 0.6 * p) - p * 0.28;
      float scB = 1.0 + fi * blurAmt * (1.0 - p) + (1.0 - p) * 0.24;
      accA += sampleA(0.5 + d * max(0.15, scA));
      accB += sampleB(0.5 + d * scB);
    }
    accA /= 10.0;
    accB /= 10.0;
    vec3 col = mix(accA, accB, smoothstep(0.24, 0.76, p));
    col += vec3(0.45, 0.80, 1.0) * exp(-length(pCentered) * 2.2) * peak * 0.28;
    return col;
  }

  // 6: BLOCK-VECTOR DATAMOSH & PHOSPHOR RGB SNAP (tight architectural telemetry shift!)
  if (u_transType == 6) {
    float rowId = floor(uv.y * 22.0);
    float colId = floor(uv.x * 12.0);
    float rRow = hash12(vec2(rowId, floor(u_time * 24.0) + 1.3));
    float rBlk = hash12(vec2(colId, rowId * 3.7));
    float tearX = (rRow - 0.5) * 0.11 * peak * step(0.45, rRow);
    vec2 muv = vec2(clamp(uv.x + tearX, 0.001, 0.999), uv.y);
    float cut = step(rBlk * 0.65 + 0.15, p);
    float ca = 0.007 * peak;
    vec3 cA = vec3(sampleA(muv + vec2(ca, 0.0)).r, sampleA(muv).g, sampleA(muv - vec2(ca, 0.0)).b);
    vec3 cB = vec3(sampleB(muv - vec2(ca, 0.0)).r, sampleB(muv).g, sampleB(muv + vec2(ca, 0.0)).b);
    vec3 col = mix(cA, cB, cut);
    if (rRow > 0.93 && peak > 0.42) {
      col = mix(col, mix(vec3(0.22, 0.68, 1.0), vec3(0.92, 0.08, 0.24), u_crimsonPulse), 0.35);
    }
    return col;
  }

  // 7: CONCENTRIC ANAMORPHIC CHROMATIC APERTURE IRIS MATCH-CUT
  {
    float r = length(pCentered);
    float irisR = mix(0.0, 1.45, smoothstep(0.0, 1.0, p));
    float band = smoothstep(0.08, -0.02, r - irisR);
    float ring = exp(-abs(r - irisR) * 32.0);
    float ca = 0.015 * ring * peak;
    vec2 dir = normalize(pCentered + vec2(1e-4));
    vec3 cA = vec3(sampleA(uv + dir * ca).r, sampleA(uv).g, sampleA(uv - dir * ca).b);
    vec3 cB = vec3(sampleB(uv - dir * ca).r, sampleB(uv).g, sampleB(uv + dir * ca).b);
    vec3 col = mix(cA, cB, band);
    col += mix(vec3(0.55, 0.88, 1.0), vec3(1.0, 0.16, 0.35), u_crimsonPulse) * ring * 1.15 * peak;
    return col;
  }
}

void main() {
  vec2 uv = v_uv;

  // True GPU Horizontal CRT Phosphor Collapse at 207.35..208.15s
  if (u_crtCollapse > 0.001) {
    float c = clamp(u_crtCollapse, 0.0, 1.0);
    float scaleY = max(0.004, 1.0 - pow(c, 0.75));
    float scaleX = c < 0.72 ? 1.0 : max(0.008, 1.0 - (c - 0.72) / 0.28);
    vec2 cuv = (uv - 0.5) / vec2(scaleX, scaleY) + 0.5;
    if (cuv.x < 0.0 || cuv.x > 1.0 || cuv.y < 0.0 || cuv.y > 1.0) {
      float slit = exp(-abs(uv.y - 0.5) * (60.0 + c * 220.0)) * exp(-abs(uv.x - 0.5) * (1.2 + c * 10.0));
      vec3 glow = mix(vec3(1.0, 0.16, 0.34), vec3(1.0, 0.96, 0.96), smoothstep(0.3, 1.0, slit));
      outColor = vec4(glow * slit * (1.4 - c * 0.4), 1.0);
      return;
    }
    uv = cuv;
  }

  // Subtle horizontal glitch scanline tear in Act 6 breakdown
  if (u_tear > 0.01) {
    float band = floor(uv.y * 42.0);
    float rn = hash12(vec2(band, floor(u_time * 36.0)));
    if (rn > 0.935) {
      uv.x = fract(uv.x + (rn - 0.965) * 0.55 * u_tear);
    }
  }

  // Primary Scene / Dual-Scene Transition Evaluation
  vec3 col = evalTransition(uv);

  // Subtle Optical Edge Chromatic Aberration (only on outer corners — crystal-sharp center!)
  vec2 pC = uv - 0.5;
  float r2 = dot(pC, pC);
  if (u_ca > 0.0001 && u_transType == 0) {
    vec2 off = pC * r2 * u_ca;
    float rCh = sampleA(uv + off).r;
    float bCh = sampleA(uv - off).b;
    col = vec3(mix(col.r, rCh, 0.65), col.g, mix(col.b, bCh, 0.65));
  }

  // Real-Time 10-Tap Dual-Scale Anamorphic Film Halation & Phosphor Bloom!
  if (u_bloom > 0.005) {
    vec2 px = 1.0 / u_res;
    vec3 glow = vec3(0.0);
    // Horizontal anamorphic streak taps + soft radial halation taps
    const vec2 TAPS[10] = vec2[10](
      vec2(-10.0, 0.0), vec2(-4.5, 0.0), vec2(4.5, 0.0), vec2(10.0, 0.0),
      vec2(-18.0, 0.0), vec2(18.0, 0.0),
      vec2(0.0, -5.0),  vec2(0.0, 5.0),
      vec2(-6.0, -6.0), vec2(6.0, 6.0)
    );
    for (int i = 0; i < 10; i++) {
      vec3 s = (u_transType == 0)
        ? sampleA(uv + TAPS[i] * px * 2.2)
        : mix(sampleA(uv + TAPS[i] * px * 2.2), sampleB(uv + TAPS[i] * px * 2.2), u_transProg);
      float lum = luma(s);
      // Threshold highlights cleanly so dark ink & crisp text stay razor-sharp!
      vec3 bright = max(s - vec3(0.58), vec3(0.0)) * smoothstep(0.52, 0.96, lum);
      float w = (i < 6) ? 0.13 : 0.08;
      glow += bright * w;
    }
    // 35mm cinema halation: warm crimson-rose edge tint on intense highlights in dark acts!
    vec3 halationTint = mix(vec3(0.88, 0.95, 1.0), vec3(1.0, 0.56, 0.64), u_crimsonPulse * 0.65);
    col += glow * halationTint * u_bloom;
  }

  // Visceral Crimson Heartbeat Edge Vignette (Acts 5-7) + Clean Cinema Framing Vignette
  float vig = smoothstep(0.22, 0.92, r2 * 1.95);
  col *= (1.0 - vig * u_vignette);
  if (u_crimsonPulse > 0.01) {
    float edgeBlood = smoothstep(0.32, 0.95, r2 * 2.05);
    col = mix(col, col * vec3(1.12, 0.45, 0.52) + vec3(0.18, 0.005, 0.03), edgeBlood * u_crimsonPulse * 0.45);
  }

  // Tactile Risograph Fine Micro-Grain (100% deterministic per 24fps film cadence!)
  float g = (hash12(floor(gl_FragCoord.xy * 0.75) + vec2(floor(u_time * 24.0) * 17.3, 5.1)) - 0.5) * 0.024;
  col += vec3(g);

  // Clean Fade to Black at 0.00..0.28s
  col *= (1.0 - clamp(u_fadeBlack, 0.0, 1.0));
  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const TRANSITION_TYPE = {
  none: 0,
  slitScan: 1,
  voronoiShatter: 2,
  crimsonBleed: 3,
  kerrPortal: 4,
  hyperZoom: 5,
  datamoshTear: 6,
  irisMatch: 7,
};

export class GLPostCompositor {
  constructor(stageCanvas) {
    this.canvas = stageCanvas;
    this.gl = stageCanvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    this.ok = false;
    if (!this.gl) return;
    this._init();
  }

  _compile(type, src) {
    const gl = this.gl;
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('[GLPost Shader Error]', gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  _makeTex(unit) {
    const gl = this.gl;
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return tex;
  }

  _init() {
    const gl = this.gl;
    const vs = this._compile(gl.VERTEX_SHADER, VERT);
    const fs = this._compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('[GLPost Link Error]', gl.getProgramInfoLog(prog));
      return;
    }
    this.prog = prog;
    this.vao = gl.createVertexArray();
    this.texA = this._makeTex(0);
    this.texB = this._makeTex(1);

    this.u = {
      texA: gl.getUniformLocation(prog, 'u_texA'),
      texB: gl.getUniformLocation(prog, 'u_texB'),
      transType: gl.getUniformLocation(prog, 'u_transType'),
      transProg: gl.getUniformLocation(prog, 'u_transProg'),
      transDir: gl.getUniformLocation(prog, 'u_transDir'),
      time: gl.getUniformLocation(prog, 'u_time'),
      bloom: gl.getUniformLocation(prog, 'u_bloom'),
      ca: gl.getUniformLocation(prog, 'u_ca'),
      crimsonPulse: gl.getUniformLocation(prog, 'u_crimsonPulse'),
      tear: gl.getUniformLocation(prog, 'u_tear'),
      vignette: gl.getUniformLocation(prog, 'u_vignette'),
      crtCollapse: gl.getUniformLocation(prog, 'u_crtCollapse'),
      fadeBlack: gl.getUniformLocation(prog, 'u_fadeBlack'),
      res: gl.getUniformLocation(prog, 'u_res'),
    };
    this.ok = true;
  }

  composite(canvasA, canvasB = null, {
    transType = 0,
    transProg = 0,
    transDir = 1,
    t = 0,
    bloom = 0.55,
    ca = 0.008,
    crimsonPulse = 0,
    tear = 0,
    vignette = 0.26,
    crtCollapse = 0,
    fadeBlack = 0,
  } = {}) {
    if (!this.ok) return;
    const gl = this.gl;
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.useProgram(this.prog);
    gl.bindVertexArray(this.vao);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.texA);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvasA);

    if (canvasB && transType > 0) {
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, this.texB);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvasB);
    } else {
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, this.texA);
    }

    gl.uniform1i(this.u.texA, 0);
    gl.uniform1i(this.u.texB, 1);
    gl.uniform1i(this.u.transType, transType);
    gl.uniform1f(this.u.transProg, transProg);
    gl.uniform1f(this.u.transDir, transDir);
    gl.uniform1f(this.u.time, t);
    gl.uniform1f(this.u.bloom, bloom);
    gl.uniform1f(this.u.ca, ca);
    gl.uniform1f(this.u.crimsonPulse, crimsonPulse);
    gl.uniform1f(this.u.tear, tear);
    gl.uniform1f(this.u.vignette, vignette);
    gl.uniform1f(this.u.crtCollapse, crtCollapse);
    gl.uniform1f(this.u.fadeBlack, fadeBlack);
    gl.uniform2f(this.u.res, this.canvas.width, this.canvas.height);

    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}
