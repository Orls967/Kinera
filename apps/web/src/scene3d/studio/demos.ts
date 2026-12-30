import { ASSET_INVENTORY, assetTitle } from '../../assets/assets';
import type { SceneTelemetry } from '../../store/useStudioStore';
import type { ConfigId, FourWdMode, VehicleConfiguration } from '../../types/kinera';
import { pose } from '../vehicle/pose';
import type { OverlayId } from './catalog';

const DEG = Math.PI / 180;

export interface DemoFrame {
  readout: { label: string; value: string }[];
  telemetry?: Partial<SceneTelemetry>;
  fourWdMode?: FourWdMode;
}

export interface KinematicsDemo {
  id: string;
  file: string;
  label: string;
  durationSec: number;
  overlays: OverlayId[];
  highlight: string[];
  camera: 'isometric-front' | 'side-profile' | 'top-plan' | 'front-axle' | 'rear-axle' | 'underbody-drivetrain' | 'powertrain-focus';
  available: (config: VehicleConfiguration) => boolean;
  /** Poses the car for progress p in 0..1 and returns the numbers to show. */
  frame: (p: number, data: Record<string, unknown>) => DemoFrame;
}

type Sample = Record<string, number>;

const samplesOf = (data: Record<string, unknown>) => data.samples as Sample[];

/** Linear interpolation of a sampled curve at x. */
export function sampleAt(samples: Sample[], xKey: string, yKey: string, x: number): number {
  if (x <= samples[0][xKey]) return samples[0][yKey];
  for (let i = 1; i < samples.length; i++) {
    const a = samples[i - 1];
    const b = samples[i];
    if (x <= b[xKey]) {
      const t = (x - a[xKey]) / (b[xKey] - a[xKey] || 1);
      return a[yKey] + (b[yKey] - a[yKey]) * t;
    }
  }
  return samples[samples.length - 1][yKey];
}

const wave = (p: number) => Math.sin(p * Math.PI * 2);
const fmt = (v: number, unit: string, digits = 1) => `${v.toFixed(digits)} ${unit}`;
const any = () => true;
const isEv = (c: VehicleConfiguration) => c.powertrainType === 'ev';
const isIce = (c: VehicleConfiguration) => c.powertrainType === 'ice';
const FILE = (name: string) => `assets/animations/kinematics-ext/kin-${name}.json`;

export const KINEMATICS_DEMOS: KinematicsDemo[] = [
  {
    id: 'kin.macpherson',
    file: FILE('macpherson-jounce-rebound'),
    label: 'MacPherson strut travel',
    durationSec: 6,
    overlays: ['travel'],
    highlight: ['vehicle.suspension.front-control-arm', 'vehicle.suspension.coil-spring', 'vehicle.suspension.damper'],
    camera: 'front-axle',
    available: any,
    frame: (p, data) => {
      const mm = wave(p) * 80;
      const s = samplesOf(data);
      const camber = sampleAt(s, 'jounceMm', 'camberDeg', mm);
      pose.jounce[0] = pose.jounce[1] = mm / 1000;
      pose.camber[0] = camber * DEG;
      return {
        readout: [
          { label: 'Travel', value: fmt(mm, 'mm', 0) },
          { label: 'Camber', value: fmt(camber, '°', 2) },
          { label: 'Track change', value: fmt(sampleAt(s, 'jounceMm', 'trackDeltaMm', mm), 'mm') },
        ],
      };
    },
  },
  {
    id: 'kin.double-wishbone',
    file: FILE('double-wishbone-camber-gain'),
    label: 'Double-wishbone camber gain',
    durationSec: 6,
    overlays: ['travel'],
    highlight: ['vehicle.suspension.rear-control-arm', 'vehicle.suspension.coil-spring'],
    camera: 'rear-axle',
    available: any,
    frame: (p, data) => {
      const mm = wave(p) * 80;
      const s = samplesOf(data);
      const camber = sampleAt(s, 'jounceMm', 'camberDeg', mm);
      pose.jounce[2] = pose.jounce[3] = mm / 1000;
      pose.camber[1] = camber * DEG;
      return {
        readout: [
          { label: 'Travel', value: fmt(mm, 'mm', 0) },
          { label: 'Camber', value: fmt(camber, '°', 2) },
          { label: 'Roll centre', value: fmt(sampleAt(s, 'jounceMm', 'rollCenterHeightMm', mm), 'mm') },
        ],
      };
    },
  },
  {
    id: 'kin.ackermann',
    file: FILE('ackermann-steer-geometry'),
    label: 'Ackermann steering',
    durationSec: 7,
    overlays: ['steer', 'slip'],
    highlight: ['vehicle.steering.rack-pinion', 'vehicle.steering.tie-rod'],
    camera: 'top-plan',
    available: any,
    frame: (p, data) => {
      const avg = wave(p) * 30;
      const s = samplesOf(data);
      const inner = sampleAt(s, 'steerAvgDeg', 'innerDeg', Math.abs(avg));
      const outer = sampleAt(s, 'steerAvgDeg', 'outerDeg', Math.abs(avg));
      const left = avg >= 0;
      pose.steerLeft = (left ? inner : -outer) * DEG;
      pose.steerRight = (left ? outer : -inner) * DEG;
      return {
        readout: [
          { label: 'Inner wheel', value: fmt(inner, '°') },
          { label: 'Outer wheel', value: fmt(outer, '°') },
          { label: 'Difference', value: fmt(inner - outer, '°') },
        ],
        telemetry: { slipFrontRad: 0.05 * Math.sign(avg || 1), slipRearRad: 0.03 * Math.sign(avg || 1) },
      };
    },
  },
  {
    id: 'kin.pitch',
    file: FILE('longitudinal-pitch-dive-squat'),
    label: 'Brake dive and launch squat',
    durationSec: 6,
    overlays: ['attitude', 'loads'],
    highlight: ['vehicle.suspension.coil-spring', 'vehicle.suspension.damper'],
    camera: 'side-profile',
    available: any,
    frame: (p, data) => {
      const ax = wave(p) * 6;
      const deg = sampleAt(samplesOf(data), 'axMs2', 'pitchDeg', ax);
      pose.pitch = deg * DEG;
      // Load transfer m·a·h/L as a fraction of the static axle load, for h/L = 0.2.
      const shift = (ax / 9.81) * 0.4;
      return {
        readout: [
          { label: 'Acceleration', value: fmt(ax, 'm/s²') },
          { label: 'Pitch', value: fmt(deg, '°', 2) },
          { label: 'Regime', value: ax < -0.3 ? 'dive' : ax > 0.3 ? 'squat' : 'level' },
        ],
        telemetry: { loadRatio: [1 - shift, 1 - shift, 1 + shift, 1 + shift] },
      };
    },
  },
  {
    id: 'kin.abs',
    file: FILE('abs-12hz-pressure-sawtooth'),
    label: 'ABS pressure cycling',
    durationSec: 5,
    overlays: ['heat', 'friction', 'stopping'],
    highlight: ['vehicle.braking.abs-modulator', 'vehicle.braking.caliper', 'vehicle.braking.disc-rotor'],
    camera: 'front-axle',
    available: any,
    frame: (p, data) => {
      // Played at one tenth of real speed so the 12 Hz cycle is visible.
      const t = p * 0.48;
      const s = samplesOf(data);
      const mpa = sampleAt(s, 'tSec', 'linePressureMPa', t);
      const slip = sampleAt(s, 'tSec', 'slipRatio', t);
      pose.wheelRate = 1 - slip;
      return {
        readout: [
          { label: 'Line pressure', value: fmt(mpa, 'MPa', 2) },
          { label: 'Slip ratio', value: slip.toFixed(3) },
          { label: 'Real time', value: fmt(t, 's', 2) },
        ],
        telemetry: {
          brakeHeat: Math.min(1, mpa / 12),
          accelG: [-0.9, 0],
          utilization: Array(4).fill(Math.min(1, 0.75 + slip)) as [number, number, number, number],
        },
      };
    },
  },
  {
    id: 'kin.differential',
    file: FILE('diff-open-lsd-locked-split'),
    label: 'Differential on split-µ',
    durationSec: 9,
    overlays: ['torque', 'splitMu'],
    highlight: [
      'drivetrain.rwd.rear-differential',
      'drivetrain.awd.rear-differential',
      'drivetrain.4wd.rear-differential',
      'drivetrain.fwd.front-differential',
      'drivetrain.ev.rear-differential',
      'drivetrain.ev.front-differential',
    ],
    camera: 'rear-axle',
    available: any,
    frame: (p, data) => {
      const modes = data.modes as Record<string, { leftTorqueNm: number; rightTorqueNm: number; totalTorqueNm: number }>;
      const keys = ['open', 'lsd_tbr25', 'locked'];
      const key = keys[Math.min(2, Math.floor(p * 3))];
      const m = modes[key];
      const names: Record<string, string> = { open: 'Open', lsd_tbr25: 'Limited slip (TBR 2.5)', locked: 'Locked' };
      const top = Math.max(...keys.map((k) => modes[k].rightTorqueNm));
      return {
        readout: [
          { label: 'Mode', value: names[key] },
          { label: 'Left, µ 0.15', value: fmt(m.leftTorqueNm, 'N·m', 0) },
          { label: 'Right, µ 0.85', value: fmt(m.rightTorqueNm, 'N·m', 0) },
          { label: 'Total', value: fmt(m.totalTorqueNm, 'N·m', 0) },
        ],
        telemetry: { torqueLR: [m.leftTorqueNm / top, m.rightTorqueNm / top] },
      };
    },
  },
  {
    id: 'kin.transfer-fork',
    file: FILE('4wd-transfer-fork-detent'),
    label: 'Transfer-case shift fork',
    durationSec: 10,
    overlays: ['windup', 'torque'],
    highlight: ['drivetrain.4wd.transfer-case'],
    camera: 'underbody-drivetrain',
    available: (c) => c.id === 'vehicle.config.ice-4wd',
    frame: (p, data) => {
      const positions = data.positions as { mode: string; forkMm: number; ratio: number; frontLocked: boolean }[];
      const at = positions[Math.min(positions.length - 1, Math.floor(p * positions.length))];
      pose.fork = at.forkMm / 1000;
      return {
        readout: [
          { label: 'Position', value: at.mode },
          { label: 'Fork travel', value: fmt(at.forkMm, 'mm', 0) },
          { label: 'Ratio', value: at.ratio === 0 ? 'neutral' : `${at.ratio.toFixed(2)}:1` },
          { label: 'Front axle', value: at.frontLocked ? 'locked in' : 'free' },
        ],
        fourWdMode: at.mode === 'N' ? undefined : (at.mode as FourWdMode),
      };
    },
  },
  {
    id: 'kin.cv-joint',
    file: FILE('cv-tripod-articulation'),
    label: 'CV joint articulation',
    durationSec: 6,
    overlays: ['steer'],
    highlight: [
      'drivetrain.common.cv-joint',
      'drivetrain.common.axle-shaft-front-left',
      'drivetrain.common.axle-shaft-front-right',
    ],
    camera: 'front-axle',
    available: (c) => c.topology.drivenAxles.includes('front'),
    frame: (p, data) => {
      const deg = Math.abs(wave(p)) * 40;
      const s = samplesOf(data);
      pose.steerLeft = pose.steerRight = wave(p) * 35 * DEG;
      return {
        readout: [
          { label: 'Joint angle', value: fmt(deg, '°') },
          { label: 'Axial plunge', value: fmt(sampleAt(s, 'angleDeg', 'axialPlungeMm', deg), 'mm', 2) },
          { label: 'Efficiency', value: `${(sampleAt(s, 'angleDeg', 'efficiency', deg) * 100).toFixed(1)} %` },
        ],
      };
    },
  },
  {
    id: 'kin.gear-mesh',
    file: FILE('helical-gear-tooth-mesh'),
    label: 'Helical gear pair, 3.54:1',
    durationSec: 6,
    overlays: ['torque'],
    highlight: [
      'ice.transmission.manual.gear-set',
      'ice.transmission.transaxle',
      'ev.transmission.reduction-gearbox-front',
      'ev.transmission.reduction-gearbox-rear',
    ],
    camera: 'powertrain-focus',
    available: any,
    frame: (p, data) => {
      const s = samplesOf(data);
      const input = sampleAt(s, 't', 'inputAngleRad', p);
      const output = sampleAt(s, 't', 'outputAngleRad', p);
      pose.shaftRate = 0;
      pose.shaftAngle = input;
      return {
        readout: [
          { label: 'Input', value: fmt(input / DEG, '°', 0) },
          { label: 'Output', value: fmt(output / DEG, '°', 0) },
          { label: 'Helix angle', value: fmt(data.helixAngleDeg as number, '°', 0) },
        ],
      };
    },
  },
  {
    id: 'kin.otto',
    file: FILE('otto-4stroke-cam-valve-lift'),
    label: 'Four-stroke valve timing',
    durationSec: 8,
    overlays: [],
    highlight: ['ice.engine.valvetrain', 'ice.engine.piston', 'ice.engine.crankshaft'],
    camera: 'powertrain-focus',
    available: isIce,
    frame: (p, data) => {
      const deg = p * 720;
      const s = samplesOf(data);
      pose.crankRate = 0;
      pose.crankAngle = deg * DEG;
      return {
        readout: [
          { label: 'Crank angle', value: fmt(deg, '°', 0) },
          { label: 'Stroke', value: ['Intake', 'Compression', 'Power', 'Exhaust'][Math.min(3, Math.floor(p * 4))] },
          { label: 'Intake lift', value: fmt(sampleAt(s, 'crankDeg', 'intakeLiftMm', deg), 'mm') },
          { label: 'Exhaust lift', value: fmt(sampleAt(s, 'crankDeg', 'exhaustLiftMm', deg), 'mm') },
        ],
      };
    },
  },
  {
    id: 'kin.field-weakening',
    file: FILE('ev-field-weakening-rolloff'),
    label: 'Motor field weakening',
    durationSec: 8,
    overlays: ['torque', 'soc'],
    highlight: ['ev.motor.front', 'ev.motor.rear', 'ev.inverter.front', 'ev.inverter.rear'],
    camera: 'powertrain-focus',
    available: isEv,
    frame: (p, data) => {
      const s = samplesOf(data);
      const rpm = p * 14000;
      const nm = sampleAt(s, 'rpm', 'torqueNm', rpm);
      pose.wheelRate = 0.3 + p * 2.5;
      return {
        readout: [
          { label: 'Motor speed', value: fmt(rpm, 'rpm', 0) },
          { label: 'Torque', value: fmt(nm, 'N·m', 0) },
          { label: 'Power', value: fmt(sampleAt(s, 'rpm', 'powerKw', rpm), 'kW') },
        ],
        telemetry: { torqueLR: [nm / 310, nm / 310], soc: 0.85 - p * 0.2 },
      };
    },
  },
  {
    id: 'kin.regen',
    file: FILE('ev-regen-torque-inversion'),
    label: 'Regenerative torque reversal',
    durationSec: 7,
    overlays: ['torque', 'soc'],
    highlight: ['ev.motor.front', 'ev.motor.rear', 'ev.battery.pack'],
    camera: 'isometric-front',
    available: isEv,
    frame: (p, data) => {
      const nm = sampleAt(samplesOf(data), 't', 'torqueNm', p);
      return {
        readout: [
          { label: 'Motor torque', value: fmt(nm, 'N·m', 0) },
          { label: 'Energy flow', value: nm >= 0 ? 'battery to wheels' : 'wheels to battery' },
        ],
        telemetry: { torqueLR: [nm / 300, nm / 300], soc: 0.6 + (nm < 0 ? (-nm / 240) * 0.1 : -nm / 3000) },
      };
    },
  },
];

/** Step-by-step sequences in assets/animations, by file name. */
export const SEQUENCE_FILES = (ASSET_INVENTORY['assets/animations'] ?? []).filter((f) => f.endsWith('.json'));

export const sequencePath = (file: string) => `assets/animations/${file}`;
export const sequenceIdOf = (file: string) =>
  file.replace(/^anim-([a-z]+)-/, 'anim.$1.').replace(/\.json$/, '');
export const sequenceLabel = (file: string) =>
  assetTitle(file.replace(/^anim-[a-z]+-/, ''));

/** Which overlays help explain a sequence. */
export const SEQUENCE_OVERLAYS: Record<string, OverlayId[]> = {
  'anim.inspection.weight-transfer-cues': ['loads', 'attitude', 'cg'],
  'anim.inspection.differential-action': ['torque'],
  'anim.inspection.vehicle-trajectory': ['yaw', 'slip'],
};

export function sequenceAvailable(id: string, config: ConfigId): boolean {
  const code = config.replace('vehicle.config.', '');
  if (id.endsWith('ev-dual-awd-flow')) return code === 'ev-dual-awd';
  if (id.endsWith('ev-single-propulsion')) return code === 'ev-fwd' || code === 'ev-rwd';
  if (id.endsWith('ice-four-stroke')) return code.startsWith('ice');
  const flow = /journey\.(ice-\w+)-flow$/.exec(id);
  return flow ? flow[1] === code : true;
}
