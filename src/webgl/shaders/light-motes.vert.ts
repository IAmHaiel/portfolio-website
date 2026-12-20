/*
 * Labyrinth Light-Motes — vertex shader (DESIGN.md §6).
 *
 * Compile-time defines (set per device tier in src/webgl/device-tier.ts):
 *   MOTES_DETAIL   2 = curl-noise displacement, 1 = simplified noise, 0 = static gentle drift
 *   MOTES_POINTER  1 = pointer ripple & lantern warmth, 0 = no pointer physics
 *
 * Built-ins injected by THREE.ShaderMaterial: position, modelViewMatrix, projectionMatrix.
 */
export const lightMotesVertexShader = /* glsl */ `
// Seconds of animated time; only advances while the scene is rendering.
uniform float uTime;
// Renderer device pixel ratio (already clamped per tier), keeps mote size constant across screens.
uniform float uPixelRatio;
// Base mote size in CSS pixels at one world unit of depth; scales with canvas height.
uniform float uSize;
// Home Act I -> Act II scroll progress (0 = opener in view, 1 = scrolled past), from --story-progress.
uniform float uScrollProgress;
// Smoothed pointer position in normalized device coordinates (-1..1); unused when MOTES_POINTER is 0.
uniform vec2 uPointer;

// Per-mote random value in [0, 1): phase offsets, twinkle, dispersion depth.
attribute float aSeed;
// Per-mote size multiplier.
attribute float aScale;

// Mote opacity before the point sprite falloff.
varying float vAlpha;
// Lantern warmth near the pointer (0 = none, 1 = under the pointer).
varying float vWarmth;
// aSeed, forwarded for color variation.
varying float vSeed;

const float TAU = 6.28318530718;

#if MOTES_DETAIL >= 2
// Pseudo-noise vector potential; its curl is a divergence-free flow (curl noise).
vec3 potential(vec3 p) {
  return vec3(
    sin(p.y * 0.9 + uTime * 0.21) * cos(p.z * 0.7 - uTime * 0.13),
    sin(p.z * 0.8 + uTime * 0.17) * cos(p.x * 0.6 + uTime * 0.19),
    sin(p.x * 0.7 - uTime * 0.15) * cos(p.y * 0.9 + uTime * 0.11)
  );
}

// Central-difference curl of potential(): (dFz/dy - dFy/dz, dFx/dz - dFz/dx, dFy/dx - dFx/dy).
vec3 curlNoise(vec3 p) {
  const float e = 0.1;
  vec3 dx = vec3(e, 0.0, 0.0);
  vec3 dy = vec3(0.0, e, 0.0);
  vec3 dz = vec3(0.0, 0.0, e);
  vec3 x0 = potential(p - dx);
  vec3 x1 = potential(p + dx);
  vec3 y0 = potential(p - dy);
  vec3 y1 = potential(p + dy);
  vec3 z0 = potential(p - dz);
  vec3 z1 = potential(p + dz);
  return vec3(
    (y1.z - y0.z) - (z1.y - z0.y),
    (z1.x - z0.x) - (x1.z - x0.z),
    (x1.y - x0.y) - (y1.x - y0.x)
  ) / (2.0 * e);
}
#endif

void main() {
  vec3 p = position;

  // The labyrinth crest slowly breathes.
  p.y += sin(uTime * 0.35 + position.x * 0.45 + position.z * 0.3) * 0.12;

#if MOTES_DETAIL >= 2
  p += curlNoise(p * 0.55 + aSeed * 4.0) * 0.06;
#elif MOTES_DETAIL == 1
  p += vec3(
    sin(uTime * 0.4 + aSeed * TAU),
    cos(uTime * 0.3 + aSeed * 4.0),
    sin(uTime * 0.25 + aSeed * 3.0)
  ) * 0.1;
#else
  p.x += sin(uTime * 0.2 + aSeed * TAU) * 0.08;
#endif

  // Scrolling disperses the crest into ambient depth (away from the camera) and along Y.
  p.z -= uScrollProgress * (2.0 + aSeed * 6.0);
  p.y += uScrollProgress * (aSeed - 0.5) * 3.0;

  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  vWarmth = 0.0;

#if MOTES_POINTER == 1
  vec4 clip = projectionMatrix * mvPosition;
  // projectionMatrix[1][1] / projectionMatrix[0][0] is the viewport aspect ratio.
  float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
  vec2 delta = (clip.xy / clip.w - uPointer) * vec2(aspect, 1.0);
  float dist = length(delta);
  float influence = exp(-dist * dist * 6.0);
  float ripple = 0.5 + 0.5 * sin(dist * 14.0 - uTime * 2.4);
  // Soft gravitational ripple pushing motes outward from the pointer.
  mvPosition.xy += normalize(delta + vec2(1e-5)) * influence * (0.18 + 0.12 * ripple);
  vWarmth = influence;
#endif

  gl_Position = projectionMatrix * mvPosition;

  float depth = max(-mvPosition.z, 0.001);
  gl_PointSize = min(uSize * aScale * uPixelRatio / depth, 48.0 * uPixelRatio);

  float twinkle = 0.65 + 0.35 * sin(uTime * (0.6 + aSeed) + aSeed * TAU);
  // Fade motes that come too close to the camera, and soften the whole field as it disperses.
  float nearFade = smoothstep(0.5, 2.5, depth);
  vAlpha = twinkle * nearFade * (1.0 - uScrollProgress * 0.85);
  vSeed = aSeed;
}
`;
