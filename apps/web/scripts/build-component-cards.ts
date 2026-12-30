/**
 * Draws the five card sets under public/assets/diagrams/component-* from the app's own data.
 * Run: npm run assets:cards
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { COMPONENT_KNOWLEDGE } from '../src/data/componentKnowledge';
import { COMPONENT_BY_ID } from '../src/data/components';
import { CONFIG_BY_ID } from '../src/data/configs';
import { EQUATIONS } from '../src/data/equations';

const OUT = 'public/assets/diagrams';
const LAYER_COLOR: Record<string, string> = {
  structure: '#3B82F6',
  drivetrain: '#F59E0B',
  suspension: '#10B981',
  braking: '#EF4444',
  wheels: '#CBD5E1',
};
const SANS = 'Inter,system-ui,sans-serif';
const MONO = "'JetBrains Mono',ui-monospace,monospace";

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Breaks on spaces; `width` and `size` are in SVG units. */
function wrap(text: string, width: number, size: number, mono = false): string[] {
  const max = Math.max(4, Math.floor(width / (size * (mono ? 0.62 : 0.545))));
  // Capitals are wider than lower case in the text face.
  const len = (t: string) => t.length + (mono ? 0 : 0.25 * t.replace(/[^A-Z_]/g, '').length);
  const lines: string[] = [];
  let line = '';
  // Long codes may also break after an underscore.
  for (const word of text.split(/\s+/).flatMap((w) => (len(w) > max * 0.9 ? w.split(/(?<=_)/) : [w]))) {
    const glue = line.endsWith('_') ? '' : ' ';
    if (line && len(line + glue + word) > max) {
      lines.push(line);
      line = word;
    } else line = line ? line + glue + word : word;
  }
  if (line) lines.push(line);
  return lines;
}

interface TextStyle {
  size: number;
  fill: string;
  bold?: boolean;
  mono?: boolean;
  anchor?: 'end' | 'middle';
}
const text = (x: number, y: number, s: string, o: TextStyle) =>
  `<text x="${x}" y="${y}" fill="${o.fill}" font-family="${o.mono ? MONO : SANS}" font-size="${o.size}"${o.bold ? ' font-weight="700"' : ''}${o.anchor ? ` text-anchor="${o.anchor}"` : ''}>${esc(s)}</text>`;
const lines = (x: number, y: number, ls: string[], lead: number, o: TextStyle) =>
  ls.map((l, i) => text(x, +(y + i * lead).toFixed(1), l, o)).join('\n  ');
const box = (x: number, y: number, w: number, h: number, fill: string, stroke: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}"/>`;

function card(w: number, h: number, label: string, accent: string, body: string[]) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">
  <rect x="0.75" y="0.75" width="${w - 1.5}" height="${h - 1.5}" rx="9" fill="#0B111C" stroke="#26354D" stroke-width="1.5"/>
  <rect x="9" y="0" width="${w - 18}" height="3.5" fill="${accent}"/>
  ${body.join('\n  ')}
</svg>
`;
}

const header = (w: number, name: string, id: string, kind: string, accent: string) => [
  text(14, 25, name, { size: 14, fill: '#F8FAFC', bold: true }),
  text(w - 14, 24, kind, { size: 9, fill: accent, bold: true, mono: true, anchor: 'end' }),
  text(14, 41, id, { size: 9, fill: '#94A3B8', mono: true }),
];

const fmea = new Map(
  readFileSync('scripts/component-fmea.txt', 'utf8')
    .split('\n')
    .filter((l) => l && !l.startsWith('#'))
    .map((l) => {
      const [id, ...cells] = l.split('|');
      return [id, cells] as const;
    }),
);

const configs = Object.values(CONFIG_BY_ID);
const chips = (y: number, active: string[], accent: string, w: number) => {
  const cw = (w - 28 - 6 * 5) / 7;
  return configs.map((c, i) => {
    const on = active.includes(c.id);
    const x = +(14 + i * (cw + 5)).toFixed(1);
    return `<rect x="${x}" y="${y}" width="${cw.toFixed(1)}" height="20" rx="4" fill="${on ? accent : '#0F172A'}" fill-opacity="${on ? 0.24 : 1}" stroke="${on ? accent : '#1E293B'}"/>${text(+(x + cw / 2).toFixed(1), y + 13.5, c.code.replace('EV-DUAL-AWD', 'EV-AWD'), { size: 8.5, fill: on ? '#F8FAFC' : '#64748B', bold: true, mono: true, anchor: 'middle' })}`;
  });
};

let count = 0;
for (const comp of Object.values(COMPONENT_BY_ID)) {
  const know = COMPONENT_KNOWLEDGE[comp.id];
  const cells = fmea.get(comp.id);
  if (!know || cells?.length !== 4) throw new Error(`Incomplete card data for ${comp.id}`);
  const slug = comp.id.replace(/\./g, '-');
  const accent = comp.id.startsWith('ev.') ? '#00E5FF' : (LAYER_COLOR[comp.layer] ?? '#F59E0B');
  const save = (set: string, prefix: string, svg: string) => {
    writeFileSync(`${OUT}/component-${set}/${prefix}-${slug}.svg`, svg);
    count++;
  };

  // Specification card
  {
    const W = 440;
    const body = header(W, comp.name, comp.id, comp.category.toUpperCase(), accent);
    let y = 52;
    for (const p of know.parameters) {
      const value = p.typicalRange;
      const kl = wrap(p.name, 170, 10);
      const vl = wrap(value, 215, 9.5, true);
      const h = Math.max(kl.length, vl.length) * 13 + 9;
      body.push(box(14, y, W - 28, h, '#0F172A', '#1E293B'));
      body.push(lines(23, y + 15, kl, 13, { size: 10, fill: '#CBD5E1' }));
      body.push(lines(W - 23, y + 15, vl, 13, { size: 9.5, fill: accent, bold: true, mono: true, anchor: 'end' }));
      y += h + 5;
    }
    const eqs = know.equationIds.map((id) => EQUATIONS[id]?.name).filter(Boolean);
    const el = wrap(eqs.length ? eqs.join(' · ') : 'No simulator equation uses this part directly', W - 130, 9.5);
    y += 11;
    body.push(text(14, y, 'EQUATIONS', { size: 8.5, fill: '#64748B', mono: true }));
    body.push(lines(96, y, el, 13, { size: 9.5, fill: '#E2E8F0' }));
    y += el.length * 13 + 8;
    body.push(text(14, y, 'FITTED TO', { size: 8.5, fill: '#64748B', mono: true }));
    y += 8;
    body.push(...chips(y, comp.vehicleConfigurations, accent, W));
    save('specs', 'spec', card(W, y + 34, `Specification: ${comp.name}`, accent, body));
  }

  // Failure modes
  {
    const W = 560;
    const cols = [
      ['FAILURE MODE', '#1F121A', '#E11D48', '#FB7185'],
      ['CAUSE', '#1C1911', '#F59E0B', '#FBBF24'],
      ['SYMPTOM', '#111C2D', '#38BDF8', '#38BDF8'],
      ['SAFEGUARD', '#0E201C', '#10B981', '#34D399'],
    ];
    const cw = (W - 28 - 3 * 7) / 4;
    const wrapped = cells.map((c) => wrap(c, cw - 16, 10));
    const h = Math.max(...wrapped.map((l) => l.length)) * 13.5 + 32;
    const body = header(W, comp.name, comp.id, 'FAILURE MODES', '#FB7185');
    cols.forEach(([title, fill, stroke, tint], i) => {
      const x = +(14 + i * (cw + 7)).toFixed(1);
      body.push(box(x, 52, +cw.toFixed(1), h, fill, stroke));
      body.push(text(x + 8, 67, title, { size: 8.5, fill: tint, bold: true, mono: true }));
      body.push(lines(x + 8, 84, wrapped[i], 13.5, { size: 10, fill: '#E2E8F0' }));
    });
    save('fmea', 'fmea', card(W, 52 + h + 14, `Failure modes: ${comp.name}`, '#E11D48', body));
  }

  // Ports and configurations
  {
    const W = 520;
    const ports = [
      ['TAKES IN', '#38BDF8', comp.inputs, know.systemRelationships.upstreamSummary],
      ['PASSES ON', '#10B981', comp.outputs, know.systemRelationships.downstreamSummary],
    ] as const;
    const cw = (W - 28 - 26) / 2;
    const content = ports.map(([title, tint, list, summary]) => ({
      title,
      tint,
      head: list.length ? list.flatMap((p) => wrap(`${p.quantity} [${p.unit}]`, cw - 20, 10.5)) : [],
      note: wrap(summary, cw - 20, 9),
    }));
    const h = Math.max(...content.map((c) => 26 + c.head.length * 14 + c.note.length * 12.5)) + 6;
    const body = header(W, comp.name, comp.id, `${comp.vehicleConfigurations.length} OF 7 CONFIGURATIONS`, accent);
    body.push(...chips(51, comp.vehicleConfigurations, accent, W));
    content.forEach((c, i) => {
      const x = 14 + i * (cw + 26);
      body.push(box(x, 82, cw, h, '#111827', '#1E3A5F'));
      body.push(text(x + 10, 98, c.title, { size: 9, fill: c.tint, bold: true, mono: true }));
      body.push(lines(x + 10, 114, c.head, 14, { size: 10.5, fill: '#F1F5F9', bold: true }));
      body.push(lines(x + 10, 114 + c.head.length * 14, c.note, 12.5, { size: 9, fill: '#94A3B8' }));
    });
    const mx = 14 + cw;
    const my = 82 + h / 2;
    body.push(`<path d="M ${mx + 3} ${my} H ${mx + 17}" stroke="${accent}" stroke-width="2"/><path d="M ${mx + 16} ${my - 4} l 7 4 l -7 4 z" fill="${accent}"/>`);
    save('ports', 'ports', card(W, 82 + h + 14, `Inputs, outputs and configurations: ${comp.name}`, accent, body));
  }

  // Model scope
  {
    const W = 480;
    const eqs = know.equationIds.map((id) => EQUATIONS[id]?.name).filter(Boolean);
    const inc = (eqs.length ? eqs : ['Shown in 3D and in the learning material; the simulator has no separate equation for it']).flatMap((e) =>
      wrap(`• ${e}`, 168, 9.5),
    );
    const lim = know.limitations.flatMap((l) => wrap(`• ${l}`, 232, 9.5));
    const h = Math.max(inc.length, lim.length) * 13 + 30;
    const body = [
      ...header(W, comp.name, comp.id, 'MODEL SCOPE', accent),
      box(14, 52, 190, h, '#06221B', '#10B981'),
      text(24, 68, 'USED BY THE MODEL', { size: 8.5, fill: '#10B981', bold: true, mono: true }),
      lines(24, 84, inc, 13, { size: 9.5, fill: '#CBD5E1' }),
      box(212, 52, 254, h, '#23170A', '#F59E0B'),
      text(222, 68, 'SIMPLIFIED OR LEFT OUT', { size: 8.5, fill: '#F59E0B', bold: true, mono: true }),
      lines(222, 84, lim, 13, { size: 9.5, fill: '#CBD5E1' }),
    ];
    save('limits', 'limit', card(W, 52 + h + 14, `Model scope: ${comp.name}`, accent, body));
  }

  // Working principle
  {
    const steps = know.workingPrincipleSteps;
    const W = 560;
    const cw = (W - 28 - (steps.length - 1) * 14) / steps.length;
    const wrapped = steps.map((s) => wrap(s, cw - 16, 9.5));
    const h = Math.max(...wrapped.map((l) => l.length)) * 13 + 36;
    const body = header(W, comp.name, comp.id, 'WORKING PRINCIPLE', accent);
    wrapped.forEach((l, i) => {
      const x = +(14 + i * (cw + 14)).toFixed(1);
      body.push(box(x, 52, +cw.toFixed(1), h, '#0F172A', '#26354D'));
      body.push(`<circle cx="${x + 16}" cy="67" r="8" fill="${accent}" fill-opacity="0.22"/>${text(x + 16, 70.2, String(i + 1), { size: 9, fill: accent, bold: true, mono: true, anchor: 'middle' })}`);
      body.push(lines(x + 8, 90, l, 13, { size: 9.5, fill: '#CBD5E1' }));
      if (i) body.push(`<path d="M ${x - 11} ${52 + h / 2 - 4} l 7 4 l -7 4 z" fill="${accent}"/>`);
    });
    save('principles', 'principle', card(W, 52 + h + 14, `Working principle: ${comp.name}`, accent, body));
  }
}
console.log(`${count} cards written`);
