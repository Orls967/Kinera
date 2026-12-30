precision highp float;
uniform vec3 uBaseColor;
uniform vec3 uCameraPos;
varying vec3 vNormalWorld;
varying vec3 vWorldPos;
varying vec2 vUv;
void main() {
  vec3 N = normalize(vNormalWorld) * (gl_FrontFacing ? 1.0 : -1.0);
  vec3 V = normalize(uCameraPos - vWorldPos);
  vec3 L = normalize(vec3(0.45, 0.85, 0.35));
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 4.0);
  float flake = fract(sin(dot(floor(vUv * 512.0), vec2(12.9898, 78.233))) * 43758.5453);
  float diff = max(dot(N, L), 0.0);
  float spec = pow(max(dot(reflect(-L, N), V), 0.0), 48.0);
  vec3 col = uBaseColor * (0.28 + 0.72 * diff + 0.08 * flake) + vec3(0.85, 0.94, 1.0) * (spec * 0.75 + fresnel * 0.45);
  gl_FragColor = vec4(col, 0.86);
}
