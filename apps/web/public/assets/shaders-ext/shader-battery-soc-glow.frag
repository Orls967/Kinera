precision highp float;
uniform float uSoc;
uniform float uVoltageSag;
uniform float uTime;
varying vec2 vUv;
void main() {
  float filled = step(vUv.x, clamp(uSoc, 0.0, 1.0));
  vec3 lowC = vec3(0.88, 0.11, 0.28);
  vec3 midC = vec3(0.96, 0.62, 0.04);
  vec3 hiC  = vec3(0.06, 0.73, 0.51);
  vec3 base = uSoc < 0.35 ? mix(lowC, midC, uSoc / 0.35) : mix(midC, hiC, (uSoc - 0.35) / 0.65);
  float pulse = 1.0 + 0.18 * uVoltageSag * sin(uTime * 10.0 - vUv.x * 18.0);
  vec3 col = mix(vec3(0.08, 0.12, 0.20), base * pulse, filled);
  gl_FragColor = vec4(col, 0.95);
}
