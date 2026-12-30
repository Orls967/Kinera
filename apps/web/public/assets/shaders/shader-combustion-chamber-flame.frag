// KINERA 4-Stroke Combustion Chamber Crank-Angle Gas & Flame Shader
uniform float uCrankDeg;      // [0..720) degrees
varying vec2 vUv;

void main() {
  float d = length(vUv - vec2(0.5));
  vec3 col = vec3(0.05, 0.10, 0.16);
  float alpha = 0.18;
  if (uCrankDeg < 180.0) {
    col = vec3(0.0, 0.75, 1.0); alpha = 0.30; // Intake fresh charge
  } else if (uCrankDeg < 360.0) {
    float k = (uCrankDeg - 180.0) / 180.0;
    col = mix(vec3(0.0, 0.75, 1.0), vec3(0.24, 0.51, 0.96), k);
    alpha = 0.30 + 0.25 * k; // Compression
  } else if (uCrankDeg < 540.0) {
    float k = (uCrankDeg - 360.0) / 180.0;
    float spark = exp(-k * 5.0) * smoothstep(0.6, 0.0, d);
    col = mix(vec3(1.0, 0.45, 0.08), vec3(1.0, 0.95, 0.7), spark);
    alpha = clamp(0.85 * (1.0 - 0.65 * k), 0.2, 0.95); // Power stroke
  } else {
    col = vec3(0.75, 0.26, 0.16); alpha = 0.28; // Exhaust scavenging
  }
  gl_FragColor = vec4(col, alpha);
}
