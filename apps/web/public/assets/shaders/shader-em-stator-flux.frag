// KINERA EV PMSM/ACIM Rotating 3-Phase Stator Magnetic Flux Shader
uniform float uElectricalAngle;
uniform float uLoadNorm;      // [0..1]
uniform float uRegenMode;     // 0.0 drive, 1.0 regen
varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float ang = atan(p.y, p.x);
  float r = length(p);
  float wave = sin(4.0 * ang - uElectricalAngle);
  vec3 posCol = mix(vec3(0.0, 0.90, 1.0), vec3(0.06, 0.73, 0.51), uRegenMode);
  vec3 negCol = vec3(0.98, 0.45, 0.09);
  vec3 col = wave >= 0.0 ? posCol * wave : negCol * (-wave);
  float annulus = smoothstep(0.35, 0.48, r) * smoothstep(1.0, 0.88, r);
  gl_FragColor = vec4(col * (0.4 + 0.9 * uLoadNorm), annulus * (0.25 + 0.65 * abs(wave)));
}
