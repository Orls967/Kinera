// KINERA Brake Rotor Radial Thermal Blackbody Glow Fragment Shader
uniform float uTempNorm;      // 0.0 (50C) -> 1.0 (750C)
uniform vec3 uIronColor;      // #64748B
varying vec2 vUv;

void main() {
  vec2 c = vUv - vec2(0.5);
  float r = length(c) * 2.0;
  float ringMask = smoothstep(0.45, 0.58, r) * smoothstep(1.0, 0.92, r);
  float grooves = 0.92 + 0.08 * sin(r * 140.0);
  vec3 hot = mix(vec3(0.96, 0.48, 0.04), vec3(1.0, 0.18, 0.10), smoothstep(0.4, 1.0, uTempNorm));
  vec3 col = mix(uIronColor * grooves, hot, clamp(uTempNorm, 0.0, 1.0) * ringMask);
  gl_FragColor = vec4(col, 1.0);
}
