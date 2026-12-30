import type { ConfigId, TimeSeriesFrame } from '../types/kinera';
import type { Layer } from './sound';

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Recorded speeds of the engine and motor loops. In between, two neighbors are mixed. */
const ENGINE: [number, string][] = [
  [800, 'ice-i4-idle-800rpm'],
  [2500, 'ice-i4-cruise-2500rpm'],
  [4400, 'ice-i4-torque-4400rpm'],
  [6400, 'ice-i4-power-6400rpm'],
];
const MOTOR: [number, string][] = [
  [1500, 'ev-pmsm-low-0-3000rpm'],
  [5500, 'ev-pmsm-mid-3000-8000rpm'],
  [11000, 'ev-pmsm-high-8000-14000rpm'],
];

/** Loops for an engine or motor at one speed and throttle. */
export function engineLayers(ev: boolean, rpm: number, throttle: number): Layer[] {
  // An engine cannot turn over below about 500 RPM, and a motor at rest is silent.
  if (rpm < (ev ? 100 : 500)) return [];
  if (!ev && rpm > 6800) return [{ name: 'ice-i4-rev-limiter-6800rpm', gain: 1 }];
  const points = ev ? MOTOR : ENGINE;
  const load = (ev ? 0.35 : 0.5) + 0.5 * clamp(throttle, 0, 1);
  const above = points.findIndex(([p]) => p >= rpm);
  const hi = above < 0 ? points.length - 1 : above;
  const lo = Math.max(0, hi - (above < 0 ? 0 : 1));
  const mix = lo === hi ? 1 : (rpm - points[lo][0]) / (points[hi][0] - points[lo][0]);
  const layer = (i: number, share: number): Layer => ({
    name: points[i][1],
    gain: load * Math.sqrt(share),
    rate: clamp(rpm / points[i][0], 0.4, 2),
  });
  const layers = lo === hi ? [layer(hi, 1)] : [layer(lo, 1 - mix), layer(hi, mix)];
  if (ev) layers.push({ name: 'foley-inverter-pwm-carrier-soft', gain: 0.12 * load });
  return layers.filter((l) => l.gain > 0.01);
}

export function roadSound(mu: number): string {
  if (mu >= 0.7) return 'road-roll-dry-asphalt';
  if (mu >= 0.5) return 'road-roll-wet-spray';
  if (mu >= 0.38) return 'road-roll-gravel-crunch';
  if (mu >= 0.22) return 'road-roll-packed-snow';
  return 'road-roll-ice-glide';
}

/** Echo of the test ground for a road surface. */
export function roadRoom(mu: number): string {
  if (mu >= 0.7 || (mu >= 0.38 && mu < 0.5)) return 'ir-open-asphalt-proving-ground';
  return mu >= 0.5 ? 'ir-wet-track-high-reflection' : 'ir-snow-field-damped';
}

const GEARS = [3.62, 2.04, 1.38, 1.03, 0.82, 0.69];
const TIRE_RADIUS_M = 0.315;

export interface DriveState {
  configId: ConfigId;
  frame: Pick<TimeSeriesFrame, 'speedMps' | 'accelLongMps2' | 'accelLatMps2' | 'frictionUtilization'>;
  mu: number;
  throttle: number;
  brake: number;
  gear: number;
  absActive: boolean;
}

/** Everything you would hear beside the car at one moment of a run. */
export function driveLayers({ configId, frame, mu, throttle, brake, gear, absActive }: DriveState): Layer[] {
  const kmh = frame.speedMps * 3.6;
  if (kmh < 1) return [];
  const ev = configId.includes('.ev-');
  const wheelRpm = (frame.speedMps / TIRE_RADIUS_M) * (60 / (2 * Math.PI));
  const ratio = ev ? 8.65 : (GEARS[gear - 1] ?? 0) * (configId.endsWith('ice-4wd') ? 4.1 : 3.94);
  const rpm = ev ? wheelRpm * ratio : Math.max(800, Math.min(6800, wheelRpm * ratio));
  const braking = brake > 0 && frame.accelLongMps2 < -0.5;
  const sliding = Math.max(...frame.frictionUtilization) > 0.85 && Math.abs(frame.accelLatMps2) > 1;
  const fast = clamp((kmh - 100) / 80, 0, 1);
  const wind = clamp((kmh / 140) ** 2, 0, 1);

  return [
    ...engineLayers(ev, rpm, throttle).map((l) => ({ ...l, gain: l.gain * 0.6 })),
    ...(configId.endsWith('ev-dual-awd') && throttle > 0 ? [{ name: 'ev-dual-motor-torque-vector-hum', gain: 0.25 * throttle }] : []),
    { name: roadSound(mu), gain: 0.6 * clamp(kmh / 80, 0.1, 1), rate: clamp(0.7 + kmh / 250, 0.7, 1.4) },
    { name: 'aero-wind-100kmh', gain: 0.6 * wind * (1 - fast) },
    { name: 'aero-wind-180kmh', gain: 0.6 * wind * fast },
    { name: 'loop-windtunnel-aero-rush', gain: 0.5 * clamp((kmh - 160) / 60, 0, 1) },
    ...(braking
      ? [
          { name: 'loop-vented-brake-decel-bed', gain: 0.5 * clamp(-frame.accelLongMps2 / 9, 0, 1) },
          { name: 'brake-rotor-high-temp-hum', gain: 0.3 * clamp((kmh - 60) / 80, 0, 1) },
        ]
      : []),
    ...(braking && absActive ? [{ name: 'loop-abs-12hz-hydraulic-pulse', gain: 0.5 }] : []),
    ...(sliding ? [{ name: 'loop-tire-lateral-slip-squeal', gain: 0.4 }] : []),
  ].filter((l) => l.gain > 0.01);
}

/** Loop for each step of the powertrain journey, and a sound that opens the step. */
export const STAGE_SOUNDS: Record<string, { open?: string; loops: Layer[] }> = {
  'ice-intake-fuel': { loops: [{ name: 'foley-fuel-injector-solenoid', gain: 0.8 }] },
  'ice-four-stroke': {
    loops: [
      { name: 'ice-four-stroke-slowmo-tick', gain: 1 },
      { name: 'foley-piston-ring-slide', gain: 0.4 },
    ],
  },
  'ice-crankshaft': { loops: [{ name: 'ice-i4-idle-800rpm', gain: 0.8 }] },
  'ice-clutch': { open: 'foley-clutch-pedal-spring', loops: [{ name: 'ice-i4-idle-800rpm', gain: 0.4 }] },
  'ice-gearbox': { open: 'mech-gear-shift-synchro', loops: [{ name: 'foley-gear-mesh-whir', gain: 0.5 }] },
  'ice-rwd-driveshaft': { loops: [{ name: 'foley-gear-mesh-whir', gain: 0.35, rate: 0.7 }] },
  'ice-awd-center-diff': { loops: [{ name: 'foley-differential-spider-turn', gain: 0.7 }] },
  'ice-4wd-transfer-case': { open: 'mech-4wd-transfer-engage', loops: [{ name: 'foley-gear-mesh-whir', gain: 0.4, rate: 0.6 }] },
  'ice-differentials': { loops: [{ name: 'foley-differential-spider-turn', gain: 0.7 }] },
  'ice-axles-wheels': { loops: [{ name: 'road-roll-dry-asphalt', gain: 0.7 }] },
  'ev-battery-bms': { open: 'foley-hv-contactor-clunk', loops: [{ name: 'foley-ev-coolant-pump-whir', gain: 0.35 }] },
  'ev-inverter': { loops: [{ name: 'foley-inverter-pwm-carrier-soft', gain: 0.4 }] },
  'ev-motor': { loops: [{ name: 'ev-pmsm-mid-3000-8000rpm', gain: 0.6, rate: 0.7 }] },
  'ev-reduction': { loops: [{ name: 'foley-gear-mesh-whir', gain: 0.4, rate: 1.3 }] },
  'ev-differential': { loops: [{ name: 'foley-differential-spider-turn', gain: 0.6 }] },
  'ev-wheels': { loops: [{ name: 'foley-ev-avas-pedestrian-tone', gain: 0.4 }, { name: 'road-roll-dry-asphalt', gain: 0.4 }] },
};

/** Sound of a part, found by the start of its id. The first match counts. */
const PART_SOUNDS: [string, string][] = [
  ['ice.engine.valvetrain', 'foley-valvetrain-cam-tick'],
  ['ice.engine.cylinder-head', 'foley-valvetrain-cam-tick'],
  ['ice.engine.piston', 'foley-piston-ring-slide'],
  ['ice.engine.connecting-rod', 'foley-piston-ring-slide'],
  ['ice.engine', 'ice-i4-idle-800rpm'],
  ['ice.fuel', 'foley-fuel-injector-solenoid'],
  ['ice.cooling', 'foley-cooling-fan-radiator-hum'],
  ['ice.clutch', 'foley-clutch-pedal-spring'],
  ['ice.transmission', 'foley-gear-mesh-whir'],
  ['ev.transmission', 'foley-gear-mesh-whir'],
  ['ev.battery.pack', 'foley-hv-contactor-clunk'],
  ['ev.hv', 'foley-hv-contactor-clunk'],
  ['ev.bms', 'foley-hv-contactor-clunk'],
  ['ev.thermal', 'foley-ev-coolant-pump-whir'],
  ['ev.inverter', 'foley-inverter-pwm-carrier-soft'],
  ['ev.motor', 'ev-pmsm-mid-3000-8000rpm'],
  ['drivetrain.4wd.transfer-case', 'mech-4wd-transfer-engage'],
  ['vehicle.steering', 'foley-eps-steering-servo-whir'],
  ['vehicle.braking.pedal-booster', 'foley-brake-vacuum-booster-hiss'],
  ['vehicle.braking.abs-modulator', 'mech-abs-threshold-pulse'],
  ['vehicle.braking.caliper', 'foley-caliper-piston-clamp'],
  ['vehicle.braking.pads', 'brake-pad-bite-dry'],
  ['vehicle.braking.disc-rotor', 'brake-pad-bite-dry'],
  ['vehicle.suspension', 'foley-suspension-spring-creak'],
  ['vehicle.wheel.tire', 'foley-tire-rubber-scrub'],
  ['vehicle.wheel.contact-patch', 'foley-tire-rubber-scrub'],
];

export function partSound(componentId: string): string | undefined {
  if (/^drivetrain\..*differential$/.test(componentId)) return 'foley-differential-spider-turn';
  return PART_SOUNDS.find(([start]) => componentId.startsWith(start))?.[1];
}

/** Heavier warnings get a more urgent tone. */
export function warningSound(code: string): string {
  switch (code) {
    case 'INFO_ABS_ACTIVE':
      return 'mech-abs-threshold-pulse';
    case 'WARN_TRACTION_SATURATED':
      return 'mech-tire-slip-warning-scrub';
    case 'WARN_4WD_WINDUP_RISK':
      return 'diff-4wd-windup-groan';
    case 'WARN_LINEAR_BICYCLE_EXCEEDED':
      return 'ui-warning-validity-chime';
    case 'WARN_CRITICAL_SPEED_APPROACHED':
    case 'WARN_WHEEL_LIFT':
    case 'WARN_WHEEL_LOCK_REAR':
      return 'a11y-warn-tier3-critical';
    default:
      return code.startsWith('INFO') ? 'a11y-warn-tier1-info' : 'a11y-warn-tier2-caution';
  }
}
