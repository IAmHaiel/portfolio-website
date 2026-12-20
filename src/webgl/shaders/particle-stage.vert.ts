/*
 * Particle stage — vertex shader (DESIGN.md §5).
 *
 * Particle positions are in CSS pixels. Formations anchored to page content
 * use document coordinates (x right, y down from the top of the page), so they
 * scroll with the DOM; the shader subtracts uScroll to get viewport pixels,
 * then converts straight to clip space (no camera involved).
 *
 * Compile-time defines (set per device tier in src/webgl/device-tier.ts):
 *   STAGE_DETAIL   2 = two octaves of idle motion, 1 = one octave, 0 = one slow ambient octave
 *   STAGE_POINTER  1 = pointer field pushes particles away, 0 = no pointer field
 *
 * Built-ins injected by THREE.ShaderMaterial: `position` (the morph target).
 */
export const particleStageVertexShader = /* glsl */ `
// Seconds of animated time; only advances while the stage is rendering.
uniform float uTime;
// Renderer device pixel ratio (already clamped per tier), keeps point size constant across screens.
uniform float uPixelRatio;
// Base point diameter in CSS pixels, before the per-particle aScale multiplier.
uniform float uSize;
// Canvas size in CSS pixels (width, height).
uniform vec2 uViewport;
// Vertical page scroll in CSS pixels (window.scrollY); 0 for viewport-fixed formations.
uniform float uScroll;
// Eased morph progress from aFrom (0) to position (1); 1 = formation fully assembled.
uniform float uMorphProgress;
// Dissolve amount: 0 = formation crisp, 1 = particles drifted apart and fully transparent.
uniform float uDissolve;
// Amplitude in CSS pixels of the idle wander every particle performs.
uniform float uDrift;
// Pointer position in viewport CSS pixels; parked far off-screen when there is no pointer.
uniform vec2 uPointer;
// Radius in CSS pixels of the pointer field; particles outside it are untouched.
uniform float uPointerRadius;
// Distance in CSS pixels a particle directly under the pointer is pushed away.
uniform float uPointerStrength;
// Extra offset in CSS pixels applied to the whole formation (404 arrow-key nudges).
uniform vec2 uOffset;

// Morph start position in CSS pixels (same space as position.xy).
attribute vec2 aFrom;
// Per-particle random value in [0, 1): phase offsets, color mix, dissolve direction.
attribute float aSeed;
// Per-particle point size multiplier.
attribute float aScale;

// Particle opacity before the round sprite falloff.
varying float vAlpha;
// aSeed, forwarded for the primary/secondary color mix.
varying float vSeed;

const float TAU = 6.28318530718;
const float PI = 3.14159265359;

void main() {
  float phase = aSeed * TAU;
  vec2 point = mix(aFrom, position.xy, uMorphProgress);

  // In-flight swirl: zero at both ends of a morph so start and end shapes stay crisp.
  float flight = sin(uMorphProgress * PI);
  point += vec2(cos(phase + uTime * 0.6), sin(phase * 1.3 + uTime * 0.5)) * flight * (24.0 + 48.0 * aSeed);

  // Idle wander.
  vec2 wander = vec2(sin(uTime * 0.5 + phase), cos(uTime * 0.43 + phase * 1.7));
#if STAGE_DETAIL >= 2
  wander += 0.5 * vec2(sin(uTime * 1.1 + phase * 2.3 + point.y * 0.01), cos(uTime * 0.97 + phase * 3.1 + point.x * 0.01));
#endif
#if STAGE_DETAIL == 0
  wander *= vec2(sin(uTime * 0.11 + phase * 0.7), cos(uTime * 0.09 + phase * 1.1));
#endif
  point += wander * uDrift;

  // Dissolve: particles rise and spread apart while fading out.
  point += vec2(cos(phase), sin(phase) - 0.6) * uDissolve * (40.0 + 80.0 * aSeed);

  vec2 screen = point + uOffset - vec2(0.0, uScroll);

#if STAGE_POINTER == 1
  vec2 away = screen - uPointer;
  float push = (1.0 - smoothstep(0.0, uPointerRadius, length(away))) * uPointerStrength;
  screen += normalize(away + vec2(0.0001)) * push;
#endif

  vec2 ndc = vec2(screen.x / uViewport.x * 2.0 - 1.0, 1.0 - screen.y / uViewport.y * 2.0);
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = uSize * aScale * uPixelRatio;

  vAlpha = (0.55 + 0.45 * aSeed) * (1.0 - uDissolve);
  vSeed = aSeed;
}
`;
