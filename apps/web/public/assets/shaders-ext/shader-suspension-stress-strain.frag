precision highp float;
uniform float uCompression;
varying vec2 vUv;
varying vec3 vNormalWorld;
void main() {
  float stress = clamp(abs(uCompression) * (0.65 + 0.35 * sin(vUv.y * 30.0)), 0.0, 1.0);
  vec3 c0 = vec3(0.02, 0.71, 0.83);
  vec3 c1 = vec3(0.96, 0.62, 0.04);
  vec3 c2 = vec3(0.88, 0.11, 0.28);
  vec3 col = stress < 0.5 ? mix(c0, c1, stress * 2.0) : mix(c1, c2, (stress - 0.5) * 2.0);
  float lit = 0.55 + 0.45 * abs(dot(normalize(vNormalWorld), normalize(vec3(0.4, 0.8, 0.3))));
  gl_FragColor = vec4(col * lit, 1.0);
}
