// KINERA CAD Section-Cut 45-deg Hatch & Glowing Cut Edge Fragment Shader
uniform vec4 uClipPlane;      // xyz normal, w offset
uniform vec3 uHatchColor;     // #00E5FF
uniform vec3 uFillColor;      // #151A22
uniform float uHatchScale;    // 48.0
varying vec3 vWorldPos;

void main() {
  float d = dot(vWorldPos, uClipPlane.xyz) + uClipPlane.w;
  if (d < 0.0) discard;
  float edgeGlow = smoothstep(0.015, 0.0, d);
  float stripe = step(0.5, fract((vWorldPos.x + vWorldPos.y + vWorldPos.z) * uHatchScale));
  vec3 col = mix(uFillColor, uHatchColor * 0.65, stripe * 0.45);
  col = mix(col, uHatchColor * 1.4, edgeGlow);
  gl_FragColor = vec4(col, 1.0);
}
