// KINERA Split-Mu Left/Right Road Surface Blending Shader
uniform float uMuLeft;        // [0.15..0.90]
uniform float uMuRight;       // [0.15..0.90]
varying vec3 vWorldPos;
varying vec2 vUv;

vec3 surfaceColor(float mu, vec2 uv) {
  float grain = fract(sin(dot(floor(uv * 180.0), vec2(12.9898, 78.233))) * 43758.5453);
  if (mu < 0.22) return mix(vec3(0.42, 0.72, 0.88), vec3(0.68, 0.88, 0.98), grain * 0.25); // Ice
  if (mu < 0.38) return mix(vec3(0.75, 0.80, 0.86), vec3(0.88, 0.91, 0.95), grain * 0.30); // Snow
  if (mu < 0.50) return mix(vec3(0.24, 0.21, 0.18), vec3(0.36, 0.32, 0.28), grain * 0.45); // Gravel
  if (mu < 0.70) return mix(vec3(0.09, 0.13, 0.18), vec3(0.16, 0.24, 0.34), grain * 0.25); // Wet
  return mix(vec3(0.11, 0.13, 0.16), vec3(0.17, 0.19, 0.23), grain * 0.30);                // Dry
}

void main() {
  float blend = smoothstep(-0.04, 0.04, vWorldPos.x); // +X Left ISO
  vec3 cR = surfaceColor(uMuRight, vUv);
  vec3 cL = surfaceColor(uMuLeft, vUv);
  gl_FragColor = vec4(mix(cR, cL, blend), 1.0);
}
