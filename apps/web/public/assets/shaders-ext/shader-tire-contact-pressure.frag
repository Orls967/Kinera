precision highp float;
uniform float uNormalLoadNorm;
uniform float uSlipRatio;
varying vec2 vUv;
void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p * vec2(0.85, 1.15));
  float pressure = clamp(1.0 - r * r, 0.0, 1.0) * clamp(uNormalLoadNorm, 0.2, 2.0);
  float slipZone = smoothstep(0.15, 0.75, vUv.x) * clamp(uSlipRatio * 2.5, 0.0, 1.0);
  vec3 cAdh = mix(vec3(0.02, 0.71, 0.83), vec3(0.06, 0.73, 0.51), pressure);
  vec3 cSlip = mix(vec3(0.96, 0.62, 0.04), vec3(0.88, 0.11, 0.28), slipZone);
  vec3 col = mix(cAdh, cSlip, slipZone);
  float alpha = smoothstep(1.0, 0.72, r) * 0.92;
  gl_FragColor = vec4(col, alpha);
}
