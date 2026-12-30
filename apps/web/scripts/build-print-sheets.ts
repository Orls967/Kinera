/**
 * Draws the low-ink print sheets from the app's data. Run with `npm run assets:learning`.
 * Three kinds: one sheet per car, per Library module, and per physics topic.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONFIG_BY_ID } from '../src/data/configs';
import { TECHNICAL_LIBRARY_MODULES } from '../src/data/library';
import type { ConfigId } from '../src/types/kinera';
import { esc, lines, num, SANS, text, wrap } from './svg-card';

const A = join(dirname(fileURLToPath(import.meta.url)), '../public/assets');
const DIR = join(A, 'diagrams/print-light');
const [W, H] = [720, 428];
const [INK, SOFT, GRID, BLUE, RED, GREEN, ORANGE] = ['#0F172A', '#475569', '#E2E8F0', '#1D4ED8', '#B91C1C', '#047857', '#B45309'];
const G = 9.80665;
type Pt = [number, number];
const range = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);

function sheet(file: string, tag: string, title: string, body: string[], note: string, h = H) {
  const n = wrap(note, W - 72, 13);
  const top = h - 40 - n.length * 18;
  writeFileSync(
    join(DIR, file),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${h}" width="${W}" height="${h}" role="img" aria-label="Print sheet: ${esc(title)}">
  <rect x="1" y="1" width="${W - 2}" height="${h - 2}" rx="7" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>
  ${text(24, 32, tag.toUpperCase(), { size: 11, fill: SOFT, bold: true, mono: true })}
  ${text(24, 58, title, { size: 20, fill: INK, bold: true })}
  <line x1="24" x2="${W - 24}" y1="70" y2="70" stroke="${INK}"/>
  ${body.join('\n  ')}
  <rect x="24" y="${top - 8}" width="${W - 48}" height="${n.length * 18 + 12}" rx="5" fill="#F8FAFC" stroke="#CBD5E1"/>
  ${lines(36, top + 9, n, 18, { size: 13, fill: INK })}
  ${text(24, h - 12, 'KINERA print sheet', { size: 9.5, fill: SOFT, mono: true })}
</svg>
`,
  );
}

const arrow = (x1: number, y1: number, x2: number, y2: number, color: string, label = '', dx = 8, dy = 4, anchor?: 'end' | 'middle') => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p = (d: number) => `${(x2 - 11 * Math.cos(a + d)).toFixed(1)},${(y2 - 11 * Math.sin(a + d)).toFixed(1)}`;
  return `<line x1="${x1}" y1="${y1}" x2="${(x2 - 6 * Math.cos(a)).toFixed(1)}" y2="${(y2 - 6 * Math.sin(a)).toFixed(1)}" stroke="${color}" stroke-width="2.5"/><polygon points="${x2},${y2} ${p(0.42)} ${p(-0.42)}" fill="${color}"/>${label ? text(x2 + dx, y2 + dy, label, { size: 13, fill: color, bold: true, anchor }) : ''}`;
};
const line = (x1: number, y1: number, x2: number, y2: number, color = INK, w = 1.5, dash = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const ring = (cx: number, cy: number, r: number, stroke = INK, fill = 'none', w = 2) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const label = (x: number, y: number, s: string, fill = INK, anchor?: 'end' | 'middle', size = 13) => text(x, y, s, { size, fill, anchor, bold: true });

interface Series { pts: Pt[]; color: string; name: string; dash?: string; at?: number }
function chart(x: number, y: number, w: number, h: number, o: { xl: string; yl: string; xs: Pt; ys: Pt; series: Series[]; marks?: { p: Pt; t: string; dx?: number; dy?: number; anchor?: 'end' | 'middle' }[] }) {
  const px = (v: number) => +(x + ((v - o.xs[0]) / (o.xs[1] - o.xs[0])) * w).toFixed(1);
  const py = (v: number) => +(y + h - ((v - o.ys[0]) / (o.ys[1] - o.ys[0])) * h).toFixed(1);
  return [
    ...[0, 0.25, 0.5, 0.75, 1].flatMap((f) => {
      const [vx, vy] = [o.xs[0] + (o.xs[1] - o.xs[0]) * f, o.ys[0] + (o.ys[1] - o.ys[0]) * f];
      return [
        line(px(vx), y, px(vx), y + h, GRID, 1),
        line(x, py(vy), x + w, py(vy), GRID, 1),
        text(px(vx), y + h + 15, num(vx), { size: 10, fill: SOFT, mono: true, anchor: 'middle' }),
        text(x - 6, py(vy) + 4, num(vy), { size: 10, fill: SOFT, mono: true, anchor: 'end' }),
      ];
    }),
    line(x, y, x, y + h),
    line(x, y + h, x + w, y + h),
    text(x + w / 2, y + h + 31, o.xl, { size: 12, fill: INK, anchor: 'middle' }),
    `<text transform="translate(${x - 46} ${y + h / 2}) rotate(-90)" text-anchor="middle" fill="${INK}" font-family="${SANS}" font-size="12">${esc(o.yl)}</text>`,
    ...o.series.map((s) => `<polyline points="${s.pts.map((p) => `${px(p[0])},${py(p[1])}`).join(' ')}" fill="none" stroke="${s.color}" stroke-width="2.5"${s.dash ? ` stroke-dasharray="${s.dash}"` : ''}/>`),
    ...o.series.map((s, i) => line(x + w + 14, y + 14 + i * 22, x + w + 36, y + 14 + i * 22, s.color, 2.5, s.dash) + text(x + w + 42, y + 18 + i * 22, s.name, { size: 12, fill: INK })),
    ...(o.marks ?? []).flatMap((m) => [ring(px(m.p[0]), py(m.p[1]), 4, INK, '#FFFFFF'), text(px(m.p[0]) + (m.dx ?? 0), py(m.p[1]) + (m.dy ?? -11), m.t, { size: 12, fill: INK, bold: true, anchor: m.anchor ?? 'middle' })]),
  ];
}

/* Cars */
const POWER: Record<string, [string, string]> = { ice: ['205 N·m at 4,400 RPM', '118 kW at 6,400 RPM'], ev: ['310 N·m', '150 kW'], 'ev-dual-awd': ['510 N·m', '240 kW'] };
for (const [id, c] of Object.entries(CONFIG_BY_ID)) {
  const key = id.replace('vehicle.config.', '');
  const p = c.specification;
  const [torque, power] = POWER[key] ?? POWER[c.powertrainType === 'ev' ? 'ev' : 'ice'];
  const front = p.cgToRearAxleM / p.wheelbaseM;
  const x = (m: number) => 80 + ((m + 0.55) / (p.wheelbaseM + 1.1)) * 290;
  const [xf, xr] = [x(0), x(p.wheelbaseM)];
  const cg = x(p.cgToFrontAxleM);
  const cgY = 252 - (p.cgHeightM / p.tireEffectiveRadiusM) * 24;
  const rows: [string, string][] = [
    ['Mass', `${p.massKg.toLocaleString('en-US')} kg`],
    ['Peak torque', torque],
    ['Peak power', power],
    ['Wheelbase', `${p.wheelbaseM.toFixed(2)} m`],
    ['Track width', `${p.trackWidthM.toFixed(2)} m`],
    ['Center of gravity height', `${p.cgHeightM.toFixed(2)} m`],
    ['Drag, C_d · A', `${p.dragCoefficient.toFixed(2)} × ${p.frontalAreaM2.toFixed(2)} m²`],
    ['Tire radius', `${p.tireEffectiveRadiusM.toFixed(3)} m`],
  ];
  const tall = p.cgHeightM > 0.6;
  sheet(
    `light-cfg-${key}.svg`,
    'Car',
    c.name,
    [
      `<path d="M ${xf - 48} 236 L ${xf - 44} ${tall ? 186 : 204} L ${xf + 34} ${tall ? 178 : 194} L ${xf + 70} ${tall ? 130 : 156} L ${xr - 14} ${tall ? 130 : 156} L ${xr + 40} ${tall ? 150 : 192} L ${xr + 48} 236 Z" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
      ring(xf, 252 - 24, 24, INK, '#FFFFFF'),
      ring(xr, 252 - 24, 24, INK, '#FFFFFF'),
      line(60, 252, 400, 252),
      ring(cg, cgY, 6, RED, '#FFFFFF', 2.5),
      label(cg, cgY - 12, 'CG', RED, 'middle'),
      line(xf, 274, xr, 274, SOFT, 1.5),
      line(xf, 268, xf, 280, SOFT),
      line(xr, 268, xr, 280, SOFT),
      text((xf + xr) / 2, 291, `L = ${p.wheelbaseM.toFixed(2)} m`, { size: 12, fill: SOFT, anchor: 'middle' }),
      label(xf, 312, `Front ${(front * 100).toFixed(0)}%`, INK, 'middle'),
      label(xr, 312, `Rear ${(100 - front * 100).toFixed(0)}%`, INK, 'middle'),
      ...rows.flatMap(([k, v], i) => [text(430, 100 + i * 28, k, { size: 12.5, fill: SOFT }), text(W - 26, 100 + i * 28, v, { size: 12.5, fill: INK, bold: true, anchor: 'end' }), line(430, 107 + i * 28, W - 26, 107 + i * 28, GRID, 1)]),
    ],
    `Front and rear shares are the static axle loads. The red point is the center of gravity, drawn to the height given in the table.`,
  );
}

/* Modules */
const FORMULA = Object.fromEntries(
  readFileSync(join(A, '../../scripts/equation-notes.txt'), 'utf8').split('\n').filter((l) => l && !l.startsWith('#')).map((l) => l.split(' | ')).map((r) => [`eq.${r[0]}`, r[1]]),
);
for (const m of TECHNICAL_LIBRARY_MODULES) {
  const file = readdirSync(DIR).find((f) => f.startsWith(`light-lib-${String(m.number).padStart(2, '0')}-`))!;
  const left = m.overview.learningObjectives.map((s) => wrap(s.replace(/ ?\* ?/g, '·'), 290, 12));
  const eqs = m.equationIds.slice(0, 7);
  let y = 118;
  const body = [label(24, 96, 'What to learn', BLUE), label(370, 96, 'Formulas', BLUE)];
  for (const l of left) {
    body.push(`<rect x="24" y="${y - 10}" width="11" height="11" fill="none" stroke="${INK}"/>`, lines(43, y, l, 17, { size: 12, fill: INK }));
    y += l.length * 17 + 7;
  }
  eqs.forEach((id, i) => body.push(text(370, 118 + i * 25, FORMULA[id], { size: 12, fill: INK, bold: true, mono: true })));
  y = Math.max(y, 118 + eqs.length * 25) + 14;
  body.push(label(24, y, 'Words to know', BLUE));
  m.glossaryTerms.forEach((t) => {
    const l = wrap(`${t.term}: ${t.definition.replace(/2\*pi\*RPM/, '2π·RPM').replace(/ ?\* ?/g, '·').replace(/\bmu\b/g, 'μ').replace(/\bomega\b/g, 'ω').replace(/\balpha\b/g, 'α').replace(/\^2/g, '²').replace('<=', '≤')}`, W - 48, 12);
    body.push(lines(24, y + 21, l, 17, { size: 12, fill: INK }));
    y += l.length * 17 + 5;
  });
  y += 24;
  body.push(label(24, y, 'Notes', BLUE), ...[1, 2, 3].map((i) => line(24, y + i * 26, W - 24, y + i * 26, '#CBD5E1', 1)));
  sheet(file, `Module ${m.number}`, m.title, body, m.subtitle, Math.round(y + 152));
}

/* Physics topics */
const car = (x: number, y: number, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path d="M 0 -18 L 4 -52 L 74 -62 L 112 -98 L 214 -98 L 262 -62 L 296 -54 L 300 -18 Z"/><circle cx="62" cy="-20" r="20" fill="#fff"/><circle cx="238" cy="-20" r="20" fill="#fff"/></g>`;
const P = CONFIG_BY_ID['vehicle.config.ice-rwd' as ConfigId].specification;
const Wt = P.massKg * G;
const f0 = (Wt * P.cgToRearAxleM) / P.wheelbaseM;
const r0 = Wt - f0;
const shift = (z: number) => (Wt * z * P.cgHeightM) / P.wheelbaseM;

sheet('light-phys-01-fbd-longitudinal.svg', 'Longitudinal forces', 'Forces on a car driving up a grade', [
  `<g transform="rotate(8 360 268)">${line(110, 280, 620, 280)}${car(210, 280)}${arrow(272, 296, 200, 296, BLUE, 'F_trac', -8, 5, 'end')}${arrow(212, 214, 300, 214, RED)}${arrow(448, 296, 520, 296, ORANGE, 'F_roll')}${label(150, 220, 'F_drag', RED)}</g>`,
  arrow(362, 200, 362, 330, INK, 'm·g', 10, 0),
  line(500, 304, 617, 304, SOFT, 1.5, '4 4'),
  label(540, 301, 'θ', SOFT),
  label(600, 110, 'The car drives to the left, uphill', SOFT, 'end', 12),
], 'm·a_x = F_trac − F_drag − F_roll − m·g·sin θ');

sheet('light-phys-02-fbd-lateral-bicycle.svg', 'Lateral forces', 'The bicycle model in a left turn', [
  line(170, 210, 560, 210, INK, 4),
  `<rect x="528" y="198" width="64" height="24" rx="6" fill="#fff" stroke="${INK}" stroke-width="2" transform="rotate(-14 560 210)"/>`,
  `<rect x="138" y="198" width="64" height="24" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/>`,
  ring(350, 210, 7, RED, '#fff', 3), label(350, 236, 'CG', RED, 'middle'),
  arrow(560, 196, 540, 112, BLUE, 'F_yf', -10, 4, 'end'), arrow(170, 196, 170, 126, BLUE, 'F_yr', 10, 4),
  arrow(600, 200, 668, 183, ORANGE, 'δ', -4, -10), arrow(362, 210, 450, 198, GREEN, 'v', -6, -8),
  line(170, 266, 350, 266, SOFT), line(350, 266, 560, 266, SOFT), ...[170, 350, 560].map((x) => line(x, 260, x, 272, SOFT)),
  label(260, 284, 'b', SOFT, 'middle'), label(455, 284, 'a', SOFT, 'middle'),
  `<path d="M 322 168 A 46 46 0 0 1 380 168" fill="none" stroke="${GREEN}" stroke-width="2.5"/>`, `<polygon points="318,172 334,168 325,156" fill="${GREEN}"/>`, label(350, 146, 'r', GREEN, 'middle'),
], 'm·(v̇_y + v_x·r) = F_yf + F_yr | I_z·ṙ = a·F_yf − b·F_yr');

sheet('light-phys-03-fbd-braking-pitch.svg', 'Braking', 'Load moves to the front axle', [
  line(100, 270, 620, 270), car(210, 270),
  arrow(410, 196, 320, 196, RED, 'm·|a_x|', -8, 5, 'end'), ring(410, 196, 6, RED, '#fff', 2.5),
  arrow(272, 326, 272, 278, BLUE, 'F_zf grows', -10, 30, 'end'), arrow(448, 306, 448, 278, BLUE, 'F_zr falls', 10, 24),
  arrow(212, 286, 262, 286, ORANGE, '', 0, 0), label(204, 291, 'F_xf', ORANGE, 'end'), arrow(484, 286, 520, 286, ORANGE, 'F_xr'),
  line(560, 196, 560, 270, SOFT), line(554, 196, 566, 196, SOFT), line(554, 270, 566, 270, SOFT), label(574, 238, 'h', SOFT),
], 'ΔF_z = m·|a_x|·h / L | F_zf = F_zf0 + ΔF_z | F_zr = F_zr0 − ΔF_z');

sheet('light-phys-04-friction-circle-4w.svg', 'Tires', 'The friction circle', [
  ring(220, 196, 104, INK, 'none', 2.5), `<circle cx="220" cy="196" r="${104 * 0.85}" fill="none" stroke="${ORANGE}" stroke-width="1.5" stroke-dasharray="6 5"/>`,
  line(94, 196, 346, 196, SOFT, 1), line(220, 82, 220, 310, SOFT, 1), label(352, 200, 'F_y', SOFT), label(228, 90, 'F_x', SOFT),
  arrow(220, 196, 278, 118, BLUE, 'F', 8, 0), line(278, 118, 278, 196, BLUE, 1.5, '4 4'), line(220, 118, 278, 118, BLUE, 1.5, '4 4'),
  ...[['Black circle: the grip limit μ·F_z', INK], ['Orange circle: 85%, where the app warns', ORANGE], ['Blue arrow: driving and cornering together', BLUE]].map(([t, c], i) => label(400, 130 + i * 28, t, c, undefined, 12.5)),
  text(400, 226, 'μ: dry asphalt 0.90, wet 0.55', { size: 12.5, fill: INK }), text(400, 248, 'μ: packed snow 0.30, ice 0.15', { size: 12.5, fill: INK }),
], '√(F_x² + F_y²) ≤ μ·F_z | F_x,max = √((μ·F_z)² − F_y²)');

const bars: [string, number, number][] = [['Open', 250, 250], ['Limited slip', 250, 665], ['Locked', 250, 1350]];
sheet('light-phys-05-split-mu-diff-bench.svg', 'Differentials', 'One wheel on ice, 1,600 N·m at the axle', [
  ...bars.flatMap(([n, l, r], i) => {
    const y = 104 + i * 66;
    const k = 0.28;
    return [label(24, y + 24, n), `<rect x="140" y="${y}" width="${l * k}" height="36" fill="#DBEAFE" stroke="${BLUE}" stroke-width="1.5"/>`, `<rect x="${140 + l * k}" y="${y}" width="${r * k}" height="36" fill="#D1FAE5" stroke="${GREEN}" stroke-width="1.5"/>`, text(140 + (l * k) / 2, y + 23, `${l}`, { size: 12, fill: BLUE, bold: true, anchor: 'middle' }), text(140 + l * k + (r * k) / 2, y + 23, num(r), { size: 12, fill: GREEN, bold: true, anchor: 'middle' }), label(152 + (l + r) * k, y + 24, `= ${num(l + r)} N·m`)];
  }),
  label(140, 316, 'Wheel on ice', BLUE), label(260, 316, 'Wheel on dry asphalt', GREEN),
], 'Open: 2·T_ice | Limited slip: T_ice + (2.5·T_ice + 40) | Locked: each wheel up to its own grip');

const wot = readFileSync(join(A, 'datasets/ice-i4-2000cc-wot-torque-curve.csv'), 'utf8').trim().split('\n').slice(1).map((l) => l.split(',').map(Number));
sheet('light-phys-06-ice-wot-torque-power.svg', 'Engine', 'Full-throttle torque and power, 2.0 L engine', chart(84, 92, 470, 190, { xl: 'Engine speed (RPM)', yl: 'N·m or kW', xs: [800, 6800], ys: [0, 240], series: [{ pts: wot.map((r) => [r[0], r[2]]), color: BLUE, name: 'Torque (N·m)' }, { pts: wot.map((r) => [r[0], r[5]]), color: RED, name: 'Power (kW)', dash: '8 4' }], marks: [{ p: [4400, 205], t: '205 N·m' }, { p: [6400, 118], t: '118 kW', dy: 20 }] }), 'P [kW] = T [N·m] × RPM / 9,549. Power peaks later than torque because speed keeps rising.');

const env = range(0, 14000, 140).map((n): [number, number] => [n, Math.min(310, 150000 / Math.max(1, (n * Math.PI) / 30))]);
sheet('light-phys-07-pmsm-envelope.svg', 'Electric motor', 'Torque and power limits, 150 kW motor', chart(84, 92, 470, 190, { xl: 'Motor speed (RPM)', yl: 'N·m or kW', xs: [0, 14000], ys: [0, 360], series: [{ pts: env, color: BLUE, name: 'Torque (N·m)' }, { pts: env.map(([n, t]) => [n, (t * n * Math.PI) / 30000]), color: RED, name: 'Power (kW)', dash: '8 4' }], marks: [{ p: [4621, 310], t: 'Base speed 4,621 RPM', dx: 8, anchor: 'middle' }] }), 'Below base speed the current limits torque. Above it the voltage limits power, and T = P / ω.');

sheet('light-phys-08-battery-thevenin-sag.svg', 'Battery', 'Terminal voltage falls with current', [
  ...chart(84, 92, 330, 190, { xl: 'Current (A)', yl: 'Voltage (V)', xs: [0, 500], ys: [340, 420], series: [{ pts: [[0, 400], [500, 367.5]], color: BLUE, name: '' }], marks: [{ p: [400, 374], t: '374 V at 400 A', dy: 22 }] }).filter((s) => !s.includes('x1="428"')),
  `<rect x="430" y="98" width="34" height="18" fill="#fff"/>`,
  ring(490, 200, 20), label(490, 205, 'V_oc', INK, 'middle', 11), line(490, 180, 490, 130), line(490, 130, 530, 130), `<rect x="530" y="120" width="60" height="20" fill="#fff" stroke="${INK}" stroke-width="2"/>`, label(560, 112, 'R = 0.065 Ω', INK, 'middle', 12), line(590, 130, 650, 130), line(490, 220, 490, 262), line(490, 262, 650, 262), ring(652, 130, 3, INK, INK), ring(652, 262, 3, INK, INK), label(652, 200, 'V_term', INK, 'middle'), arrow(600, 146, 636, 146, RED, 'I', -20, 18),
], 'V_term = V_oc − I·R | Heat in the pack = I²·R');

const v = range(0, 50, 50);
const roll = 0.011 * 1550 * G;
const aero = (s: number) => 0.5 * 1.225 * 0.29 * 2.25 * s * s;
const cross = Math.sqrt(roll / (0.5 * 1.225 * 0.29 * 2.25));
sheet('light-phys-09-aero-rolling-power.svg', 'Road load', 'Power for air drag and rolling resistance', chart(84, 92, 470, 190, { xl: 'Speed (km/h)', yl: 'Power (kW)', xs: [0, 180], ys: [0, 60], series: [{ pts: v.map((s) => [s * 3.6, (aero(s) * s) / 1000]), color: RED, name: 'Air drag' }, { pts: v.map((s) => [s * 3.6, (roll * s) / 1000]), color: BLUE, name: 'Rolling', dash: '8 4' }], marks: [{ p: [cross * 3.6, (roll * cross) / 1000], t: `Equal at ${(cross * 3.6).toFixed(0)} km/h`, dy: -14 }] }), 'Matched baseline car: 1,550 kg, C_d 0.29, A 2.25 m², C_rr 0.011. Drag power grows with v³.');

const K = 0.0016;
sheet('light-phys-10-understeer-kus-sweep.svg', 'Handling', 'Steering needed on a 100 m radius', chart(84, 92, 440, 190, { xl: 'Lateral acceleration (m/s²)', yl: 'Road wheel angle (°)', xs: [0, 4], ys: [0.8, 2.4], series: [[K, BLUE, 'Understeer, K_us > 0'], [0, INK, 'Neutral, K_us = 0'], [-K, RED, 'Oversteer, K_us < 0']].map(([k, color, name], i) => ({ color: color as string, name: name as string, dash: ['', '4 4', '8 4'][i], pts: range(0, 4, 4).map((a): Pt => [a, ((2.7 / 100 + (k as number) * a) * 180) / Math.PI]) })) }), 'δ = L / R + K_us·a_y | K_us = m·b/(L·C_αf) − m·a/(L·C_αr). The model holds up to 0.4 g.');

const ideal = range(0, 1, 40).map((z): Pt => [(z * (f0 + shift(z))) / 1000, (z * (r0 - shift(z))) / 1000]);
sheet('light-phys-11-brake-ideal-icurve.svg', 'Braking', 'Ideal and fixed brake distribution, ICE-RWD', chart(84, 92, 440, 190, { xl: 'Front brake force (kN)', yl: 'Rear brake force (kN)', xs: [0, 10], ys: [0, 6], series: [{ pts: ideal, color: BLUE, name: 'Ideal split' }, { pts: [[0, 0], [10, (10 * 0.3) / 0.7]], color: RED, name: 'Fixed 70:30', dash: '8 4' }, { pts: range(0, 6, 6).map((y): Pt => [(0.6 * Wt) / 1000 - y, y]).filter((p) => p[0] >= 0), color: GREEN, name: 'Braking at 0.6 g', dash: '3 4' }] }), 'Below the ideal curve the front locks first and the car stays stable. Above it the rear locks first.');

sheet('light-phys-12-rk4-integration-steps.svg', 'Simulation', 'How one RK4 time step works', [
  `<path d="M 110 280 C 260 262 420 214 600 110" fill="none" stroke="${INK}" stroke-width="2.5"/>`,
  line(110, 300, 600, 300, SOFT), ...[110, 355, 600].map((x) => line(x, 104, x, 300, GRID, 1)),
  label(110, 318, 't', SOFT, 'middle'), label(355, 318, 't + dt/2', SOFT, 'middle'), label(600, 318, 't + dt', SOFT, 'middle'),
  arrow(110, 280, 200, 270, BLUE, 'k₁', 0, -10, 'middle'), arrow(310, 250, 400, 224, GREEN, 'k₂', 2, -10), arrow(310, 236, 400, 206, ORANGE, 'k₃', -4, -12, 'end'), arrow(560, 134, 640, 86, RED, 'k₄', -14, 0, 'end'),
  ring(110, 280, 5, INK, INK), ring(600, 110, 5, INK, INK), label(96, 268, 'yₙ', INK, 'end'), label(612, 128, 'yₙ₊₁'),
], 'yₙ₊₁ = yₙ + (dt/6)·(k₁ + 2k₂ + 2k₃ + k₄), with dt = 0.01 s. Each k is a slope at one point of the step.');

sheet('light-phys-13-iso8855-axes-guide.svg', 'Axes', 'Vehicle axes in ISO 8855', [
  line(80, 280, 400, 280), car(96, 280), ring(250, 210, 6, RED, '#fff', 2.5), arrow(244, 210, 74, 210, BLUE, '+X', 0, -10), arrow(250, 204, 250, 100, GREEN, '+Z', 10, 6), ring(250, 210, 13, ORANGE), label(270, 232, '+Y toward you', ORANGE, undefined, 12),
  ...[['+X', 'Forward', BLUE], ['+Y', 'Left', ORANGE], ['+Z', 'Up', GREEN], ['Yaw', 'Positive when turning left', INK], ['Pitch', 'Positive when the nose dips', INK], ['Roll', 'Positive when leaning right', INK]].flatMap(([a, b, c], i) => [label(450, 116 + i * 30, a, c), text(510, 116 + i * 30, b, { size: 13, fill: INK })]),
  label(240, 304, 'The car faces left, so you see its left side', SOFT, 'middle', 12),
], 'Right-hand rule: point the thumb along an axis, and the fingers curl in the positive direction.');
console.log(`${readdirSync(DIR).length} print sheets`);
