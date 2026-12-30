precision highp float;
uniform float uTime;
uniform float uRpmNorm;
varying vec2 vUv;
void main() {
  float freq = 4.0 + uRpmNorm * 18.0;
  float pulse = pow(0.5 + 0.5 * sin(vUv.x * 16.0 - uTime * freq), 3.0);
  vec3 steel = vec3(0.45, 0.32, 0.24);
  vec3 glow  = vec3(0.98, 0.48, 0.12);
  vec3 col = mix(steel, glow, pulse * (0.35 + 0.65 * uRpmNorm));
  gl_FragColor = vec4(col, 1.0);
}
