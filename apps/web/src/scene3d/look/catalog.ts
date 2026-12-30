import { ASSET_INVENTORY, assetBaseName, assetTitle, listAssets } from '../../assets/assets';

const packNames = (dir: string) =>
  Object.keys(ASSET_INVENTORY)
    .filter((d) => d.startsWith(`${dir}/`))
    .map((d) => d.slice(dir.length + 1));

const options = (paths: string[], strip: RegExp) =>
  paths.map((path) => ({ id: assetBaseName(path), path, label: assetTitle(path, strip) }));

export type ViewMode = 'studio' | 'matcap' | 'xray' | 'blueprint' | 'analysis' | 'thermal' | 'contrast' | 'print';

export interface ViewPreset {
  label: string;
  /** Post-processing recipe in shaders-ext/pipelines. */
  pipeline?: string;
  palette?: string;
  environment?: string;
}

const PIPELINE = (n: string) => `assets/shaders-ext/pipelines/pipeline-${n}.json`;
const PALETTE = (n: string) => `assets/shaders/presets/material-palette-${n}.json`;

export const VIEWS: Record<ViewMode, ViewPreset> = {
  studio: { label: 'Studio materials', palette: PALETTE('studio-dark') },
  matcap: { label: 'Clay', palette: PALETTE('studio-dark') },
  xray: { label: 'X-ray', palette: PALETTE('xray-blueprint'), environment: 'studio-xray-minimal-256' },
  blueprint: {
    label: 'Blueprint',
    pipeline: PIPELINE('blueprint-cad-ink'),
    palette: PALETTE('xray-blueprint'),
    environment: 'studio-blueprint-neutral-1k',
  },
  analysis: { label: 'Load analysis', palette: PALETTE('thermal-audit') },
  thermal: { label: 'Thermal camera', pipeline: PIPELINE('thermal-audit-flir'), palette: PALETTE('thermal-audit') },
  contrast: { label: 'High contrast', palette: PALETTE('high-contrast-a11y') },
  print: { label: 'White paper', pipeline: PIPELINE('print-daylight-white') },
};

export const TIER_PIPELINES = {
  high: PIPELINE('studio-high-tier'),
  medium: PIPELINE('tablet-medium-tier'),
  low: PIPELINE('mobile-low-tier'),
} as const;

export const ENVIRONMENTS = [
  ...options(listAssets('assets/env', '.hdr'), /^studio-/),
  ...options(listAssets('assets/textures/skyboxes'), /^skybox-ldr-/),
];

export const LIGHTING_RIGS = options(
  listAssets('assets/shaders/presets').filter((p) => p.includes('/lighting-rig-')),
  /^lighting-rig-/,
);

export const LUTS = options(listAssets('assets/textures/luts'), /^lut3d-/);
export const lutPath = (file: string) => `assets/textures/luts/${file}`;

export const CAMERA_RAILS = options(
  listAssets('assets/shaders-ext/pipelines').filter((p) => p.includes('/cam-rail-')),
  /^cam-rail-/,
);

export const CALIBRATION_CARDS = options(listAssets('assets/textures/calibration'), /^cal-/);

export const FLOORS = {
  turntable: 'Turntable',
  'dry-asphalt': 'Dry asphalt',
  'wet-asphalt': 'Wet asphalt',
  gravel: 'Gravel',
  'packed-snow': 'Packed snow',
  ice: 'Ice',
  'split-mu': 'Split-µ: ice and asphalt',
  'surface-blend': 'Split-µ: friction shader',
  'metric-grid': 'Metric grid, 10 cm',
  'cad-grid': 'CAD grid',
  concrete: 'Concrete dyno bay',
  skidpad: 'Skidpad rings',
} as const;
export type FloorId = keyof typeof FLOORS;

export const PAINTS = {
  standard: 'Standard',
  graphite: 'Graphite clearcoat',
  metallic: 'Metallic clearcoat',
  carbon: 'Carbon fibre',
  aero: 'Aero pressure map',
} as const;
export type PaintId = keyof typeof PAINTS;

/** Texture pack for each GLB material, relative to textures/. */
export const MATERIAL_PACKS: Record<string, string> = {
  cast_aluminum: 'pbr/cast-aluminum-sand',
  cast_aluminum_cut: 'pbr/cast-aluminum-sand',
  machined_aluminum: 'pbr/machined-aluminum-cnc',
  forged_steel: 'pbr/forged-steel-dark',
  chrome_steel: 'pbr/polished-chrome-shaft',
  hardened_gear: 'pbr/hardened-gear-steel',
  bronze_synchro: 'pbr/brass-synchromesh-alloy',
  copper_winding: 'pbr/copper-stator-winding',
  exhaust_stainless: 'pbr/exhaust-heat-tinted-stainless',
  cast_iron_diff: 'pbr/cast-iron-diff-housing',
  caliper_red: 'pbr/anodized-red-caliper',
  pad_composite: 'pbr/ceramic-brake-pad-friction',
  tire_rubber: 'pbr/tire-tread-passenger',
  hv_orange_cable: 'pbr/hv-orange-conduit',
  ev_cyan_cell: 'pbr/ev-cell-module-prismatic',
  pcb_bms_dark: 'pbr/pcb-bms-controller',
};

/** Components whose real material differs from the generic one in the GLB. */
export const COMPONENT_PACKS: Record<string, Record<string, string>> = {
  'vehicle.structure.unibody': { '*': 'pbr/unibody-stamped-steel' },
  'vehicle.structure.ladder-frame': { forged_steel: 'pbr/powdercoat-chassis-satin' },
  'vehicle.structure.powertrain-mounts': { tire_rubber: 'pbr-pro/elastomer-engine-mount-bushing' },
  'vehicle.structure.front-subframe': { tire_rubber: 'pbr/rubber-corrugated-boot' },
  'vehicle.structure.rear-subframe': { tire_rubber: 'pbr/rubber-corrugated-boot' },
  'vehicle.steering.column-wheel': { tire_rubber: 'pbr-ext/alcantara-steering-grip' },
  'vehicle.braking.disc-rotor': { '*': 'pbr/brake-rotor-radial-brushed' },
  'vehicle.braking.hydraulic-lines': { '*': 'pbr-pro/stainless-braided-brake-line' },
  'vehicle.wheel.hub-bearing': { forged_steel: 'pbr-ext/zinc-plated-fastener' },
  'ice.clutch.disc-pressure-plate': { bronze_synchro: 'pbr-ext/sintered-copper-clutch', pad_composite: 'pbr-pro/kevlar-clutch-friction-lining' },
  'ice.transmission.transaxle': { cast_aluminum: 'pbr-ext/cast-magnesium-housing' },
  'ice.transmission.manual.gear-set': { cast_aluminum_cut: 'pbr-pro/magnesium-alloy-housing' },
  'ev.motor.front': { copper_winding: 'pbr-pro/copper-hairpin-stator-winding', forged_steel: 'pbr/laminated-silicon-steel' },
  'ev.motor.rear': { copper_winding: 'pbr-pro/copper-hairpin-stator-winding', forged_steel: 'pbr/laminated-silicon-steel' },
};

export const TEXTURE_PACKS = ['pbr', 'pbr-ext', 'pbr-pro'].flatMap((set) =>
  packNames(`assets/textures/${set}`).map((name) => ({ id: `${set}/${name}`, label: assetTitle(name) })),
);
export const MATCAPS = options(listAssets('assets/textures/matcaps'), /^matcap-/);
export const HATCHES = options(listAssets('assets/textures/patterns-iso128'), /^iso128-(hatch|pattern)-/);

/** Matcap for each GLB material in the clay view. */
export const MATERIAL_MATCAPS: Record<string, string> = {
  copper_winding: 'copper-winding',
  bronze_synchro: 'amber-gear',
  hardened_gear: 'amber-gear',
  accent_amber: 'amber-gear',
  caliper_red: 'anodized-red',
  tire_rubber: 'carbon-rubber',
  pad_composite: 'carbon-rubber',
  cast_iron_diff: 'cast-iron',
  forged_steel: 'cast-iron',
  machined_aluminum: 'machined-aluminum',
  chrome_steel: 'machined-aluminum',
  cast_aluminum: 'machined-aluminum',
  cabin_glass: 'cyan-xray-glass',
  ev_cyan_cell: 'cyan-xray-glass',
  accent_cyan: 'cyan-xray-glass',
};
