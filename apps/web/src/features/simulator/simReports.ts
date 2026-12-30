import { CONFIG_BY_ID } from '../../data/configs';
import type { ReportData, ReportSeries, ReportTemplate } from '../../shared/report';
import type { ReportSource } from '../../shared/ReportButton';
import { useKineraStore } from '../../store/useKineraStore';
import type { DynamicsSubTab } from './simInputs';

type Pairs = [string, string][];
const DISCLAIMER = 'Results of the KINERA V1 educational model. They are estimates, not measurements of a production car.';
const LINE = '_'.repeat(110);
const DEG = 180 / Math.PI;
const today = () => new Date().toISOString().slice(0, 10);
const notesOf = (warnings: { code: string; message: string }[]) => [
  ...(warnings.length ? warnings.map((w) => `${w.code}: ${w.message}`) : ['No warnings.']),
  DISCLAIMER,
];
const muText = (mu: readonly number[]) =>
  mu.every((m) => m === mu[0]) ? mu[0].toFixed(2) : `left ${mu[0].toFixed(2)}, right ${mu[1].toFixed(2)}`;

function build(
  template: ReportTemplate,
  mode: string,
  inputs: Pairs,
  chart: ReportData['chart'],
  results: Pairs,
  warnings: { code: string; message: string }[],
  config: string = CONFIG_BY_ID[useKineraStore.getState().activeConfigId].code,
): ReportSource {
  return {
    name: `kinera-${config.toLowerCase()}-${template}`,
    data: { template, inputs, chart, results, notes: notesOf(warnings), footer: today() },
    appendix: {
      config,
      mode,
      rows: [...inputs, ...results, ...warnings.map((w): [string, string] => [w.code, w.message])],
    },
  };
}

export function powertrainReport(series: ReportSeries[]): ReportSource {
  const s = useKineraStore.getState();
  const out = s.powertrainOutput!;
  const p = out.powertrainSnapshot!;
  const ev = CONFIG_BY_ID[s.activeConfigId].powertrainType === 'ev';
  return build(
    'powertrain-summary',
    `μ ${muText(s.simWheelMu)}`,
    [
      ['Configuration', CONFIG_BY_ID[s.activeConfigId].code],
      [ev ? 'Motor speed' : 'Engine speed', `${s.simPrimeMoverRpm} RPM`],
      ['Throttle', `${Math.round(s.simThrottle * 100)}%`],
      ev ? ['State of charge', `${Math.round(s.simInitialSoc * 100)}%`] : ['Gear', String(s.simGearIndex)],
      ['Differential', s.simDiffMode],
      ['Tire friction', muText(s.simWheelMu)],
      ['Efficiency override', s.simAggregateEffOverride === null ? 'none' : String(s.simAggregateEffOverride)],
    ],
    { title: 'Torque and power', xLabel: 'Speed (RPM)', series },
    [
      ['Angular speed', `${p.primeMoverOmegaRadS.toFixed(1)} rad/s`],
      ['Shaft torque', `${p.primeMoverTorqueNm.toFixed(1)} N·m`],
      ['Shaft power', `${(p.primeMoverPowerW / 1000).toFixed(1)} kW`],
      ['Wheel force', `${p.tractiveForceTotalN.toFixed(0)} N`],
      ['Front axle torque', `${p.axleTorquesNm[0].toFixed(0)} N·m`],
      ['Rear axle torque', `${p.axleTorquesNm[1].toFixed(0)} N·m`],
      ['Losses', `${(p.powerLossesW / 1000).toFixed(1)} kW`],
      ['Overall efficiency', `${(p.overallEfficiency * 100).toFixed(1)}%`],
      ...(ev
        ? ([['Battery current', `${(p.batteryCurrentA ?? 0).toFixed(0)} A`]] as Pairs)
        : ([['Driveshaft', p.driveshaftRpm === null ? 'none' : `${p.driveshaftRpm.toFixed(0)} RPM`]] as Pairs)),
    ],
    out.warnings,
  );
}

const DYNAMICS: Record<DynamicsSubTab, { template: ReportTemplate; chart: string }> = {
  longitudinal: { template: 'longitudinal-run', chart: 'Speed over time' },
  lateral: { template: 'lateral-handling', chart: 'Yaw rate and lateral acceleration' },
  braking: { template: 'braking-abs-audit', chart: 'Speed over time' },
  traction: { template: 'traction-circle-audit', chart: 'Speed over time' },
};

export function dynamicsReport(tab: DynamicsSubTab, series: ReportSeries[]): ReportSource {
  const s = useKineraStore.getState();
  const config = CONFIG_BY_ID[s.activeConfigId];
  const spec = config.specification;
  const out = s.dynamicsOutput!;
  const frames = out.timeSeries ?? [];
  const end = frames[frames.length - 1];
  const perf = s.benchmarkOutput?.summaryMetrics;
  const kus = out.summaryMetrics?.understeerGradientRadPerMps2?.value ?? 0;
  const inputs: Pairs = [
    ['Configuration', config.code],
    ['Mass', `${s.simMassOverrideKg ?? spec.massKg} kg`],
    ['Initial speed', `${(s.simInitialSpeedMps * 3.6).toFixed(0)} km/h`],
    ['Tire friction', muText(s.simWheelMu)],
    ['Duration', `${s.simDurationSec.toFixed(1)} s`],
  ];
  if (tab === 'longitudinal' || tab === 'braking')
    inputs.push(['Road grade', `${(Math.tan(s.simRoadGradeRad) * 100).toFixed(1)}%`], ['Drag coefficient', (s.simCdOverride ?? spec.dragCoefficient).toFixed(2)]);
  if (tab === 'lateral' || tab === 'traction')
    inputs.push(['Road wheel angle', `${(s.simSteeringAngleRad * DEG).toFixed(1)}°`], ['CG to front axle', `${(s.simCgFrontOverrideM ?? spec.cgToFrontAxleM).toFixed(2)} m`]);
  if (tab === 'braking')
    inputs.push(['Front brake share', `${Math.round(s.simFrontBrakeBias * 100)}%`], ['ABS', s.simAbsEnabled ? 'on' : 'off']);

  const results: Pairs = [
    ['Speed at the end', `${(end.speedMps * 3.6).toFixed(1)} km/h`],
    [tab === 'braking' && end.speedMps < 0.1 ? 'Stopping distance' : 'Distance', `${end.distanceM.toFixed(1)} m`],
    ['Highest acceleration', `${Math.max(...frames.map((f) => f.accelLongMps2)).toFixed(2)} m/s²`],
    ['Strongest braking', `${Math.min(0, ...frames.map((f) => f.accelLongMps2)).toFixed(2)} m/s²`],
  ];
  if (tab === 'longitudinal') results.push(['Drag at the end', `${end.dragForceN.toFixed(0)} N`], ['Wheel force at the end', `${end.tractiveForceN.toFixed(0)} N`]);
  if (tab === 'lateral')
    results.push(
      ['Understeer gradient', `${(kus * 1000).toFixed(2)} mrad/(m/s²)`],
      ['Yaw rate at the end', `${(end.yawRateRadS * DEG).toFixed(1)} °/s`],
      ['Front slip angle', `${(end.slipAngleFrontRad * DEG).toFixed(2)}°`],
      ['Rear slip angle', `${(end.slipAngleRearRad * DEG).toFixed(2)}°`],
    );
  if (tab === 'braking' || tab === 'traction')
    (['FL', 'FR', 'RL', 'RR'] as const).forEach((w, i) =>
      results.push(
        tab === 'braking'
          ? [`Highest load ${w}`, `${Math.max(...frames.map((f) => f.wheelNormalLoadsN[i])).toFixed(0)} N`]
          : [`Highest tire use ${w}`, `${(Math.max(...frames.map((f) => f.frictionUtilization[i])) * 100).toFixed(0)}%`],
      ),
    );
  if (perf && (tab === 'longitudinal' || tab === 'traction'))
    results.push(
      ['0 to 100 km/h', `${perf.zeroTo100KmhSec.value.toFixed(2)} s`],
      ['Top speed', `${(perf.topSpeedMps.value * 3.6).toFixed(0)} km/h`],
      ['Power to weight', `${perf.powerToWeightWPerKg.value.toFixed(1)} W/kg`],
    );
  const def = DYNAMICS[tab];
  return build(def.template, `${tab}, μ ${muText(s.simWheelMu)}`, inputs, { title: def.chart, xLabel: 'Time (s)', series }, results, out.warnings);
}

export function comparisonReport(series: ReportSeries[]): ReportSource {
  const s = useKineraStore.getState();
  const entries = s.comparisonOutput!.comparisonEntries ?? [];
  const seconds = (v?: number) => (v === undefined ? 'n/a' : `${v.toFixed(2)} s`);
  const src = build(
    'head-to-head-comparison',
    `μ ${muText(s.simWheelMu)}, baseline ${s.matchedBaselineLock ? 'on' : 'off'}`,
    [
      ['Configurations', String(entries.length)],
      ['Tire friction', muText(s.simWheelMu)],
      ['Matched baseline', s.matchedBaselineLock ? 'on, 1,550 kg' : 'off, native mass'],
      ['Throttle', '100%'],
      ['Duration', '6 s from standstill'],
    ],
    { title: 'Launch speed', xLabel: 'Time (s)', series },
    [
      ...entries.map((e): [string, string] => [`${e.code} 0 to 100`, seconds(e.summaryMetrics.zeroTo100KmhSec?.value)]),
    ],
    s.comparisonOutput!.warnings,
    'Comparison',
  );
  src.appendix!.rows.push(
    ...entries.flatMap((e): Pairs => [
      [`${e.code} top speed`, `${((e.summaryMetrics.topSpeedMps?.value ?? 0) * 3.6).toFixed(0)} km/h`],
      [`${e.code} 100 to 0`, `${e.summaryMetrics.braking100To0M?.value.toFixed(1) ?? 'n/a'} m`],
      [`${e.code} cruise energy`, `${e.summaryMetrics.cruiseEnergyWhPerKm?.value.toFixed(0) ?? 'n/a'} Wh/km`],
    ]),
  );
  return src;
}

/** Cover page for a student report, with the current setup filled in. */
export function labCover(): ReportSource {
  const s = useKineraStore.getState();
  const config = CONFIG_BY_ID[s.activeConfigId];
  return {
    name: 'kinera-lab-cover',
    data: {
      template: 'campus-lab-cover',
      inputs: [
        ['Name', '__________________________'],
        ['Student number', '__________________________'],
        ['Course', '__________________________'],
        ['Instructor', '__________________________'],
        ['Date', '__________________________'],
        ['Configuration', config.code],
        ['Simulator module', s.simActiveTab === 'dynamics' ? `dynamics, ${s.dynamicsSubTab}` : s.simActiveTab],
      ],
      chart: null,
      results: [],
      notes: [`Aim of the experiment: ${LINE}`, LINE, `Question to answer: ${LINE}`, LINE, DISCLAIMER],
      footer: today(),
    },
  };
}
