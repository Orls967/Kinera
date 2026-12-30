precision highp float;
uniform float uSpeedNorm;
varying vec3 vNormalWorld;
void main() {
  float cp = dot(normalize(vNormalWorld), vec3(0.0, 0.0, 1.0)); // +Z is the nose in the scene
  vec3 suction = vec3(0.05, 0.55, 0.95);
  vec3 neutral = vec3(0.06, 0.73, 0.51);
  vec3 stag    = vec3(0.94, 0.22, 0.24);
  vec3 col = cp < 0.0 ? mix(neutral, suction, clamp(-cp, 0.0, 1.0)) : mix(neutral, stag, clamp(cp, 0.0, 1.0));
  gl_FragColor = vec4(col * (0.6 + 0.4 * clamp(uSpeedNorm, 0.2, 1.0)), 0.78);
}
