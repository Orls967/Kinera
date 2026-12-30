import { CONFIG_BY_ID } from '../../data/configs';
import type { ConfigId, DiffMode, FourWdMode, SimulationInput } from '../../types/kinera';

export type DynamicsSubTab = 'longitudinal' | 'lateral' | 'braking' | 'traction';

/** The simulator settings held in the store. */
export interface SimSettings {
  activeConfigId: ConfigId;
  fourWdMode: FourWdMode;
  simThrottle: number;
  simBrakeDemand: number;
  simGearIndex: number;
  simDynamicsGear: number;
  simPrimeMoverRpm: number;
  simDiffMode: DiffMode;
  simEvFrontSplit: number;
  simWheelMu: [number, number, number, number];
  simRoadGradeRad: number;
  simMassOverrideKg: number | null;
  simCdOverride: number | null;
  simCrrOverride: number | null;
  simCgFrontOverrideM: number | null;
  simSteeringAngleRad: number;
  simInitialSpeedMps: number;
  simInitialSoc: number;
  simFrontBrakeBias: number;
  simAbsEnabled: boolean;
  simDurationSec: number;
  simAggregateEffOverride: number | null;
}

const AIR_DENSITY = 1.225;
const GRAVITY = 9.80665;

export function buildPowertrainInput(s: SimSettings): SimulationInput {
  const config = CONFIG_BY_ID[s.activeConfigId];
  const isEv = config.powertrainType === 'ev';
  const is4wd = config.id === 'vehicle.config.ice-4wd';
  return {
    schemaVersion: '1.0.0',
    mode: 'single_point_powertrain',
    configurationIds: [config.id],
    parameterOverrides:
      s.simAggregateEffOverride !== null ? { aggregateEfficiencyOverride: s.simAggregateEffOverride } : undefined,
    driverInputs: {
      throttle: s.simThrottle,
      brakeDemand: 0,
      // Steering only matters here for the transfer case wind-up check.
      steeringAngleRad: is4wd ? s.simSteeringAngleRad : 0,
      gearIndex: isEv ? Math.max(-1, Math.min(1, s.simGearIndex)) : s.simGearIndex,
      primeMoverRpm: s.simPrimeMoverRpm,
      fourWdMode: is4wd ? s.fourWdMode : null,
      diffMode: s.simDiffMode,
      evFrontSplit:
        config.id === 'vehicle.config.ev-dual-awd' || config.id === 'vehicle.config.ice-awd' ? s.simEvFrontSplit : null,
    },
    environment: { roadGradeRad: 0, airDensityKgM3: AIR_DENSITY, wheelMu: s.simWheelMu, gravityMps2: GRAVITY },
    solverConfig: { dtSec: 0.01, durationSec: 1, initialSoc: s.simInitialSoc, matchedBaselineLock: false },
  };
}

export function buildDynamicsInput(s: SimSettings, subTab: DynamicsSubTab): SimulationInput {
  const config = CONFIG_BY_ID[s.activeConfigId];
  const spec = config.specification;
  // With the throttle closed, the friction circle tab applies the brakes (trail braking).
  const trailBraking = subTab === 'traction' && s.simThrottle === 0;
  return {
    schemaVersion: '1.0.0',
    mode: 'time_series_dynamics',
    configurationIds: [config.id],
    parameterOverrides: {
      massKg: s.simMassOverrideKg ?? spec.massKg,
      dragCoefficient: s.simCdOverride ?? spec.dragCoefficient,
      rollingResistanceCoeff: s.simCrrOverride ?? spec.rollingResistanceCoeff,
      cgToFrontAxleM: s.simCgFrontOverrideM ?? spec.cgToFrontAxleM,
      frontBrakeBias: s.simFrontBrakeBias,
    },
    driverInputs: {
      throttle: subTab === 'braking' ? 0 : s.simThrottle,
      brakeDemand: subTab === 'braking' ? Math.max(0.2, s.simBrakeDemand || 0.85) : trailBraking ? s.simBrakeDemand : 0,
      steeringAngleRad: subTab === 'lateral' || subTab === 'traction' ? s.simSteeringAngleRad : 0,
      gearIndex: config.powertrainType === 'ev' ? 1 : s.simDynamicsGear,
      primeMoverRpm: null,
      fourWdMode: config.id === 'vehicle.config.ice-4wd' ? s.fourWdMode : null,
      diffMode: s.simDiffMode,
      evFrontSplit: config.id === 'vehicle.config.ev-dual-awd' ? 0.4 : null,
    },
    environment: {
      roadGradeRad: s.simRoadGradeRad,
      airDensityKgM3: AIR_DENSITY,
      wheelMu: s.simWheelMu,
      gravityMps2: GRAVITY,
    },
    solverConfig: {
      dtSec: 0.01,
      durationSec: s.simDurationSec,
      initialSpeedMps:
        subTab === 'braking'
          ? Math.max(5, s.simInitialSpeedMps)
          : subTab === 'lateral'
            ? Math.max(1, s.simInitialSpeedMps)
            : s.simInitialSpeedMps,
      initialSoc: s.simInitialSoc,
      absConceptualEnabled: s.simAbsEnabled,
      matchedBaselineLock: false,
    },
  };
}

export function buildComparisonInput(
  ids: ConfigId[],
  wheelMu: SimSettings['simWheelMu'],
  matchedBaselineLock: boolean,
): SimulationInput {
  return {
    schemaVersion: '1.0.0',
    mode: 'multi_config_comparison',
    configurationIds: ids,
    driverInputs: {
      throttle: 1,
      brakeDemand: 0,
      steeringAngleRad: 0,
      gearIndex: 1,
      primeMoverRpm: null,
      // The engine picks 4H for ICE-4WD itself and rejects a transfer case mode sent with the other cars.
      fourWdMode: null,
      diffMode: 'open',
      evFrontSplit: 0.4,
    },
    environment: { roadGradeRad: 0, airDensityKgM3: AIR_DENSITY, wheelMu, gravityMps2: GRAVITY },
    solverConfig: {
      dtSec: 0.01,
      durationSec: 6,
      initialSpeedMps: 0,
      initialSoc: 0.85,
      absConceptualEnabled: true,
      matchedBaselineLock,
    },
  };
}
