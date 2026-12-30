/**
 * Draws the Insights and Library cards and the exam files from the app's own content, so the
 * pictures always say the same as the pages. Run with `npm run assets:learning`.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { COMPONENT_BY_ID } from '../src/data/components';
import { DYNAMICS_MODEL_INFO } from '../src/data/componentKnowledge';
import { VEHICLE_CONFIGURATIONS } from '../src/data/configs';
import { EQUATIONS } from '../src/data/equations';
import { ENGINEERING_INSIGHTS } from '../src/data/insights';
import { TECHNICAL_LIBRARY_MODULES } from '../src/data/library';
import { REFERENCES } from '../src/data/references';
import { box, card, esc, lines, MONO, SANS, text, wrap } from './svg-card';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, '../public/assets');
const [CYAN, AMBER, GREEN, RED, VIOLET, WHITE, SOFT, DIM] = ['#22D3EE', '#F59E0B', '#34D399', '#FB7185', '#A78BFA', '#F8FAFC', '#CBD5E1', '#8FA0B8'];
const W = 480;
const pad = (n: number) => String(n).padStart(2, '0');
const save = (path: string, body: string) => writeFileSync(join(OUT, path), body);
const files = (dir: string) => readdirSync(join(OUT, dir)).filter((f) => f.endsWith('.svg')).sort();
const rows = (file: string) =>
  readFileSync(join(HERE, file), 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));

const GREEK: Record<string, string> = {
  omega: 'ω', alpha: 'α', beta: 'β', eta: 'η', mu: 'μ', delta: 'δ', Delta: 'Δ', rho: 'ρ', theta: 'θ', lambda: 'λ', pi: 'π', gamma: 'γ', psi: 'ψ', phi: 'φ',
};
/** Plain text for a short LaTeX symbol such as `T_{\\mathrm{cap},i}`. */
const plain = (latex: string) =>
  latex
    .replace(/\\(mathrm|text|operatorname)\{([^}]*)\}/g, '$2')
    .replace(/\\([A-Za-z]+)/g, (_, n: string) => GREEK[n] ?? n)
    .replace(/Δ (?=\w)/g, 'Δ')
    .replace(/_\{([^}]*)\}/g, '_$1')
    .replace(/[{}\\]/g, '')
    .trim();
/** Symbols typed in ASCII inside sentences. */
const pretty = (s: string) =>
  s
    .replace(/`/g, '')
    .replace(/\b(omega|alpha|beta|eta|mu|rho|theta)\b(?!-)/g, (m) => GREEK[m])
    .replace(/\b(omega|alpha|eta|mu)_/g, (_, m: string) => `${GREEK[m]}_`)
    .replace(/\bDelta (?=[A-Z])/g, 'Δ')
    .replace(/\bdelta\b(?= |\.|,|=)/g, 'δ')
    .replace(/ ?\* ?/g, '·')
    .replace(/\^2/g, '²')
    .replace(/<=/g, '≤')
    .replace(/<->/g, '↔')
    .replace(/->/g, '→');

/** Stacks blocks down a card and returns the finished SVG. */
class Flow {
  y = 24;
  parts: string[] = [];
  constructor(readonly accent: string, readonly w = W) {}
  head(label: string, title: string) {
    this.parts.push(text(18, this.y + 2, label.toUpperCase(), { size: 10, fill: this.accent, bold: true, mono: true }));
    const t = wrap(title, this.w - 36, 17);
    this.parts.push(lines(18, this.y + 26, t, 21, { size: 17, fill: WHITE, bold: true }));
    this.y += 26 + t.length * 21;
    return this;
  }
  para(body: string, color = SOFT, size = 12.5) {
    const l = wrap(pretty(body), this.w - 36, size);
    this.parts.push(lines(18, this.y + 4, l, size * 1.42, { size, fill: color }));
    this.y += l.length * size * 1.42 + 6;
    return this;
  }
  block(label: string, items: string[], stroke: string, o: { bullet?: string; mono?: boolean; size?: number } = {}) {
    const size = o.size ?? 12.5;
    const lead = size * 1.42;
    const body: string[] = [];
    let y = this.y + 34;
    items.forEach((it, i) => {
      const mark = o.bullet === '1' ? `${i + 1}.` : (o.bullet ?? '');
      if (mark) body.push(text(30, y, mark, { size, fill: stroke, bold: true }));
      const x = mark ? 47 : 30;
      const l = wrap(pretty(it), this.w - x - 30, size, o.mono);
      body.push(lines(x, y, l, lead, { size, fill: o.mono ? WHITE : SOFT, mono: o.mono }));
      y += l.length * lead + 4;
    });
    const h = y - this.y - lead + 12;
    this.parts.push(box(18, this.y, this.w - 36, h, '#0F172A', stroke), text(30, this.y + 16, label.toUpperCase(), { size: 9.5, fill: stroke, bold: true, mono: true }), ...body);
    this.y += h + 10;
    return this;
  }
  end(label: string) {
    return card(this.w, Math.round(this.y + 6), label, this.accent, this.parts);
  }
}

/* ---------- Insights ---------- */
const GROUP_COLOR: Record<string, string> = {
  'powertrain-fundamentals': AMBER, 'vehicle-architecture': VIOLET, 'vehicle-dynamics': CYAN, 'ev-engineering': GREEN,
};
const insightTitle = (id: string) => ENGINEERING_INSIGHTS.find((t) => t.id === id)?.title ?? id;
const named = (s: string) =>
  s.replace(/`([^`]+)`/g, (_, id: string) => {
    if (COMPONENT_BY_ID[id]) return COMPONENT_BY_ID[id].name;
    if (EQUATIONS[id]) return EQUATIONS[id].name;
    const wild = Object.values(COMPONENT_BY_ID).filter((c) => id.endsWith('*') && c.id.startsWith(id.slice(0, -1)));
    return wild.length ? wild[0].name.replace(/^(Front|Rear) /, '') : id;
  });

ENGINEERING_INSIGHTS.forEach((t, i) => {
  const slug = t.id.replace('insight.', '').replace(/\./g, '-');
  const color = GROUP_COLOR[t.group];
  const nr = `Topic ${i + 1} of 37`;
  save(
    `diagrams/insights-limits/valid-${slug}.svg`,
    new Flow(AMBER).head(`Where the model stops · ${nr}`, t.title).block('Keep in mind', (t.assumptionsAndLimitations ?? []).map(named), AMBER, { bullet: '!' }).end(`Model limits: ${t.title}`),
  );
  const prac = new Flow(color).head(`In practice · ${nr}`, t.title);
  if (t.practicalApplication) prac.block('Where it is used', [named(t.practicalApplication)], color);
  if (t.systemRelationships) prac.block('What it connects to', [named(t.systemRelationships)], '#64748B');
  save(`diagrams/insights-practical/prac-${slug}.svg`, prac.end(`In practice: ${t.title}`));
  save(
    `diagrams/insights-prereqs/prereq-${slug}.svg`,
    new Flow(color)
      .head(`Learning path · ${nr}`, t.title)
      .block('Know this first', t.prerequisites.length ? t.prerequisites.map(insightTitle) : ['Nothing. You can start here.'], '#64748B', { bullet: '←' })
      .block('After this topic you can', t.learningObjectives, color, { bullet: '✓' })
      .end(`Learning path: ${t.title}`),
  );
  save(
    `diagrams/insights-challenges/chal-${slug}.svg`,
    new Flow(color).head(`Try it yourself · ${nr}`, t.title).block('Question', [t.workedExample.prompt], color, { size: 13.5 }).para('Work it out on paper, then open the answer below.', DIM, 11.5).end(`Question: ${t.title}`),
  );
});

// The worked cards hold their own numbers and a common mistake. The old drawings broke words in half.
const FIX: [RegExp, string][] = [
  [/2,210 N/, '2,165 N'],
  [/Worked Proof/, 'Worked Check'],
  [/η_Otto = 56\.1%/, 'η_Otto = 56.1% (γ = 1.35)'],
  [/Real BTE/, 'Real engine'],
  [/^Myth: /, ''],
  [/^Reality: /, ''],
];
const clean = (s: string) => FIX.reduce((v, [a, b]) => v.replace(a, b), s);
const store = join(HERE, 'insight-worked.json');
type Worked = { title: string; check: string[]; myth: string; fact: string };
const worked = JSON.parse(readFileSync(store, 'utf8')) as Record<string, Worked>;
for (const [file, w] of Object.entries(worked)) {
  save(
    `diagrams/insights-worked/${file}`,
    new Flow(AMBER).head('Quick check', w.title).block('By the numbers', w.check.map(clean), AMBER, { mono: true, size: 13 }).block('Common mistake', [clean(w.myth)], RED, { bullet: '×' }).block('What really happens', [clean(w.fact)], GREEN, { bullet: '✓' }).end(`Quick check: ${w.title}`),
  );
}

/* ---------- Equations ---------- */
const EQ_LIST = Object.values(EQUATIONS);
for (const row of rows('equation-notes.txt')) {
  const [id, formula, units, forms, remember] = row.split(' | ');
  const eq = EQUATIONS[`eq.${id}`];
  const slug = id.replace('.', '-');
  const nr = `Equation ${EQ_LIST.indexOf(eq) + 1} of 29`;
  save(
    `diagrams/eq-dimensions/dim-${slug}.svg`,
    new Flow(GREEN).head(`Unit check · ${nr}`, eq.name).block('Formula', [formula], CYAN, { mono: true, size: 13.5 }).block('Units on both sides', [units], GREEN, { mono: true, size: 12.5 }).end(`Unit check: ${eq.name}`),
  );
  save(
    `diagrams/eq-rearrangements/alg-${slug}.svg`,
    new Flow(VIOLET).head(`Solve for something else · ${nr}`, eq.name).block('Start from', [formula], CYAN, { mono: true, size: 13.5 }).block('Rearranged', forms.split(' ; '), VIOLET, { mono: true, size: 12.5 }).block('Remember', [remember], AMBER).end(`Rearranged: ${eq.name}`),
  );
}

/* ---------- References ---------- */
for (const ref of Object.values(REFERENCES)) {
  const key = ref.id.replace(/^ref\.(book|standard)\./, '').replace(/\./g, '-');
  const eqs = EQ_LIST.filter((e) => e.referenceId === ref.id).map((e) => e.name);
  const mods = TECHNICAL_LIBRARY_MODULES.filter((m) => m.referenceIds.includes(ref.id)).map((m) => `${m.number}. ${m.title}`);
  const f = new Flow(CYAN).head('Reference', ref.citation.split(/\. (?=ISBN|SAE Int|ISO, |John|Springer|McGraw|CRC)/)[0]).block('Used for', [ref.primaryDomain], CYAN);
  if (eqs.length) f.block('Equations', [eqs.join(' · ')], AMBER, { size: 11.5 });
  if (mods.length) f.block('Library modules', mods, '#64748B', { size: 11.5 });
  save(`diagrams/reference-maps/ref-map-${key}.svg`, f.end(`Reference: ${ref.id}`));
}

/* ---------- Library ---------- */
const TRADE: Record<number, [string, [string, string[], string[]][]]> = {
  1: ['Simple model or detailed simulation', [['Simple model', ['Answers in milliseconds', 'Every step can be checked by hand'], ['No flexing parts or tire heat']], ['Detailed simulation', ['Shows local stress and airflow'], ['Hours of computing', 'Needs data few people have']]]],
  2: ['Naturally aspirated or turbocharged', [['Naturally aspirated', ['Direct throttle response', 'Fewer parts and less heat'], ['Less torque at low speed']], ['Turbocharged', ['More torque from a small engine'], ['Boost builds with a delay', 'Needs more cooling and knock control']]]],
  3: ['Six gears or one', [['Six-speed manual', ['Keeps the engine near its best speed'], ['Torque stops during each shift', 'More parts and friction']], ['Single-speed EV', ['No shifts, smooth force', 'Compact and light'], ['Top speed set by motor speed']]]],
  4: ['Three kinds of differential', [['Open', ['Turns smoothly', 'Simple'], ['Weak on uneven grip']], ['Limited slip', ['Helps on uneven grip'], ['Some friction heat']], ['Locked', ['Uses all the grip'], ['Scrubs in tight turns', 'Driveline wind-up']]]],
  5: ['Four ways to drive the wheels', [['FWD', ['Compact and light'], ['Front unloads at launch']], ['RWD', ['Launch grip', 'Free steering'], ['Tunnel and extra loss']], ['AWD', ['Grip on snow'], ['Mass and loss']], ['4WD', ['Low range'], ['High and heavy']]]],
  6: ['Large or small battery', [['Large battery', ['Longer range', 'Less voltage sag'], ['More mass to move', 'Higher cost']], ['Small battery', ['Lighter and cheaper'], ['Shorter range', 'Works harder at the same power']]]],
  7: ['Permanent magnets or induction', [['PMSM', ['High torque for its size', 'High efficiency in town'], ['Needs rare-earth magnets', 'Drag when it only coasts']], ['Induction', ['No magnets', 'Almost no drag when off'], ['Rotor losses', 'Larger for the same torque']]]],
  8: ['Stable or agile', [['Understeer', ['Stable at any speed', 'Easy to predict'], ['Runs wide in fast turns']], ['Oversteer', ['Turns in quickly'], ['Unstable above the critical speed', 'Needs fast corrections']]]],
  9: ['Grip or low rolling resistance', [['Soft, grippy tire', ['Short stops', 'More cornering force'], ['Wears faster', 'Uses more energy']], ['Low-resistance tire', ['Less energy per km', 'Lasts longer'], ['Less grip on wet roads']]]],
  10: ['Where to put the brake force', [['Strong front bias', ['Rear stays stable'], ['Rear grip is left unused', 'Longer stops']], ['Near the ideal split', ['Shortest stops'], ['Rear can lock when load shifts', 'Needs ABS as a safeguard']]]],
};
const LAB: [string, string][] = [
  ['Engine speed and throttle', 'Power follows T·ω, so its peak lies above the torque peak.'],
  ['Engine speed from 800 to 7,500 RPM', 'Torque peaks at 4,400 RPM and drive stops above 6,800 RPM.'],
  ['The gear, at the same engine speed', 'Wheel force falls with each higher gear.'],
  ['The differential mode with ice on the left', 'Total torque rises from open to limited slip to locked.'],
  ['The Matched Baseline switch', 'Which differences stay when all cars have equal mass and drag.'],
  ['EV-RWD against EV-DUAL-AWD', 'Launch force and energy use per kilometer.'],
  ['Motor speed from 0 to 14,000 RPM', 'Torque is flat up to 4,621 RPM and then falls.'],
  ['Speed, steering angle and CG position', 'The yaw rate and the sign of the understeer gradient.'],
  ['Throttle and steering together', 'How close each tire comes to the edge of its circle.'],
  ['ABS and the front brake share', 'Wheel loads move forward and the friction limit is reached.'],
];
const TAB = { powertrain: 'Powertrain', dynamics: 'Dynamics', comparison: 'Comparison' } as const;

const byModule = (dir: string, nr: number) => files(dir).find((f) => new RegExp(`(m|-)${pad(nr)}-`).test(f))!;
const configsOf = (id: string) => COMPONENT_BY_ID[id]?.vehicleConfigurations ?? (DYNAMICS_MODEL_INFO[id] ? VEHICLE_CONFIGURATIONS.map((c) => c.id) : []);
const partName = (id: string) => COMPONENT_BY_ID[id]?.name ?? DYNAMICS_MODEL_INFO[id]?.name ?? id;

for (const m of TECHNICAL_LIBRARY_MODULES) {
  const label = (s: string) => `Module ${m.number} · ${s}`;

  // Fundamentals: the quantities of the module with symbol and unit.
  const seen = new Map<string, { s: string; n: string; u: string }>();
  for (const id of m.equationIds)
    for (const v of EQUATIONS[id]?.variables ?? []) {
      const s = plain(v.symbol);
      if (!seen.has(s)) seen.set(s, { s, n: v.meaning, u: v.unit });
    }
  const q = [...seen.values()].slice(0, 14);
  const fund = new Flow(CYAN).head(label('Symbols and units'), m.title);
  q.forEach((v, i) => {
    const x = 18 + (i % 2) * 225;
    const y = fund.y + Math.floor(i / 2) * 42;
    fund.parts.push(
      box(x, y, 219, 36, '#0F172A', '#26354D'),
      text(x + 10, y + 15, v.s, { size: 12, fill: CYAN, bold: true, mono: true }),
      text(x + 209, y + 15, v.u === '-' ? 'no unit' : v.u, { size: 10.5, fill: AMBER, mono: true, anchor: 'end' }),
      text(x + 10, y + 29, wrap(v.n.replace('mu*Fz*r', 'μ·F_z·r'), 205, 10)[0], { size: 10, fill: SOFT }),
    );
  });
  fund.y += Math.ceil(q.length / 2) * 42 + 4;
  save(`diagrams/library-fundamentals/${byModule('diagrams/library-fundamentals', m.number)}`, fund.end(`Symbols and units: ${m.title}`));

  // Mechanisms: how the parts of the module are built.
  const mech = new Flow(VIOLET).head(label('How it is built'), m.title);
  for (const s of m.mechanismsAndAnatomy ?? m.operatingPrinciples) {
    const [name, rest] = s.includes(': ') ? [s.slice(0, s.indexOf(': ')), s.slice(s.indexOf(': ') + 2)] : ['Principle', s];
    mech.block(name, [named(rest)], VIOLET, { size: 11.5 });
  }
  save(`diagrams/library-mechanisms/${byModule('diagrams/library-mechanisms', m.number)}`, mech.end(`How it is built: ${m.title}`));

  // Applications: which of the seven cars has each part.
  const app = new Flow(GREEN).head(label('Which cars use it'), m.title);
  const x0 = 230;
  const step = (W - 18 - x0) / 7;
  VEHICLE_CONFIGURATIONS.forEach((c, i) => {
    const [kind, ...rest] = c.code.split('-');
    app.parts.push(
      text(x0 + step * (i + 0.5), app.y + 8, kind, { size: 8.5, fill: DIM, mono: true, anchor: 'middle' }),
      text(x0 + step * (i + 0.5), app.y + 18, rest[rest.length - 1] === 'AWD' && kind === 'EV' ? 'DUAL' : rest.join(''), { size: 8.5, fill: SOFT, mono: true, bold: true, anchor: 'middle' }),
    );
  });
  app.y += 26;
  for (const id of m.componentIds) {
    const has = configsOf(id) as string[];
    app.parts.push(`<line x1="18" x2="${W - 18}" y1="${app.y}" y2="${app.y}" stroke="#1E293B"/>`, text(18, app.y + 15, wrap(partName(id), x0 - 26, 11)[0], { size: 11, fill: SOFT }));
    VEHICLE_CONFIGURATIONS.forEach((c, i) => {
      const on = has.includes(c.id);
      app.parts.push(`<circle cx="${(x0 + step * (i + 0.5)).toFixed(1)}" cy="${app.y + 11}" r="${on ? 5 : 2}" fill="${on ? GREEN : '#334155'}"/>`);
    });
    app.y += 22;
  }
  app.y += 6;
  save(`diagrams/library-applications/${byModule('diagrams/library-applications', m.number)}`, app.end(`Which cars use it: ${m.title}`));

  save(
    `diagrams/library-assumptions/${byModule('diagrams/library-assumptions', m.number)}`,
    new Flow(AMBER).head(label('What the model leaves out'), m.title).block('Assumptions', (m.assumptionsAndLimitations ?? []).map(named), AMBER, { bullet: '!' }).end(`Assumptions: ${m.title}`),
  );

  const ex = m.workedExamples![0];
  save(
    `diagrams/library-worked/${byModule('diagrams/library-worked', m.number)}`,
    new Flow(GREEN).head(label('Worked example'), ex.title).block('Given', [ex.given], CYAN).block('Steps', ex.steps, '#64748B', { bullet: '1' }).block('Result', [ex.result], GREEN, { size: 13 }).end(`Worked example: ${ex.title}`),
  );

  const sim = m.relatedSimulations[0];
  const place = sim.tab ? `${TAB[sim.tab]}${sim.subTab ? `, ${sim.subTab} tab` : ''}` : 'Anatomy';
  save(
    `diagrams/library-labs/${byModule('diagrams/library-labs', m.number)}`,
    new Flow(CYAN).head(label('Simulator lab'), sim.title).block('Open', [`${place} with ${VEHICLE_CONFIGURATIONS.find((c) => c.id === sim.configId)!.code}`], CYAN).block('Change', [LAB[m.number - 1][0]], AMBER).block('Watch', [LAB[m.number - 1][1]], GREEN).end(`Simulator lab: ${sim.title}`),
  );

  const [title, cols] = TRADE[m.number];
  const tr = new Flow(AMBER).head(label('Trade-off'), title);
  const cw = (W - 36 - (cols.length - 1) * 8) / cols.length;
  const size = cols.length > 2 ? 10.5 : 12;
  let bottom = 0;
  const inner: string[] = [];
  cols.forEach(([name, plus, minus], i) => {
    const x = 18 + i * (cw + 8);
    let y = tr.y + 20;
    inner.push(text(x + 10, y, name, { size: size + 1.5, fill: WHITE, bold: true }));
    y += 22;
    for (const [mark, color, list] of [['+', GREEN, plus], ['−', RED, minus]] as const)
      for (const it of list) {
        const l = wrap(it, cw - 32, size);
        inner.push(text(x + 10, y, mark, { size: size + 2, fill: color, bold: true }), lines(x + 23, y, l, size * 1.35, { size, fill: SOFT }));
        y += l.length * size * 1.35 + 5;
      }
    bottom = Math.max(bottom, y);
  });
  cols.forEach((_, i) => tr.parts.push(box(18 + i * (cw + 8), tr.y, cw, bottom - tr.y, '#0F172A', '#26354D')));
  tr.parts.push(...inner);
  tr.y = bottom + 8;
  save(`diagrams/library-tradeoffs/${byModule('diagrams/library-tradeoffs', m.number)}`, tr.end(`Trade-off: ${title}`));
}

/* ---------- Exams ---------- */
type Pt = [number, number];
const range = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const WOT_COL = readFileSync(join(OUT, 'datasets/ice-i4-2000cc-wot-torque-curve.csv'), 'utf8').split('\n')[0].split(',').findIndex((h) => /wot/i.test(h));
const WOT: Pt[] = readFileSync(join(OUT, 'datasets/ice-i4-2000cc-wot-torque-curve.csv'), 'utf8').trim().split('\n').slice(1).map((l) => l.split(',').map(Number) as unknown as Pt).map((r) => [r[0], r[WOT_COL]]);
const speedAt = (rpm: number, g: number) => ((rpm / (g * 3.94)) * 2 * Math.PI * 0.315 * 3.6) / 60;
const STIM: { title: string; x: string; y: string; series: Pt[][]; a: Pt; b: Pt }[] = [
  { title: 'Shaft power at 200 N·m', x: 'Shaft speed (RPM)', y: 'Power (kW)', series: [range(0, 4000, 8).map((r) => [r, (200 * r * Math.PI) / 30000])], a: [1500, 31.4], b: [3000, 62.8] },
  { title: 'Full-throttle engine torque', x: 'Engine speed (RPM)', y: 'Torque (N·m)', series: [WOT], a: [4400, 205], b: [6400, 176] },
  { title: 'Road speed in two gears', x: 'Engine speed (RPM)', y: 'Road speed (km/h)', series: [range(800, 6800, 6).map((r) => [r, speedAt(r, 3.62)]), range(800, 6800, 6).map((r) => [r, speedAt(r, 1.03)])], a: [5000, speedAt(5000, 3.62)], b: [5000, speedAt(5000, 1.03)] },
  { title: 'Two differentials on uneven grip', x: 'Grip torque of the weaker wheel (N·m)', y: 'Total axle torque (N·m)', series: [range(0, 400, 8).map((t) => [t, 3.5 * t + 40]), range(0, 400, 8).map((t) => [t, 2 * t])], a: [250, 915], b: [250, 500] },
  { title: 'Front axle load, ICE-FWD', x: 'Acceleration (m/s²)', y: 'Front axle load (N)', series: [range(0, 6, 6).map((a) => [a, 1380 * (9.80665 * 0.6 - a * 0.2)])], a: [1, 1380 * (9.80665 * 0.6 - 0.2)], b: [5, 1380 * (9.80665 * 0.6 - 1)] },
  { title: 'Battery voltage under load', x: 'Current (A)', y: 'Terminal voltage (V)', series: [range(0, 500, 5).map((i) => [i, 400 - 0.065 * i])], a: [100, 393.5], b: [400, 374] },
  { title: 'Torque limit of a motor', x: 'Motor speed (RPM)', y: 'Torque (N·m)', series: [range(0, 14000, 70).map((r) => [r, Math.min(310, 150000 / Math.max(1, (r * Math.PI) / 30))])], a: [2500, 310], b: [10000, 143.2] },
  { title: 'Air drag against speed', x: 'Speed (m/s)', y: 'Drag (N)', series: [range(0, 50, 25).map((v) => [v, 0.5 * 1.225 * 0.29 * 2.25 * v * v])], a: [20, 159.9], b: [40, 639.5] },
  { title: 'Grip left for cornering', x: 'Longitudinal force / grip limit', y: 'Lateral force / grip limit', series: [range(0, 1, 50).map((x) => [x, Math.sqrt(Math.max(0, 1 - x * x))])], a: [0.3, Math.sqrt(0.91)], b: [0.8, 0.6] },
  { title: 'Stopping distance', x: 'Speed at the start (km/h)', y: 'Distance (m)', series: [range(0, 120, 24).map((v) => [v, (v / 3.6) ** 2 / 16])], a: [50, (50 / 3.6) ** 2 / 16], b: [100, (100 / 3.6) ** 2 / 16] },
];
function stimulus(nr: number): string {
  const s = STIM[nr - 1];
  const [x, y, w, h] = [62, 66, 392, 186];
  const all = s.series.flat();
  const x1 = Math.max(...all.map((p) => p[0]));
  const x0 = Math.min(...all.map((p) => p[0]));
  const lo = Math.min(...all.map((p) => p[1]));
  const y1 = Math.max(...all.map((p) => p[1])) * (nr === 6 ? 1 : 1.05);
  const y0 = nr === 6 ? 360 : nr === 5 ? 4000 : Math.min(0, lo);
  const px = (v: number) => +(x + ((v - x0) / (x1 - x0)) * w).toFixed(1);
  const py = (v: number) => +(y + h - ((v - y0) / (y1 - y0)) * h).toFixed(1);
  const colors = [CYAN, VIOLET];
  const tick = (v: number) => (Math.abs(v) >= 1000 ? Math.round(v).toLocaleString('en-US') : `${+v.toFixed(Math.abs(v) < 10 ? 1 : 0)}`);
  const body = [
    text(18, 26, `MODULE ${nr} · EXAM CHART`, { size: 10, fill: CYAN, bold: true, mono: true }),
    text(18, 48, s.title, { size: 16, fill: WHITE, bold: true }),
    box(x, y, w, h, '#0F172A', '#1E293B'),
    ...[0.25, 0.5, 0.75].map((f) => `<line x1="${x}" x2="${x + w}" y1="${y + h * f}" y2="${y + h * f}" stroke="#1E293B"/>`),
    ...s.series.map((pts, i) => `<polyline points="${pts.map((p) => `${px(p[0])},${py(p[1])}`).join(' ')}" fill="none" stroke="${colors[i]}" stroke-width="2.5" stroke-linejoin="round"/>`),
    ...[0, 0.5, 1].map((f) => text(x - 7, y + h * (1 - f) + 4, tick(y0 + (y1 - y0) * f), { size: 9.5, fill: DIM, mono: true, anchor: 'end' })),
    text(x, y + h + 15, tick(x0), { size: 9.5, fill: DIM, mono: true }),
    text(x + w, y + h + 15, tick(x1), { size: 9.5, fill: DIM, mono: true, anchor: 'end' }),
    text(x + w / 2, y + h + 16, s.x, { size: 11, fill: SOFT, anchor: 'middle' }),
    `<text transform="translate(16 ${y + h / 2}) rotate(-90)" text-anchor="middle" fill="${SOFT}" font-family="${SANS}" font-size="11">${esc(s.y)}</text>`,
    ...(['a', 'b'] as const).flatMap((k) => {
      const [cx, cy] = [px(s[k][0]), py(s[k][1])];
      const up = cy > y + 26;
      return [
        `<circle cx="${cx}" cy="${cy}" r="6" fill="${k === 'a' ? AMBER : GREEN}" stroke="#0B111C" stroke-width="2"/>`,
        `<text x="${cx}" y="${up ? cy - 12 : cy + 22}" text-anchor="middle" fill="${WHITE}" font-family="${MONO}" font-size="14" font-weight="700">${k.toUpperCase()}</text>`,
      ];
    }),
  ];
  return card(W, 288, `Exam chart: ${s.title}`, CYAN, body);
}

/** Same shuffle on every run, so the files only change when the questions do. */
function shuffled<T>(items: T[], seed: number): T[] {
  let s = seed * 2654435761;
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9;
    const j = (s >>> 0) % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const bank = new Map<number, string[][]>();
let current = 0;
for (const row of rows('exam-bank.txt')) {
  if (row.startsWith('@')) bank.set((current = Number(row.slice(1))), []);
  else bank.get(current)!.push(row.split(' | ').map((s) => s.trim()));
}
const examFiles = readdirSync(join(OUT, 'education/quizzes-ext')).filter((f) => f.endsWith('.json')).sort();
for (const file of examFiles) {
  const nr = Number(/mod(\d\d)/.exec(file)![1]);
  const key = file.replace(/^exam-|\.json$/g, '');
  const stim = `education/quizzes-ext/exam-stim-${key}.svg`;
  const questions = bank.get(nr)!.map(([topic, eq, prompt, correct, w1, w2, w3, explanation], i) => {
    // Pin the position by question number so every letter is used about equally often.
    const wrong = shuffled([w1, w2, w3], nr * 100 + i);
    const correctIndex = shuffled([0, 1, 2, 3], nr * 7 + Math.floor(i / 4))[i % 4];
    const options = [...wrong.slice(0, correctIndex), correct, ...wrong.slice(correctIndex)];
    return { id: `Q-${pad(nr)}-${pad(i + 1)}`, module: key, topic, prompt, usesStimulus: i === 0, options, correctIndex, equationRef: `eq.${eq}`, explanation };
  });
  const mod = TECHNICAL_LIBRARY_MODULES[nr - 1];
  save(
    `education/quizzes-ext/${file}`,
    `${JSON.stringify({ examId: `exam.${key}`, moduleId: mod.id, title: `Module ${nr} exam: ${mod.title}`, passThresholdPct: 80, questionCount: questions.length, stimulusAsset: `assets/${stim}`, questions }, null, 1)}\n`,
  );
  save(stim, stimulus(nr));
}
console.log(`${ENGINEERING_INSIGHTS.length} topics, ${EQ_LIST.length} equations, ${examFiles.length} exams`);
