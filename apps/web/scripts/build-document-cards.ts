/**
 * Draws the documentation diagrams, the QA cards, the paper figures and the diagrams of planned features.
 * Run: npm run assets:docs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { CONFIG_BY_ID, VEHICLE_CONFIGURATIONS } from '../src/data/configs';
import { buildComparisonInput, buildDynamicsInput, buildPowertrainInput } from '../src/features/simulator/simInputs';
import type { ConfigId } from '../src/types/kinera';
import { run_configuration_comparison, run_dynamics_simulation, evaluate_powertrain_single } from '../src/wasm-pkg/kinera_wasm';
import { runCmp, runPt, settingsFor } from './engine';
import { QA_CASES } from './qa-cases';
import { axes, bars, DARK, LIGHT, para, range, type Pt } from './svg-chart';
import { box, card, esc, lines, text, wrap } from './svg-card';

const A = 'public/assets';
const cfg = (c: string) => `vehicle.config.${c}` as ConfigId;
const [CYAN, AMBER, GREEN, BLUE, RED, INK, SOFT] = ['#22D3EE', '#F59E0B', '#34D399', '#60A5FA', '#F87171', '#F1F5F9', '#94A3B8'];
const G = 9.80665;

/* ---------------------------------------------------------------- documentation */

const ACCENT: Record<string, string> = { 'product-ops': GREEN, 'contracts-qa': AMBER, engineering: BLUE, architecture: CYAN };
const blocks = readFileSync('scripts/documents.txt', 'utf8').split(/\n\s*\n/).filter((b) => !b.startsWith('#'));
for (const block of blocks) {
  const [head, ...rest] = block.trim().split('\n');
  const [file, source, title, kind] = head.split(' | ');
  const steps = rest.filter((l) => !l.startsWith('>')).map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 2)]);
  const note = rest.find((l) => l.startsWith('>'))!.slice(2);
  const accent = ACCENT[file.split('/')[0]];
  const flow = kind === 'flow';
  const cols = steps.length === 4 ? 2 : 3;
  const rows = Math.ceil(steps.length / cols);
  const gap = flow ? 34 : 20;
  const w = (960 - 64 - (cols - 1) * gap) / cols;
  const h = (330 - (rows - 1) * 24) / rows;
  const body = steps.flatMap(([name, detail], i) => {
    const [c, r] = [i % cols, Math.floor(i / cols)];
    const x = 32 + c * (w + gap);
    const y = 98 + r * (h + 24);
    const inset = flow ? 54 : 18;
    const names = wrap(name, w - inset - 14, 18);
    const swatch = /^#[0-9A-F]{6}/.exec(detail)?.[0];
    const arrow = flow && i < steps.length - 1
      ? c < cols - 1
        ? `<path d="M ${x + w + 5} ${y + h / 2} h 20 m -7 -6 l 7 6 l -7 6" fill="none" stroke="${accent}" stroke-width="2.5"/>`
        : `<path d="M ${x + w / 2} ${y + h} v 12 H ${32 + w / 2} v 12 m -5 -6 l 5 6 l 5 -6" fill="none" stroke="${accent}" stroke-width="2"/>`
      : '';
    return [
      box(x, y, w, h, '#0F172A', '#26354D'),
      flow
        ? `<circle cx="${x + 28}" cy="${y + 31}" r="14" fill="none" stroke="${accent}" stroke-width="2"/>${text(x + 28, y + 36, `${i + 1}`, { size: 14, fill: accent, bold: true, anchor: 'middle' })}`
        : `<rect x="${x}" y="${y + 14}" width="4" height="${h - 28}" rx="2" fill="${swatch ?? accent}"/>`,
      lines(x + inset, y + 37, names, 23, { size: 18, fill: INK, bold: true }),
      para(x + 18, y + 40 + names.length * 23, detail, w - 34, 14.5, '#CBD5E1', 21),
      arrow,
    ];
  });
  const n = wrap(note, 860, 14.5);
  writeFileSync(
    `${A}/docs/${file}.svg`,
    card(960, 540, title, accent, [
      text(32, 48, title, { size: 25, fill: INK, bold: true }),
      text(32, 74, `docs/${source}`, { size: 12, fill: SOFT, mono: true }),
      ...body,
      box(32, 448, 896, 68, '#111C2E', '#26354D'),
      lines(50, n.length > 1 ? 477 : 487, n, 21, { size: 14.5, fill: '#CBD5E1' }),
    ]),
  );
}

/* ---------------------------------------------------------------- QA cards */

for (const q of QA_CASES) {
  const { got, pass } = q.run();
  if (!pass) throw new Error(`${q.id}: ${got}`);
  const accent = q.id.includes('EDGE') ? AMBER : q.id.includes('NEG') ? RED : q.id.includes('TOPO') ? BLUE : CYAN;
  let y = 82;
  const part = (label: string, s: string, fill: string) => {
    const ls = wrap(s, 432, 12.5);
    const out = [text(20, y, label, { size: 10.5, fill: SOFT, mono: true }), lines(108, y, ls, 17, { size: 12.5, fill })];
    y += ls.length * 17 + 9;
    return out;
  };
  writeFileSync(
    `${A}/diagrams/qa-validation/qa-test-${q.file}.svg`,
    card(560, 220, `${q.id}: ${q.title}`, accent, [
      text(20, 30, q.id, { size: 11, fill: accent, bold: true, mono: true }),
      text(20, 55, q.title, { size: 18, fill: INK, bold: true }),
      box(484, 16, 56, 24, '#052E1B', '#34D399'),
      text(512, 32, 'PASS', { size: 11.5, fill: '#6EE7B7', bold: true, anchor: 'middle' }),
      ...part('GIVEN', q.given, '#CBD5E1'),
      ...part('EXPECTED', q.expect, '#CBD5E1'),
      ...part('ENGINE', got, '#6EE7B7'),
      text(20, 206, 'Checked in every CI run: apps/web/tests/qa-cases.test.ts', { size: 9.5, fill: '#64748B', mono: true }),
    ]),
  );
}

/* ---------------------------------------------------------------- paper figures */

function figure(nr: number, file: string, caption: string, body: string[], source: string) {
  const c = wrap(`Fig. ${nr}. ${caption}`, 1080, 21);
  writeFileSync(
    `${A}/marketing/promo-kit/${file}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="1200" height="750" role="img" aria-label="${esc(`Fig. ${nr}. ${caption}`)}">
  <rect width="1200" height="750" fill="#FFFFFF"/>
  ${body.join('\n  ')}
  ${lines(60, 726 - c.length * 28, c, 28, { size: 21, fill: '#0F172A', bold: true })}
  ${text(60, 732, source, { size: 14, fill: '#475569' })}
</svg>
`,
  );
}
const PAPER = ['#1D4ED8', '#B45309', '#047857', '#B91C1C', '#7C3AED', '#0E7490', '#0F172A'];

const block = (x: number, y: number, w: number, h: number, name: string, detail: string, color: string) => [
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#F8FAFC" stroke="${color}" stroke-width="3"/>`,
  text(x + 24, y + 42, name, { size: 24, fill: '#0F172A', bold: true }),
  para(x + 24, y + 76, detail, w - 44, 17, '#334155', 25),
];
const link = (d: string) => `<path d="${d}" fill="none" stroke="#0F172A" stroke-width="2.5" marker-end="url(#tip)"/>`;
figure(1, 'paper-fig1-system-architecture', 'KINERA runs entirely in the browser. The solver works in its own thread.', [
  '<defs><marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#0F172A"/></marker></defs>',
  '<rect x="40" y="40" width="1120" height="420" rx="14" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="10 8"/>',
  text(62, 74, 'BROWSER', { size: 16, fill: '#475569', bold: true, mono: true }),
  ...block(70, 100, 320, 150, 'Interface', 'React pages, charts and KaTeX equations.', PAPER[0]),
  ...block(70, 290, 320, 150, '3D scene', 'Three.js with three levels of model detail.', PAPER[0]),
  ...block(480, 195, 250, 150, 'Store', 'Zustand. One set of settings in SI units.', PAPER[2]),
  ...block(820, 100, 310, 150, 'Web worker', 'Rust solver as WebAssembly, RK4 at 0.01 s.', PAPER[1]),
  ...block(820, 290, 310, 150, 'Service worker', 'Keeps pages, engine and models for offline use.', PAPER[4]),
  link('M 390 175 H 435 V 245 H 478'),
  link('M 480 300 H 435 V 365 H 392'),
  link('M 730 245 H 775 V 165 H 818'),
  text(742, 152, 'input', { size: 15, fill: '#475569' }),
  link('M 820 205 H 795 V 285 H 732'),
  text(738, 312, 'result', { size: 15, fill: '#475569' }),
  ...block(390, 500, 420, 126, 'Static file host', 'Needed for the first visit and for updates only.', PAPER[6]),
  link('M 810 563 H 975 V 442'),
], 'Drawn from docs/06-software-architecture.');

const ids = VEHICLE_CONFIGURATIONS.map((c) => c.id);
const cmp = runCmp(buildComparisonInput(ids, [0.9, 0.9, 0.9, 0.9], true)).comparisonEntries!;
const DASH = ['', '9 6', '3 5', '14 5 3 5', '', '9 6', ''];
figure(2, 'paper-fig2-matched-baseline-7cfg', 'Full-throttle launch of the seven cars with equal mass, tires and drag (Matched Baseline, dry road).', [
  ...axes(120, 40, 700, 520, LIGHT, {
    xl: 'Time (s)', yl: 'Speed (km/h)', xt: [0, 1, 2, 3, 4, 5, 6], yt: [0, 25, 50, 75, 100, 125], size: 17,
    series: cmp.map((e, i) => ({ pts: e.timeSeries.filter((_, k) => k % 10 === 0).map((t): Pt => [t.timeSec, t.speedMps * 3.6]), color: PAPER[i], dash: DASH[i] })),
  }),
  text(870, 62, '0 to 100 km/h', { size: 19, fill: '#0F172A', bold: true }),
  ...cmp.flatMap((e, i) => [
    `<line x1="870" x2="912" y1="${100 + i * 56}" y2="${100 + i * 56}" stroke="${PAPER[i]}" stroke-width="4"${DASH[i] ? ` stroke-dasharray="${DASH[i]}"` : ''}/>`,
    text(926, 106 + i * 56, e.code, { size: 18, fill: '#0F172A' }),
    text(1150, 106 + i * 56, `${(e.summaryMetrics.zeroTo100KmhSec.value as number).toFixed(2)} s`, { size: 18, fill: '#0F172A', mono: true, anchor: 'end' }),
  ]),
], 'Source: KINERA engine, 1,550 kg, tire grip 0.90. Simulated, not measured on real cars.');

/** Coasting with drag and rolling resistance has a closed-form answer to compare the solver with. */
const coast = (dt: number) => {
  const input = buildDynamicsInput({ ...settingsFor(cfg('ice-rwd')), simDynamicsGear: 0, simInitialSpeedMps: 40, simThrottle: 0, simDurationSec: 30 }, 'longitudinal');
  input.solverConfig.dtSec = dt;
  const out = JSON.parse(run_dynamics_simulation(JSON.stringify(input)));
  if (out.error) throw new Error(out.error.message);
  const p = CONFIG_BY_ID[cfg('ice-rwd')].specification;
  const k = (0.5 * 1.225 * p.dragCoefficient * p.frontalAreaM2) / p.massKg;
  const c = p.rollingResistanceCoeff * G;
  const a = Math.sqrt(k * c);
  return (out.timeSeries as { timeSec: number; speedMps: number }[]).map((t): Pt => [t.timeSec, t.speedMps - Math.sqrt(c / k) * Math.tan(Math.atan(40 * Math.sqrt(k / c)) - a * t.timeSec)]);
};
const residual = coast(0.01).filter((_, i) => i % 25 === 0).map(([t, e]): Pt => [t, Math.abs(e)]);
const worst = Math.max(...residual.map((p) => p[1]));
if (worst > 1e-6) throw new Error(`Coast-down residual ${worst} m/s`);
const exp = Math.ceil(Math.log10(worst || 1e-16));
figure(3, 'paper-fig3-rk4-validation-residuals', `Coasting from 40 m/s: the solver stays within ${worst.toExponential(1)} m/s of the closed-form solution.`, [
  ...axes(170, 40, 960, 520, LIGHT, {
    xl: 'Time (s)', yl: `Difference in speed (10^${exp} m/s)`, xt: [0, 5, 10, 15, 20, 25, 30], yt: [0, 0.2, 0.4, 0.6, 0.8, 1], size: 17,
    series: [{ pts: residual.map(([t, e]) => [t, e / 10 ** exp]), color: PAPER[0] }],
  }),
], 'Source: KINERA engine, ICE-RWD in neutral, step 0.01 s, against v(t) = √(c/k) · tan(φ − √(k·c)·t).');

const rwd = CONFIG_BY_ID[cfg('ice-rwd')].specification;
const L = rwd.wheelbaseM;
const kus = (a: number) => (((rwd.massKg / L) * ((L - a) / rwd.frontAxleCorneringStiffnessNPerRad - a / rwd.rearAxleCorneringStiffnessNPerRad)) * G * 180) / Math.PI;
const neutral = (L * rwd.rearAxleCorneringStiffnessNPerRad) / (rwd.frontAxleCorneringStiffnessNPerRad + rwd.rearAxleCorneringStiffnessNPerRad);
figure(4, 'paper-fig4-2dof-understeer-sensitivity', 'Moving the center of gravity rearward turns an understeering car into an oversteering one.', [
  ...axes(170, 60, 960, 500, LIGHT, {
    xl: 'Distance from front axle to center of gravity, a / L', yl: 'Understeer gradient (deg per g)', xt: [0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7], yt: [-6, -4, -2, 0, 2, 4, 6], size: 17,
    series: [
      { pts: range(0.3, 0.7, 40).map((q): Pt => [q, kus(q * L)]), color: PAPER[0], name: 'ICE-RWD tires and mass' },
      { pts: [[0.3, 0], [0.7, 0]], color: '#475569', dash: '8 6', name: 'Neutral steer' },
    ],
    marks: [
      { at: [neutral / L, 0], t: `neutral at a / L = ${(neutral / L).toFixed(3)}`, dx: 14, dy: -14 },
      { at: [rwd.cgToFrontAxleM / L, kus(rwd.cgToFrontAxleM)], t: `● ICE-RWD as built, ${kus(rwd.cgToFrontAxleM).toFixed(2)} deg/g`, dx: -5, dy: 6 },
      { at: [0.4, 4.5], t: 'understeer' }, { at: [0.6, -4.5], t: 'oversteer', anchor: 'end' },
    ],
  }),
], 'Computed from K_us = (m / L) · (b / Cαf − a / Cαr), linear two-wheel model.');

const lows = range(0.05, 0.9, 17);
const split = (simDiffMode: 'open' | 'lsd' | 'locked') =>
  lows.map((l): Pt => [l, runPt({ ...settingsFor(cfg('ice-rwd')), simGearIndex: 1, simPrimeMoverRpm: 4400, simDiffMode, simWheelMu: [l, 0.9, l, 0.9] }).powertrainSnapshot!.tractiveForceTotalN / 1000]);
figure(5, 'paper-fig5-split-mu-diff-efficiency', 'Pull of ICE-RWD with the right wheels on dry asphalt and the left wheels on a slippery surface.', [
  ...axes(170, 80, 960, 480, LIGHT, {
    xl: 'Grip under the left wheels, μ (right wheels 0.90)', yl: 'Drive force (kN)', xt: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9], yt: [0, 1, 2, 3, 4, 5, 6, 7], size: 17,
    series: [
      { pts: split('open'), color: PAPER[3], name: 'Open' },
      { pts: split('lsd'), color: PAPER[1], name: 'Limited-slip (2.5, 40 N·m)', dash: '12 6' },
      { pts: split('locked'), color: PAPER[0], name: 'Locked', dash: '4 5' },
    ],
  }),
], 'Source: KINERA engine, first gear, 4,400 RPM, full throttle.');

const median = (fn: () => void, n: number) => {
  for (let i = 0; i < 20; i++) fn();
  const t = Array.from({ length: n }, () => { const s = performance.now(); fn(); return performance.now() - s; }).sort((p, q) => p - q);
  return t[n >> 1];
};
const s0 = settingsFor(cfg('ice-rwd'));
const [one, run, all] = [
  median(() => evaluate_powertrain_single(JSON.stringify(buildPowertrainInput(s0))), 400),
  median(() => run_dynamics_simulation(JSON.stringify(buildDynamicsInput(s0, 'longitudinal'))), 100),
  median(() => run_configuration_comparison(JSON.stringify(buildComparisonInput(ids, [0.9, 0.9, 0.9, 0.9], true))), 40),
];
const ms = (v: number) => (v < 1 ? `${v.toFixed(3)} ms` : `${v.toFixed(1)} ms`);
figure(6, 'paper-fig6-offline-pwa-latency', 'Time the solver needs on the device itself. No network is involved.', [
  text(60, 80, 'Median time per call', { size: 24, fill: '#0F172A', bold: true }),
  ...bars(40, 140, 1120, 130, LIGHT, [
    { name: 'One operating point', value: one, label: ms(one), color: PAPER[0] },
    { name: 'Six-second drive, 600 steps', value: run, label: ms(run), color: PAPER[2] },
    { name: 'Comparison of seven cars', value: all, label: ms(all), color: PAPER[1] },
  ], 19, 330),
  text(60, 570, `One frame at 60 Hz lasts 16.7 ms.`, { size: 18, fill: '#475569' }),
], 'Measured with the WebAssembly build in Node.js on an Apple laptop, JSON conversion included. Other devices differ.');

/* ---------------------------------------------------------------- planned features */

const MF = (s: number, mu: number, b = 10) => mu * Math.sin(1.65 * Math.atan(b * s));
function planned(file: string, title: string, chart: Parameters<typeof axes>[5], note: string) {
  writeFileSync(
    `${A}/roadmap/v2-diagrams/v2-diag-${file}.svg`,
    card(640, 320, title, AMBER, [
      text(20, 30, title, { size: 16, fill: INK, bold: true }),
      text(620, 29, 'PLANNED', { size: 10, fill: AMBER, bold: true, mono: true, anchor: 'end' }),
      ...axes(78, 66, 540, 168, DARK, { size: 11, ...chart }),
      para(20, 288, note, 600, 11.5, SOFT, 16),
    ]),
  );
}

{
  // One wheel of a 1,420 kg car: brake torque rises until the slip passes 20%, then falls until it is back under 8%.
  let [v, w, tb, release] = [20, 20 / 0.315, 0, false];
  const [car, wheel]: Pt[][] = [[], []];
  for (let t = 0; t <= 1.2; t += 0.001) {
    const slip = 1 - (w * 0.315) / v;
    if (slip > 0.2) release = true;
    if (slip < 0.08) release = false;
    tb = Math.max(0, tb + (release ? -14000 : 5000) * 0.001);
    const f = MF(slip, 0.9) * 3480;
    v -= (MF(Math.max(slip, 0), 0.9) * G) * 0.001;
    w = Math.max(0, w + ((f * 0.315 - tb) / 1.1) * 0.001);
    if (Math.round(t * 1000) % 5 === 0) { car.push([t, v]); wheel.push([t, w * 0.315]); }
  }
  planned('abs-wheel-decel-cycle', 'ABS: the wheel slips, recovers and slips again', {
    xl: 'Time (s)', yl: 'Speed (m/s)', xt: [0, 0.2, 0.4, 0.6, 0.8, 1, 1.2], yt: [5, 10, 15, 20],
    series: [{ pts: car, color: CYAN, name: 'Car' }, { pts: wheel, color: AMBER, name: 'Wheel rim' }],
  }, 'Quarter-car model with a nonlinear tire. Brake pressure falls above 20% slip and rises below 8%.');
}
const deg = (r: number) => (r * 180) / Math.PI;
const inner = (o: number) => deg(Math.atan(2.7 / (2.7 / Math.tan((o * Math.PI) / 180) - 1.56)));
planned('ackermann-vs-parallel-steer', 'Ackermann steering: the inner wheel turns further', {
  xl: 'Outer wheel angle (deg)', yl: 'Inner wheel angle (deg)', xt: [0, 5, 10, 15, 20, 25, 30], yt: [0, 10, 20, 30, 40, 50],
  series: [{ pts: range(0.01, 30, 60).map((o): Pt => [o, inner(o)]), color: CYAN, name: 'Ackermann' }, { pts: [[0, 0], [30, 30]], color: AMBER, dash: '7 5', name: 'Parallel' }],
}, 'Wheelbase 2.70 m, track 1.56 m. Both front wheels then roll around the same center at low speed.');
planned('anti-dive-anti-squat-ic', 'Anti-dive and anti-squat grow with the swing arm angle', {
  xl: 'Side-view swing arm angle (deg)', yl: 'Load carried by the links (%)', xt: [0, 2, 4, 6, 8, 10, 12], yt: [0, 25, 50, 75, 100, 125],
  series: [{ pts: range(0, 12, 24).map((q): Pt => [q, 100 * 0.7 * Math.tan((q * Math.PI) / 180) * (2.7 / 0.54)]), color: CYAN, name: 'Anti-dive, front' }, { pts: range(0, 12, 24).map((q): Pt => [q, 100 * Math.tan((q * Math.PI) / 180) * (2.7 / 0.54)]), color: AMBER, name: 'Anti-squat, rear drive' }],
}, 'L = 2.70 m, h = 0.54 m, 70% front braking. At 100% the springs do not move under braking or drive.');
{
  const cell = (r: number) => { let T = 25; return range(0, 600, 600).map((t): Pt => { const hot = 25 + 600 * Math.exp(-t / 400); T += (hot - T) / r - (T - 25) / 260; return [t, T]; }).filter((_, i) => i % 10 === 0); };
  planned('battery-thermal-runaway-barrier', 'A barrier keeps heat away from the next cell', {
    xl: 'Time after the first cell fails (s)', yl: 'Neighbor cell (°C)', xt: [0, 100, 200, 300, 400, 500, 600], yt: [0, 100, 200, 300, 400],
    series: [{ pts: cell(120), color: RED, name: 'No barrier' }, { pts: cell(1100), color: CYAN, name: 'With barrier' }, { pts: [[0, 130], [600, 130]], color: SOFT, dash: '6 5', name: 'Danger level' }],
  }, 'Illustration with assumed heat resistances. It is not a test result and not a safety limit.');
}
planned('camber-thrust-contact', 'Camber adds side force without any slip angle', {
  xl: 'Slip angle (deg)', yl: 'Side force (kN)', xt: [0, 1, 2, 3, 4, 5, 6], yt: [0, 1, 2, 3, 4],
  series: [0, 4, 8].map((c, i) => ({ pts: range(0, 6, 48).map((s): Pt => [s, 4 * MF(((s + 0.1 * c) * Math.PI) / 180, 0.9, 5.5)]), color: [BLUE, CYAN, AMBER][i], name: `Camber ${c}°` })),
}, 'Tire load 4 kN. One degree of camber is taken as worth a tenth of a degree of slip.');
planned('dct-preselect-shift', 'A dual-clutch gearbox hands torque over without a gap', {
  xl: 'Time (s)', yl: 'Clutch torque (N·m)', xt: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6], yt: [0, 50, 100, 150, 200],
  series: [
    { pts: [[0, 180], [0.2, 180], [0.35, 0], [0.6, 0]], color: CYAN, name: 'Clutch 1' },
    { pts: [[0, 0], [0.2, 0], [0.35, 180], [0.6, 180]], color: AMBER, name: 'Clutch 2' },
    { pts: [[0, 176], [0.2, 176], [0.2, 2], [0.4, 2], [0.4, 176], [0.6, 176]], color: SOFT, dash: '6 5', name: 'Single clutch, 0.20 s gap' },
  ],
}, 'The next gear is already engaged on the second clutch. The 0.20 s gap is what the simulator uses today.');
{
  const p = { m: 1420, iz: 2280, a: 1.296, b: 1.404, cf: 65000, cr: 42000, v: 28 };
  const run2 = (k: number) => { let [vy, r] = [0, 0]; const ref = (d: number) => (p.v * d) / (2.7 + 0.0016 * p.v * p.v); return range(0, 3, 600).map((t): Pt => { const d = t > 0.3 ? 0.03 : 0; const ff = p.cf * (d - (vy + p.a * r) / p.v); const fr = (-p.cr * (vy - p.b * r)) / p.v; vy += ((ff + fr) / p.m - p.v * r) * 0.005; r += ((p.a * ff - p.b * fr - k * (r - ref(d))) / p.iz) * 0.005; return [t, r]; }).filter((_, i) => i % 6 === 0); };
  planned('esc-yaw-rate-feedback', 'Stability control holds the yaw rate near its target', {
    xl: 'Time (s)', yl: 'Yaw rate (rad/s)', xt: [0, 0.5, 1, 1.5, 2, 2.5, 3], yt: [0, 0.2, 0.4, 0.6, 0.8],
    series: [{ pts: run2(0).filter((q) => q[1] <= 0.8), color: RED, name: 'Without control' }, { pts: run2(60000), color: CYAN, name: 'With control' }, { pts: [[0, 0], [0.3, 0], [0.3, (28 * 0.03) / (2.7 + 0.0016 * 784)], [3, (28 * 0.03) / (2.7 + 0.0016 * 784)]], color: SOFT, dash: '6 5', name: 'Target' }],
  }, 'Linear two-wheel model at 28 m/s with a weakened rear axle. Braking one wheel supplies the correcting moment.');
}
{
  const charge = (v: number) => range(0, 100, 100).map((s): Pt => [s, Math.min((500 * v * (0.875 + 0.00175 * s)) / 1000, s < 50 ? 330 : 330 - (s - 50) * 6)]);
  planned('fast-charge-cc-cv-800v', 'Twice the voltage gives twice the power at the same current', {
    xl: 'State of charge (%)', yl: 'Charging power (kW)', xt: [0, 20, 40, 60, 80, 100], yt: [0, 100, 200, 300, 400],
    series: [{ pts: charge(400), color: AMBER, name: '400 V pack' }, { pts: charge(800), color: CYAN, name: '800 V pack' }],
  }, 'Cable limit 500 A for both. The falling part is the battery limiting the current. Its shape is assumed.');
}
planned('longitudinal-slip-ratio', 'Grip peaks at roughly 10% wheel slip', {
  xl: 'Slip ratio (%)', yl: 'Drive or brake force (kN)', xt: [0, 10, 20, 30, 40, 50, 60], yt: [0, 1, 2, 3, 4],
  series: ([['Dry 0.90', 0.9, 10, CYAN], ['Wet 0.55', 0.55, 12, BLUE], ['Ice 0.15', 0.15, 18, AMBER]] as const).map(([name, mu, b, color]) => ({ pts: range(0, 0.6, 60).map((s): Pt => [s * 100, 4 * MF(s, mu, b)]), color, name })),
}, 'Magic Formula at 4 kN tire load. Version 1 uses a constant grip limit instead of this curve.');
{
  const T = (n: number) => Math.min(310, 150000 / ((n * Math.PI) / 30));
  planned('motor-loss-breakdown', 'Where a motor loses power at full throttle', {
    xl: 'Motor speed (1,000 RPM)', yl: 'Loss (kW)', xt: [0, 2, 4, 6, 8, 10, 12, 14], yt: [0, 2, 4, 6],
    series: [
      { pts: range(0, 14, 56).map((k): Pt => [k, 5 * (T(Math.max(k, 0.01) * 1000) / 310) ** 2]), color: AMBER, name: 'Copper' },
      { pts: range(0, 14, 56).map((k): Pt => [k, 0.22 * k + 0.012 * k * k]), color: CYAN, name: 'Iron' },
      { pts: range(0, 14, 56).map((k): Pt => [k, 0.0006 * k ** 3]), color: GREEN, name: 'Friction and air' },
    ],
  }, 'Illustration for the 310 N·m, 150 kW motor. Copper loss follows torque squared, iron loss follows speed.');
}
planned('tire-relaxation-length', 'Side force needs some distance to build up', {
  xl: 'Distance rolled (m)', yl: 'Share of the final side force (%)', xt: [0, 0.35, 0.7, 1.05, 1.4, 1.75], yt: [0, 25, 50, 75, 100],
  series: [{ pts: range(0, 1.75, 50).map((x): Pt => [x, 100 * (1 - Math.exp(-x / 0.35))]), color: CYAN, name: 'Relaxation length 0.35 m' }, { pts: [[0, 100], [1.75, 100]], color: AMBER, dash: '7 5', name: 'Version 1: immediate' }],
  marks: [{ at: [0.35, 63.2], t: '63% after 0.35 m', dx: 10, dy: 12 }],
}, 'After a sudden steering input the tire reaches 63% of its force after one relaxation length.');
{
  const step = (v: number[]) => { const e = [0, 589, 1022, 1477, 1800]; return v.flatMap((q, i): Pt[] => [[e[i], q], [e[i + 1], q]]); };
  planned('wltp-vs-steady-cycle', 'WLTP class 3: four phases against a steady cruise', {
    xl: 'Time (s)', yl: 'Speed (km/h)', xt: [0, 300, 600, 900, 1200, 1500, 1800], yt: [0, 50, 100, 150],
    series: [{ pts: step([56.5, 76.6, 97.4, 131.3]), color: CYAN, name: 'Highest speed' }, { pts: step([18.9, 39.5, 56.6, 92]), color: AMBER, name: 'Average with stops' }, { pts: [[0, 100], [1800, 100]], color: SOFT, dash: '6 5', name: 'Steady 100 km/h' }],
  }, 'Low, medium, high and extra-high phase, 23.27 km in 1,800 s. The simulator reports energy at a steady speed only.');
}

console.log(`${blocks.length} document diagrams, ${QA_CASES.length} QA cards, 6 figures, 12 planned diagrams`);
