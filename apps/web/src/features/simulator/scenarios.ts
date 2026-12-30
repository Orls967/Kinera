import { CONFIG_BY_ID } from '../../data/configs';
import type { ConfigId, DiffMode, FourWdMode, SimulationInput } from '../../types/kinera';
import type { DynamicsSubTab, SimSettings } from './simInputs';

type Mu4 = SimSettings['simWheelMu'];

/** Short form used by the files in assets/scenarios-ext. */
interface ScenarioExtFile {
  scenarioId: string;
  title: string;
  configId: ConfigId;
  simulationMode: string;
  parameters: Partial<{
    throttle: number;
    brake: number;
    gear: number;
    rpm: number;
    soc: number;
    mu: number;
    muLeft: number;
    muRight: number;
    diffMode: DiffMode;
    fourWdMode: FourWdMode;
    steerDeg: number;
    gradePct: number;
    initialSpeedMps: number;
    brakeBiasFront: number;
    absEnabled: boolean;
    cgFrontFraction: number;
  }>;
  solver: { durationSec: number };
}

export type ScenarioFile = SimulationInput | ScenarioExtFile;

/** What a scenario file sets when it is opened. */
export interface LoadedScenario {
  configId: ConfigId;
  tab: 'powertrain' | 'dynamics' | 'comparison';
  subTab?: DynamicsSubTab;
  settings: Partial<Omit<SimSettings, 'activeConfigId'>>;
  comparison?: { ids: ConfigId[]; matched: boolean };
}

const RAD = Math.PI / 180;

function allowedDiff(id: ConfigId, mode: DiffMode | null | undefined): Pick<SimSettings, 'simDiffMode'> | object {
  return mode && CONFIG_BY_ID[id].supportedDiffModes.includes(mode) ? { simDiffMode: mode } : {};
}

export function parseScenario(file: ScenarioFile): LoadedScenario {
  if ('simulationMode' in file) {
    const p = file.parameters;
    const spec = CONFIG_BY_ID[file.configId].specification;
    const left = p.muLeft ?? p.mu ?? 0.9;
    const right = p.muRight ?? p.mu ?? 0.9;
    const mu: Mu4 = [left, right, left, right];
    const isPowertrain = file.simulationMode === 'powertrain';
    return {
      configId: file.configId,
      tab: isPowertrain ? 'powertrain' : 'dynamics',
      subTab: isPowertrain ? undefined : (file.simulationMode.replace('dynamics_', '') as DynamicsSubTab),
      settings: {
        simThrottle: p.throttle ?? (p.brake ? 0 : 0.3),
        simBrakeDemand: p.brake ?? 0,
        simWheelMu: mu,
        simRoadGradeRad: Math.atan((p.gradePct ?? 0) / 100),
        simSteeringAngleRad: (p.steerDeg ?? 0) * RAD,
        simInitialSpeedMps: p.initialSpeedMps ?? 0,
        simFrontBrakeBias: p.brakeBiasFront ?? 0.7,
        simAbsEnabled: p.absEnabled ?? true,
        simInitialSoc: p.soc ?? 0.85,
        simDurationSec: file.solver.durationSec,
        simCgFrontOverrideM: p.cgFrontFraction ? +((1 - p.cgFrontFraction) * spec.wheelbaseM).toFixed(3) : null,
        ...(p.gear ? { simGearIndex: p.gear, simDynamicsGear: p.gear } : {}),
        ...(p.rpm ? { simPrimeMoverRpm: p.rpm } : {}),
        ...(p.fourWdMode ? { fourWdMode: p.fourWdMode } : {}),
        ...allowedDiff(file.configId, p.diffMode),
      },
    };
  }

  const { driverInputs: d, environment: e, solverConfig: v, parameterOverrides: o } = file;
  const configId = file.configurationIds[0];
  if (file.mode === 'multi_config_comparison') {
    return {
      configId,
      tab: 'comparison',
      settings: { simWheelMu: e.wheelMu },
      comparison: { ids: file.configurationIds, matched: Boolean(v.matchedBaselineLock) },
    };
  }
  const steer = d.steeringAngleRad;
  const isPowertrain = file.mode === 'single_point_powertrain';
  return {
    configId,
    tab: isPowertrain ? 'powertrain' : 'dynamics',
    subTab: isPowertrain
      ? undefined
      : d.brakeDemand > 0
        ? 'braking'
        : steer === 0
          ? 'longitudinal'
          : d.throttle >= 0.9
            ? 'traction'
            : 'lateral',
    settings: {
      simThrottle: d.throttle,
      simBrakeDemand: d.brakeDemand,
      simGearIndex: d.gearIndex,
      simDynamicsGear: d.gearIndex,
      ...(d.primeMoverRpm ? { simPrimeMoverRpm: d.primeMoverRpm } : {}),
      ...(d.fourWdMode ? { fourWdMode: d.fourWdMode } : {}),
      ...(d.evFrontSplit !== null && d.evFrontSplit !== undefined ? { simEvFrontSplit: d.evFrontSplit } : {}),
      ...allowedDiff(configId, d.diffMode),
      simWheelMu: e.wheelMu,
      simRoadGradeRad: e.roadGradeRad,
      simSteeringAngleRad: steer,
      simInitialSpeedMps: v.initialSpeedMps ?? 0,
      simInitialSoc: v.initialSoc ?? 0.85,
      simAbsEnabled: v.absConceptualEnabled ?? true,
      simDurationSec: v.durationSec,
      simFrontBrakeBias: o?.frontBrakeBias ?? 0.7,
      simCgFrontOverrideM: o?.cgToFrontAxleM ?? null,
      simMassOverrideKg: o?.massKg ?? null,
    },
  };
}
