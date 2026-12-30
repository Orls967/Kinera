import type { ConfigId, QualityTier } from '../../types/kinera';
import type { PartMotion, PartPlacement } from './GlbPart';
import type { PartInstance } from './parts';

export type LodLevel = 0 | 1 | 2;

const TIER_SUFFIX: Record<QualityTier, 'high' | 'med' | 'low'> = {
  high: 'high',
  medium: 'med',
  low: 'low',
};
const LOD_DIR = ['assets/models', 'assets/models/lod1', 'assets/models/lod2'] as const;

/** The quality tier picks the mesh budget, the camera distance picks the LOD folder. */
export function modelPath(folder: 'assemblies' | 'shells', name: string, tier: QualityTier, lod: LodLevel) {
  return `${LOD_DIR[lod]}/${folder}/${name}.${TIER_SUFFIX[tier]}.glb`;
}

export function componentModelPath(glb: string, lod: LodLevel) {
  return `${LOD_DIR[lod]}/components/${glb}`;
}

export interface AssemblySpec {
  name: string;
  /** Component ids left out because another assembly of this car provides them. */
  skip?: (canonicalId: string) => boolean;
  /** Component ids placed without the group rotation (exhaust, radiator, fuel lines). */
  unrotated?: Set<string>;
  position?: [number, number, number];
  rotation?: [number, number, number];
  placement?: (canonicalId: string) => PartPlacement;
}

const FWD = 'vehicle.config.ice-fwd';
const LADDER_WHEELBASE_SHIFT = 0.075;
const LADDER_TRACK_SHIFT = 0.02;
const LADDER_RAISE = 0.05;
/** The 4WD assembly reuses the 0.32 m tire mesh; its effective radius is 0.365 m. */
const LADDER_WHEEL_SCALE = 0.365 / 0.32;

function motionOf(id: string, transverse: boolean): PartMotion {
  switch (id) {
    case 'vehicle.wheel.tire':
    case 'vehicle.wheel.rim':
    case 'vehicle.wheel.hub-bearing':
    case 'vehicle.braking.disc-rotor':
      return 'wheel';
    case 'vehicle.braking.caliper':
    case 'vehicle.braking.pads':
      return 'corner';
    case 'ice.clutch.flywheel':
    case 'ice.clutch.disc-pressure-plate':
      return transverse ? 'shaft-x' : 'shaft-z';
    case 'ice.engine.crankshaft':
      return 'crank';
    case 'ice.engine.piston':
      return 'piston';
    case 'ice.engine.connecting-rod':
      return 'rod';
    case 'drivetrain.common.cv-joint':
      return 'axle';
    default:
      if (id.startsWith('drivetrain.common.axle-shaft')) return 'axle';
      if (id.startsWith('drivetrain.common.driveshaft') || id === 'drivetrain.common.universal-joint') {
        return 'shaft-z';
      }
      return 'static';
  }
}

function ladderOffset(inst: PartInstance): [number, number, number] {
  const { x, z } = inst.position;
  const corner = Math.abs(x) > 0.3 && Math.abs(z) > 1.2;
  return [
    corner ? Math.sign(x) * LADDER_TRACK_SHIFT : 0,
    inst.name.endsWith('_patch') ? 0 : LADDER_RAISE,
    Math.abs(z) > 0.9 ? Math.sign(z) * LADDER_WHEELBASE_SHIFT : 0,
  ];
}

const LADDER_PROVIDES = new Set([
  'vehicle.structure.unibody',
  'vehicle.structure.front-subframe',
  'vehicle.structure.rear-subframe',
  'vehicle.structure.powertrain-mounts',
  'vehicle.wheel.rim',
  'vehicle.wheel.tire',
]);

export function assembliesFor(configId: ConfigId, halfWheelbase: number): AssemblySpec[] {
  const code = configId.replace('vehicle.config.', '');
  const isIce = code.startsWith('ice');
  const is4wd = code === 'ice-4wd';
  const transverse = configId === FWD;
  const base = (id: string): PartPlacement => ({ motion: motionOf(id, transverse) });

  const specs: AssemblySpec[] = [
    is4wd
      ? {
          name: 'shared-chassis-wheels',
          skip: (id) => LADDER_PROVIDES.has(id),
          placement: (id) => ({ ...base(id), offset: ladderOffset }),
        }
      : { name: 'shared-chassis-wheels', placement: base },
  ];

  if (is4wd) {
    specs.push({
      name: 'chassis-ladder-4wd',
      placement: (id) => ({
        ...base(id),
        scale: id === 'vehicle.wheel.tire' || id === 'vehicle.wheel.rim' ? LADDER_WHEEL_SCALE : 1,
      }),
    });
  }

  if (isIce) {
    specs.push({
      name: 'ice-inline4-cutaway',
      position: transverse
        ? [-0.14, 0.54, halfWheelbase + 0.04]
        : [0, is4wd ? 0.6 : 0.54, halfWheelbase - 0.04],
      rotation: transverse ? [0, Math.PI / 2, 0] : [0, 0, 0],
      unrotated: transverse
        ? new Set(['ice.exhaust.manifold-system', 'ice.fuel.delivery-system', 'ice.cooling.radiator-loop'])
        : undefined,
      placement: base,
    });
    specs.push({ name: `ice-drivetrain-${code.slice(4)}`, placement: base });
  } else {
    specs.push({ name: 'ev-battery-pack', placement: base });
    if (code !== 'ev-rwd') specs.push({ name: 'ev-e-axle-front', placement: base });
    if (code !== 'ev-fwd') specs.push({ name: 'ev-e-axle-rear', placement: base });
  }
  return specs;
}

export function shellFor(configId: ConfigId): string {
  return configId === 'vehicle.config.ice-4wd' ? 'body-utility-4wd' : 'body-passenger';
}

/**
 * Components that are alternatives or overlays rather than standard equipment. They are
 * loaded into the car only while selected, in place of the part named in `replaces`.
 */
export const REFERENCE_PARTS: Record<
  string,
  { replaces?: string; position: (halfL: number, rEff: number, config: ConfigId) => [number, number, number] }
> = {
  'ice.transmission.automatic-conceptual': {
    replaces: 'ice.transmission.manual.gear-set',
    position: (halfL, _r, c) => (c === FWD ? [0.32, 0.42, halfL] : [0, 0.44, halfL - 0.62]),
  },
  'ev.motor.pmsm': {
    replaces: 'ev.motor.rear',
    position: (halfL, r, c) => [-0.12, r, c === 'vehicle.config.ev-fwd' ? halfL : -halfL],
  },
  'ev.motor.induction': {
    replaces: 'ev.motor.front',
    position: (halfL, r, c) => [-0.12, r, c === 'vehicle.config.ev-rwd' ? -halfL : halfL],
  },
  'vehicle.axle.front': { position: (halfL, r) => [0, r, halfL] },
  'vehicle.axle.rear': { position: (halfL, r) => [0, r, -halfL] },
};
