/*
 * Particle stage — fragment shader (DESIGN.md §5).
 * Draws each point as a soft round sprite tinted between the two particle
 * color tokens, then converts to the renderer's output color space.
 */
export const particleStageFragmentShader = /* glsl */ `
// --particle-primary for the current theme (eased toward on theme toggle).
uniform vec3 uColorPrimary;
// --particle-secondary for the current theme: depth / fade tint.
uniform vec3 uColorSecondary;

// Particle opacity from the vertex shader (includes the dissolve fade).
varying float vAlpha;
// Per-particle random value in [0, 1); seeds above 0.7 take the secondary tint.
varying float vSeed;

void main() {
  vec2 center = gl_PointCoord - 0.5;
  float radius = length(center);
  if (radius > 0.5) discard;

  float softness = 1.0 - smoothstep(0.3, 0.5, radius);
  vec3 color = mix(uColorPrimary, uColorSecondary, step(0.7, vSeed));
  gl_FragColor = vec4(color, vAlpha * softness);

  #include <colorspace_fragment>
}
`;
