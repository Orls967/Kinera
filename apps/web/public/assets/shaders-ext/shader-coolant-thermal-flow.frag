precision highp float;
uniform float uTime;
uniform float uFlowSpeed;
uniform float uTempNorm;
varying vec2 vUv;
void main() {
  float wave = 0.5 + 0.5 * sin(vUv.x * 24.0 - uTime * (2.5 + uFlowSpeed * 6.0));
  vec3 coldC = vec3(0.05, 0.65, 0.91);
  vec3 hotC  = vec3(0.96, 0.45, 0.09);
  vec3 col = mix(coldC, hotC, clamp(vUv.x * 0.7 + uTempNorm * 0.3, 0.0, 1.0));
  col *= (0.78 + 0.32 * wave);
  gl_FragColor = vec4(col, 0.88);
}
