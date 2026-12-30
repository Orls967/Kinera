/** Runs the WASM engine from Node, for the scripts that draw results and for tests. */
import { readFileSync } from 'node:fs';
import { CONFIG_BY_ID } from '../src/data/configs';
import { buildDynamicsInput, buildPowertrainInput, type DynamicsSubTab, type SimSettings } from '../src/features/simulator/simInputs';
import type { ConfigId, SimulationInput, SimulationOutput } from '../src/types/kinera';
import {
  evaluate_powertrain_single,
  initSync,
  run_configuration_comparison,
  run_dynamics_simulation,
  run_performance_benchmark,
} from '../src/wasm-pkg/kinera_wasm';

initSync({ module: readFileSync('src/wasm-pkg/kinera_wasm_bg.wasm') });

export const call = (fn: (s: string) => string, input: SimulationInput): SimulationOutput => {
  const out = JSON.parse(fn(JSON.stringify(input)));
  if (out.error) throw new Error(`${out.error.code}: ${out.error.message}`);
  return out;
};

export const settingsFor = (id: ConfigId): SimSettings => {
  const ev = CONFIG_BY_ID[id].powertrainType === 'ev';
  return {
    activeConfigId: id,
    fourWdMode: '4H',
    simThrottle: 1,
    simBrakeDemand: 0,
    simGearIndex: ev ? 1 : 3,
    simDynamicsGear: 2,
    simPrimeMoverRpm: ev ? 3000 : 3500,
    simDiffMode: CONFIG_BY_ID[id].supportedDiffModes[0],
    simEvFrontSplit: 0.4,
    simWheelMu: [0.9, 0.9, 0.9, 0.9],
    simRoadGradeRad: 0,
    simMassOverrideKg: null,
    simCdOverride: null,
    simCrrOverride: null,
    simCgFrontOverrideM: null,
    simSteeringAngleRad: 0,
    simInitialSpeedMps: 0,
    simInitialSoc: 0.85,
    simFrontBrakeBias: 0.7,
    simAbsEnabled: true,
    simDurationSec: 6,
    simAggregateEffOverride: null,
  };
};

export const runPt = (s: SimSettings) => call(evaluate_powertrain_single, buildPowertrainInput(s));
export const runDyn = (s: SimSettings, tab: DynamicsSubTab) => call(run_dynamics_simulation, buildDynamicsInput(s, tab));
export const runPerf = (s: SimSettings) =>
  call(run_performance_benchmark, { ...buildDynamicsInput(s, 'longitudinal'), mode: 'performance_benchmark' });
export const runCmp = (input: SimulationInput) => call(run_configuration_comparison, input);
