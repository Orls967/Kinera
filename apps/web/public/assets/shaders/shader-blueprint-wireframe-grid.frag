// KINERA Infinite Anti-Aliased Metric CAD Grid Fragment Shader (1.0m / 0.1m)
uniform vec3 uBgColor;        // #0E1116
uniform vec3 uMajorColor;     // #263B52
uniform vec3 uMinorColor;     // #161F2C
uniform float uFadeRadius;    // 14.0 m
varying vec3 vWorldPos;

float gridLine(vec2 coord, float scale) {
  vec2 g = abs(fract(coord * scale - 0.5) - 0.5) / max(fwidth(coord * scale), vec2(0.0001));
  return 1.0 - min(min(g.x, g.y), 1.0);
}

void main() {
  float major = gridLine(vWorldPos.xz, 1.0);
  float minor = gridLine(vWorldPos.xz, 10.0) * 0.45;
  float fade = 1.0 - smoothstep(uFadeRadius * 0.4, uFadeRadius, length(vWorldPos.xz));
  vec3 col = mix(uBgColor, uMinorColor, minor);
  col = mix(col, uMajorColor, major);
  gl_FragColor = vec4(col, fade * max(major, minor));
}
