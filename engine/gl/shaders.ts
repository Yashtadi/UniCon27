// Shaders for OGL WebGL renderer:
// 1. Fullscreen Cypress & Brass atmospheric meridian sky
// 2. DOM-synced image & procedural plate shaders
// 3. 3D Geodesic Meridian Sphere + Orbital Triskele Rings

export const vertex = /* glsl */ `
attribute vec3 position;
attribute vec2 uv;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform float uVelocity;
uniform float uHover;
varying vec2 vUv;

void main() {
  vUv = uv;
  vec3 p = position;
  float bend = sin(uv.x * 3.14159265);
  p.y += bend * uVelocity * 0.05;
  p.z += bend * uHover * 0.04;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;

const common = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform vec2 uPlane;
uniform float uTime;
uniform float uHover;
uniform float uVelocity;
uniform float uReveal;
uniform vec2 uMouse;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.02 + vec2(17.1, 31.7);
    a *= 0.5;
  }
  return v;
}
float revealMask(vec2 uv) {
  float edge = uReveal * 1.25 - 0.12 + (noise(uv * vec2(6.0, 2.0) + uTime * 0.2) - 0.5) * 0.1;
  return smoothstep(edge, edge - 0.08, uv.y);
}`;

export const imageFragment = /* glsl */ `
${common}
uniform sampler2D tMap;
uniform vec2 uImage;

vec2 cover(vec2 uv) {
  vec2 r = vec2(
    min((uPlane.x / uPlane.y) / (uImage.x / uImage.y), 1.0),
    min((uPlane.y / uPlane.x) / (uImage.y / uImage.x), 1.0)
  );
  return uv * r + (1.0 - r) * 0.5;
}

void main() {
  vec2 uv = vUv;
  vec2 c = uv - 0.5;
  uv = 0.5 + c * (1.0 - uHover * 0.05);
  vec2 dir = (uv - uMouse) * uHover;
  uv += dir * 0.03 * smoothstep(0.6, 0.0, length(vUv - uMouse));
  float shift = (abs(uVelocity) * 0.003 + uHover * 0.003);
  vec2 t = cover(uv);
  float r = texture2D(tMap, t + vec2(shift, 0.0)).r;
  float g = texture2D(tMap, t).g;
  float b = texture2D(tMap, t - vec2(shift, 0.0)).b;
  gl_FragColor = vec4(r, g, b, 1.0) * revealMask(vUv);
}`;

export const proceduralFragment = /* glsl */ `
${common}
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uC3;
uniform float uSeed;

void main() {
  vec2 uv = vUv;
  vec2 p = (uv - 0.5) * vec2(uPlane.x / max(uPlane.y, 1.0), 1.0);
  float t = uTime * 0.22 + uSeed * 1.9;
  vec2 m = (uMouse - 0.5) * (0.25 + uHover * 0.45);

  // Smooth analytic meridian waves without blocky grid artifacts
  float w1 = sin((p.x + m.x) * 4.2 + sin(p.y * 3.1 - t * 0.6) + t * 0.45);
  float w2 = cos((p.y - m.y) * 5.0 - sin(p.x * 2.8 + t * 0.4) - uVelocity * 0.04);
  float silk = 0.5 + 0.25 * w1 + 0.25 * w2;
  float glow = smoothstep(0.62, 0.98, silk) * (0.35 + uHover * 0.4);

  vec3 col = mix(uC1, uC2, smoothstep(0.15, 0.88, silk) * 0.72);
  col = mix(col, uC3, glow * 0.55);

  // Subtle concentric astrolabe reticle ring inside stage
  float rad = length(p);
  float ring = smoothstep(0.008, 0.0, abs(rad - 0.36));
  col += uC3 * ring * (0.12 + uHover * 0.14);

  float alpha = revealMask(vUv);
  gl_FragColor = vec4(col * alpha, alpha);
}`;

export const diplomaticSkyFragment = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime, uScroll, uVelocity;
uniform vec2 uMouse, uResolution;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  vec2 uv = vUv;

  // Deep cypress obsidian base shifting gently with scroll and pointer aura
  vec3 obsidian = vec3(0.067, 0.086, 0.043); // #11160B
  vec3 moss = vec3(0.215, 0.255, 0.110);     // soft olive luminescence
  vec3 brass = vec3(0.839, 0.663, 0.310);    // #D6A94F

  float drift = uTime * 0.04;
  float field = noise(uv * vec2(2.6, 1.8) + vec2(drift, -drift * 0.6));
  float mist = smoothstep(0.15, 0.85, field);

  vec2 focal = vec2(0.68, 0.54) + (uMouse - 0.5) * 0.09;
  float d = distance(uv * aspect, focal * aspect);
  float aura = smoothstep(0.95, 0.0, d);

  float scrollWarmth = sin(uScroll * 3.14159265) * 0.35;
  vec3 col = mix(obsidian, moss, mist * 0.42 + aura * (0.28 + scrollWarmth));
  col += brass * smoothstep(0.65, 0.0, d) * 0.075;

  // Fine meridian latitude hairlines in fragment space
  float lat = abs(fract(uv.y * 8.0 + uScroll * 1.5) - 0.5);
  float line = smoothstep(0.012, 0.0, lat);
  col += brass * line * 0.025;

  // Tactile analog grain
  col += (hash(uv * uResolution + fract(uTime)) - 0.5) * 0.028;
  gl_FragColor = vec4(col, 1.0);
}`;

export const globeVertex = /* glsl */ `
attribute vec3 position;
attribute vec3 normal;
attribute vec2 uv;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform mat3 normalMatrix;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewPos;

void main() {
  vUv = uv;
  vNormal = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vViewPos = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`;

export const globeFragment = /* glsl */ `
precision highp float;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewPos;
uniform float uTime;
uniform vec3 uBaseColor;
uniform vec3 uAccentColor;
uniform float uIsRing;

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(vViewPos);
  float ndotv = abs(dot(n, v));
  float fresnel = pow(1.0 - ndotv, 2.6);

  if (uIsRing > 0.5) {
    float shimmer = 0.55 + 0.45 * sin(vUv.x * 18.8495 + uTime * 0.8);
    vec3 ringCol = mix(uBaseColor, uAccentColor, fresnel * 0.45 + shimmer * 0.55);
    float ringAlpha = 0.88;
    gl_FragColor = vec4(ringCol * ringAlpha, ringAlpha);
    return;
  }

  // Filigree coordinate graticule (18 meridians, 10 parallels)
  float lon = abs(fract(vUv.x * 18.0) - 0.5);
  float lat = abs(fract(vUv.y * 10.0) - 0.5);
  float gridLon = 1.0 - smoothstep(0.0, 0.032, lon);
  float gridLat = 1.0 - smoothstep(0.0, 0.032, lat);
  float graticule = max(gridLon, gridLat);

  // Subtle traveling pulse along equator
  float eq = exp(-abs(vUv.y - 0.5) * 32.0) * (0.55 + 0.45 * sin(vUv.x * 12.566 - uTime * 1.3));
  float side = gl_FrontFacing ? 1.0 : 0.28;

  vec3 glassCol = mix(uBaseColor, uAccentColor, graticule * 0.78 + fresnel * 0.65 + eq * 0.7);
  float bodyFill = gl_FrontFacing ? 0.22 : 0.04;
  float alpha = clamp(bodyFill + graticule * 0.58 * side + fresnel * 0.46 * side + eq * 0.48 * side, 0.04, 0.94);

  gl_FragColor = vec4(glassCol * alpha, alpha);
}`;
