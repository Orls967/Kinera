/**
 * The 43 checks of docs/10-quality-assurance, run on the real WASM engine.
 * tests/qa-cases.test.ts runs them, and build-document-cards.ts prints their results on the cards.
 */
import { CONFIG_BY_ID } from '../src/data/configs';
import { buildComparisonInput, buildDynamicsInput, buildPowertrainInput, type DynamicsSubTab, type SimSettings } from '../src/features/simulator/simInputs';
import type { ConfigId, SimulationInput, SimulationOutput, VehicleConfiguration } from '../src/types/kinera';
import { evaluate_powertrain_single, run_configuration_comparison, run_dynamics_simulation, validate_configuration_json } from '../src/wasm-pkg/kinera_wasm';
import { settingsFor } from './engine';

export interface QaResult {
  /** What the engine returned, in words. */
  got: string;
  pass: boolean;
}
export interface QaCase {
  id: string;
  /** End of the picture's file name after `qa-test-`. */
  file: string;
  title: string;
  given: string;
  expect: string;
  run: () => QaResult;
}

type Out = SimulationOutput & { error?: { code: string; message: string } };
type Overrides = Record<string, number>;
const cfg = (c: string) => `vehicle.config.${c}` as ConfigId;
const f = (v: number, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

function send(fn: (s: string) => string, input: SimulationInput, edit?: (i: SimulationInput) => void): Out {
  edit?.(input);
  return JSON.parse(fn(JSON.stringify(input)));
}
const pt = (c: string, s: Partial<SimSettings> = {}, over?: Overrides, edit?: (i: SimulationInput) => void) =>
  send(evaluate_powertrain_single, buildPowertrainInput({ ...settingsFor(cfg(c)), ...s }), (i) => {
    if (over) i.parameterOverrides = { ...i.parameterOverrides, ...over };
    edit?.(i);
  });
const dyn = (c: string, tab: DynamicsSubTab, s: Partial<SimSettings> = {}, over?: Overrides, edit?: (i: SimulationInput) => void) =>
  send(run_dynamics_simulation, buildDynamicsInput({ ...settingsFor(cfg(c)), ...s }, tab), (i) => {
    if (over) i.parameterOverrides = { ...i.parameterOverrides, ...over };
    edit?.(i);
  });

const snap = (o: Out) => o.powertrainSnapshot!;
const end = (o: Out) => o.timeSeries![o.timeSeries!.length - 1];
const warns = (o: Out, code: string) => (o.warnings ?? []).some((w) => w.code === code);
/** Every number in the answer is finite. JSON has no NaN, so a bad number shows up as null. */
const finite = (o: Out) =>
  (o.timeSeries ?? []).every((t) => [t.speedMps, t.yawRateRadS, t.accelLongMps2, t.accelLatMps2, ...t.wheelNormalLoadsN, ...t.frictionUtilization].every(Number.isFinite));
const rejects = (o: Out, code: string): QaResult => ({ got: o.error ? `Rejected with ${o.error.code}` : 'Accepted', pass: o.error?.code === code });

const validate = (c: string, edit?: (v: VehicleConfiguration) => void) => {
  const v = structuredClone(CONFIG_BY_ID[cfg(c)]);
  edit?.(v);
  return JSON.parse(validate_configuration_json(JSON.stringify(v))) as Out;
};

const topo = (n: number, c: string, path: string): QaCase => ({
  id: `TEST-TOPO-00${n}`,
  file: `topo-00${n}-${c}`,
  title: `${CONFIG_BY_ID[cfg(c)].code} layout is complete`,
  given: path,
  expect: 'The engine finds an unbroken path from the power source to every driven axle.',
  run: () => {
    const o = validate(c);
    const paths = CONFIG_BY_ID[cfg(c)].topology.paths;
    return { got: o.error ? o.error.code : `Valid: ${paths.map((p) => `${p.axleTarget} axle, ${p.orderedComponentIds.length} parts`).join('; ')}`, pass: !o.error };
  },
});

const mu = (l: number, r = l): SimSettings['simWheelMu'] => [l, r, l, r];

export const QA_CASES: QaCase[] = [
  {
    id: 'TEST-EDGE-001', file: 'edge-001-zero-rpm', title: 'Engine standing still',
    given: 'ICE-FWD at 0 RPM, full throttle.',
    expect: 'Speed and power are exactly zero.',
    run: () => { const s = snap(pt('ice-fwd', { simPrimeMoverRpm: 0 })); return { got: `ω = ${s.primeMoverOmegaRadS} rad/s, P = ${s.primeMoverPowerW} W`, pass: s.primeMoverOmegaRadS === 0 && s.primeMoverPowerW === 0 }; },
  },
  {
    id: 'TEST-EDGE-002', file: 'edge-002-zero-torque', title: 'Closed throttle',
    given: 'ICE-RWD in third gear at 3,500 RPM, throttle 0.',
    expect: 'No push. The engine drags the car instead.',
    run: () => { const s = snap(pt('ice-rwd', { simThrottle: 0 })); return { got: `Wheel force ${f(s.tractiveForceTotalN)} N`, pass: s.tractiveForceTotalN <= 0 }; },
  },
  {
    id: 'TEST-EDGE-003', file: 'edge-003-zero-speed-steer', title: 'Steering while parked',
    given: 'ICE-RWD at 0 m/s, wheels turned 0.1 rad, throttle 0, for 1 s.',
    expect: 'The car stays put and no value is undefined, although the slip angle divides by speed.',
    run: () => { const o = dyn('ice-rwd', 'lateral', { simThrottle: 0, simSteeringAngleRad: 0.1, simDurationSec: 1 }, undefined, (i) => { i.solverConfig.initialSpeedMps = 0; }); return { got: `v = ${f(end(o).speedMps, 2)} m/s, yaw rate ${f(end(o).yawRateRadS, 2)} rad/s, all finite`, pass: finite(o) && Math.abs(end(o).speedMps) < 0.01 && Math.abs(end(o).yawRateRadS) < 0.01 }; },
  },
  {
    id: 'TEST-EDGE-004', file: 'edge-004-zero-tractive', title: 'Neutral at speed',
    given: 'ICE-FWD in neutral, full throttle, 20 m/s, for 3 s.',
    expect: 'No wheel force. Drag and rolling resistance slow the car.',
    run: () => { const o = dyn('ice-fwd', 'longitudinal', { simDynamicsGear: 0, simInitialSpeedMps: 20, simDurationSec: 3 }); return { got: `Wheel force ${f(end(o).tractiveForceN)} N, 20.0 to ${f(end(o).speedMps, 1)} m/s`, pass: end(o).tractiveForceN === 0 && end(o).speedMps < 20 }; },
  },
  {
    id: 'TEST-EDGE-005', file: 'edge-005-over-redline', title: 'Past the redline',
    given: 'ICE-FWD at 7,300 RPM. The limit is 6,800 RPM.',
    expect: 'Fuel is cut, so torque is 0, with WARN_RPM_CLAMPED.',
    run: () => { const o = pt('ice-fwd', { simPrimeMoverRpm: 7300 }); return { got: `T = ${snap(o).primeMoverTorqueNm} N·m${warns(o, 'WARN_RPM_CLAMPED') ? ', WARN_RPM_CLAMPED' : ''}`, pass: snap(o).primeMoverTorqueNm === 0 && warns(o, 'WARN_RPM_CLAMPED') }; },
  },
  {
    id: 'TEST-EDGE-006', file: 'edge-006-invalid-gear', title: 'A gear that does not exist',
    given: 'ICE-RWD asked for seventh gear. It has six.',
    expect: 'Rejected with ERR_SIM_INVALID_GEAR before any physics runs.',
    run: () => rejects(pt('ice-rwd', { simGearIndex: 7 }), 'ERR_SIM_INVALID_GEAR'),
  },
  {
    id: 'TEST-EDGE-007', file: 'edge-007-extreme-ratios', title: 'Impossible gear ratio',
    given: 'ICE-RWD with a gear ratio of 65.',
    expect: 'Rejected with ERR_SIM_INVALID_RATIO.',
    run: () => rejects(pt('ice-rwd', {}, { gearRatioOverride: 65 }), 'ERR_SIM_INVALID_RATIO'),
  },
  {
    id: 'TEST-EDGE-008', file: 'edge-008-invalid-efficiency', title: 'Zero efficiency',
    given: 'ICE-FWD with drivetrain efficiency 0.',
    expect: 'Rejected with ERR_SIM_INVALID_EFFICIENCY.',
    run: () => rejects(pt('ice-fwd', {}, { aggregateEfficiencyOverride: 0 }), 'ERR_SIM_INVALID_EFFICIENCY'),
  },
  {
    id: 'TEST-EDGE-009', file: 'edge-009-battery-depleted', title: 'Empty battery',
    given: 'EV-RWD at 0% charge, full throttle.',
    expect: 'No drive power, with WARN_BATTERY_DEPLETED.',
    run: () => { const o = pt('ev-rwd', { simInitialSoc: 0 }); return { got: `P = ${snap(o).primeMoverPowerW} W${warns(o, 'WARN_BATTERY_DEPLETED') ? ', WARN_BATTERY_DEPLETED' : ''}`, pass: snap(o).primeMoverPowerW === 0 && warns(o, 'WARN_BATTERY_DEPLETED') }; },
  },
  {
    id: 'TEST-EDGE-010', file: 'edge-010-invalid-voltage', title: 'Zero pack voltage',
    given: 'EV-FWD with a 0 V battery. Current would divide by zero.',
    expect: 'Rejected with ERR_SIM_INVALID_VOLTAGE.',
    run: () => rejects(pt('ev-fwd', {}, { batteryVoltageV: 0 }), 'ERR_SIM_INVALID_VOLTAGE'),
  },
  {
    id: 'TEST-EDGE-011', file: 'edge-011-invalid-mass', title: 'A 50 kg car',
    given: 'ICE-FWD with a mass of 50 kg.',
    expect: 'Rejected with ERR_SIM_INVALID_MASS.',
    run: () => rejects(pt('ice-fwd', {}, { massKg: 50 }), 'ERR_SIM_INVALID_MASS'),
  },
  {
    id: 'TEST-EDGE-012', file: 'edge-012-downhill-grade', title: 'Rolling downhill',
    given: 'ICE-RWD in neutral on a 10% downhill, from 10 m/s for 3 s.',
    expect: 'The grade force pushes forward and the car gains speed.',
    run: () => { const o = dyn('ice-rwd', 'longitudinal', { simDynamicsGear: 0, simInitialSpeedMps: 10, simDurationSec: 3, simRoadGradeRad: -Math.atan(0.1) }); return { got: `Grade force ${f(end(o).gradeForceN)} N, 10.0 to ${f(end(o).speedMps, 1)} m/s`, pass: end(o).gradeForceN < 0 && end(o).speedMps > 10 }; },
  },
  {
    id: 'TEST-EDGE-013', file: 'edge-013-steep-45pct-grade', title: 'Too steep to climb',
    given: 'ICE-FWD in sixth gear on a 45% uphill, from 10 m/s for 2 s.',
    expect: 'The car loses speed and every value stays finite.',
    run: () => { const o = dyn('ice-fwd', 'longitudinal', { simDynamicsGear: 6, simInitialSpeedMps: 10, simDurationSec: 2, simRoadGradeRad: Math.atan(0.45) }); return { got: `10.0 to ${f(end(o).speedMps, 1)} m/s, all finite`, pass: finite(o) && end(o).speedMps < 10 }; },
  },
  {
    id: 'TEST-EDGE-014', file: 'edge-014-zero-mu-ice', title: 'No grip at all',
    given: 'ICE-FWD at full throttle with μ = 0 on every wheel.',
    expect: 'Wheel force is 0, with WARN_TRACTION_SATURATED.',
    run: () => { const o = pt('ice-fwd', { simWheelMu: mu(0) }); return { got: `Wheel force ${snap(o).tractiveForceTotalN} N${warns(o, 'WARN_TRACTION_SATURATED') ? ', WARN_TRACTION_SATURATED' : ''}`, pass: snap(o).tractiveForceTotalN === 0 && warns(o, 'WARN_TRACTION_SATURATED') }; },
  },
  {
    id: 'TEST-EDGE-015', file: 'edge-015-zero-normal-load', title: 'Inner wheels lift',
    given: 'ICE-4WD with its center of gravity raised to 1.0 m, turning hard at 30 m/s.',
    expect: 'A lifted wheel carries 0 N, never less, with WARN_WHEEL_LIFT.',
    run: () => { const o = dyn('ice-4wd', 'lateral', { simThrottle: 0.2, simInitialSpeedMps: 30, simSteeringAngleRad: 0.15, simDurationSec: 2 }, { cgHeightM: 1 }); const low = Math.min(...o.timeSeries!.flatMap((t) => t.wheelNormalLoadsN)); return { got: `Lowest wheel load ${f(low)} N${warns(o, 'WARN_WHEEL_LIFT') ? ', WARN_WHEEL_LIFT' : ''}`, pass: low === 0 && warns(o, 'WARN_WHEEL_LIFT') }; },
  },
  {
    id: 'TEST-EDGE-016', file: 'edge-016-invalid-steering', title: 'Steering past the lock',
    given: 'ICE-FWD with wheels turned 1.2 rad, about 69°. The limit is 45°.',
    expect: 'Rejected with ERR_SIM_INVALID_STEERING.',
    run: () => rejects(dyn('ice-fwd', 'lateral', { simSteeringAngleRad: 1.2, simInitialSpeedMps: 10 }), 'ERR_SIM_INVALID_STEERING'),
  },
  {
    id: 'TEST-EDGE-017', file: 'edge-017-extreme-dt', title: 'Time step too large',
    given: 'ICE-FWD with a time step of 0.2 s. The range is 0.001 to 0.05 s.',
    expect: 'Rejected with ERR_SIM_INVALID_TIMESTEP.',
    run: () => rejects(dyn('ice-fwd', 'longitudinal', {}, undefined, (i) => { i.solverConfig.dtSec = 0.2; }), 'ERR_SIM_INVALID_TIMESTEP'),
  },
  {
    id: 'TEST-EDGE-018', file: 'edge-018-disconnected-drivetrain', title: 'Path that stops short',
    given: 'EV-RWD whose path ends at the axle shaft, before the rear axle.',
    expect: 'Rejected with ERR_TOPO_DISCONNECTED_PATH.',
    run: () => rejects(validate('ev-rwd', (v) => { v.topology.paths[0].orderedComponentIds = v.topology.paths[0].orderedComponentIds.slice(0, -1); }), 'ERR_TOPO_DISCONNECTED_PATH'),
  },
  {
    id: 'TEST-EDGE-019', file: 'edge-019-unsupported-topology', title: 'Low range on an electric car',
    given: 'EV-RWD asked for 4L. It has no transfer case.',
    expect: 'Rejected with ERR_TOPO_UNSUPPORTED_CONFIG.',
    run: () => rejects(pt('ev-rwd', {}, undefined, (i) => { i.driverInputs.fourWdMode = '4L'; }), 'ERR_TOPO_UNSUPPORTED_CONFIG'),
  },
  {
    id: 'TEST-SIM-001', file: 'sim-001-ice-fwd-cruise', title: 'Front-wheel drive at a fixed point',
    given: 'ICE-FWD at 3,000 RPM, gear 1.00, final drive 4.05, efficiency 0.917.',
    expect: 'Wheel force = T × 1.00 × 4.05 × 0.917 / 0.315 m. Nothing goes to the rear axle.',
    run: () => { const s = snap(pt('ice-fwd', { simPrimeMoverRpm: 3000, simGearIndex: 4 }, { gearRatioOverride: 1, finalDriveRatio: 4.05, aggregateEfficiencyOverride: 0.917 })); const want = (s.primeMoverTorqueNm * 4.05 * 0.917) / 0.315; return { got: `${f(s.tractiveForceTotalN, 1)} N from ${f(s.primeMoverTorqueNm, 1)} N·m, rear axle ${s.axleTorquesNm[1]} N·m`, pass: Math.abs(s.tractiveForceTotalN - want) < 0.01 && s.axleTorquesNm[1] === 0 }; },
  },
  {
    id: 'TEST-SIM-002', file: 'sim-002-ice-rwd-launch', title: 'Load moves back at launch',
    given: 'ICE-RWD in first gear at full throttle, from rest for 1 s.',
    expect: 'Rear axle load rises above its static value by m · a · h / L.',
    run: () => { const o = dyn('ice-rwd', 'longitudinal', { simDynamicsGear: 1, simDurationSec: 1 }); const p = CONFIG_BY_ID[cfg('ice-rwd')].specification; const e = end(o); const rear = e.wheelNormalLoadsN[2] + e.wheelNormalLoadsN[3]; const fixed = (p.massKg * 9.80665 * p.cgToFrontAxleM) / p.wheelbaseM; const want = (p.massKg * e.accelLongMps2 * p.cgHeightM) / p.wheelbaseM; return { got: `${f(rear - fixed)} N more on the rear at ${f(e.accelLongMps2, 2)} m/s² (formula ${f(want)} N)`, pass: rear > fixed && Math.abs(rear - fixed - want) < 0.02 * want + 5 }; },
  },
  {
    id: 'TEST-SIM-003', file: 'sim-003-ice-awd-split-mu', title: 'One side on ice',
    given: 'ICE-AWD in first gear at full throttle, left wheels μ 0.15, right wheels μ 0.90.',
    expect: 'A limited-slip differential pushes harder than an open one.',
    run: () => { const base = { simGearIndex: 1, simPrimeMoverRpm: 4400, simWheelMu: mu(0.15, 0.9) }; const [o, l] = (['open', 'lsd'] as const).map((simDiffMode) => snap(pt('ice-awd', { ...base, simDiffMode })).tractiveForceTotalN); return { got: `Open ${f(o)} N, limited-slip ${f(l)} N`, pass: l > o * 1.2 }; },
  },
  {
    id: 'TEST-SIM-004', file: 'sim-004-ice-4wd-4h-4l', title: 'Transfer case ranges',
    given: 'ICE-4WD in third gear, 2H then 4H then 4L.',
    expect: '2H leaves the front axle free. 4L gives 2.48× the torque, less the extra loss in its gears.',
    run: () => { const [h2, h4, l4] = (['2H', '4H', '4L'] as const).map((fourWdMode) => snap(pt('ice-4wd', { fourWdMode }))); return { got: `Front axle ${f(h2.axleTorquesNm[0])}, ${f(h4.axleTorquesNm[0])}, ${f(l4.axleTorquesNm[0])} N·m; 4L gives ${f(l4.tractiveForceTotalN / h4.tractiveForceTotalN, 2)}× the force`, pass: h2.axleTorquesNm[0] === 0 && h4.axleTorquesNm[0] > 0 && l4.tractiveForceTotalN / h4.tractiveForceTotalN > 2.3 && l4.tractiveForceTotalN / h4.tractiveForceTotalN < 2.48 }; },
  },
  {
    id: 'TEST-SIM-005', file: 'sim-005-ev-fwd-field-weakening', title: 'Above base speed',
    given: 'EV-FWD at full throttle, 3,000 RPM and 9,000 RPM.',
    expect: '310 N·m below 4,621 RPM. Above it, torque falls so that power stays at 150 kW.',
    run: () => { const [a, b] = [3000, 9000].map((simPrimeMoverRpm) => snap(pt('ev-fwd', { simPrimeMoverRpm, simInitialSoc: 1 }))); return { got: `${f(a.primeMoverTorqueNm)} N·m, then ${f(b.primeMoverTorqueNm)} N·m at ${f(b.primeMoverPowerW / 1000)} kW`, pass: Math.abs(a.primeMoverTorqueNm - 310) < 1 && Math.abs(b.primeMoverPowerW - 150000) < 1500 }; },
  },
  {
    id: 'TEST-SIM-006', file: 'sim-006-ev-dual-awd-split', title: 'Moving torque between axles',
    given: 'EV-DUAL-AWD at 30% throttle with 35:65 and then 50:50 front to rear.',
    expect: 'The front axle takes a larger share at 50:50.',
    run: () => { const [a, b] = [0.35, 0.5].map((simEvFrontSplit) => { const t = snap(pt('ev-dual-awd', { simThrottle: 0.3, simEvFrontSplit })).axleTorquesNm; return t[0] / (t[0] + t[1]); }); return { got: `Front share ${f(a * 100, 1)}%, then ${f(b * 100, 1)}%`, pass: b > a + 0.1 }; },
  },
  {
    id: 'TEST-SIM-007', file: 'sim-007-ev-rwd-regen', title: 'Braking charges the battery',
    given: 'EV-RWD braking at half demand from 25 m/s, charge 50%, for 2 s.',
    expect: 'Charge ends above 50%.',
    run: () => { const o = dyn('ev-rwd', 'braking', { simBrakeDemand: 0.5, simInitialSpeedMps: 25, simInitialSoc: 0.5, simDurationSec: 2 }); return { got: `Charge 50.000% to ${f(end(o).soc! * 100, 3)}%`, pass: end(o).soc! > 0.5 }; },
  },
  {
    id: 'TEST-SIM-008', file: 'sim-008-longitudinal-wot', title: 'Forces add up',
    given: 'EV-RWD at full throttle for 5 s.',
    expect: 'Mass × acceleration equals wheel force minus drag and rolling resistance.',
    run: () => { const o = dyn('ev-rwd', 'longitudinal', { simDurationSec: 5 }); const e = end(o); const net = e.tractiveForceN - e.dragForceN - e.rollingForceN - e.gradeForceN; const ma = CONFIG_BY_ID[cfg('ev-rwd')].specification.massKg * e.accelLongMps2; return { got: `m·a = ${f(ma)} N, net force ${f(net)} N at ${f(e.speedMps * 3.6)} km/h`, pass: Math.abs(ma - net) < 0.01 * Math.abs(net) + 1 }; },
  },
  {
    id: 'TEST-SIM-009', file: 'sim-009-lateral-2dof-bicycle', title: 'Steady turn',
    given: 'ICE-RWD at 20 m/s with wheels turned 0.025 rad, for 3 s.',
    expect: 'Yaw rate settles near v / (L + K_us · v²) · δ.',
    run: () => { const o = dyn('ice-rwd', 'lateral', { simThrottle: 0.2, simSteeringAngleRad: 0.025, simInitialSpeedMps: 20, simDurationSec: 3 }); const p = CONFIG_BY_ID[cfg('ice-rwd')].specification; const v = end(o).speedMps; const kus = (p.massKg / p.wheelbaseM) * (p.cgToRearAxleM / p.frontAxleCorneringStiffnessNPerRad - p.cgToFrontAxleM / p.rearAxleCorneringStiffnessNPerRad); const want = (v * 0.025) / (p.wheelbaseM + kus * v * v); return { got: `Yaw rate ${f(end(o).yawRateRadS, 3)} rad/s (formula ${f(want, 3)})`, pass: Math.abs(end(o).yawRateRadS - want) < 0.03 * want }; },
  },
  {
    id: 'TEST-SIM-010', file: 'sim-010-braking-abs-bias', title: 'Stop from 100 km/h',
    given: 'ICE-AWD braking fully from 27.78 m/s on dry asphalt, ABS on.',
    expect: 'It stops, and deceleration stays within the grip limit μ · g.',
    run: () => { const o = dyn('ice-awd', 'braking', { simBrakeDemand: 1, simInitialSpeedMps: 27.78, simDurationSec: 8 }); const a = Math.max(...o.timeSeries!.map((t) => -t.accelLongMps2)); return { got: `Stops in ${f(end(o).distanceM, 1)} m, at most ${f(a, 2)} m/s²`, pass: end(o).speedMps < 0.05 && a < 0.9 * 9.80665 + 0.6 }; },
  },
  {
    id: 'TEST-SIM-011', file: 'sim-011-friction-circle-clamp', title: 'Turning and accelerating together',
    given: 'ICE-RWD at 25 m/s, wheels turned 0.06 rad, full throttle in second gear.',
    expect: 'No tire uses more than 100% of its grip.',
    run: () => { const o = dyn('ice-rwd', 'traction', { simInitialSpeedMps: 25, simSteeringAngleRad: 0.06, simDurationSec: 2 }); const u = Math.max(...o.timeSeries!.flatMap((t) => t.frictionUtilization)); return { got: `Highest tire use ${f(u * 100, 1)}%`, pass: u > 0.5 && u <= 1.0001 }; },
  },
  {
    id: 'TEST-SIM-012', file: 'sim-012-matched-baseline', title: 'Fair comparison',
    given: 'ICE-FWD, ICE-RWD and EV-DUAL-AWD with Matched Baseline on.',
    expect: 'All three run at the same mass, and the engine reports it as MATCHED.',
    run: () => { const o = send(run_configuration_comparison, buildComparisonInput(['ice-fwd', 'ice-rwd', 'ev-dual-awd'].map(cfg), mu(0.9), true)); const d = o.comparisonDiffs!.find((x) => x.parameterName === 'massKg')!; return { got: `${o.comparisonEntries!.length} cars, mass ${d.status} at ${Object.values(d.valuesByConfig)[0]} kg`, pass: d.status === 'MATCHED' && o.comparisonEntries!.length === 3 }; },
  },
  topo(1, 'ice-fwd', 'Engine, clutch, transaxle, front differential, front axle.'),
  topo(2, 'ice-rwd', 'Engine, clutch, gearbox, driveshaft, rear differential, rear axle.'),
  topo(3, 'ice-awd', 'Engine, clutch, gearbox, center differential, then both axles.'),
  topo(4, 'ice-4wd', 'Engine, clutch, gearbox, transfer case, then both axles.'),
  topo(5, 'ev-fwd', 'Battery, inverter, front motor, reduction gear, front axle.'),
  topo(6, 'ev-rwd', 'Battery, inverter, rear motor, reduction gear, rear axle.'),
  topo(7, 'ev-dual-awd', 'Battery, two inverters, two motors, both axles.'),
  {
    id: 'TEST-TOPO-NEG-001', file: 'topo-neg-001-disconnected', title: 'Missing driveshaft',
    given: 'ICE-RWD with the main driveshaft taken out of its path.',
    expect: 'Rejected with ERR_TOPO_DISCONNECTED_PATH.',
    run: () => rejects(validate('ice-rwd', (v) => { v.topology.paths[0].orderedComponentIds = v.topology.paths[0].orderedComponentIds.filter((c) => c !== 'drivetrain.common.driveshaft-main'); }), 'ERR_TOPO_DISCONNECTED_PATH'),
  },
  {
    id: 'TEST-TOPO-NEG-002', file: 'topo-neg-002-cycle', title: 'Engine listed twice',
    given: 'ICE-FWD with the engine inserted a second time in its path.',
    expect: 'Rejected with ERR_TOPO_DISCONNECTED_PATH, because the path loops.',
    run: () => rejects(validate('ice-fwd', (v) => { v.topology.paths[0].orderedComponentIds.splice(2, 0, 'ice.engine.assembly'); }), 'ERR_TOPO_DISCONNECTED_PATH'),
  },
  {
    id: 'TEST-TOPO-NEG-003', file: 'topo-neg-003-awd-4l', title: 'Low range without a transfer case',
    given: 'ICE-AWD asked for 4L.',
    expect: 'Rejected with ERR_TOPO_UNSUPPORTED_CONFIG.',
    run: () => rejects(pt('ice-awd', {}, undefined, (i) => { i.driverInputs.fourWdMode = '4L'; }), 'ERR_TOPO_UNSUPPORTED_CONFIG'),
  },
  {
    id: 'TEST-TOPO-NEG-004', file: 'topo-neg-004-ev-gear3', title: 'Third gear on an electric car',
    given: 'EV-FWD asked for gear 3. It has one fixed ratio.',
    expect: 'Rejected with ERR_SIM_INVALID_GEAR.',
    run: () => rejects(pt('ev-fwd', {}, undefined, (i) => { i.driverInputs.gearIndex = 3; }), 'ERR_SIM_INVALID_GEAR'),
  },
  {
    id: 'TEST-TOPO-NEG-005', file: 'topo-neg-005-unknown-cfg', title: 'Unknown car',
    given: 'A car called vehicle.config.hydrogen-8x8.',
    expect: 'Rejected with ERR_TOPO_UNSUPPORTED_CONFIG.',
    run: () => rejects(pt('ice-fwd', {}, undefined, (i) => { i.configurationIds = ['vehicle.config.hydrogen-8x8' as ConfigId]; }), 'ERR_TOPO_UNSUPPORTED_CONFIG'),
  },
];
