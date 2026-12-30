/**
 * Fills the simulator's cards, scenarios and datasets from the app's data and the WASM engine.
 * Run: npm run assets:sim
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { COMPONENTS } from '../src/data/components';
import { CONFIG_BY_ID, VEHICLE_CONFIGURATIONS } from '../src/data/configs';
import { SIMULATOR_GUIDES } from '../src/data/simulatorGuides';
import { parseScenario, type ScenarioFile } from '../src/features/simulator/scenarios';
import {
  buildComparisonInput,
  buildDynamicsInput,
  buildPowertrainInput,
  type DynamicsSubTab,
  type SimSettings,
} from '../src/features/simulator/simInputs';
import type { ConfigId, SimulationInput, SimulationOutput } from '../src/types/kinera';
import {
  evaluate_powertrain_single,
  initSync,
  run_configuration_comparison,
  run_dynamics_simulation,
  run_performance_benchmark,
} from '../src/wasm-pkg/kinera_wasm';
import { box, card, lines, num, plot, text, wrap } from './svg-card';

initSync({ module: readFileSync('src/wasm-pkg/kinera_wasm_bg.wasm') });

const A = 'public/assets';
const call = (fn: (s: string) => string, input: SimulationInput): SimulationOutput => {
  const out = JSON.parse(fn(JSON.stringify(input)));
  if (out.error) throw new Error(`${out.error.code}: ${out.error.message}`);
  return out;
};

const settingsFor = (id: ConfigId): SimSettings => {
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

const runPt = (s: SimSettings) => call(evaluate_powertrain_single, buildPowertrainInput(s));
const runDyn = (s: SimSettings, tab: DynamicsSubTab) => call(run_dynamics_simulation, buildDynamicsInput(s, tab));
const runPerf = (s: SimSettings) =>
  call(run_performance_benchmark, { ...buildDynamicsInput(s, 'longitudinal'), mode: 'performance_benchmark' });

/* ---------------------------------------------------------------- scenarios */

for (const file of readdirSync(`${A}/scenarios-ext`).filter((f) => f.endsWith('.json'))) {
  const path = `${A}/scenarios-ext/${file}`;
  const json = JSON.parse(readFileSync(path, 'utf8'));
  const load = parseScenario(json as ScenarioFile);
  const s: SimSettings = { ...settingsFor(load.configId), ...load.settings };
  const out = load.tab === 'powertrain' ? runPt(s) : runDyn(s, load.subTab!);
  const codes = [...new Set((out.warnings ?? []).map((w) => w.code))].filter((c) => c.startsWith('WARN'));
  json.expectedWarnings = codes;
  writeFileSync(path, `${JSON.stringify(json, null, 2)}\n`);

  const nr = file.slice(4, 6);
  const accent = codes.length ? '#F59E0B' : '#10B981';
  const params = Object.entries(json.parameters)
    .map(([k, v]) => `${k}=${typeof v === 'number' ? +v.toFixed(2) : v}`)
    .join(' · ');
  writeFileSync(
    path.replace('.kinera.json', '-preview.svg'),
    card(400, 180, `Scenario: ${json.title}`, accent, [
      text(14, 26, `SCENARIO ${nr}`, { size: 9, fill: accent, bold: true, mono: true }),
      text(386, 26, CONFIG_BY_ID[load.configId].code, { size: 9, fill: '#94A3B8', mono: true, anchor: 'end' }),
      lines(14, 50, wrap(json.title, 372, 14), 17, { size: 14, fill: '#F8FAFC', bold: true }),
      box(14, 78, 372, 48, '#0F172A', '#1E293B'),
      lines(24, 96, wrap(params, 352, 9.2, true).slice(0, 3), 13, { size: 9.2, fill: '#CBD5E1', mono: true }),
      lines(14, 146, wrap(codes.length ? codes.join(' · ') : 'No warnings expected', 372, 9, true), 13, { size: 9, fill: accent, bold: true, mono: true }),
    ]),
  );
  console.log(file, load.tab, load.subTab ?? '', codes.join(',') || '-');
}
for (const file of readdirSync(`${A}/scenarios`).filter((f) => f.endsWith('.json'))) {
  const load = parseScenario(JSON.parse(readFileSync(`${A}/scenarios/${file}`, 'utf8')) as ScenarioFile);
  const s: SimSettings = { ...settingsFor(load.configId), ...load.settings };
  const out =
    load.tab === 'powertrain'
      ? runPt(s)
      : load.tab === 'dynamics'
        ? runDyn(s, load.subTab!)
        : call(run_configuration_comparison, buildComparisonInput(load.comparison!.ids, s.simWheelMu, load.comparison!.matched));
  const f = out.timeSeries ?? [];
  const end = f[f.length - 1];
  console.log(
    file, load.tab, load.subTab ?? '', [...new Set((out.warnings ?? []).map((w) => w.code))].join(',') || '-',
    end ? `v=${end.speedMps.toFixed(1)} d=${end.distanceM.toFixed(1)}` : `F=${out.powertrainSnapshot?.tractiveForceTotalN?.toFixed(0)}`,
  );
}

/* --------------------------------------------------- parameter sensitivity */

type Patch = Partial<SimSettings>;
interface Sweep {
  x: string;
  y: string;
  config?: ConfigId;
  range: [number, number];
  /** Value for one position of the sweep; `x` is in the unit of the axis label. */
  at: (x: number, base: SimSettings) => number;
}
const RWD: ConfigId = 'vehicle.config.ice-rwd';
const EV: ConfigId = 'vehicle.config.ev-rwd';
const pt = (s: SimSettings, p: Patch) => runPt({ ...s, ...p }).powertrainSnapshot!;
const frames = (s: SimSettings, p: Patch, tab: DynamicsSubTab) => runDyn({ ...s, ...p }, tab).timeSeries!;
const last = (s: SimSettings, p: Patch, tab: DynamicsSubTab) => frames(s, p, tab).at(-1)!;
const perf = (s: SimSettings, p: Patch) => runPerf({ ...s, ...p }).summaryMetrics!;
const mu4 = (m: number): SimSettings['simWheelMu'] => [m, m, m, m];
const DEG = Math.PI / 180;
const wet: Patch = { simWheelMu: mu4(0.55), simInitialSpeedMps: 28, simBrakeDemand: 1, simDurationSec: 12 };
const corner: Patch = { simInitialSpeedMps: 20, simThrottle: 0.2, simDurationSec: 4 };
const kus = (s: SimSettings, p: Patch) =>
  runDyn({ ...s, ...corner, simSteeringAngleRad: 0.03, ...p }, 'lateral').summaryMetrics!.understeerGradientRadPerMps2!.value * 1000;

const SWEEPS: Record<string, Sweep> = {
  rpm: { x: 'Engine speed (RPM)', y: 'Shaft power (kW)', range: [800, 6800], at: (x, s) => pt(s, { simPrimeMoverRpm: x }).primeMoverPowerW / 1000 },
  throttle: { x: 'Throttle (%)', y: 'Engine torque (N·m)', range: [0, 100], at: (x, s) => pt(s, { simThrottle: x / 100 }).primeMoverTorqueNm },
  gear: { x: 'Gear', y: 'Wheel force (N)', range: [1, 6], at: (x, s) => pt(s, { simGearIndex: Math.round(x) }).tractiveForceTotalN },
  soc: { x: 'State of charge (%)', y: 'Battery current (A)', config: EV, range: [0, 100], at: (x, s) => pt(s, { simInitialSoc: x / 100, simPrimeMoverRpm: 6000 }).batteryCurrentA ?? 0 },
  'diff-mode': { x: 'Open, LSD, locked', y: 'Wheel force on split friction (N)', range: [0, 2], at: (x, s) => pt(s, { simDiffMode: (['open', 'lsd', 'locked'] as const)[Math.round(x)], simGearIndex: 1, simWheelMu: [0.15, 0.9, 0.15, 0.9] }).tractiveForceTotalN },
  'split-mu': { x: 'Left side friction', y: 'Wheel force, open differential (N)', range: [0.05, 0.9], at: (x, s) => pt(s, { simDiffMode: 'open', simGearIndex: 1, simWheelMu: [x, 0.9, x, 0.9] }).tractiveForceTotalN },
  'eff-override': { x: 'Efficiency override', y: 'Wheel force (N)', range: [0.5, 1], at: (x, s) => pt(s, { simAggregateEffOverride: x }).tractiveForceTotalN },
  omega: { x: 'Engine speed (RPM)', y: 'Angular speed (rad/s)', range: [800, 6800], at: (x, s) => pt(s, { simPrimeMoverRpm: x }).primeMoverOmegaRadS },
  'pm-torque': { x: 'Engine speed (RPM)', y: 'Engine torque (N·m)', range: [800, 6800], at: (x, s) => pt(s, { simPrimeMoverRpm: x }).primeMoverTorqueNm },
  'shaft-power': { x: 'Motor speed (RPM)', y: 'Motor power (kW)', config: EV, range: [500, 14000], at: (x, s) => pt(s, { simPrimeMoverRpm: x }).primeMoverPowerW / 1000 },
  'tractive-force': { x: 'Engine speed (RPM)', y: 'Wheel force, 3rd gear (N)', range: [800, 6800], at: (x, s) => pt(s, { simPrimeMoverRpm: x }).tractiveForceTotalN },
  'stage-losses': { x: 'Engine speed (RPM)', y: 'Losses (kW)', range: [800, 6800], at: (x, s) => pt(s, { simPrimeMoverRpm: x }).powerLossesW / 1000 },
  'overall-eff': { x: 'Motor speed (RPM)', y: 'Overall efficiency (%)', config: EV, range: [500, 14000], at: (x, s) => pt(s, { simPrimeMoverRpm: x, simThrottle: 0.5 }).overallEfficiency * 100 },
  mass: { x: 'Mass (kg)', y: 'Speed after 6 s (km/h)', range: [800, 3200], at: (x, s) => last(s, { simMassOverrideKg: x }, 'longitudinal').speedMps * 3.6 },
  v0: { x: 'Initial speed (km/h)', y: 'Speed gained in 6 s (km/h)', config: EV, range: [0, 160], at: (x, s) => last(s, { simInitialSpeedMps: x / 3.6 }, 'longitudinal').speedMps * 3.6 - x },
  grade: { x: 'Road grade (%)', y: 'Speed after 6 s (km/h)', range: [-20, 30], at: (x, s) => last(s, { simRoadGradeRad: Math.atan(x / 100), simInitialSpeedMps: 5 }, 'longitudinal').speedMps * 3.6 },
  cd: { x: 'Drag coefficient', y: 'Drag at 126 km/h (N)', range: [0.18, 0.65], at: (x, s) => frames(s, { simCdOverride: x, simInitialSpeedMps: 35, simDurationSec: 0.1 }, 'longitudinal')[0].dragForceN },
  'final-speed': { x: 'Time (s)', y: 'Speed (km/h)', range: [0.1, 12], at: (x, s) => last(s, { simDurationSec: x }, 'longitudinal').speedMps * 3.6 },
  'peak-accel': { x: 'Tire friction', y: 'Peak acceleration (m/s²)', config: EV, range: [0.1, 1.2], at: (x, s) => Math.max(...frames(s, { simWheelMu: mu4(x), simDurationSec: 2 }, 'longitudinal').map((f) => f.accelLongMps2)) },
  steer: { x: 'Road wheel angle (deg)', y: 'Yaw rate (deg/s)', range: [-6, 6], at: (x, s) => last(s, { ...corner, simSteeringAngleRad: x * DEG }, 'lateral').yawRateRadS / DEG },
  'cg-front': { x: 'CG to front axle (m)', y: 'Understeer gradient (mrad/(m/s²))', range: [0.9, 1.8], at: (x, s) => kus(s, { simCgFrontOverrideM: x }) },
  kus: { x: 'Mass (kg)', y: 'Understeer gradient (mrad/(m/s²))', range: [800, 3200], at: (x, s) => kus(s, { simMassOverrideKg: x }) },
  'yaw-rate': { x: 'Speed (km/h)', y: 'Yaw rate, 1.7° steer (deg/s)', range: [10, 120], at: (x, s) => last(s, { ...corner, simInitialSpeedMps: x / 3.6, simSteeringAngleRad: 0.03 }, 'lateral').yawRateRadS / DEG },
  'slip-angles': { x: 'Road wheel angle (deg)', y: 'Front slip angle (deg)', range: [0, 6], at: (x, s) => last(s, { ...corner, simSteeringAngleRad: x * DEG }, 'lateral').slipAngleFrontRad / DEG },
  'brake-demand': { x: 'Brake demand (%)', y: 'Stopping distance from 100 km/h (m)', range: [20, 100], at: (x, s) => last(s, { simBrakeDemand: x / 100, simInitialSpeedMps: 27.78, simDurationSec: 20 }, 'braking').distanceM },
  'brake-bias': { x: 'Front brake share (%)', y: 'Wet stop, ABS off (m)', range: [45, 85], at: (x, s) => last(s, { ...wet, simAbsEnabled: false, simFrontBrakeBias: x / 100 }, 'braking').distanceM },
  'abs-toggle': { x: 'ABS off, ABS on', y: 'Wet stop from 101 km/h (m)', range: [0, 1], at: (x, s) => last(s, { ...wet, simAbsEnabled: x >= 0.5 }, 'braking').distanceM },
  'stopping-dist': { x: 'Initial speed (km/h)', y: 'Stopping distance (m)', range: [20, 140], at: (x, s) => last(s, { simBrakeDemand: 1, simInitialSpeedMps: x / 3.6, simDurationSec: 12 }, 'braking').distanceM },
  'wheel-loads': { x: 'Brake demand (%)', y: 'Front left load (N)', range: [20, 100], at: (x, s) => Math.max(...frames(s, { simBrakeDemand: x / 100, simInitialSpeedMps: 28, simDurationSec: 1 }, 'braking').map((f) => f.wheelNormalLoadsN[0])) },
  'mu-traction': { x: 'Tire friction', y: '0 to 100 km/h (s)', config: EV, range: [0.3, 1.2], at: (x, s) => perf(s, { simWheelMu: mu4(x) }).zeroTo100KmhSec.value },
  'steer-traction': { x: 'Road wheel angle (deg)', y: 'Front tire use (%)', range: [0, 6], at: (x, s) => Math.max(...frames(s, { simInitialSpeedMps: 20, simDurationSec: 1, simSteeringAngleRad: x * DEG }, 'traction').map((f) => f.frictionUtilization[0])) * 100 },
  util: { x: 'Speed in a 1.7° turn (km/h)', y: 'Front tire use (%)', range: [20, 110], at: (x, s) => last(s, { ...corner, simInitialSpeedMps: x / 3.6, simSteeringAngleRad: 0.03 }, 'traction').frictionUtilization[0] * 100 },
  'zero-to-100': { x: 'Mass (kg)', y: '0 to 100 km/h (s)', range: [1000, 2400], at: (x, s) => perf(s, { simMassOverrideKg: x }).zeroTo100KmhSec.value },
  'matched-baseline': { x: 'Seven cars: FWD, RWD, AWD, 4WD, EV-F, EV-R, EV-D', y: '0 to 100 km/h, matched (s)', range: [0, 6], at: (x) => matched[Math.round(x)] },
  'comp-mu': { x: 'Tire friction', y: 'ICE-RWD 0 to 100 km/h (s)', range: [0.3, 1.2], at: (x, s) => perf(s, { simWheelMu: mu4(x) }).zeroTo100KmhSec.value },
  'cruise-wh-km': { x: 'Drag coefficient', y: 'EV-RWD cruise energy (Wh/km)', config: EV, range: [0.18, 0.4], at: (x, s) => perf(s, { simCdOverride: x }).cruiseEnergyWhPerKm.value },
  'power-to-weight': { x: 'Mass (kg)', y: 'Power to weight (W/kg)', range: [1000, 2400], at: (x, s) => perf(s, { simMassOverrideKg: x }).powerToWeightWPerKg.value },
};
const all = VEHICLE_CONFIGURATIONS.map((c) => c.id);
const matched = call(run_configuration_comparison, buildComparisonInput(all, mu4(0.9), true)).comparisonEntries!.map(
  (e) => e.summaryMetrics.zeroTo100KmhSec.value,
);

const STEPPED: Record<string, number> = { gear: 6, 'diff-mode': 3, 'abs-toggle': 2, 'matched-baseline': 7 };
const edge = (y: number, v: number, right: boolean) =>
  text(right ? 188 : 20, y, num(v), { size: 8, fill: '#CBD5E1', mono: true, anchor: right ? 'end' : undefined });
const seen = new Set<string>();
for (const guide of Object.values(SIMULATOR_GUIDES)) {
  const items = [
    ...guide.inputs.map((g) => ({ g, a: ['MORE', g.effectIncrease], b: ['LESS', g.effectDecrease] })),
    ...guide.outputs.map((g) => ({ g, a: ['DEPENDS ON', g.influencedBy], b: ['HOW TO READ IT', g.interpretation] })),
  ];
  for (const { g, a, b } of items) {
    const id = g.id.replace(/_/g, '-');
    if (seen.has(id)) continue;
    seen.add(id);
    const sweep = SWEEPS[id];
    if (!sweep) throw new Error(`no sweep for ${id}`);
    const base = settingsFor(sweep.config ?? RWD);
    const n = STEPPED[id] ?? 25;
    const pts = Array.from({ length: n }, (_, i): [number, number] => {
      const x = sweep.range[0] + ((sweep.range[1] - sweep.range[0]) * i) / (n - 1);
      return [x, sweep.at(x, base)];
    });
    if (pts.some((p) => !Number.isFinite(p[1]))) throw new Error(`bad sweep ${id}`);
    const ys = pts.map((p) => p[1]);
    const small = { size: 8, fill: '#94A3B8', mono: true };
    writeFileSync(
      `${A}/diagrams/param-sensitivity/sens-${id}.svg`,
      card(420, 226, `How ${g.name} behaves in the simulator`, '#F59E0B', [
        text(14, 25, g.name, { size: 13, fill: '#F8FAFC', bold: true }),
        text(406, 24, g.unit.replace(/^\[/, '').replace(/\]$/, '').replace(', ', ' to '), { size: 9, fill: '#38BDF8', bold: true, mono: true, anchor: 'end' }),
        lines(14, 42, wrap(sweep.y, 180, 8, true), 10, small),
        plot(14, 56, 180, 118, pts, '#F59E0B'),
        // Each range label goes to the side where the curve is not.
        edge(67, Math.max(...ys), ys[0] > ys.at(-1)!),
        edge(170, Math.min(...ys), ys[0] <= ys.at(-1)!),
        ...(STEPPED[id] && id !== 'gear'
          ? []
          : [
              text(14, 186, num(sweep.range[0]), small),
              text(194, 186, num(sweep.range[1]), { ...small, anchor: 'end' }),
            ]),
        lines(104, 198, wrap(sweep.x, 180, 8, true), 10, { ...small, anchor: 'middle' }),
        ...[a, b].flatMap(([label, body], i) => [
          box(204, 40 + i * 90, 202, 84, i ? '#111827' : '#0E201C', i ? '#26354D' : '#10B981'),
          text(214, 56 + i * 90, label, { size: 8.5, fill: i ? '#7DD3FC' : '#34D399', bold: true, mono: true }),
          lines(214, 70 + i * 90, wrap(body, 184, 8.8).slice(0, 5), 11, { size: 8.8, fill: '#E2E8F0' }),
        ]),
        text(406, 219, `Computed for ${CONFIG_BY_ID[base.activeConfigId].code}`, { ...small, size: 7.5, anchor: 'end' }),
      ]),
    );
    for (const [label, body] of [a, b]) if (wrap(body, 184, 8.8).length > 5) console.log('LONG', id, label, wrap(body, 184, 8.8).length);
  }
}
console.log('sensitivity cards', seen.size);

/* ------------------------------------------------------------- playbooks */

for (const line of readFileSync('scripts/sim-diagnostics.txt', 'utf8').split('\n')) {
  if (!line || line.startsWith('#')) continue;
  const [code, when, fix] = line.split('|');
  const warn = code.startsWith('WARN');
  const accent = warn ? '#F59E0B' : '#EF4444';
  writeFileSync(
    `${A}/diagrams/diagnostics-playbooks/playbook-${code.toLowerCase().replace(/_/g, '-')}.svg`,
    card(480, 176, `What to do about ${code}`, accent, [
      text(14, 25, code, { size: 11.5, fill: '#F8FAFC', bold: true, mono: true }),
      text(466, 25, warn ? 'RUN CONTINUES' : 'RUN STOPS', { size: 8.5, fill: accent, bold: true, mono: true, anchor: 'end' }),
      box(14, 38, 452, 58, '#111827', '#26354D'),
      text(24, 54, 'WHEN IT APPEARS', { size: 8.5, fill: '#FB7185', bold: true, mono: true }),
      lines(24, 70, wrap(when, 430, 10), 14, { size: 10, fill: '#E2E8F0' }),
      box(14, 104, 452, 58, '#0E201C', '#10B981'),
      text(24, 120, 'WHAT TO DO', { size: 8.5, fill: '#34D399', bold: true, mono: true }),
      lines(24, 136, wrap(fix, 430, 10), 14, { size: 10, fill: '#F8FAFC' }),
    ]),
  );
}

/* --------------------------------------------------------- example guides */

const GUIDES: [string, string, string, string, [string, string, string]][] = [
  ['01-powertrain-split-mu', 'powertrain', 'Split friction and the differential', 'Left wheels on ice (0.15), right wheels on dry asphalt (0.90). Compare wheel force with an open, limited-slip and locked differential.', ['Load the example', 'Switch the differential', 'Compare wheel torque']],
  ['02-dyn-long-15pct-grade', 'dynamics-longitudinal', 'Climbing a 15% grade', 'Gravity along the slope takes part of the wheel force. See how much speed is left after 8 seconds.', ['Load the example', 'Move the grade slider', 'Read the force chart']],
  ['03-dyn-lat-cg-shift', 'dynamics-lateral', 'Moving the center of gravity', 'Move the center of gravity to the rear and watch the understeer gradient go from positive to negative.', ['Load the example', 'Move the CG slider', 'Read the gradient']],
  ['04-dyn-brake-wet-abs', 'dynamics-braking', 'Emergency stop on wet asphalt', 'Friction 0.55, full brake. Compare stopping distance and wheel load with ABS on and off.', ['Load the example', 'Toggle ABS', 'Compare the distance']],
  ['05-dyn-trac-corner-exit', 'dynamics-traction', 'Accelerating out of a corner', 'The front tires of a front-wheel-drive car steer and pull at once. Compare them with an all-wheel-drive car.', ['Load the example', 'Change the car', 'Compare the circles']],
  ['06-cmp-snow-matched-baseline', 'comparison', 'Launching on snow', 'All seven cars at friction 0.30. Turn on the matched baseline (1,550 kg for every car) to compare the drivetrain alone.', ['Load the example', 'Toggle the baseline', 'Read the table']],
];
for (const [slug, tab, title, body, steps] of GUIDES) {
  writeFileSync(
    `${A}/diagrams/sim-scenarios-guide/guide-scen-${slug}.svg`,
    card(520, 200, `Example: ${title}`, '#8B5CF6', [
      text(20, 26, `EXAMPLE · ${tab.replace('-', ' · ').toUpperCase()}`, { size: 9.5, fill: '#A78BFA', bold: true, mono: true }),
      text(20, 50, title, { size: 15, fill: '#F8FAFC', bold: true }),
      lines(20, 72, wrap(body, 480, 11), 16, { size: 11, fill: '#CBD5E1' }),
      ...steps.flatMap((s, i) => [
        box(20 + i * 163, 128, 154, 52, '#0F172A', '#8B5CF6'),
        text(32 + i * 163, 147, `STEP ${i + 1}`, { size: 9, fill: '#A78BFA', bold: true, mono: true }),
        text(32 + i * 163, 166, s, { size: 10.5, fill: '#E2E8F0', bold: true }),
      ]),
    ]),
  );
}

/* --------------------------------------------------------------- datasets */

const csv = (name: string, head: string, rows: (string | number)[][]) =>
  writeFileSync(`${A}/datasets/${name}.csv`, `${[head, ...rows.map((r) => r.join(','))].join('\n')}\n`);
const D = +(9.80665).toFixed(5);
const f = (v: number, d = 1) => v.toFixed(d);

/** Largest wheel force at a speed, over the gears that keep the engine in range. */
const FD = (id: ConfigId) => (id === 'vehicle.config.ice-4wd' ? 4.1 : 3.94);
const GEARS = [3.62, 2.04, 1.38, 1.03, 0.82, 0.69];
function bestForce(id: ConfigId, v: number): number {
  const s = { ...settingsFor(id), simWheelMu: mu4(1.5), simInitialSpeedMps: v, simDurationSec: 0.01 };
  const gears = CONFIG_BY_ID[id].powertrainType === 'ev' ? [1] : [1, 2, 3, 4, 5, 6];
  const r = CONFIG_BY_ID[id].specification.tireEffectiveRadiusM;
  return Math.max(
    ...gears
      .filter((g) => gears.length === 1 || ((v / r) * GEARS[g - 1] * FD(id) * 60) / (2 * Math.PI) <= 6800)
      .map((g) => frames(s, { simDynamicsGear: g }, 'longitudinal')[0].tractiveForceN),
  );
}
const speeds = Array.from({ length: 13 }, (_, i) => i * 5);
const forces = Object.fromEntries(all.map((id) => [id, speeds.map((v) => bestForce(id, v))]));
csv(
  'tractive-force-vs-speed-7configs',
  `speed_m_s,speed_km_h,${VEHICLE_CONFIGURATIONS.map((c) => `${c.code}_F_N`).join(',')}`,
  speeds.map((v, i) => [v, f(v * 3.6), ...all.map((id) => f(forces[id][i]))]),
);
for (const c of VEHICLE_CONFIGURATIONS) {
  const p = c.specification;
  const roll = p.rollingResistanceCoeff * p.massKg * D;
  csv(
    `validation-ext/sweep-perf-${c.id.replace('vehicle.config.', '')}`,
    'speed_m_s,tractive_force_N,aero_drag_N,rolling_res_N,net_accel_m_s2',
    speeds.map((v, i) => {
      const aero = 0.5 * 1.225 * p.dragCoefficient * p.frontalAreaM2 * v * v;
      return [v, f(forces[c.id][i]), f(aero), f(roll), f((forces[c.id][i] - aero - roll) / p.massKg, 3)];
    }),
  );
}

const specs = VEHICLE_CONFIGURATIONS.map((c) => {
  const p = c.specification;
  const ev = c.powertrainType === 'ev';
  const snap = pt({ ...settingsFor(c.id), simPrimeMoverRpm: ev ? 1000 : 4400 }, {});
  return {
    id: c.id,
    name: c.code,
    mass_kg: p.massKg,
    L_m: p.wheelbaseM,
    a_m: p.cgToFrontAxleM,
    b_m: p.cgToRearAxleM,
    h_m: p.cgHeightM,
    t_m: p.trackWidthM,
    Cd: p.dragCoefficient,
    A_m2: p.frontalAreaM2,
    Crr: p.rollingResistanceCoeff,
    r_eff_m: p.tireEffectiveRadiusM,
    peak_W: c.id === 'vehicle.config.ev-dual-awd' ? 240000 : ev ? 150000 : 117956,
    peak_Nm: +snap.primeMoverTorqueNm.toFixed(0),
    eta_dt: +snap.overallEfficiency.toFixed(3),
  };
});
csv('seven-configs-si-master-specs', Object.keys(specs[0]).join(','), specs.map((s) => Object.values(s)));
const jsonOut = (name: string, data: unknown) => writeFileSync(`${A}/datasets/${name}.json`, `${JSON.stringify(data, null, 2)}\n`);
jsonOut('seven-configs-si-master-specs', { unitSystem: 'Strict SI', coordinateStandard: 'ISO 8855', configs: specs });
jsonOut('matched-baseline-reference-spec', {
  purpose: 'Values the comparison gives every car when the matched baseline is on. Wheelbase, track and center of gravity stay as they are.',
  mass_kg: 1550,
  dragCoeff_Cd: 0.29,
  frontalArea_m2: 2.25,
  rollingResist_Crr: 0.011,
  tireRadius_r_eff_m: 0.315,
  airDensity_kg_m3: 1.225,
  gravity_m_s2: 9.80665,
});

const BASE_KG = 1550;
csv(
  'grade-climb-force-balance-table',
  'grade_pct,angle_deg,angle_rad,mg_sin_theta_N,mg_cos_theta_N',
  Array.from({ length: 16 }, (_, i) => {
    const t = Math.atan((i * 2) / 100);
    return [i * 2, f(t / DEG, 2), f(t, 4), f(BASE_KG * D * Math.sin(t)), f(BASE_KG * D * Math.cos(t))];
  }),
);
{
  const u = CONFIG_BY_ID[RWD].specification;
  const w = CONFIG_BY_ID['vehicle.config.ice-4wd'].specification;
  csv(
    'longitudinal-weight-transfer-table',
    'accel_ax_m_s2,ice_rwd_delta_Fz_N,ice_rwd_Fz_front_N,ice_rwd_Fz_rear_N,ice_4wd_delta_Fz_N',
    Array.from({ length: 19 }, (_, i) => {
      const ax = i - 10;
      const d = (u.massKg * ax * u.cgHeightM) / u.wheelbaseM;
      return [
        ax,
        f(d),
        f((u.massKg * D * u.cgToRearAxleM) / u.wheelbaseM - d),
        f((u.massKg * D * u.cgToFrontAxleM) / u.wheelbaseM + d),
        f((w.massKg * ax * w.cgHeightM) / w.wheelbaseM),
      ];
    }),
  );
  csv(
    'bicycle-2dof-understeer-sweep',
    'front_weight_pct,rear_weight_pct,K_us_rad_per_mps2,K_us_deg_per_g,regime,v_char_or_crit_m_s',
    Array.from({ length: 11 }, (_, i) => {
      const front = 40 + i * 2;
      const a = u.wheelbaseM * (1 - front / 100);
      const k = kus(settingsFor(RWD), { simCgFrontOverrideM: a }) / 1000;
      return [
        front,
        100 - front,
        f(k, 6),
        f((k * D) / DEG, 2),
        Math.abs(k) < 1e-6 ? 'neutral' : k > 0 ? 'understeer' : 'oversteer',
        Math.abs(k) < 1e-6 ? '' : f(Math.sqrt(u.wheelbaseM / Math.abs(k))),
      ];
    }),
  );
}
csv(
  'ice-i4-2000cc-wot-torque-curve',
  'rpm,omega_rad_s,torque_wot_Nm,torque_friction_Nm,power_W,power_kW',
  Array.from({ length: 31 }, (_, i) => {
    const rpm = 800 + i * 200;
    const o = pt(settingsFor(RWD), { simPrimeMoverRpm: rpm });
    const closed = pt(settingsFor(RWD), { simPrimeMoverRpm: rpm, simThrottle: 0 });
    return [rpm, f(o.primeMoverOmegaRadS, 4), f(o.primeMoverTorqueNm, 2), f(-closed.primeMoverTorqueNm, 2), f(o.primeMoverPowerW), f(o.primeMoverPowerW / 1000, 2)];
  }),
);
{
  const rows: (string | number)[][] = [];
  for (const mu of [0.9, 0.55, 0.3]) {
    const cap = (mu * BASE_KG * D) / 4;
    for (let k = 0; k <= 10; k++) {
      const u = k / 10;
      rows.push([mu, f(cap), k * 10, f(cap * u), f(cap * Math.sqrt(1 - u * u)), f(100 * Math.sqrt(1 - u * u))]);
    }
  }
  csv('friction-circle-combined-budget', 'mu,grip_cap_N,lateral_usage_pct,Fy_N,remaining_Fx_max_N,remaining_long_pct', rows);
}
{
  // Road speed for each gear at a few motor or engine speeds.
  const rows: (string | number)[][] = [];
  const add = (name: string, gear: number, fd: number, r: number, rpms: number[]) => {
    for (const rpm of rpms) {
      const v = ((rpm * 2 * Math.PI) / 60 / (gear * fd)) * r;
      rows.push([name, f(gear, 3), f(fd, 2), f(gear * fd, 3), rpm, f(v, 2), f(v * 3.6)]);
    }
  };
  const ICE_RPM = [1000, 2000, 3000, 4400, 6400, 6800];
  GEARS.forEach((g, i) => add(`ICE-6MT-G${i + 1}`, g, 3.94, CONFIG_BY_ID[RWD].specification.tireEffectiveRadiusM, ICE_RPM));
  add('ICE-4WD-4L-G1', 3.62 * 2.48, 4.1, CONFIG_BY_ID['vehicle.config.ice-4wd'].specification.tireEffectiveRadiusM, ICE_RPM);
  add('EV-SINGLE-1SPD', 8.65, 1, CONFIG_BY_ID[EV].specification.tireEffectiveRadiusM, [1000, 3000, 4621, 8000, 11000, 14000]);
  csv('gear-ratios-6mt-vs-ev-speed-table', 'drivetrain,gear_ratio,final_drive,total_ratio,rpm,speed_m_s,speed_km_h', rows);

  // Drag and rolling resistance of the matched baseline car.
  csv(
    'aerodynamic-rolling-resist-table',
    'speed_km_h,speed_m_s,f_aero_N,f_roll_N,f_total_N,parasitic_power_kW',
    Array.from({ length: 22 }, (_, i) => {
      const v = ((i + 1) * 10) / 3.6;
      const aero = 0.5 * 1.225 * 0.29 * 2.25 * v * v;
      const roll = 0.011 * BASE_KG * D;
      return [(i + 1) * 10, f(v, 2), f(aero), f(roll), f(aero + roll), f(((aero + roll) * v) / 1000, 2)];
    }),
  );

  // The engine holds 95% of the grip with ABS and 80% with locked wheels.
  const ROADS: [string, string, number, number, string][] = [
    ['dry-asphalt', 'Dry Asphalt', 0.9, 0.011, 'Clean pavement'],
    ['wet-asphalt', 'Wet Asphalt', 0.55, 0.013, 'Water film, risk of hydroplaning at high speed'],
    ['gravel', 'Loose Gravel', 0.45, 0.028, 'High rolling resistance'],
    ['packed-snow', 'Packed Snow', 0.3, 0.024, 'Winter launch'],
    ['ice', 'Glare Ice', 0.15, 0.012, 'Very low grip'],
  ];
  csv('road-surfaces-friction-params', 'surface_id,label,mu_peak,mu_locked,c_rr_typical,notes', ROADS.map(([id, label, mu, crr, n]) => [id, label, mu, f(mu * 0.8, 2), crr, n.replace(',', ' and')]));
  csv(
    'braking-distance-abs-comparison',
    'v0_km_h,surface,mu_abs,mu_locked,stop_dist_abs_m,stop_dist_locked_m,abs_saved_m',
    [50, 80, 100, 130].flatMap((kmh) =>
      ROADS.map(([id, , mu]) => {
        const e = (kmh / 3.6) ** 2 / (2 * D);
        return [kmh, id, f(mu * 0.95, 4), f(mu * 0.8, 3), f(e / (mu * 0.95), 2), f(e / (mu * 0.8), 2), f(e / (mu * 0.8) - e / (mu * 0.95), 2)];
      }),
    ),
  );

  // Split-mu launch: each wheel carries 3,500 N on a 0.315 m tire.
  csv(
    'differential-split-mu-torque-table',
    'diff_mode,mu_left,mu_right,input_axle_torque_Nm,left_wheel_Nm,right_wheel_Nm,total_delivered_Nm,total_tractive_N',
    (['open', 'lsd_2_5', 'locked'] as const).flatMap((mode) =>
      [200, 400, 800, 1200, 1800].map((axle) => {
        const [low, high] = [0.15 * 3500 * 0.315, 0.9 * 3500 * 0.315];
        const l = Math.min(axle / 2, low);
        const rest = axle - l;
        const r = Math.min(high, rest, mode === 'open' ? l : mode === 'locked' ? rest : 2.5 * l + 40);
        return [mode, 0.15, 0.9, axle, f(l), f(r), f(l + r), f((l + r) / 0.315)];
      }),
    ),
  );

  // Battery and front motor exactly as the engine models them.
  csv(
    'ev-battery-400v-ocv-soc-curve',
    'soc_pct,v_oc_V,r_int_ohm,i_at_150kW_A,v_term_at_150kW_V,joule_loss_kW',
    Array.from({ length: 21 }, (_, i) => {
      const voc = 400 * (0.875 + 0.175 * (i / 20));
      const amp = (voc - Math.sqrt(voc * voc - 4 * 0.065 * 150000)) / 0.13;
      return [i * 5, f(voc, 2), '0.0650', f(amp), f(voc - amp * 0.065, 2), f((amp * amp * 0.065) / 1000, 2)];
    }),
  );
  csv(
    'ev-pmsm-110kw-front-envelope',
    'rpm,omega_rad_s,torque_max_Nm,power_W,power_kW,regime',
    Array.from({ length: 29 }, (_, i) => {
      const w = (i * 500 * Math.PI) / 30;
      const t = Math.min(200, 110000 / Math.max(w, 1e-6));
      return [i * 500, f(w, 4), f(t, 2), f(t * w), f((t * w) / 1000, 2), t < 200 ? 'field_weakening' : 'constant_torque'];
    }),
  );
}
{
  const graph = JSON.parse(readFileSync(`${A}/datasets/canonical-76-relations-graph.json`, 'utf8'));
  const edges = new Map<string, unknown>();
  for (const c of COMPONENTS)
    for (const r of c.relationships)
      edges.set(`${r.sourceId}|${r.targetId}|${r.relationshipType}`, { from: r.sourceId, to: r.targetId, type: r.relationshipType });
  jsonOut('canonical-76-relations-graph', { nodeCount: graph.nodes.length, edgeCount: edges.size, nodes: graph.nodes, edges: [...edges.values()] });
}
{
  // Runs each edge case and stores the code the engine really returns.
  const probe = (tab: 'pt' | 'dyn', s: Patch & { activeConfigId?: ConfigId }, edit?: (i: SimulationInput) => void, sub: DynamicsSubTab = 'longitudinal') => {
    const st = { ...settingsFor(s.activeConfigId ?? RWD), ...s };
    const input = tab === 'pt' ? buildPowertrainInput(st) : buildDynamicsInput(st, sub);
    edit?.(input);
    const out = JSON.parse((tab === 'pt' ? evaluate_powertrain_single : run_dynamics_simulation)(JSON.stringify(input)));
    return out.error ? out.error.code : ((out.warnings ?? [])[0]?.code ?? 'OK');
  };
  const FOUR: ConfigId = 'vehicle.config.ice-4wd';
  const cases: [string, string][] = [
    ['Speed is zero', probe('dyn', { simThrottle: 0 })],
    ['Mass is negative', probe('dyn', { simMassOverrideKg: -1400 })],
    ['Road wheels are turned past 45°', probe('dyn', { simSteeringAngleRad: 1 }, undefined, 'lateral')],
    ['Engine speed is above 6,800 RPM', probe('pt', { simPrimeMoverRpm: 7100 })],
    ['Motor speed is above 14,000 RPM', probe('pt', { activeConfigId: EV, simPrimeMoverRpm: 15000 })],
    ['State of charge is 0%', probe('pt', { activeConfigId: EV, simInitialSoc: 0 })],
    ['State of charge is 100% while braking', probe('dyn', { activeConfigId: EV, simInitialSoc: 1, simBrakeDemand: 0.3, simInitialSpeedMps: 20 }, undefined, 'braking')],
    ['4H on dry pavement in a turn', probe('pt', { activeConfigId: FOUR, simSteeringAngleRad: 0.2, simThrottle: 0.2 })],
    ['Hard braking with a high center of gravity', probe('dyn', { activeConfigId: FOUR, simWheelMu: mu4(1.25), simBrakeDemand: 1, simInitialSpeedMps: 33 }, undefined, 'braking')],
    ['Steering and full throttle on gravel', probe('dyn', { simWheelMu: mu4(0.45), simSteeringAngleRad: 0.06, simInitialSpeedMps: 15 }, undefined, 'traction')],
    ['Slip angle above 6°', probe('dyn', { simSteeringAngleRad: 0.2, simInitialSpeedMps: 25, simThrottle: 0.2 }, undefined, 'lateral')],
    ['Oversteering car above critical speed', probe('dyn', { simCgFrontOverrideM: 1.9, simSteeringAngleRad: 0.002, simInitialSpeedMps: 45, simThrottle: 0.2, simDurationSec: 0.1 }, undefined, 'lateral')],
    ['Friction is zero', probe('pt', { simWheelMu: mu4(0) })],
    ['Grade is above 45°', probe('dyn', { simRoadGradeRad: 0.9 })],
    ['Throttle is not a number', probe('pt', {}, (i) => (i.driverInputs.throttle = Number.NaN))],
    ['Brake bias is above 1', probe('dyn', { simFrontBrakeBias: 1.4, simBrakeDemand: 1, simInitialSpeedMps: 20 }, undefined, 'braking')],
    ['Configuration is unknown', probe('pt', {}, (i) => (i.configurationIds = ['vehicle.config.none' as ConfigId]))],
    ['Left wheels have no friction', probe('pt', { simWheelMu: [0, 0.9, 0, 0.9], simDiffMode: 'open' })],
    ['Time step is negative', probe('dyn', {}, (i) => (i.solverConfig.dtSec = -0.01))],
  ];
  jsonOut('golden-19-edge-cases-expected', {
    source: 'Results of the KINERA engine, one run per case',
    edgeCases: cases.map(([scenario, expectedCode], i) => ({ id: `EDGE-${String(i + 1).padStart(2, '0')}`, scenario, expectedCode })),
  });
  console.log(cases.map((c) => c.join(' -> ')).join('\n'));
}
{
  const g = JSON.parse(readFileSync(`${A}/datasets/validation-ext/fixture-schema-sim-output.json`, 'utf8'));
  const s = pt({ ...settingsFor('vehicle.config.ice-fwd'), simPrimeMoverRpm: 3000, simThrottle: 0.65, simGearIndex: 4, simWheelMu: mu4(0.85) }, {});
  jsonOut('validation-ext/fixture-schema-sim-output', {
    ...g,
    omegaRadS: +s.primeMoverOmegaRadS.toFixed(3),
    primeMoverTorqueNm: +s.primeMoverTorqueNm.toFixed(1),
    shaftPowerW: +s.primeMoverPowerW.toFixed(1),
    tractiveForceN: +s.tractiveForceTotalN.toFixed(1),
  });
}
