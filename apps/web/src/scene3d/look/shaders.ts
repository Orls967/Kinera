import * as THREE from 'three';
import { assetUrl, listAssets } from '../../assets/assets';

/** Uniforms shared by every shader material, updated once per frame by <LookDriver/>. */
export const shared = {
  uTime: { value: 0 },
  uSpeed: { value: 1.2 },
  uIntensity: { value: 0.8 },
  uTempNorm: { value: 0 },
  uRpmNorm: { value: 0.4 },
  uFlowSpeed: { value: 0.5 },
  uSoc: { value: 0.85 },
  uVoltageSag: { value: 0.3 },
  uCompression: { value: 0 },
  uSpeedNorm: { value: 0.5 },
  uTwistRad: { value: 0.6 },
  uWindupAlert: { value: 0 },
  uElectricalAngle: { value: 0 },
  uLoadNorm: { value: 0.7 },
  uRegenMode: { value: 0 },
  uCrankDeg: { value: 0 },
  uNormalLoadNorm: { value: 1 },
  uSlipRatio: { value: 0.1 },
  uCameraPos: { value: new THREE.Vector3() },
};

interface ShaderSource {
  vertexShader: string;
  fragmentShader: string;
}
const sources = new Map<string, ShaderSource>();
let loading: Promise<void> | null = null;

/** Adds instancing and section-cut support, which the plain shader files do not have. */
function adapt(vert: string, frag: string): ShaderSource {
  const body = vert.replace(/modelMatrix/g, 'kinModel');
  return {
    vertexShader: body
      .replace(
        /void main\(\)\s*\{/,
        `#include <clipping_planes_pars_vertex>
void main() {
  mat4 kinModel = modelMatrix;
  #ifdef USE_INSTANCING
    kinModel = modelMatrix * instanceMatrix;
  #endif`,
      )
      .replace(
        /\}\s*$/,
        `  vec4 mvPosition = viewMatrix * wp;
  #include <clipping_planes_vertex>
}
`,
      ),
    fragmentShader: frag.replace(
      /void main\(\)\s*\{/,
      `#include <clipping_planes_pars_fragment>
void main() {
  #include <clipping_planes_fragment>`,
    ),
  };
}

/** Loads all GLSL sources in public/. The app works without them, so failures are ignored. */
export function loadShaders(): Promise<void> {
  loading ??= (async () => {
    const frags = [...listAssets('assets/shaders', '.frag'), ...listAssets('assets/shaders-ext', '.frag')];
    await Promise.all(
      frags.map(async (path) => {
        const text = (p: string) =>
          fetch(assetUrl(p)).then((r) => (r.ok ? r.text() : Promise.reject(new Error(`${p}: ${r.status}`))));
        const [frag, vert] = await Promise.all([text(path), text(path.replace(/\.frag$/, '.vert'))]);
        const name = path.replace(/^.*\/shader-|\.frag$/g, '');
        sources.set(name, adapt(vert, frag));
      }),
    );
  })();
  loading.catch(() => {
    loading = null;
  });
  return loading;
}

export const shadersReady = () => sources.size > 0;

/** Material for a loaded shader. Any uniform in `shared` that it declares is connected. */
export function shaderMaterial(
  name: string,
  uniforms: Record<string, THREE.IUniform> = {},
  params: Partial<THREE.ShaderMaterialParameters> = {},
): THREE.ShaderMaterial | null {
  const src = sources.get(name);
  if (!src) return null;
  const linked: Record<string, THREE.IUniform> = {};
  for (const [key, u] of Object.entries(shared)) {
    if (src.fragmentShader.includes(key)) linked[key] = u;
  }
  return new THREE.ShaderMaterial({
    name: `shader:${name}`,
    ...src,
    uniforms: { ...linked, ...uniforms },
    clipping: true,
    ...params,
  });
}
