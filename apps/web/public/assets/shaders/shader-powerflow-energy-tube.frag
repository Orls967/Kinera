// KINERA PowerFlow Animated Chevron Energy Ribbon Fragment Shader
uniform float uTime;
uniform float uSpeed;         // rad/s scaled flow speed
uniform float uIntensity;     // normalized torque [0..1]
uniform vec3 uFlowColor;      // Cyan EV / Amber ICE / Emerald Regen
varying vec2 vUv;

void main() {
  float chev = abs(vUv.y - 0.5) * 2.0;
  float phase = fract(vUv.x * 10.0 - uTime * uSpeed + chev * 0.55);
  float pulse = smoothstep(0.15, 0.45, phase) * smoothstep(0.95, 0.55, phase);
  float core = 0.25 + 0.75 * pulse * clamp(uIntensity, 0.15, 1.0);
  gl_FragColor = vec4(uFlowColor * (0.7 + 0.8 * core), clamp(0.30 + 0.68 * core, 0.0, 1.0));
}
