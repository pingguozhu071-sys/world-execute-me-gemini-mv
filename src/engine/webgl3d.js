/**
 * Real-Time GPU WebGL2 3D Celestial, Gargantua, Eclipse, Cymatics & Dawn Shader Engine (V5 — 15 Worlds!)
 *
 *   0: Relativistic Star-Gate & Volumetric Spacetime Curvature
 *   1: Twin-Star Prismatic Aurora & Orbital Nebula
 *   2: GPU Log-Polar Optical Spiral Vortex ("So dizzy" — user favorite!)
 *   3: UPGRADED 3D Hyperbolic Sacred-Geometry Kaleidoscope Tunnel ("The trance")
 *   4: UPGRADED Interstellar Gargantua Relativistic Lensed Black Hole Singularity (#39 / #41 / #42)
 *   5: TRUE 3D Raymarched Architectural Hyperspace Droste Corridor (#05 / #46)
 *   6: Volumetric Chromatic Starburst & Radial Halftone Shockwaves (#19 / #42 / #43 / #44)
 *   7: Weightless Antigravity Ascending Star-Dust & Deep Cosmic Void
 *   8: UPGRADED Cinematic Total Solar Eclipse + Magnetic Corona Loops + Backlit Clouds + Specular Ocean (#28)
 *   9: UPGRADED Blazing Sacred-Geometry Stained-Glass Cathedral Rose-Window + God-Rays (#26)
 *  10: High-Voltage Plasma Arcs & Phosphor Oscilloscope Field (#13 / #15)
 *  11: UPGRADED Swirling Chrono-Vortex Star-Trail Time-Warp + Comet Nebula (#17)
 *  12: NEW! Real-Time 26 Hz Chladni Cymatics Resonance (param1=0, #25) & Crystal Prism Caustics (param1=1, #22)
 *  13: NEW! Shinkai Radiant Golden-Azure Dawn Sky (param1=0, #49) & Nocturnal Aurora Star-Ocean (param1=1, #51-#52)
 *  14: NEW! Warped 3D Spacetime Gravity-Well Funnel & Hyperbolic Escape Grid (#32 / #48)
 *  15: V7 NEW! Viscous Domain-Warped Crimson Arterial Ink Fluid & Capillary Caustics (Acts 5-7 / #51-#52)
 *  16: V8 ENRICHED! True Pure-Code GLSL 3D SDF Raymarched Gothic Rose-Tracery Crimson Cathedral (#41 / #51)
 *  17: V8 NEW! Withered Cracked-Porcelain Ash & Entropy Desolation Void (#37 FRAGMENTS / #38 DISHEARTENED)
 */

const VERT_SRC = `#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
out vec2 v_uv;
void main() {
  vec2 p = POS[gl_VertexID];
  v_uv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`;

const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform float u_time;
uniform int   u_mode;
uniform float u_bass;
uniform float u_beat;
uniform float u_intensity;
uniform float u_param1;
uniform float u_param2;
uniform float u_invert;
uniform vec2  u_res;
uniform vec3  u_bg;
uniform vec3  u_accent;
uniform vec3  u_accent2;

const float PI = 3.14159265359;
const float TAU = 6.28318530718;

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = m * p * 2.02;
    a *= 0.5;
  }
  return v;
}

mat2 rot(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

float sdGeminiStar(vec2 p, float r) {
  p = abs(p);
  float d1 = length(p - vec2(r, r)) - r * 0.92;
  float d2 = max(p.x, p.y) - r;
  return max(d2, -d1);
}

vec3 starLayer(vec2 uv, float scale, float depth, float t, vec3 tint) {
  vec2 gv = fract(uv * scale) - 0.5;
  vec2 id = floor(uv * scale);
  vec3 col = vec3(0.0);
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 offs = vec2(float(x), float(y));
      float n = hash21(id + offs);
      if (n < 0.72) continue;
      vec2 sp = offs + vec2(fract(n * 34.12), fract(n * 91.73)) - 0.5;
      float d = length(gv - sp);
      float size = mix(0.014, 0.068, fract(n * 19.3)) * (0.7 + 0.3 * sin(t * (2.5 + n * 4.0) + n * 20.0));
      float glow = size / (d + 0.008);
      float flare = 0.0;
      if (n > 0.91) {
        vec2 dp = abs(gv - sp);
        flare = max(0.0, 1.0 - dp.x * 26.0) * max(0.0, 1.0 - dp.y * 5.0)
              + max(0.0, 1.0 - dp.y * 26.0) * max(0.0, 1.0 - dp.x * 5.0);
        flare *= 0.5 * smoothstep(0.36, 0.0, d);
      }
      vec3 sc = mix(vec3(0.97, 0.96, 0.93), tint, fract(n * 73.1));
      col += sc * (pow(clamp(glow * 0.14, 0.0, 1.6), 1.8) + flare) * depth;
    }
  }
  return col;
}

// Mode 0: Upgraded Volumetric Star-Gate + Relativistic Gravity Well + Nebula Sky
vec3 modeGravityGrid(vec2 p, float t) {
  vec3 col = u_bg;
  // Deep FBM atmospheric star-nebula in upper sky (no more dead empty black!)
  float neb = fbm(p * 1.9 + vec2(t * 0.06, -t * 0.04));
  float neb2 = fbm(p * 3.8 - vec2(t * 0.09, t * 0.05));
  col += mix(u_accent, u_accent2, neb2) * pow(neb, 1.8) * 0.34;

  // Starfield warp
  float fly = t * (0.35 + u_param1 * 0.8);
  for (int i = 0; i < 4; i++) {
    float z = fract(float(i) * 0.25 - fly * 0.14);
    float fade = smoothstep(0.0, 0.22, z) * smoothstep(1.0, 0.62, z);
    col += starLayer(p * rot(t * 0.03 + float(i)), mix(15.0, 2.5, z), fade * 0.78, t, mix(u_accent, u_accent2, z));
  }

  // Dual ceiling + floor relativistic spacetime wave lattice!
  float horizon = mix(0.02, -0.18, u_param2);
  float py = abs(p.y - horizon);
  float isFloor = step(p.y, horizon);
  if (py > 0.005) {
    float gz = 0.62 / py;
    float gx = p.x * gz;
    float r = length(vec2(gx, gz - 3.2));
    float well = sin(r * 2.6 - t * 4.0) * (0.16 + 0.18 * u_bass) * exp(-r * 0.22);
    vec2 gcoord = vec2(gx, gz + t * (2.2 + u_param1 * 3.4) + well * 1.8);
    vec2 f = abs(fract(gcoord * 0.7 - 0.5) - 0.5) / max(vec2(0.002), fwidth(gcoord * 0.7));
    float line = 1.0 - min(min(f.x, f.y), 1.0);
    float distFade = exp(-gz * 0.15) * smoothstep(0.0, 0.08, py);
    float ring = smoothstep(0.07, 0.0, abs(fract(r * 0.38 - t * 0.55) - 0.5) - 0.015);
    float planeWeight = mix(0.28, 1.0, isFloor); // Subtle ceiling mirror + bold floor!
    col += mix(u_accent, u_accent2, ring) * (line * 0.55 + ring * 0.45) * distFade * planeWeight * (0.8 + 0.45 * u_beat);
  }

  // Anamorphic star-horizon light flare
  float hGlow = exp(-abs(p.y - horizon) * 16.0) * (0.48 + 0.28 * u_beat);
  float centerSpike = exp(-length(vec2(p.x * 0.6, (p.y - horizon) * 5.0)) * 2.5);
  col += mix(u_accent, vec3(0.96, 0.97, 1.0), 0.55) * (hGlow + centerSpike * 0.55);
  return col;
}

// Mode 1: Twin-Star Prismatic Aurora & Orbital Star-Dust Nebula
vec3 modeAuroraNebula(vec2 p, float t) {
  vec3 col = u_bg;
  vec2 q = p * rot(t * 0.05);
  float n = fbm(q * 2.4 + vec2(t * 0.12, -t * 0.08));
  col += mix(u_accent, u_accent2, n) * n * 0.24;
  for (int i = 0; i < 4; i++) {
    float fi = float(i) + 1.0;
    float s = sin(q.x * (1.7 * fi) + t * (0.9 + 0.3 * fi) + cos(q.y * 2.4 - t * 0.5) * 1.4);
    float band = exp(-abs(q.y * 1.5 - s * 0.38) * (4.2 + fi * 1.2));
    col += mix(u_accent, u_accent2, float(i) / 3.0) * band * (0.28 + 0.2 * u_bass);
  }
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    col += starLayer(p + vec2(t * 0.02 * (fi + 1.0), -t * 0.03 * (fi + 1.0)), 7.0 + fi * 5.0, 0.62, t, mix(u_accent, u_accent2, fi * 0.5));
  }
  float halo = exp(-abs(length(p) - (0.50 + 0.05 * u_beat)) * 20.0);
  col += mix(u_accent, vec3(0.97, 0.97, 1.0), 0.5) * halo * 0.52;
  return col;
}

// Mode 2: GPU Log-Polar Optical Spiral Vortex ("So dizzy so dizzy" — User Favorite!)
vec3 modeDizzyVortex(vec2 p, float t) {
  float r = length(p) + 0.001;
  float a = atan(p.y, p.x);
  float spin = t * (4.4 + u_param1 * 4.2);
  float logR = log(r);
  float arms = 10.0;
  float sR = sin(a * arms + logR * 12.0 - spin + 0.20);
  float sG = sin(a * arms + logR * 12.0 - spin);
  float sB = sin(a * arms + logR * 12.0 - spin - 0.20);
  float rings = sin(logR * 18.0 - spin * 1.4);
  vec3 pat = vec3(
    smoothstep(-0.14, 0.14, sR * rings),
    smoothstep(-0.14, 0.14, sG * rings),
    smoothstep(-0.14, 0.14, sB * rings)
  );
  vec3 col = mix(u_bg, mix(u_accent, vec3(0.96, 0.95, 0.91), pat.g * 0.68), pat);
  float pulse = exp(-abs(fract(logR * 1.5 - t * 2.2) - 0.5) * 16.0);
  col += u_accent2 * pulse * 0.48 * (0.6 + 0.5 * u_beat);
  col *= smoothstep(0.02, 0.14, r);
  return col;
}

// Mode 3: V5.1 POLISHED — Silky Jewel-Toned 3D Hyperbolic Sacred-Geometry Prism Kaleidoscope (#30 The Trance!)
vec3 modeKaleidoscope(vec2 p, float t) {
  float r = length(p) + 0.001;
  float a0 = atan(p.y, p.x);
  vec3 col = u_bg;

  // Smooth silky 12-fold hyperbolic cathedral tunnel (zero noisy high-freq confetti!)
  float logR = log(r);
  float twist = a0 + sin(logR * 1.4 - t * 0.85) * 0.38 - t * 0.28;
  float seg = TAU / 12.0;
  float fa = abs(mod(twist, seg) - seg * 0.5);
  vec2 kp = vec2(cos(fa), sin(fa)) * r;

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float z = fract(fi / 6.0 - t * 0.26);
    float sc = mix(3.4, 0.45, pow(z, 1.35));
    float fade = smoothstep(0.0, 0.20, z) * smoothstep(1.0, 0.62, z);

    vec2 qR = fract(kp * sc * rot(t * 0.24 + fi * 0.35) - vec2(t * 0.18, 0.0)) - 0.5;
    vec2 qB = fract(kp * sc * 1.02 * rot(t * 0.24 + fi * 0.35 + 0.025) - vec2(t * 0.18, 0.0)) - 0.5;
    float dR = abs(sdGeminiStar(qR * rot(t * 0.42 + fi), 0.34));
    float dB = abs(sdGeminiStar(qB * rot(t * 0.42 + fi), 0.34));

    vec3 prism = vec3(
      clamp(0.011 / (dR + 0.008), 0.0, 1.6),
      clamp(0.011 / (min(dR, dB) + 0.009), 0.0, 1.5),
      clamp(0.014 / (dB + 0.007), 0.0, 1.8)
    );
    // Pure luminous Sapphire -> Electric Violet -> Cyan prism palette (zero muddy yellow/green!)
    vec3 tint = mix(u_accent, u_accent2, 0.5 + 0.5 * sin(logR * 3.0 - t * 2.0 + fi));
    if (mod(fi, 2.0) < 0.5) tint = mix(tint, vec3(0.45, 0.85, 1.0), 0.42);
    col += prism * tint * 0.42 * fade * (0.85 + 0.4 * u_beat);
  }

  // Luminous radial crystal spokes & smooth hypnotic depth rings
  float spoke = exp(-abs(sin(a0 * 12.0 + t * 0.6)) * 22.0) * smoothstep(0.22, 0.9, r);
  float ripple = exp(-abs(fract(logR * 1.8 - t * 1.4) - 0.5) * 18.0);
  col += mix(u_accent2, vec3(0.86, 0.95, 1.0), 0.55) * (spoke * 0.34 + ripple * 0.48);
  col += starLayer(p * rot(t * 0.10), 8.5, 0.55, t, u_accent2);
  return col;
}

// Mode 4: V5 UPGRADED — Interstellar Gargantua Relativistic Lensed Accretion Disk Singularity (#39 / #41 / #42!)
vec3 modeSingularity(vec2 p, float t) {
  vec2 q = p * rot(0.16); // subtle heroic tilt of the relativistic accretion disk
  float r = length(q);
  float a = atan(q.y, q.x);
  float ehR = 0.23 + 0.03 * u_beat + 0.04 * u_param1;

  // Gravitational Einstein light-bending distortion of background space & cracked grid!
  float bend = (ehR * ehR * 1.35) / max(0.05, r);
  vec2 lensed = q * (1.0 - bend / max(0.14, r));
  vec3 col = u_bg;
  col += starLayer(lensed * rot(t * 0.22), 9.5, 0.92, t, u_accent2);

  // Violently warped spacetime coordinate grid being pulled into the event horizon
  vec2 gUv = lensed * 5.2 + vec2(0.0, t * 0.35);
  vec2 gf = abs(fract(gUv - 0.5) - 0.5);
  float gLine = smoothstep(0.035, 0.0, min(gf.x, gf.y)) * smoothstep(1.6, 0.26, r);
  col += mix(u_accent, u_accent2, 0.28) * gLine * 0.34;

  // Relativistic Accretion Disk (flattened equatorial plasma plane) + Lensed Upper & Lower Photon Arches!
  float diskY = q.y * 4.4;
  float rDisk = length(vec2(q.x, diskY));
  float swirl1 = fbm(vec2(atan(diskY, q.x) * 3.0 - t * 2.6 + 6.0 / (rDisk + 0.2), rDisk * 4.5 - t * 1.4));
  float doppler = 0.62 + 0.58 * smoothstep(-0.6, 0.55, -q.x); // brighter blueshifted approaching plasma!
  float flatDisk = exp(-abs(q.y) * (13.0 - 4.0 * smoothstep(0.25, 0.95, abs(q.x))))
                 * smoothstep(ehR * 0.9, ehR * 1.15, abs(q.x))
                 * exp(-max(0.0, abs(q.x) - ehR) * 1.65)
                 * (0.45 + 0.95 * swirl1) * doppler;

  // Gravitationally lensed UPPER & LOWER back-of-disk light arches wrapping completely over the black shadow!
  float haloSwirl = fbm(vec2(a * 4.0 - t * 2.2, r * 7.0 - t * 1.8));
  float lensedArch = exp(-abs(r - ehR * 1.24) * (13.0 - 3.5 * u_beat)) * (0.55 + 0.75 * haloSwirl);
  float photonRing = exp(-abs(r - ehR * 1.04) * 44.0);
  float outerNeb = exp(-max(0.0, r - ehR) * 2.8) * haloSwirl * 0.65;

  // Relativistic polar plasma jet filaments bursting vertically from the poles
  float jet = exp(-abs(q.x) * (16.0 - 4.0 * u_beat)) * smoothstep(ehR * 0.9, ehR * 1.6, abs(q.y)) * exp(-abs(q.y) * 1.5);
  float jetNoise = fbm(vec2(q.x * 12.0, abs(q.y) * 4.5 - t * 5.0));

  vec3 hotCore = vec3(1.0, 0.93, 0.90);
  vec3 plasmaCol = mix(u_accent, vec3(1.0, 0.45, 0.25), clamp(swirl1 * 0.65, 0.0, 1.0));
  col += mix(plasmaCol, hotCore, clamp(flatDisk * 0.7, 0.0, 1.0)) * flatDisk * (1.45 + 0.5 * u_beat);
  col += mix(u_accent, hotCore, 0.52) * (lensedArch * 1.15 + outerNeb);
  col += hotCore * photonRing * 1.9;
  col += mix(u_accent2, hotCore, 0.4) * jet * jetNoise * 1.25;

  // Expanding crimson reality-breach shockwave ring
  float shockR = fract(t * 1.5 + u_param2) * 1.55;
  float shock = exp(-abs(r - shockR) * 26.0) * (1.0 - shockR * 0.6) * u_intensity;
  col += mix(u_accent, u_accent2, 0.35) * shock * 1.05;

  // Pitch-black Event Horizon shadow (with front equatorial disk passing IN FRONT of the black shadow!)
  float shadowMask = smoothstep(ehR * 0.92, ehR * 1.03, r);
  float frontDiskMask = smoothstep(0.06, -0.02, q.y) * flatDisk * 1.4;
  col = col * shadowMask + mix(plasmaCol, hotCore, 0.72) * frontDiskMask * (1.0 - shadowMask);
  return col;
}

// Mode 5: REBUILT TRUE 3D RAYMARCHED ARCHITECTURAL HYPERSPACE DROSTE CORRIDOR (#46!)
vec3 modePortalTunnel(vec2 p, float t) {
  vec3 col = u_bg;
  float spd = t * (2.6 + u_param1 * 3.8);

  // True 3D tunnel projection onto 4 architectural room walls (floor/ceiling/left/right)!
  vec2 ap = abs(p);
  float wallDist = max(ap.x * 0.5625, ap.y); // exact 16:9 rectangular corridor depth!
  float zDepth = 0.52 / max(0.015, wallDist);
  float uWall = (ap.x * 0.5625 > ap.y) ? (p.y / max(0.01, ap.x)) : (p.x / max(0.01, ap.y));
  vec2 tunnelUV = vec2(uWall * 2.5, zDepth + spd * 1.8);

  // Crisp 3D architectural panel grids lining all 4 walls!
  vec2 tile = abs(fract(tunnelUV * vec2(1.5, 0.75) - 0.5) - 0.5);
  float gridLine = smoothstep(0.045, 0.0, min(tile.x, tile.y));
  float zFog = exp(-zDepth * 0.14);
  float checker = mod(floor(tunnelUV.x * 1.5) + floor(tunnelUV.y * 0.75), 2.0);
  vec3 wallCol = mix(u_accent, u_accent2, 0.5 + 0.5 * sin(zDepth * 0.4 - t * 3.0));
  col += wallCol * (gridLine * 0.85 + checker * 0.12) * zFog * (0.75 + 0.35 * u_beat);

  // Diagonal 3D corridor corner structural beams
  float cornerRail = exp(-abs(ap.y - ap.x * 0.5625) * 38.0);
  col += mix(vec3(1.0), wallCol, 0.4) * cornerRail * 0.72 * zFog;

  // 20 blazing nested glowing portal gates rushing past the camera!
  for (int i = 0; i < 20; i++) {
    float fi = float(i);
    float z = fract((fi / 20.0) - spd * 0.18);
    float depth = mix(8.0, 0.18, pow(z, 1.6));
    vec2 fp = p * rot(sin(t * 1.3 + fi * 0.25) * 0.10 * u_param1) * depth;
    vec2 q = abs(fp) - vec2(0.95, 0.535);
    float dBox = abs(length(max(q, 0.0)) + min(max(q.x, q.y), 0.0));
    float rim = 0.016 / (dBox + 0.004);
    float fade = smoothstep(0.0, 0.12, z) * smoothstep(1.0, 0.80, z);
    vec3 fc = mix(u_accent, u_accent2, fract(fi * 0.31 + t * 0.4));
    if (mod(fi, 4.0) < 0.5) fc = vec3(0.98, 0.96, 0.94);
    col += fc * clamp(rim * 0.38, 0.0, 2.0) * fade * (0.9 + 0.45 * u_beat);
  }

  // Blinding infinity vanishing-point light core
  float coreGlow = exp(-length(p) * mix(2.4, 0.32, u_param2));
  col += mix(u_accent2, vec3(1.0), 0.75 + 0.25 * u_param2) * coreGlow * (0.65 + 2.0 * u_param2);
  return col;
}

// Mode 6: Volumetric Starburst & Radial Shockwave Rays
vec3 modeStarburst(vec2 p, float t) {
  float r = length(p);
  float a = atan(p.y, p.x);
  float rays = smoothstep(0.30, 0.70, cos(a * 16.0 - t * 1.5) * 0.5 + 0.5);
  float rays2 = smoothstep(0.50, 0.86, cos(a * 8.0 + t * 0.8) * 0.5 + 0.5);
  vec3 col = mix(u_bg, u_accent * 0.54, rays * (0.38 + 0.26 * u_beat));
  col += u_accent2 * rays2 * 0.24 * exp(-r * 0.78);
  float ring = exp(-abs(r - fract(t * 1.35) * 1.45) * 22.0) * 0.62;
  col += mix(u_accent, vec3(0.98, 0.96, 0.92), 0.55) * ring;
  col += starLayer(p * rot(t * 0.06), 8.0, 0.52, t, u_accent2);
  return col;
}

// Mode 7: Weightless Antigravity Ascending Star-Motes & Cosmic Horizon Glow
vec3 modeAntigravityMotes(vec2 p, float t) {
  vec3 col = u_bg;
  float n = fbm(p * 2.1 - vec2(0.0, t * 0.08));
  col += mix(u_accent, u_accent2, 0.5) * n * 0.16 * (0.5 + 0.5 * u_param1);
  float r = length(p * vec2(0.85, 1.1));
  col += u_accent * exp(-r * 2.1) * (0.26 + 0.15 * u_param1);
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 muv = vec2(p.x + sin(t * 0.35 + fi * 2.0 + p.y * 2.0) * 0.04, p.y - t * (0.06 + fi * 0.045));
    col += starLayer(muv, 5.5 + fi * 4.5, 0.58 * (1.0 - fi * 0.12), t, mix(u_accent, u_accent2, fi * 0.33));
  }
  return col;
}

// Mode 8: V5 MASTERPIECE — Cinematic Total Solar Eclipse + Magnetic Corona Prominences + Rim-Lit Clouds + Ocean (#28!)
vec3 modeSolarEclipse(vec2 p, float t) {
  float night = clamp(u_param1, 0.0, 1.0);
  float horizon = -0.30;

  vec3 amZenith = vec3(0.09, 0.26, 0.68);
  vec3 amHoriz  = vec3(0.98, 0.82, 0.62); // warm golden-amber dawn Rayleigh scatter!
  vec3 pmZenith = vec3(0.015, 0.03, 0.09);
  vec3 pmHoriz  = vec3(0.11, 0.21, 0.46);
  vec3 duskBand = vec3(0.82, 0.46, 0.32); // delicate copper-rose totality horizon glow!

  vec2 sunPos = vec2(mix(-0.72, 0.72, night), horizon + 0.15 + sin(night * PI) * 0.54);
  vec2 moonOff = vec2(mix(-0.26, 0.0, smoothstep(0.15, 0.58, night)) + mix(0.0, 0.24, smoothstep(0.76, 1.0, night)), 0.0);
  float totality = 1.0 - clamp(length(moonOff) / 0.16, 0.0, 1.0);

  if (p.y >= horizon) {
    float skyH = clamp((p.y - horizon) / 1.30, 0.0, 1.0);
    vec3 col = mix(mix(amHoriz, amZenith, pow(skyH, 0.72)), mix(pmHoriz, pmZenith, pow(skyH, 0.62)), smoothstep(0.10, 0.85, night));
    // Warm golden-amber totality horizon band (authentic real-world solar eclipse horizon!)
    col += duskBand * exp(-skyH * 7.5) * (0.45 + 0.55 * totality);

    // Rich emerging starfield + Milky Way dust diagonal band during totality
    float starVis = smoothstep(0.18, 0.72, night) + totality * 0.45;
    if (starVis > 0.02) {
      col += starLayer(p, 9.5, clamp(starVis, 0.0, 1.0) * 0.95, t, u_accent2);
      col += starLayer(p * 1.4 + vec2(0.3, -0.2), 14.0, clamp(starVis, 0.0, 1.0) * 0.48, t, vec3(1.0, 0.92, 0.8));
    }

    // Dramatic volumetric layered storm & cirrus clouds backlit by the solar corona!
    vec2 dp = p - sunPos;
    float dSun = length(dp);
    float dMoon = length(dp - moonOff);
    float ang = atan(dp.y, dp.x);

    float c1 = fbm(vec2(p.x * 1.8 - t * 0.08, (p.y - horizon) * 4.2));
    float c2 = fbm(vec2(p.x * 3.6 - t * 0.14 + c1 * 0.5, (p.y - horizon) * 7.5));
    float cloudMask = smoothstep(0.42, 0.78, c1 * 0.65 + c2 * 0.35) * smoothstep(0.0, 0.14, skyH) * smoothstep(1.0, 0.32, skyH);
    float sunRim = exp(-dSun * 2.2) * (0.65 + 0.55 * c2);
    vec3 cloudDark = mix(vec3(0.16, 0.24, 0.42), vec3(0.03, 0.05, 0.12), night);
    vec3 cloudLit  = mix(vec3(1.0, 0.86, 0.68), vec3(0.55, 0.84, 1.0), night * 0.65);
    col = mix(col, cloudDark + cloudLit * sunRim * 1.4, cloudMask * 0.78);

    // Twisting Magnetic FBM Solar Corona Streamers + Chromosphere Prominence Loops (NO MORE flat black hole!)
    float magField = fbm(vec2(ang * 4.5 + t * 0.35, dSun * 6.0 - t * 0.9));
    float magStream = fbm(vec2(ang * 9.0 - t * 0.4, log(dSun + 0.08) * 3.5));
    float rays = (0.45 + 0.55 * magField) * (0.55 + 0.45 * sin(ang * 14.0 + magStream * 4.0));
    float innerCorona = exp(-max(0.0, dSun - 0.17) * 9.5) * (0.85 + 0.7 * magStream);
    float outerPlume = exp(-max(0.0, dSun - 0.17) * 2.6) * rays * (0.65 + 0.45 * abs(cos(ang - 0.25)));
    vec3 coronaInnerCol = mix(vec3(1.0, 0.92, 0.74), vec3(0.82, 0.94, 1.0), night * 0.55);
    vec3 coronaOuterCol = mix(vec3(0.95, 0.64, 0.38), vec3(0.32, 0.68, 1.0), night * 0.75);
    col += coronaInnerCol * innerCorona * 1.45 + coronaOuterCol * outerPlume * 1.15;

    // Chromosphere magenta-gold solar prominence rim arcs hugging the limb
    float chromo = exp(-abs(dSun - 0.178) * 58.0) * (0.5 + 0.7 * magField);
    col += vec3(1.0, 0.52, 0.38) * chromo * (0.75 + 0.65 * totality);

    // Subtle sunlit earthshine craters texture on the dark lunar disc (NOT dead flat black!)
    float sunDisc = smoothstep(0.184, 0.172, dSun);
    float moonDisc = smoothstep(0.179, 0.168, dMoon);
    float crater = fbm(dp * 22.0 + vec2(1.4, 2.7)) * 0.08 + 0.02;
    vec3 moonCol = vec3(0.025, 0.045, 0.095) + vec3(0.10, 0.18, 0.34) * crater * smoothstep(0.0, 0.17, dMoon);
    col = mix(col, vec3(1.0, 0.98, 0.92), sunDisc);
    col = mix(col, moonCol, moonDisc * smoothstep(0.05, 0.22, night));

    // Blazing "Diamond Ring" Bailey's Bead starburst right on the upper-right lunar limb!
    vec2 beadPos = sunPos + vec2(0.128, 0.122);
    vec2 bp = p - beadPos;
    float bead = exp(-length(bp) * 22.0) * 1.8;
    float bStar = exp(-abs(bp.x) * 48.0 - abs(bp.y) * 5.0) + exp(-abs(bp.y) * 48.0 - abs(bp.x) * 5.0);
    float anam = exp(-abs(bp.y) * 42.0) * exp(-abs(bp.x) * 1.6);
    col += vec3(1.0, 0.96, 0.88) * (bead + bStar * 0.95 + anam * 0.55) * (0.45 + 0.75 * totality);
    return col;
  } else {
    // Lower Third: Rich 3D Normal-Mapped Sparkling Ocean Mirror + Warm Horizon Reflections!
    float dy = max(0.003, horizon - p.y);
    float wz = 0.42 / dy;
    float wx = p.x * wz;
    float w1 = fbm(vec2(wx * 2.2, wz * 3.4 - t * 2.4)) - 0.5;
    float w2 = fbm(vec2(wx * 6.5 + t * 0.8, wz * 9.0 - t * 3.6)) - 0.5;
    float waveN = w1 * 0.7 + w2 * 0.3;

    vec3 waterBase = mix(vec3(0.05, 0.14, 0.34), vec3(0.015, 0.035, 0.10), night);
    // Reflected twilight horizon band across the ocean crests
    vec3 col = waterBase + duskBand * exp(-dy * 9.0) * (0.28 + 0.25 * w2) * (0.45 + 0.55 * totality);

    // Sparkling specular glitter column of the eclipsed sun & diamond ring across ocean ripples!
    float reflX = abs(p.x - sunPos.x + waveN * (0.09 + dy * 0.48));
    float broadGlow = exp(-reflX * (9.0 - dy * 5.5)) * exp(-dy * 1.0);
    float sparkle = pow(max(0.0, 0.5 + 0.5 * sin(wz * 26.0 - t * 9.5 + w2 * 12.0)), 6.0) * exp(-reflX * 22.0);
    vec3 reflCol = mix(vec3(1.0, 0.90, 0.72), vec3(0.62, 0.88, 1.0), night * 0.6);
    col += reflCol * (broadGlow * 0.78 + sparkle * 1.85) * (0.95 + 0.35 * u_beat);
    col += mix(amHoriz, u_accent2, night) * exp(-dy * 26.0) * 0.55;
    return col;
  }
}

// Mode 9: V5 UPGRADED — Blazing Sacred-Geometry Stained-Glass Cathedral Rose-Window + Volumetric God-Rays (#26!)
vec3 modeCathedralRose(vec2 p, float t) {
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = u_bg;

  float seg = TAU / 16.0;
  float fa = abs(mod(a + t * 0.10, seg) - seg * 0.5);
  vec2 rp = vec2(cos(fa), sin(fa)) * r;

  float petals = abs(sin(a * 8.0 + t * 0.35) * 0.14 + 0.56 - r);
  float innerPetals = abs(sin(a * 16.0 - t * 0.55) * 0.07 + 0.32 - r);
  float outerArch = abs(sin(a * 16.0 + t * 0.2) * 0.08 + 0.84 - r);
  float spokes = abs(rp.y);

  float leadLine = smoothstep(0.015, 0.004, min(min(petals, innerPetals), min(outerArch, spokes * 0.8)));
  float jewel = (0.5 + 0.5 * sin(r * 16.0 - t * 2.2 + cos(a * 8.0) * 2.0)) * exp(-r * 0.45);

  // Blazing volumetric cathedral sunburst god-rays streaming outward!
  float godRays = pow(0.5 + 0.5 * cos(a * 12.0 - t * 0.45), 2.5) * exp(-r * 0.42);
  float warmGold = pow(0.5 + 0.5 * sin(a * 6.0 + t * 0.3), 2.0);
  vec3 stainedCol = mix(mix(u_accent, u_accent2, 0.5 + 0.5 * sin(a * 4.0 + t)), vec3(1.0, 0.88, 0.62), warmGold * 0.38);
  col += stainedCol * (jewel * 0.85 + godRays * 0.95) * (0.9 + 0.4 * u_beat);
  col += vec3(0.98, 0.97, 0.93) * leadLine * 0.92 * smoothstep(1.45, 0.12, r);

  float halo = exp(-abs(r - (0.64 + 0.03 * u_beat)) * 22.0) + exp(-abs(r - 0.92) * 32.0) * 0.65;
  col += mix(u_accent2, vec3(1.0, 0.96, 0.88), 0.62) * halo * 1.1;
  col += starLayer(p * rot(-t * 0.04), 10.0, 0.55, t, u_accent2);
  return col;
}

// Mode 10: V6 UPGRADED! VOLUMETRIC HIGH-VOLTAGE ELECTROMAGNETIC CHAMBER & CRT PHOSPHOR FIELD (#15 AC/DC & #13!)
vec3 modePlasmaOsc(vec2 p, float t) {
  vec3 col = u_bg;
  float isDC = clamp(u_param1, 0.0, 1.0);
  float surge = clamp(u_param2, 0.0, 1.5);

  // Subtle volumetric laboratory depth vignette + ionized dielectric haze
  float neb = fbm(p * 2.4 + vec2(-t * (0.45 + surge * 0.5), sin(t * 0.7) * 0.2));
  float neb2 = fbm(p * 5.2 - vec2(t * 0.9, -t * 0.35));
  vec3 fieldTint = mix(u_accent, vec3(0.18, 0.82, 1.0), isDC * 0.55 + neb2 * 0.35);
  col += fieldTint * pow(neb, 1.65) * (0.28 + 0.20 * surge);

  // Curved dipole Lorentz magnetic field lines arcing between left cathode (-1.45, 0) and right anode (+1.45, 0)!
  vec2 dL = p - vec2(-1.42, 0.0);
  vec2 dR = p - vec2(1.42, 0.0);
  float rL = length(dL) + 0.08;
  float rR = length(dR) + 0.08;
  float dipolePot = (atan(dL.y, dL.x) - atan(dR.y, dR.x)) * 3.8;
  float fluxLine = smoothstep(0.065, 0.0, abs(fract(dipolePot + t * (0.35 - isDC * 0.22)) - 0.5) - 0.012);
  float chamberEnv = exp(-abs(p.y) * 1.45) * smoothstep(1.65, 0.25, abs(p.x));
  col += mix(u_accent, u_accent2, 0.5) * fluxLine * chamberEnv * (0.24 + 0.16 * u_beat);

  // Ionized glowing corona pockets hugging the left & right Tesla discharge bushings!
  float coronaL = exp(-rL * (2.6 - 0.4 * surge)) * (0.65 + 0.55 * neb2);
  float coronaR = exp(-rR * (2.6 - 0.4 * surge)) * (0.65 + 0.55 * neb);
  vec3 coronaCol = mix(vec3(0.30, 0.72, 1.0), vec3(0.95, 0.98, 1.0), 0.35 + isDC * 0.35);
  col += coronaCol * (coronaL + coronaR) * (0.72 + 0.45 * u_beat + 0.35 * surge);

  // Precision calibrated dual-tier CRT oscilloscope engineering reticle + center crosshair
  vec2 g = abs(fract(p * 4.5 - 0.5) - 0.5);
  float major = smoothstep(0.018, 0.0, min(g.x, g.y)) * 0.16;
  vec2 sub = abs(fract(p * 22.5 - 0.5) - 0.5);
  float minor = smoothstep(0.035, 0.0, min(sub.x, sub.y)) * 0.045;
  float axisLine = smoothstep(0.008, 0.0, abs(p.y)) * 0.22;
  col += u_accent * (major + minor) + u_accent2 * axisLine;

  // High-voltage GPU plasma filaments + DC Mach-diamond standing-wave beam!
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float n = (fbm(vec2(p.x * (3.2 + fi * 1.8) - t * (6.5 + fi * 1.4), t * 3.8 + fi * 4.7)) - 0.5);
    float env = smoothstep(1.52, 0.35, abs(p.x));
    float acY = (sin(p.x * 4.8 - t * 15.0 + fi * 0.45) * (0.26 + 0.12 * surge) + n * (0.26 + 0.10 * surge)) * env;
    float dcY = (sin(p.x * 16.0 - t * 28.0) * 0.016 + n * 0.022) * env * (fi == 0.0 ? 0.3 : 1.0);
    float arcY = mix(acY, dcY, isDC);
    float d = abs(p.y - arcY);
    float bolt = (0.0065 + 0.005 * u_beat) / (d + 0.0055);
    vec3 c = i == 0 ? vec3(0.97, 0.99, 1.0) : mix(u_accent, u_accent2, fi * 0.33);
    col += c * clamp(bolt * (i == 0 ? 0.46 : 0.24), 0.0, 1.6);
  }

  // DC collimated laminar Mach-diamond standing energy nodes along axis when DC locks!
  if (isDC > 0.05) {
    float nodes = pow(0.5 + 0.5 * cos(p.x * 18.0 - t * 24.0), 4.0) * exp(-abs(p.y) * 28.0) * smoothstep(1.48, 0.2, abs(p.x));
    col += vec3(0.85, 0.96, 1.0) * nodes * isDC * 1.25;
  }
  return col;
}

// Mode 11: V6 NUCLEAR REBUILD — 5,717-Year Relativistic Chrono-Vault + Infinite Specular Mirror Plane (#17 A.D. to B.C.!)
vec3 modeChronoSky(vec2 p, float t) {
  float ep = clamp(u_param1, 0.0, 1.0);
  float horizon = -0.34;
  bool isMirror = p.y < horizon;

  // Reflect UV smoothly across the infinite obsidian mirror plaza plane with subtle temporal ripple
  vec2 q = p;
  if (isMirror) {
    float depth = max(0.02, horizon - p.y);
    float ripple = sin(p.x * 26.0 / (depth + 0.14) - t * 6.5) * 0.008 * exp(-depth * 2.5);
    q = vec2(p.x + ripple, horizon + (horizon - p.y) * 1.15);
  }

  // 4-Era atmospheric color choreography: Cyber Sapphire -> Stained-Glass Indigo -> Attic Dusk -> Primordial Solar Gold!
  vec3 cCyber   = vec3(0.07, 0.24, 0.68);
  vec3 cMedieval = vec3(0.24, 0.14, 0.56);
  vec3 cAttic   = vec3(0.16, 0.36, 0.72);
  vec3 cOrigin  = vec3(0.88, 0.54, 0.18);
  vec3 eraCol = ep < 0.33
    ? mix(cCyber, cMedieval, smoothstep(0.0, 0.33, ep))
    : (ep < 0.66
      ? mix(cMedieval, cAttic, smoothstep(0.33, 0.66, ep))
      : mix(cAttic, cOrigin, smoothstep(0.66, 1.0, ep)));

  vec3 col = mix(u_bg, eraCol * 0.22, smoothstep(-0.35, 0.65, q.y));

  // Vanishing-point celestial north pole centered right above the grand architectural avenue!
  vec2 pole = vec2(0.0, 0.18);
  vec2 dp = q - pole;
  float r = length(dp) + 0.0001;
  float a = atan(dp.y, dp.x);

  // Volumetric epoch clouds & reversing time-lapse nebulae
  float neb = fbm(q * rot(-t * 0.24) * 2.3 + vec2(t * 0.16, -t * 0.10));
  float neb2 = fbm(q * 4.2 - vec2(t * 0.22, 0.0));
  col += mix(eraCol, u_accent2, neb2 * (1.0 - ep * 0.45)) * pow(neb, 1.5) * 0.52;

  // Dual-layer high-speed REVERSING celestial star-trail rings (time literally spinning backwards!)
  for (int layer = 0; layer < 2; layer++) {
    float density = layer == 0 ? 32.0 : 54.0;
    float ringId = floor(r * density);
    float ringFrac = abs(fract(r * density) - 0.5);
    float n = hash21(vec2(ringId, 17.3 + float(layer) * 41.7));
    float trailLen = 0.26 + n * 0.56;
    // Negative spin = backwards through millennia!
    float arcPhase = fract((a / TAU) - t * (0.48 + n * 0.75 + float(layer) * 0.32) + n * 5.0);
    float arcMask = smoothstep(0.0, 0.08, arcPhase) * smoothstep(trailLen, trailLen - 0.14, arcPhase);
    float line = smoothstep(0.15, 0.015, ringFrac) * arcMask * step(0.24, n);
    vec3 trailCol = mix(vec3(0.55, 0.85, 1.0), vec3(1.0, 0.86, 0.56), clamp(ep * 0.85 + fract(n * 31.7) * 0.35, 0.0, 1.0));
    col += trailCol * line * (layer == 0 ? 0.92 : 0.58) * smoothstep(0.04, 0.22, r);
  }

  // Sweeping backward-racing solar/lunar time-lapse sunbeams fanning from the central vanishing point!
  float rays = pow(0.5 + 0.5 * sin(a * 14.0 - t * 3.8 + ep * 12.0), 5.0) * exp(-r * 1.15);
  col += mix(vec3(0.45, 0.80, 1.0), vec3(1.0, 0.82, 0.48), ep) * rays * 0.48;

  // Blazing Horizon Sun / Temporal Singularity Halo directly behind the morphing central monument!
  float sunD = length(q - vec2(0.0, horizon + 0.26));
  float sunHalo = exp(-sunD * 3.2) * (0.55 + 0.55 * ep);
  float sunCore = smoothstep(0.14, 0.08, sunD) * (0.35 + 0.65 * ep);
  col += mix(vec3(0.48, 0.82, 1.0), vec3(1.0, 0.86, 0.55), ep) * sunHalo;
  col += vec3(1.0, 0.96, 0.88) * sunCore * 0.78;

  // Horizon atmospheric haze band
  float horiz = exp(-abs(p.y - horizon) * 8.5);
  col += mix(vec3(0.35, 0.72, 1.0), vec3(1.0, 0.76, 0.42), ep) * horiz * 0.65;

  // Infinite perspective mirrored floor darkening + subtle grid caustics below horizon
  if (isMirror) {
    float dz = 0.55 / max(0.025, horizon - p.y);
    float gx = p.x * dz;
    vec2 gc = vec2(gx * 0.65, dz - t * 4.8);
    vec2 f = abs(fract(gc - 0.5) - 0.5) / max(vec2(0.002), fwidth(gc));
    float grid = (1.0 - min(min(f.x, f.y), 1.0)) * exp(-dz * 0.14);
    col = col * 0.48 + mix(vec3(0.28, 0.62, 1.0), vec3(1.0, 0.78, 0.42), ep) * grid * 0.42;
  }
  return col;
}

// Mode 12: V5 NEW! Real-Time 26 Hz Chladni Cymatics Resonance (param1=0, #25) & Crystal Prism Caustics (param1=1, #22!)
vec3 modeCymaticsPrism(vec2 p, float t) {
  vec3 col = u_bg;
  if (u_param1 < 0.5) {
    // True mathematical Chladni plate standing-wave nodal pattern: cos(n*pi*x)*cos(m*pi*y) - cos(m*pi*x)*cos(n*pi*y) = 0!
    vec2 q = p * rot(t * 0.08) * 1.15;
    float morph = 0.5 + 0.5 * sin(t * 0.85);
    float f1 = cos(3.0 * PI * q.x * 0.5) * cos(5.0 * PI * q.y * 0.5) - cos(5.0 * PI * q.x * 0.5) * cos(3.0 * PI * q.y * 0.5);
    float f2 = cos(4.0 * PI * q.x * 0.5) * cos(7.0 * PI * q.y * 0.5) - cos(7.0 * PI * q.x * 0.5) * cos(4.0 * PI * q.y * 0.5);
    float field = mix(f1, f2, morph);
    float r = length(p);

    // Delicate glowing nodal curves (golden sand / starlight gathering along acoustic zero-crossings!)
    float nodal = exp(-abs(field) * (14.0 - 4.0 * u_beat));
    float harmonicRing = exp(-abs(sin(r * 14.0 - t * 3.8)) * 12.0) * exp(-r * 0.9);
    float warmAura = exp(-r * 1.45);
    col += mix(u_accent, u_accent2, 0.45 + 0.55 * smoothstep(0.2, 0.9, harmonicRing)) * nodal * 0.65 * exp(-r * 0.42);
    col += u_accent2 * (harmonicRing * 0.38 + warmAura * 0.24);
    col += starLayer(p * rot(-t * 0.03), 9.0, 0.52, t, u_accent2);
    return col;
  } else {
    // Iridescent 3D Crystal Prism Refraction Caustics (#22 Crystal Cage!)
    float r = length(p);
    float a = atan(p.y, p.x);
    vec2 q = p * 2.2;
    float caustic = 0.0;
    for (int i = 0; i < 4; i++) {
      float fi = float(i) + 1.0;
      vec2 v = q * rot(fi * 0.9 + t * 0.18 * (mod(fi, 2.0) * 2.0 - 1.0));
      float d = abs(sin(v.x * 3.2 + cos(v.y * 2.6 + t)) + cos(v.y * 3.2 - sin(v.x * 2.4 - t)));
      caustic += 0.06 / (d + 0.05);
    }
    // Spectral RGB prism light rays radiating from center cage
    float prismRays = pow(0.5 + 0.5 * cos(a * 10.0 + t * 0.6), 4.0);
    vec3 spectral = vec3(
      0.5 + 0.5 * sin(caustic * 2.2 + t),
      0.6 + 0.4 * sin(caustic * 2.2 + t + 1.4),
      0.95
    );
    col += mix(u_accent, u_accent2, 0.5) * clamp(caustic * 0.18, 0.0, 1.2) * spectral;
    col += u_accent2 * prismRays * 0.34 * exp(-r * 0.55);
    col += starLayer(p, 9.0, 0.45, t, u_accent2);
    return col;
  }
}

// Mode 13: V5 NEW! Shinkai Radiant Golden-Azure Dawn Sky (param1=0, #49) & Nocturnal Aurora Star-Ocean (param1=1, #51-#52!)
vec3 modeShinkaiSkyAurora(vec2 p, float t) {
  if (u_param1 < 0.5) {
    // Radiant Makoto Shinkai Dawn Sky with Billowing Rim-Lit Clouds & Volumetric Sunburst God-Rays (#49!)
    float h = clamp(p.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 zenith = vec3(0.14, 0.42, 0.88);
    vec3 midSky = vec3(0.48, 0.78, 0.98);
    vec3 horiz  = vec3(0.99, 0.92, 0.78);
    vec3 col = mix(horiz, midSky, smoothstep(0.0, 0.55, h));
    col = mix(col, zenith, smoothstep(0.45, 1.0, h));

    vec2 sunP = vec2(1.18, 0.72);
    float dSun = length(p - sunP);
    col += vec3(1.0, 0.96, 0.84) * exp(-dSun * 1.45) * 0.88;

    // Sweeping diagonal volumetric sunlit god-rays pouring from upper right!
    float ang = atan(p.y - sunP.y, p.x - sunP.x);
    float rays = pow(0.5 + 0.5 * sin(ang * 18.0 + t * 0.3), 3.0) * exp(-dSun * 0.45);
    col += vec3(1.0, 0.97, 0.88) * rays * 0.38;

    // Sculpted billowing cumulus clouds along lower/mid sky with bright warm silver-linings!
    float cBase = fbm(vec2(p.x * 1.4 - t * 0.06, p.y * 2.2 + 0.6));
    float cDet  = fbm(vec2(p.x * 3.4 - t * 0.11, p.y * 4.4));
    float cloud = smoothstep(0.44, 0.76, cBase * 0.68 + cDet * 0.32) * smoothstep(0.88, 0.12, h);
    float rim = smoothstep(0.38, 0.68, cDet) * exp(-dSun * 0.55);
    vec3 cShadow = vec3(0.52, 0.70, 0.92);
    vec3 cBright = vec3(1.0, 0.98, 0.95);
    col = mix(col, mix(cShadow, cBright, clamp(0.42 + rim * 0.78, 0.0, 1.0)), cloud * 0.82);
    return col;
  } else {
    // Majestic Nocturnal Star-Ocean + Silky Undulating Aurora Curtains (#51-#52 Finale!)
    vec3 col = u_bg;
    float grad = clamp(p.y * 0.5 + 0.5, 0.0, 1.0);
    col += mix(vec3(0.05, 0.10, 0.26), vec3(0.02, 0.03, 0.09), grad);

    // 3 Silky vertical aurora ribbons rippling gracefully across the cosmos
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      float wave = sin(p.x * (1.8 + fi * 0.7) + t * (0.45 + fi * 0.15) + fbm(vec2(p.x * 1.5, t * 0.15 + fi)) * 2.2) * 0.35;
      float curtain = exp(-abs(p.y - (wave + 0.15 - fi * 0.18)) * (4.0 + fi * 1.2));
      float streaks = 0.55 + 0.45 * sin(p.x * 26.0 + t * 1.6 + fi * 5.0);
      vec3 ac = mix(u_accent, u_accent2, fi * 0.45 + 0.25 * sin(p.x + t * 0.5));
      col += ac * curtain * streaks * (0.46 - fi * 0.08);
    }
    col += starLayer(p, 7.5, 0.85, t, u_accent2);
    col += starLayer(p * 1.5 + vec2(0.0, -t * 0.03), 13.0, 0.58, t, vec3(0.98, 0.95, 1.0));
    return col;
  }
}

// Mode 14: V5 NEW! Warped 3D Spacetime Gravity-Well Funnel & Frequency Horizon (#32 Orbit Decay & #48 Algebraic Love!)
vec3 modeGravityWell(vec2 p, float t) {
  vec3 col = u_bg;
  float neb = fbm(p * 2.2 + vec2(t * 0.06, -t * 0.04));
  col += mix(u_accent, u_accent2, neb) * pow(neb, 1.8) * 0.32;
  col += starLayer(p, 8.5, 0.78, t, u_accent2);

  // True 3D perspective curved spacetime funnel warping downward beneath center (param1 shifts well center X)
  vec2 wellC = vec2(mix(-0.22, 0.0, clamp(u_param1, 0.0, 1.0)), -0.08);
  float horizon = 0.22;
  if (p.y < horizon) {
    float dy = max(0.015, horizon - p.y);
    float z = 0.78 / dy;
    float x = (p.x - wellC.x) * z;
    float rad = length(vec2(x, z - 3.6));
    // Deep relativistic funnel gravity depression!
    float dip = 1.85 / (rad + 0.65);
    vec2 warpUV = vec2(x, z - dip * 1.45);
    vec2 f = abs(fract(warpUV * 0.72 - 0.5) - 0.5) / max(vec2(0.002), fwidth(warpUV * 0.72));
    float grid = 1.0 - min(min(f.x, f.y), 1.0);
    // Concentric geodesic equipotential rings descending into the well
    float equipot = smoothstep(0.055, 0.0, abs(fract(rad * 0.55 - t * 0.35) - 0.5) - 0.012);
    float fade = exp(-z * 0.14) * smoothstep(0.0, 0.10, dy);
    vec3 wCol = mix(u_accent, u_accent2, clamp(dip * 0.55, 0.0, 1.0));
    col += wCol * (grid * 0.68 + equipot * 0.75) * fade * (0.85 + 0.35 * u_beat);
  }
  // Subtle relativistic halo around well center
  float wellGlow = exp(-length(p - wellC) * 3.2);
  col += mix(u_accent, u_accent2, 0.5) * wellGlow * 0.45;
  return col;
}

// Mode 15: V7.2 REFINED — Deep Obsidian-Garnet Arterial Blood-Ink Fluid (Dark Menacing Contrast, ZERO Bright Pink Satin!)
vec3 modeCrimsonInkFluid(vec2 p, float t) {
  vec2 q = p * 1.85 + vec2(sin(t * 0.14) * 0.22, -t * 0.08);
  vec2 w1 = vec2(fbm(q + vec2(0.0, t * 0.16)), fbm(q + vec2(5.2, 1.3 - t * 0.12)));
  vec2 w2 = vec2(fbm(q + 3.2 * w1 + vec2(1.7, 9.2 + t * 0.10)), fbm(q + 3.2 * w1 + vec2(8.3, 2.8 - t * 0.14)));
  float fld = fbm(q + 3.0 * w2);

  // Sharp fine arterial capillary ridges floating in a deep obsidian-garnet abyss!
  float ridge = pow(1.0 - abs(fld * 2.0 - 1.0), 6.2);
  float deepPool = smoothstep(0.36, 0.88, fld);
  float r = length(p);
  float heartbeat = exp(-abs(r - fract(t * 1.08 + u_param1) * 1.45) * 22.0) * (0.40 + 0.50 * u_beat);

  vec3 obsidian = vec3(0.020, 0.004, 0.012);
  vec3 garnet   = vec3(0.18, 0.005, 0.030);
  vec3 arterial = vec3(0.76, 0.015, 0.12);
  vec3 col = mix(obsidian, garnet, deepPool * 0.92);
  col += arterial * ridge * (0.78 + 0.38 * u_beat);
  // Subtle deep-cobalt ink veins preserving our 4-ink Cobalt + Crimson screenprint polarity
  float cobaltVein = smoothstep(0.74, 0.95, w1.x * w2.y * 1.85);
  col += u_accent2 * cobaltVein * 0.28;
  col += arterial * heartbeat * 0.42;
  // Crisp dark halftone print grain inside crimson pools
  vec2 hCell = fract(p * 48.0) - 0.5;
  float dotMask = smoothstep(0.24 * deepPool, 0.06, length(hCell));
  col += arterial * dotMask * 0.05;
  return col;
}

// Mode 16: V7 NEW — True 72-Step Pure-Code 3D SDF Raymarched Non-Euclidean Graphic Obsidian-Crimson Cathedral!
float sdBox3(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}

float mapCathedralSDF(vec3 p, float t, float foldAmt, out float matId) {
  vec3 q = p;
  // Non-Euclidean infinite repeating cathedral nave with subtle helical twist along Z!
  q.xy *= rot(p.z * (0.045 + 0.03 * foldAmt) + t * 0.12);
  vec3 rep = q;
  rep.z = mod(q.z + 3.2, 6.4) - 3.2;
  rep.x = abs(q.x) - 3.4;

  // Brutalist monolithic cathedral piers + pointed ribbed overhead vaults
  float pier = sdBox3(rep - vec3(0.0, 0.0, 0.0), vec3(0.62, 5.2, 0.68));
  // Recessed glowing crimson vertical arterial fissure channel sliced down each pier!
  float slit = sdBox3(rep - vec3(-0.55, 0.0, 0.0), vec3(0.14, 4.4, 0.14));

  // Overhead Gothic cross-vault rib arches
  vec3 archP = vec3(abs(q.x), q.y - 2.6, rep.z);
  float arch = abs(length(archP.xy) - 3.4) - 0.24;
  arch = max(arch, abs(archP.z) - 0.34);

  // Floor & ceiling reflective brutalist planes
  float floorD = q.y + 2.8;
  float ceilD  = 4.8 - q.y;

  // Floating central shattered octahedron monolith shards spinning along the axis
  vec3 sp = vec3(q.x, q.y - 0.2, mod(q.z + 4.0, 8.0) - 4.0);
  sp.xz *= rot(t * 0.8);
  sp.xy *= rot(t * 0.55);
  float shard = (abs(sp.x) + abs(sp.y) + abs(sp.z) - (0.72 + 0.14 * u_beat)) * 0.577;

  float dStruct = min(min(pier, arch), min(floorD, ceilD));
  dStruct = min(dStruct, shard);
  float dFinal = min(dStruct, slit);

  if (slit < dStruct + 0.02) matId = 2.0;      // Blazing Crimson Arterial Seam
  else if (shard < min(pier, arch)) matId = 3.0; // Luminous Cobalt-Crimson Crystal Shard
  else matId = 1.0;                              // Obsidian Graphic Masonry
  return dFinal;
}

vec3 calcCathedralNormal(vec3 p, float t, float foldAmt) {
  float m;
  vec2 e = vec2(0.005, -0.005);
  return normalize(
    e.xyy * mapCathedralSDF(p + e.xyy, t, foldAmt, m) +
    e.yyx * mapCathedralSDF(p + e.yyx, t, foldAmt, m) +
    e.yxy * mapCathedralSDF(p + e.yxy, t, foldAmt, m) +
    e.xxx * mapCathedralSDF(p + e.xxx, t, foldAmt, m)
  );
}

vec3 modeRaymarchedCathedralSDF(vec2 p, float t) {
  float foldAmt = clamp(u_param1, 0.0, 1.0);
  vec3 ro = vec3(sin(t * 0.35) * 0.45, -0.35 + cos(t * 0.28) * 0.25, -t * (3.2 + foldAmt * 2.2));
  vec3 rd = normalize(vec3(p * 0.88, -1.35));
  rd.xy *= rot(sin(t * 0.25) * 0.08);

  float dO = 0.0;
  float matId = 1.0;
  float minGlowD = 10.0;
  bool hit = false;
  for (int i = 0; i < 42; i++) {
    vec3 pos = ro + rd * dO;
    float d = mapCathedralSDF(pos, t, foldAmt, matId);
    if (matId > 1.5) minGlowD = min(minGlowD, abs(d));
    if (d < 0.008) { hit = true; break; }
    dO += d * 0.96;
    if (dO > 32.0) break;
  }

  // Deep crimson-ink cosmic horizon behind the receding nave
  vec3 col = mix(u_bg, u_accent * 0.22, exp(-length(p) * 1.4));
  if (hit) {
    vec3 pos = ro + rd * dO;
    vec3 n = calcCathedralNormal(pos, t, foldAmt);
    vec3 lDir = normalize(vec3(0.4, 0.7, 0.6));
    float diff = max(dot(n, lDir), 0.0);
    // Stylized graphic 3-step cel-Risograph shading + razor Fresnel ink rim!
    float cel = smoothstep(0.15, 0.22, diff) * 0.55 + smoothstep(0.62, 0.68, diff) * 0.45;
    float fresnel = pow(1.0 - max(dot(n, -rd), 0.0), 3.0);

    // Crisp architectural blueprint grid lines etched on floor & walls
    vec2 g = abs(fract(pos.xz * 0.75 - 0.5) - 0.5);
    float grid = smoothstep(0.035, 0.0, min(g.x, g.y));

    if (matId > 2.5) {
      col = mix(u_accent2, u_accent, 0.5 + 0.5 * fresnel) * (0.85 + 0.65 * cel) + vec3(1.0, 0.94, 0.95) * fresnel;
    } else if (matId > 1.5) {
      col = mix(u_accent, vec3(1.0, 0.92, 0.94), 0.55) * (1.5 + 0.6 * u_beat);
    } else {
      vec3 baseObs = mix(vec3(0.025, 0.03, 0.065), vec3(0.09, 0.14, 0.28), cel * 0.65);
      col = baseObs + u_accent * fresnel * 0.95 + mix(u_accent2, u_accent, foldAmt) * grid * 0.28;
    }
    float fog = exp(-dO * 0.085);
    col = mix(u_bg + u_accent * 0.16, col, fog);
  }
  // Volumetric crimson arterial edge bloom + Gothic Rose-Window Halo filling upper cathedral vault (ZERO empty corners in #51!)
  col += u_accent * (0.048 / (minGlowD + 0.052)) * (0.68 + 0.45 * u_beat);
  float rRose = length(p);
  float aRose = atan(p.y, p.x);
  float roseSpokes = exp(-abs(sin(aRose * 12.0 + t * 0.12)) * 28.0) * smoothstep(0.25, 1.35, rRose);
  float roseRing1  = exp(-abs(rRose - 0.92) * 32.0);
  float roseRing2  = exp(-abs(rRose - 1.32) * 26.0);
  float roseTracery = exp(-abs(sin(aRose * 6.0 - t * 0.08) * 0.16 + 1.08 - rRose) * 34.0);
  col += mix(u_accent, u_accent2, 0.32) * (roseSpokes * 0.22 + roseRing1 * 0.42 + roseRing2 * 0.34 + roseTracery * 0.48);
  return col;
}

// Mode 17: V8 NEW — Organic Cracked-Porcelain Ash & Entropy Desolation Void (#37 / #38!)
vec3 modeAshEntropyVoid(vec2 p, float t) {
  vec2 q = p * 1.9;
  float n1 = fbm(q + vec2(-t * 0.08, t * 0.05));
  float n2 = fbm(q * 2.6 - vec2(t * 0.11, -t * 0.04));
  // Organic 2-octave FBM domain-warped Voronoi porcelain fracture plates (ZERO uniform honeycomb grid!)
  vec2 warp = vec2(fbm(p * 3.1 + vec2(1.4, -t * 0.03)), fbm(p * 3.1 + vec2(-2.7, 3.3))) - 0.5;
  vec2 gv = (p + warp * 0.36) * 2.65;
  vec2 ic = floor(gv), fc = fract(gv);
  float d1 = 9.0, d2 = 9.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 nb = vec2(float(x), float(y));
      vec2 pt = nb + 0.12 + 0.76 * vec2(hash21(ic + nb), hash21(ic + nb + vec2(17.3, 41.9)));
      float d = length(fc - pt);
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
    }
  }
  // Irregular jagged porcelain fracture width modulated by noise & distance from center chest impact!
  float rCenter = length(p);
  float stressMask = clamp(smoothstep(1.45, 0.25, rCenter) * 0.85 + smoothstep(0.55, 1.55, rCenter) * n1 * 0.65, 0.0, 1.0);
  float hairline = smoothstep(0.032 * (0.6 + n2 * 0.9), 0.004, d2 - d1) * stressMask;
  float emberCore = smoothstep(0.018, 0.002, d2 - d1) * smoothstep(0.92, 0.08, rCenter);

  vec3 ashDark = vec3(0.015, 0.016, 0.022);
  vec3 ashMid  = vec3(0.082, 0.086, 0.104);
  vec3 col = mix(ashDark, ashMid, pow(n1 * 0.6 + n2 * 0.4, 1.55));
  // Cold bone-porcelain rim on outer cracks + dying arterial crimson embers glowing strictly in central stress faults!
  col += vec3(0.52, 0.54, 0.60) * hairline * (0.42 + 0.38 * n2);
  col += mix(u_accent, vec3(0.95, 0.05, 0.24), 0.5) * emberCore * (0.45 + 0.65 * clamp(u_param1, 0.0, 1.0));
  // Heavy drifting cold ash haze & fading vignette
  col += vec3(0.16, 0.16, 0.19) * pow(n2, 2.8) * 0.42 * smoothstep(1.75, 0.1, rCenter);
  return col;
}

vec3 acesToneMap(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

vec3 evalScene(vec2 p, float t) {
  if (u_mode == 0) return modeGravityGrid(p, t);
  if (u_mode == 1) return modeAuroraNebula(p, t);
  if (u_mode == 2) return modeDizzyVortex(p, t);
  if (u_mode == 3) return modeKaleidoscope(p, t);
  if (u_mode == 4) return modeSingularity(p, t);
  if (u_mode == 5) return modePortalTunnel(p, t);
  if (u_mode == 6) return modeStarburst(p, t);
  if (u_mode == 7) return modeAntigravityMotes(p, t);
  if (u_mode == 8) return modeSolarEclipse(p, t);
  if (u_mode == 9) return modeCathedralRose(p, t);
  if (u_mode == 10) return modePlasmaOsc(p, t);
  if (u_mode == 11) return modeChronoSky(p, t);
  if (u_mode == 12) return modeCymaticsPrism(p, t);
  if (u_mode == 13) return modeShinkaiSkyAurora(p, t);
  if (u_mode == 14) return modeGravityWell(p, t);
  if (u_mode == 15) return modeCrimsonInkFluid(p, t);
  if (u_mode == 16) return modeRaymarchedCathedralSDF(p, t);
  return modeAshEntropyVoid(p, t);
}

void main() {
  vec2 p = (v_uv - 0.5) * vec2(u_res.x / u_res.y, 1.0) * 2.0;
  // Single clean evalScene pass (optical edge CA & film halation now run globally in gl_post.js at 3x speed!)
  vec3 col = evalScene(p, u_time);

  if (u_invert > 0.001) {
    vec3 cream = vec3(0.961, 0.945, 0.910);
    vec3 inv = mix(cream, vec3(0.05, 0.08, 0.15), clamp(dot(col, vec3(0.3, 0.59, 0.11)) * 1.4, 0.0, 1.0));
    col = mix(col, inv, u_invert);
  }

  col = mix(u_bg, col, clamp(u_intensity, 0.0, 1.25));
  // Filmic ACES cinema highlight roll-off (preserves luminous saturated cores without harsh digital clipping!)
  vec3 filmic = acesToneMap(col * 1.12);
  col = mix(clamp(col, 0.0, 1.0), filmic, 0.58);
  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

function hexToRgb01(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export class WebGL3DBackdrop {
  constructor(width = 1920, height = 1080) {
    this.canvas = document.createElement('canvas');
    this.canvas.width = width;
    this.canvas.height = height;
    this.gl = this.canvas.getContext('webgl2', {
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
      console.error('[WebGL3D Shader Error]', gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  _init() {
    const gl = this.gl;
    const vs = this._compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = this._compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('[WebGL3D Link Error]', gl.getProgramInfoLog(prog));
      return;
    }
    this.prog = prog;
    this.vao = gl.createVertexArray();
    this.u = {
      time: gl.getUniformLocation(prog, 'u_time'),
      mode: gl.getUniformLocation(prog, 'u_mode'),
      bass: gl.getUniformLocation(prog, 'u_bass'),
      beat: gl.getUniformLocation(prog, 'u_beat'),
      intensity: gl.getUniformLocation(prog, 'u_intensity'),
      param1: gl.getUniformLocation(prog, 'u_param1'),
      param2: gl.getUniformLocation(prog, 'u_param2'),
      invert: gl.getUniformLocation(prog, 'u_invert'),
      res: gl.getUniformLocation(prog, 'u_res'),
      bg: gl.getUniformLocation(prog, 'u_bg'),
      accent: gl.getUniformLocation(prog, 'u_accent'),
      accent2: gl.getUniformLocation(prog, 'u_accent2'),
    };
    this.ok = true;
  }

  renderTo(ctx, {
    t = 0,
    mode = 0,
    bass = 0,
    beat = 0,
    intensity = 1,
    param1 = 0,
    param2 = 0,
    invert = 0,
    bg = '#070A13',
    accent = '#2563EB',
    accent2 = '#38BDF8',
    alpha = 1,
  } = {}) {
    if (!this.ok || alpha <= 0.002) {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1920, 1080);
      return;
    }
    const gl = this.gl;
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.useProgram(this.prog);
    gl.bindVertexArray(this.vao);

    const bgRgb = hexToRgb01(bg);
    const ac1 = hexToRgb01(accent);
    const ac2 = hexToRgb01(accent2);

    gl.uniform1f(this.u.time, t);
    gl.uniform1i(this.u.mode, mode);
    gl.uniform1f(this.u.bass, bass);
    gl.uniform1f(this.u.beat, beat);
    gl.uniform1f(this.u.intensity, intensity);
    gl.uniform1f(this.u.param1, param1);
    gl.uniform1f(this.u.param2, param2);
    gl.uniform1f(this.u.invert, invert);
    gl.uniform2f(this.u.res, this.canvas.width, this.canvas.height);
    gl.uniform3f(this.u.bg, bgRgb[0], bgRgb[1], bgRgb[2]);
    gl.uniform3f(this.u.accent, ac1[0], ac1[1], ac1[2]);
    gl.uniform3f(this.u.accent2, ac2[0], ac2[1], ac2[2]);

    gl.drawArrays(gl.TRIANGLES, 0, 3);

    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.drawImage(this.canvas, 0, 0, 1920, 1080);
    ctx.restore();
  }
}
