precision highp float;
uniform float uTwistRad;
uniform float uWindupAlert;
varying vec2 vUv;
void main() {
  float twistStripe = smoothstep(0.42, 0.52, fract(vUv.y * 6.0 + vUv.x * uTwistRad * 2.0));
  vec3 base = vec3(0.24, 0.31, 0.40);
  vec3 accent = mix(vec3(0.06, 0.73, 0.51), vec3(0.88, 0.11, 0.28), clamp(uWindupAlert, 0.0, 1.0));
  gl_FragColor = vec4(mix(base, accent, twistStripe), 1.0);
}
