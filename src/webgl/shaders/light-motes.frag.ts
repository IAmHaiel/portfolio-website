/*
 * Labyrinth Light-Motes — fragment shader (DESIGN.md §6).
 * Draws each point as a soft round mote. Colors arrive in linear space
 * (THREE.Color converts the sRGB CSS tokens); colorspace_fragment converts
 * the result back to the renderer's output color space.
 */
export const lightMotesFragmentShader = /* glsl */ `
// Base mote color: the current theme's --accent-clay token (interpolated on theme change).
uniform vec3 uColorPrimary;
// Highlight color: the current theme's --accent-ember token (lantern warmth & twinkle).
uniform vec3 uColorAccent;
// Theme blend, 0 = light mode, 1 = dark mode (interpolated on theme change).
uniform float uThemeMix;

// Mote opacity from the vertex shader (twinkle, near fade, scroll dispersion).
varying float vAlpha;
// Lantern warmth near the pointer (0..1).
varying float vWarmth;
// Per-mote random value in [0, 1).
varying float vSeed;

void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;

  float falloff = smoothstep(0.5, 0.0, d);
  // Dark mode: wide luminous halo. Light mode: tighter, denser core that reads as ink on parchment.
  float shape = mix(pow(falloff, 1.4), pow(falloff, 2.2), uThemeMix);

  float warm = clamp(vSeed * 0.5 + vWarmth, 0.0, 1.0);
  vec3 color = mix(uColorPrimary, uColorAccent, warm);
  float alpha = shape * vAlpha * mix(0.7, 0.9, uThemeMix);

  gl_FragColor = vec4(color, alpha);
  #include <colorspace_fragment>
}
`;
