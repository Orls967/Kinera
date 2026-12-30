// KINERA Fresnel X-Ray Transparent Body Shell Fragment Shader
uniform vec3 uBaseColor;      // #1E3A5F
uniform vec3 uRimColor;       // #00E5FF
uniform float uFresnelPower;  // 2.6
uniform float uOpacity;       // 0.35
varying vec3 vWorldNormal;
varying vec3 vViewDir;

void main() {
  vec3 n = normalize(vWorldNormal);
  vec3 v = normalize(vViewDir);
  float fresnel = pow(1.0 - clamp(abs(dot(n, v)), 0.0, 1.0), uFresnelPower);
  vec3 col = mix(uBaseColor, uRimColor, fresnel);
  float alpha = clamp(uOpacity * 0.35 + fresnel * 0.85, 0.05, 0.95);
  gl_FragColor = vec4(col, alpha);
}
