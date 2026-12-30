// KINERA GPU 4-Wheel Tire Friction Circle Utilization Ring Shader
uniform float uUtilization;   // [0.0 .. 1.0]
varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float outerRing = smoothstep(0.98, 0.94, r) * smoothstep(0.84, 0.88, r);
  float fillMask = smoothstep(uUtilization + 0.03, uUtilization - 0.02, r);
  vec3 col = vec3(0.0, 0.90, 1.0);
  if (uUtilization >= 0.99) col = vec3(0.94, 0.27, 0.27);
  else if (uUtilization >= 0.85) col = vec3(0.96, 0.62, 0.04);
  float a = clamp(outerRing * 0.90 + fillMask * 0.28, 0.0, 0.95);
  if (a < 0.02) discard;
  gl_FragColor = vec4(col, a);
}
