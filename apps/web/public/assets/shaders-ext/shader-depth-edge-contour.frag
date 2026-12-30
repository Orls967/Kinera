precision highp float;
uniform sampler2D tDiffuse;
uniform vec2 uResolution;
uniform vec3 uInkColor;
varying vec2 vUv;
void main() {
  vec2 px = 1.0 / max(uResolution, vec2(1.0));
  vec3 cL = texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb;
  vec3 cR = texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb;
  vec3 cD = texture2D(tDiffuse, vUv - vec2(0.0, px.y)).rgb;
  vec3 cU = texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb;
  float edge = length(cR - cL) + length(cU - cD);
  vec3 base = texture2D(tDiffuse, vUv).rgb;
  gl_FragColor = vec4(mix(base, uInkColor, smoothstep(0.18, 0.48, edge)), 1.0);
}
