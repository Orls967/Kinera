import * as THREE from 'three';
import type { QualityTier } from '../../types/kinera';
import {
  COMPONENT_PACKS,
  MATERIAL_MATCAPS,
  MATERIAL_PACKS,
  type PaintId,
  type ViewMode,
} from './catalog';
import { shaderMaterial } from './shaders';
import { applyPack, loadPack, loadTexture } from './textures';

/** Shader that colours a component by its load in the analysis view. */
function analysisShader(id: string, source: THREE.MeshStandardMaterial): THREE.ShaderMaterial | null {
  if (id === 'vehicle.braking.disc-rotor') {
    return shaderMaterial('brake-rotor-thermal', { uIronColor: { value: new THREE.Color('#64748B') } });
  }
  if (id === 'ice.exhaust.manifold-system') return shaderMaterial('exhaust-gas-pulse');
  if (id === 'ev.battery.cell-module' || id === 'ev.battery.pack') return shaderMaterial('battery-soc-glow');
  if (id === 'ice.cooling.radiator-loop' || id === 'ev.thermal.battery-motor-loop') {
    return shaderMaterial('coolant-thermal-flow');
  }
  if (id === 'vehicle.wheel.contact-patch') {
    return shaderMaterial('tire-contact-pressure', {}, { transparent: true });
  }
  if (id === 'vehicle.suspension.coil-spring' || id === 'vehicle.suspension.anti-roll-bar') {
    return shaderMaterial('suspension-stress-strain');
  }
  if (id.startsWith('drivetrain.common.driveshaft') || id.startsWith('drivetrain.common.axle-shaft')) {
    return shaderMaterial('driveline-torsion-twist');
  }
  if (id.startsWith('ev.motor') && source.name === 'copper_winding') {
    return shaderMaterial('em-stator-flux', {}, { transparent: true, side: THREE.DoubleSide });
  }
  return null;
}

/** Overrides named by the thermal pipeline: rotor, exhaust and battery. */
const THERMAL_IDS = new Set([
  'vehicle.braking.disc-rotor',
  'ice.exhaust.manifold-system',
  'ev.battery.cell-module',
  'ev.battery.pack',
]);

const CONTRAST_BY_LAYER: Record<string, string> = {
  structure: '#334155',
  powerplant: '#D55E00',
  drivetrain: '#E69F00',
  suspension: '#009E73',
  braking: '#CC79A7',
  wheels: '#0072B2',
  exterior: '#E2E8F0',
};

export function buildMaterial(
  view: ViewMode,
  source: THREE.MeshStandardMaterial,
  canonicalId: string,
  layer: string,
): THREE.Material {
  switch (view) {
    case 'matcap':
    case 'blueprint': {
      const mat = new THREE.MeshMatcapMaterial({
        name: source.name,
        vertexColors: source.vertexColors,
        transparent: source.transparent,
        opacity: source.opacity,
      });
      const matcap = view === 'blueprint' ? 'blueprint-clay' : (MATERIAL_MATCAPS[source.name] ?? 'blueprint-clay');
      void loadTexture(`assets/textures/matcaps/matcap-${matcap}.webp`, { color: true, repeat: false }).then((t) => {
        mat.matcap = t;
        mat.needsUpdate = true;
      });
      return mat;
    }
    case 'xray': {
      const base = source.color.clone().lerp(new THREE.Color('#0B2948'), 0.55);
      const mat = shaderMaterial(
        'xray-fresnel-shell',
        {
          uBaseColor: { value: base },
          uRimColor: { value: new THREE.Color(layer === 'drivetrain' ? '#F59E0B' : layer === 'structure' ? '#3B82F6' : '#00E5FF') },
          uFresnelPower: { value: 2.6 },
          uOpacity: { value: 0.35 },
        },
        { transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending },
      );
      return mat ?? source.clone();
    }
    case 'analysis':
    case 'thermal': {
      if (view === 'analysis' || THERMAL_IDS.has(canonicalId)) {
        const shader = analysisShader(canonicalId, source);
        if (shader) return shader;
      }
      const mat = source.clone();
      if (!mat.vertexColors) mat.color.set(view === 'thermal' ? '#26303d' : '#3b4656');
      mat.emissive.set('#000000');
      mat.metalness = 0.1;
      mat.roughness = 0.85;
      return mat;
    }
    case 'contrast': {
      const mat = source.clone();
      mat.vertexColors = false;
      mat.color.set(CONTRAST_BY_LAYER[layer] ?? '#E2E8F0');
      mat.emissive.set('#000000');
      mat.metalness = 0;
      mat.roughness = 0.8;
      return mat;
    }
    default:
      return source.clone();
  }
}

/** Adds the texture pack that matches the material. Low tier keeps plain colours. */
export async function dressMaterial(
  mat: THREE.Material,
  source: THREE.MeshStandardMaterial,
  canonicalId: string,
  tier: QualityTier,
  offroad: boolean,
): Promise<void> {
  if (tier === 'low' || !(mat instanceof THREE.MeshStandardMaterial) || source.vertexColors) return;
  const own = COMPONENT_PACKS[canonicalId];
  let pack = own?.[source.name] ?? own?.['*'] ?? MATERIAL_PACKS[source.name];
  if (offroad && canonicalId === 'vehicle.wheel.tire') pack = 'pbr/tire-tread-allterrain-4wd';
  if (!pack) return;
  const [set, detail] = await Promise.all([loadPack(pack), detailMask(source.name, canonicalId)]);
  applyPack(mat, set, { lite: tier === 'medium', keepColor: source.transparent });
  if (detail && tier === 'high') {
    mat.bumpMap = detail.map;
    mat.bumpScale = detail.scale;
  }
  if (source.name === 'exhaust_stainless' && tier === 'high') {
    // Oxide colours of a hot header, strongest near the ports.
    mat.emissiveMap = await loadTexture('assets/textures/masks/mask-exhaust-thermal-gradient.png', { color: true });
    mat.emissive.set('#ffffff');
    mat.emissiveIntensity = 0.12;
  }
  mat.needsUpdate = true;
}

const DETAIL: Record<string, [string, number]> = {
  cast_aluminum: ['cast-metal-micrograin', 0.6],
  cast_iron_diff: ['cast-metal-micrograin', 0.9],
};

async function detailMask(material: string, id: string) {
  const [name, scale] =
    id === 'vehicle.wheel.tire'
      ? (['tire-microsipe-detail', 0.8] as const)
      : id === 'vehicle.braking.disc-rotor' || id === 'ice.clutch.flywheel'
        ? (['brushed-radial-anisotropy', 0.4] as const)
        : (DETAIL[material] ?? []);
  if (!name) return null;
  return { map: await loadTexture(`assets/textures/masks/mask-${name}.png`), scale: scale ?? 1 };
}

/** Body paint. Returns null when the shell should keep its GLB material. */
export function paintMaterial(paint: PaintId, base: THREE.Color): THREE.Material | null {
  if (paint === 'metallic') {
    return shaderMaterial(
      'metallic-clearcoat-carpaint',
      { uBaseColor: { value: base.clone().multiplyScalar(0.55) } },
      { transparent: true },
    );
  }
  if (paint === 'aero') return shaderMaterial('aero-pressure-cp', {}, { transparent: true });
  if (paint === 'graphite' || paint === 'carbon') {
    const mat = new THREE.MeshPhysicalMaterial({ clearcoat: 1, clearcoatRoughness: 0.08, transparent: true });
    const pack = paint === 'graphite' ? 'pbr/body-clearcoat-graphite' : 'pbr/carbon-fiber-twill-weave';
    void loadPack(pack).then((p) => applyPack(mat, p, { repeat: paint === 'carbon' ? 14 : 3 }));
    return mat;
  }
  return null;
}
