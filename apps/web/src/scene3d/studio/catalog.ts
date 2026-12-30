import type { CameraPresetId, ConfigId } from '../../types/kinera';

/** Everything that can be switched on around the car, and the model file behind it. */
export const OVERLAYS = {
  cg: { label: 'Centre of gravity', group: 'Reference' },
  axes: { label: 'ISO 8855 axes', group: 'Reference' },
  dimensions: { label: 'Wheelbase and track', group: 'Reference' },
  aero: { label: 'Airflow streamlines', group: 'Reference' },
  loads: { label: 'Vertical load bars', group: 'Forces' },
  friction: { label: 'Friction circles', group: 'Forces' },
  forces: { label: 'Force vectors', group: 'Forces' },
  torque: { label: 'Wheel torque arcs', group: 'Forces' },
  footprint: { label: 'Contact footprints', group: 'Forces' },
  attitude: { label: 'Pitch and roll box', group: 'Motion' },
  steer: { label: 'Ackermann steer arcs', group: 'Motion' },
  slip: { label: 'Slip-angle wedges', group: 'Motion' },
  yaw: { label: 'Yaw-rate compass', group: 'Motion' },
  travel: { label: 'Suspension travel scale', group: 'Motion' },
  lift: { label: 'Wheel-lift beams', group: 'Motion' },
  windup: { label: 'Driveline wind-up', group: 'Condition' },
  heat: { label: 'Brake heat plumes', group: 'Condition' },
  soc: { label: 'Battery charge column', group: 'Condition' },
  grade: { label: 'Grade inclinometer', group: 'Condition' },
  splitMu: { label: 'Split-µ divider', group: 'Condition' },
  stopping: { label: 'Stopping-distance markers', group: 'Condition' },
} as const;

export type OverlayId = keyof typeof OVERLAYS;
export const OVERLAY_IDS = Object.keys(OVERLAYS) as OverlayId[];

const PASSENGER_TRACK = 1.56;

export const OVERLAY_MODELS: Record<OverlayId, string> = {
  cg: 'stage/gizmo-cg-marker-sphere',
  axes: 'stage/gizmo-iso8855-axis-triad',
  dimensions: 'stage/overlay-wheelbase-dimension-brackets',
  aero: 'stage/overlay-aero-streamlines',
  loads: 'stage/overlay-weight-transfer-load-bars',
  friction: 'stage/overlay-friction-circle-ground-ring',
  forces: 'stage/overlay-force-vector-arrow',
  torque: 'stage/overlay-torque-rotation-arc',
  footprint: 'gizmos/gizmo-contact-patch-footprint-morph',
  attitude: 'stage/overlay-chassis-pitch-roll-wireframe',
  steer: 'gizmos/gizmo-ackermann-steer-arcs',
  slip: 'gizmos/gizmo-tire-slip-angle-wedge',
  yaw: 'gizmos/gizmo-yaw-rate-compass-arc',
  travel: 'gizmos/gizmo-suspension-travel-sleeve',
  lift: 'gizmos/gizmo-wheel-lift-clearance-beam',
  windup: 'gizmos/gizmo-4wd-driveline-windup-helix',
  heat: 'gizmos/gizmo-brake-heat-plume-ribbons',
  soc: 'gizmos/gizmo-battery-soc-column-stack',
  grade: 'gizmos/gizmo-grade-slope-inclinometer',
  splitMu: 'gizmos/gizmo-split-mu-traction-divider',
  stopping: 'gizmos/gizmo-stopping-distance-markers',
};

/** Models that belong to the scene itself rather than to a toggle. */
export const STAGE_MODELS = {
  turntable: 'stage/lab-turntable-platform',
  ticks: 'stage/lab-floor-calibration-ticks',
  shadow: 'stage/stage-soft-shadow-catcher',
  laser: 'stage/overlay-section-cut-laser-frame',
  relation: 'stage/overlay-relationship-bezier-connector',
  chevron: 'stage/overlay-powerflow-chevron-pulse',
  trajectory: 'stage/mini-trajectory-vehicle-marker',
} as const;

export const LAB_PROPS = {
  none: 'Clear studio floor',
  'dyno-4wd-rollers': 'Chassis dynamometer',
  'laser-alignment-pillars': 'Wheel alignment bay',
  'corner-weight-scales': 'Corner weight scales',
  'overhead-softbox-rig': 'Photo softbox rig',
  'split-mu-road-pad': 'Split-µ road pad',
  'grade-test-ramp-15pct': '15% grade ramp',
  'skidpad-circle-pad': 'Skidpad circle',
  'aero-wind-smoke-rake': 'Wind-tunnel smoke rake',
  'ev-dc-fast-charger-prop': 'DC fast charger',
  'wheel-chocks-safety': 'Wheel chocks and barriers',
  'si-metric-scale-bar': '1 m scale bar',
  'acoustic-mic-array': 'NVH microphone array',
} as const;

export type LabPropId = keyof typeof LAB_PROPS;

/** Camera that shows a piece of equipment without it standing in front of the lens. */
export const LAB_CAMERA: Partial<Record<LabPropId, CameraPresetId>> = {
  'laser-alignment-pillars': 'top-plan',
  'skidpad-circle-pad': 'top-plan',
  'grade-test-ramp-15pct': 'side-profile',
};

export const labPropModel = (id: Exclude<LabPropId, 'none'>) => `lab-props/prop-${id}`;

export const RIM_STYLES = {
  standard: 'Standard 5-spoke',
  'sport-10spoke': 'Sport 10-spoke',
  'offroad-beadlock': 'Off-road beadlock',
} as const;
export type RimStyle = keyof typeof RIM_STYLES;

export const VARIANT_MODELS = {
  roofRack: 'variants/variant-4wd-roof-rack-snorkel',
  fasciaIce: 'variants/variant-fascia-ice-open-grille',
  fasciaEv: 'variants/variant-fascia-ev-closed-aero',
  underbody: 'variants/variant-underbody-ev-flat-aero',
  rotor: 'variants/variant-rotor-slotted-drilled',
} as const;

export const rimModel = (style: Exclude<RimStyle, 'standard'>) => `variants/variant-rim-${style}`;
export const sectionCapModel = (config: ConfigId) =>
  `variants/section-cap-${config.replace('vehicle.config.', '')}`;

export const trackScale = (trackM: number) => trackM / PASSENGER_TRACK;

interface HardwareItem {
  label: string;
  /** Components whose inspector lists this item. */
  components: string[];
  /** Where it sits on the car: a component to follow, plus an offset in metres. */
  mounts: { at: string; offset: [number, number, number]; rotation?: [number, number, number] }[];
}

/** Fasteners, sensors and fittings from models/detail-kit. */
export const HARDWARE: Record<string, HardwareItem> = {
  'hex-flange-bolt-m10': {
    label: 'M10 hex flange bolt',
    components: ['vehicle.structure.front-subframe', 'vehicle.structure.rear-subframe'],
    mounts: [
      { at: 'vehicle.structure.front-subframe', offset: [0.42, 0.07, 0.24] },
      { at: 'vehicle.structure.front-subframe', offset: [-0.42, 0.07, 0.24] },
      { at: 'vehicle.structure.rear-subframe', offset: [0.42, 0.07, -0.2] },
      { at: 'vehicle.structure.rear-subframe', offset: [-0.42, 0.07, -0.2] },
    ],
  },
  'castle-nut-cotter-pin': {
    label: 'Castle nut and cotter pin',
    components: ['vehicle.wheel.hub-bearing', 'vehicle.steering.tie-rod'],
    mounts: [
      { at: 'vehicle.steering.tie-rod', offset: [0.7, 0.04, 0] },
      { at: 'vehicle.steering.tie-rod', offset: [-0.7, 0.04, 0] },
    ],
  },
  'banjo-brake-fitting': {
    label: 'Banjo brake fitting',
    components: ['vehicle.braking.caliper'],
    mounts: [{ at: 'vehicle.braking.caliper', offset: [-0.05, 0.05, 0] }],
  },
  'braided-hose-clamp': {
    label: 'Braided hose clamp',
    components: ['vehicle.braking.hydraulic-lines'],
    mounts: [{ at: 'vehicle.braking.caliper', offset: [-0.1, 0.09, -0.04] }],
  },
  'hv-deutsch-connector': {
    label: 'High-voltage connector',
    components: ['ev.hv.pdu-cabling'],
    mounts: [
      { at: 'ev.inverter.front', offset: [0.12, -0.03, -0.15] },
      { at: 'ev.inverter.rear', offset: [0.12, -0.03, 0.15] },
    ],
  },
  '3phase-busbar-lug': {
    label: 'Three-phase busbar lug',
    components: ['ev.inverter.front', 'ev.inverter.rear'],
    mounts: [
      { at: 'ev.inverter.front', offset: [-0.1, -0.07, 0.05] },
      { at: 'ev.inverter.rear', offset: [-0.1, -0.07, -0.05] },
    ],
  },
  'o2-lambda-sensor': {
    label: 'Wideband lambda sensor',
    components: ['ice.exhaust.manifold-system'],
    mounts: [{ at: 'ice.exhaust.manifold-system', offset: [-0.12, -0.1, -0.35] }],
  },
  'knock-piezo-sensor': {
    label: 'Piezo knock sensor',
    components: ['ice.engine.block'],
    mounts: [{ at: 'ice.engine.block', offset: [0.14, 0.03, 0.02] }],
  },
  'coolant-ntc-probe': {
    label: 'Coolant temperature probe',
    components: ['ice.cooling.radiator-loop', 'ice.engine.cylinder-head'],
    mounts: [{ at: 'ice.engine.cylinder-head', offset: [0.08, 0.08, 0.24] }],
  },
  'oil-pressure-sender': {
    label: 'Oil pressure sender',
    components: ['ice.lubrication.oil-circuit'],
    mounts: [{ at: 'ice.lubrication.oil-circuit', offset: [0.14, -0.08, 0.1] }],
  },
  'maf-hotwire-sensor': {
    label: 'Hot-wire air-mass sensor',
    components: ['ice.intake.manifold'],
    mounts: [{ at: 'ice.intake.manifold', offset: [0.12, 0.06, 0.26] }],
  },
  'hall-wheel-speed-pickup': {
    label: 'Hall wheel-speed pickup',
    components: ['vehicle.braking.abs-modulator', 'vehicle.wheel.hub-bearing'],
    mounts: [{ at: 'vehicle.wheel.hub-bearing', offset: [-0.07, 0.09, -0.02] }],
  },
  'exhaust-rubber-hanger': {
    label: 'Exhaust rubber hanger',
    components: ['ice.exhaust.manifold-system'],
    mounts: [{ at: 'ice.exhaust.manifold-system', offset: [-0.18, -0.14, -1.4] }],
  },
  'silicone-radiator-coupler': {
    label: 'Silicone radiator coupler',
    components: ['ice.cooling.radiator-loop'],
    mounts: [{ at: 'ice.cooling.radiator-loop', offset: [0.2, 0.14, -0.08], rotation: [0, 1.57, 0] }],
  },
  'copper-crush-washer': {
    label: 'Copper crush washer',
    components: ['ice.lubrication.oil-circuit', 'vehicle.braking.hydraulic-lines'],
    mounts: [{ at: 'ice.lubrication.oil-circuit', offset: [0, -0.21, -0.12] }],
  },
  'internal-snap-circlip': {
    label: 'Internal snap ring',
    components: ['drivetrain.common.cv-joint', 'ice.engine.piston'],
    mounts: [{ at: 'drivetrain.common.cv-joint', offset: [0.06, 0, 0], rotation: [0, 0, 1.57] }],
  },
  'tapered-roller-bearing': {
    label: 'Tapered roller bearing',
    components: [
      'drivetrain.rwd.rear-differential',
      'drivetrain.awd.rear-differential',
      'drivetrain.awd.front-differential',
      'drivetrain.4wd.rear-differential',
      'drivetrain.4wd.front-differential',
      'drivetrain.fwd.front-differential',
    ],
    mounts: [
      { at: 'drivetrain.rwd.rear-differential', offset: [0.11, 0, 0], rotation: [0, 0, 1.57] },
      { at: 'drivetrain.awd.rear-differential', offset: [0.11, 0, 0], rotation: [0, 0, 1.57] },
      { at: 'drivetrain.4wd.rear-differential', offset: [0.13, 0, 0], rotation: [0, 0, 1.57] },
      { at: 'drivetrain.fwd.front-differential', offset: [0.11, 0, 0], rotation: [0, 0, 1.57] },
    ],
  },
  'needle-roller-cage': {
    label: 'Needle roller cage',
    components: ['drivetrain.common.universal-joint', 'drivetrain.4wd.transfer-case'],
    mounts: [{ at: 'drivetrain.common.universal-joint', offset: [0.06, 0, 0], rotation: [0, 0, 1.57] }],
  },
  'helical-gear-blank': {
    label: 'Helical gear',
    components: [
      'ice.transmission.manual.gear-set',
      'ice.transmission.transaxle',
      'ev.transmission.reduction-gearbox-front',
      'ev.transmission.reduction-gearbox-rear',
    ],
    mounts: [
      { at: 'ice.transmission.manual.gear-set', offset: [0, 0, -0.27], rotation: [1.57, 0, 0] },
      { at: 'ice.transmission.transaxle', offset: [0.17, 0, 0], rotation: [0, 0, 1.57] },
    ],
  },
  'serpentine-drive-belt': {
    label: 'Serpentine drive belt',
    components: ['ice.engine.assembly', 'ice.engine.crankshaft'],
    mounts: [{ at: 'ice.engine.block', offset: [0.02, 0, 0.3] }],
  },
  'vband-exhaust-clamp': {
    label: 'V-band exhaust clamp',
    components: ['ice.exhaust.manifold-system'],
    mounts: [{ at: 'ice.exhaust.manifold-system', offset: [-0.12, -0.22, -0.7], rotation: [1.57, 0, 0] }],
  },
  'fuel-quick-disconnect': {
    label: 'Fuel quick disconnect',
    components: ['ice.fuel.delivery-system'],
    mounts: [{ at: 'ice.fuel.delivery-system', offset: [0.12, 0.1, 0.15] }],
  },
  'battery-tie-rod-bolt': {
    label: 'Battery compression tie rod',
    components: ['ev.battery.pack', 'ev.battery.cell-module'],
    mounts: [{ at: 'ev.battery.pack', offset: [0, 0.1, 0.5] }],
  },
  'thermal-gap-pad-sheet': {
    label: 'Thermal gap pad',
    components: ['ev.battery.cell-module', 'ev.thermal.battery-motor-loop', 'ev.battery.enclosure'],
    mounts: [{ at: 'ev.battery.cell-module', offset: [0, 0.07, 0] }],
  },
};

export function hardwareFor(componentId: string): { file: string; name: string }[] {
  return Object.entries(HARDWARE)
    .filter(([, h]) => h.components.includes(componentId))
    .map(([file, h]) => ({ file: `detail-kit/detail-${file}`, name: h.label }));
}
