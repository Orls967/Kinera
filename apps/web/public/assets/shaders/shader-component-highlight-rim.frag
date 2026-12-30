// KINERA Component Selection / Upstream / Downstream Pulsing Rim Shader
uniform vec3 uBaseColor;
uniform vec3 uGlowColor;      // Cyan Selected / Blue Upstream / Amber Downstream
uniform float uTime;
uniform float uStrength;      // [0.0..1.0]
varying vec3 vWorldNormal;
varying vec3 vViewDir;

void main() {
  float rim = pow(1.0 - clamp(abs(dot(normalize(vWorldNormal), normalize(vViewDir))), 0.0, 1.0), 2.2);
  float pulse = 0.78 + 0.22 * sin(uTime * 3.8);
  vec3 col = uBaseColor + uGlowColor * (rim * 1.15 + 0.18) * pulse * uStrength;
  gl_FragColor = vec4(col, 1.0);
}
