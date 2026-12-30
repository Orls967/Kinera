/** Draws the Indonesian insight, module and lab cards from indonesian.txt. */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { ENGINEERING_INSIGHTS } from '../src/data/insights';
import { box, card, esc, lines, text, wrap } from './svg-card';

const OUT = 'public/assets/i18n/id';
const sections: Record<string, string[][]> = {};
let current = '';
for (const line of readFileSync('scripts/indonesian.txt', 'utf8').split('\n')) {
  if (!line.trim() || line.startsWith('#')) continue;
  if (line.startsWith('@')) sections[(current = line.slice(1).trim())] = [];
  else sections[current].push(line.split(' | ').map((s) => s.trim()));
}
const list = (s: string) => s.split(';').map((p) => p.trim());

const DOMAIN: Record<string, [string, string]> = {
  powertrain: ['PENGGERAK', '#F59E0B'],
  architecture: ['ARSITEKTUR', '#06B6D4'],
  dynamics: ['DINAMIKA', '#3B82F6'],
  ev: ['MOBIL LISTRIK', '#10B981'],
};

if (sections.topik.length !== ENGINEERING_INSIGHTS.length) throw new Error('Jumlah topik tidak cocok');
ENGINEERING_INSIGHTS.forEach((insight, i) => {
  const [title, summary, experiment] = sections.topik[i];
  const [label, accent] = DOMAIN[insight.id.split('.')[1]];
  const body = wrap(summary, 440, 13);
  const tryIt = wrap(experiment, 412, 12);
  const top = 72 + body.length * 18;
  const h = 26 + tryIt.length * 16;
  const slug = insight.id.replace('insight.', '').replace(/\./g, '-');
  writeFileSync(
    `${OUT}/insights/id-insight-${slug}.svg`,
    card(480, top + h + 16, `Ringkasan: ${title}`, accent, [
      text(20, 26, label, { size: 10, fill: accent, bold: true, mono: true }),
      text(20, 50, title, { size: 17, fill: '#F8FAFC', bold: true }),
      lines(20, 74, body, 18, { size: 13, fill: '#CBD5E1' }),
      box(20, top, 440, h, '#0F172A', '#1E293B'),
      text(34, top + 18, 'COBA SENDIRI', { size: 9.5, fill: accent, bold: true, mono: true }),
      lines(34, top + 35, tryIt, 16, { size: 12, fill: '#E2E8F0' }),
    ]),
  );
});

const numbered = (dir: string) => readdirSync(dir).filter((f) => /^id-(mod|lab)/.test(f)).sort();

numbered(OUT).forEach((file, i) => {
  const [title, summary, formula] = sections.modul[i];
  const body = wrap(summary, 500, 13.5);
  const facts = list(formula);
  const top = 74 + body.length * 19;
  writeFileSync(
    `${OUT}/${file}`,
    card(560, top + 24 + facts.length * 20 + 14, `Modul ${i + 1}: ${title}`, '#06B6D4', [
      text(24, 28, `MODUL ${String(i + 1).padStart(2, '0')}`, { size: 10.5, fill: '#06B6D4', bold: true, mono: true }),
      text(24, 53, title, { size: 18, fill: '#F8FAFC', bold: true }),
      lines(24, 78, body, 19, { size: 13.5, fill: '#CBD5E1' }),
      box(24, top, 512, 14 + facts.length * 20, '#0F172A', '#1E293B'),
      lines(38, top + 22, facts, 20, { size: 12.5, fill: '#E2E8F0', mono: true }),
    ]),
  );
});

const INK = '#0F172A';
numbered(`${OUT}/labs`).forEach((file, i) => {
  const [goal, steps, columns, rows, questions] = sections.lab[i];
  const out: string[] = [];
  let y = 172;
  const heading = (s: string) => {
    out.push(text(60, y, s, { size: 13, fill: '#0369A1', bold: true }));
    y += 24;
  };
  const paragraph = (s: string, x = 60) => {
    const ls = wrap(s, 734 - x, 14);
    out.push(lines(x, y, ls, 20, { size: 14, fill: INK }));
    y += ls.length * 20;
  };
  heading('TUJUAN');
  paragraph(goal);
  y += 18;
  heading('LANGKAH');
  list(steps).forEach((s, n) => {
    out.push(text(60, y, `${n + 1}.`, { size: 14, fill: INK, bold: true }));
    paragraph(s, 82);
    y += 4;
  });
  y += 16;
  heading('HASIL PENGAMATAN');
  y -= 8;
  const cols = list(columns);
  const data = list(rows);
  const cw = 674 / cols.length;
  out.push(`<rect x="60" y="${y}" width="674" height="32" fill="#E2E8F0"/>`);
  cols.forEach((c, n) => out.push(text(60 + n * cw + 10, y + 21, c, { size: 12, fill: INK, bold: true })));
  data.forEach((r, n) => out.push(text(70, y + 32 + n * 34 + 22, r, { size: 13, fill: INK })));
  const bottom = y + 32 + data.length * 34;
  for (let n = 0; n <= data.length + 1; n++) {
    const ly = n === 0 ? y : y + 32 + (n - 1) * 34;
    out.push(`<line x1="60" y1="${ly}" x2="734" y2="${ly}" stroke="#64748B"/>`);
  }
  for (let n = 0; n <= cols.length; n++)
    out.push(`<line x1="${60 + n * cw}" y1="${y}" x2="${60 + n * cw}" y2="${bottom}" stroke="#64748B"/>`);
  y = bottom + 36;
  heading('PERTANYAAN');
  list(questions).forEach((q, n) => {
    out.push(text(60, y, `${n + 1}.`, { size: 14, fill: INK, bold: true }));
    paragraph(q, 82);
    for (let k = 0; k < 3; k++) {
      y += 24;
      out.push(`<line x1="82" y1="${y}" x2="734" y2="${y}" stroke="#94A3B8" stroke-dasharray="2 3"/>`);
    }
    y += 32;
  });
  if (y > 1080) throw new Error(`${file}: isi melewati halaman (${y})`);
  const title = sections.modul[i][0];
  writeFileSync(
    `${OUT}/labs/${file}`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 794 1123" width="794" height="1123" role="img" aria-label="${esc(`Lembar praktikum ${i + 1}: ${title}`)}">
  <rect width="794" height="1123" fill="#FFFFFF"/>
  <rect x="36" y="36" width="722" height="1051" fill="none" stroke="${INK}" stroke-width="1.5"/>
  <rect x="36" y="36" width="722" height="84" fill="${INK}"/>
  ${text(60, 66, `KINERA · LEMBAR PRAKTIKUM ${String(i + 1).padStart(2, '0')}`, { size: 12, fill: '#38BDF8', bold: true, mono: true })}
  ${text(60, 97, title, { size: 21, fill: '#FFFFFF', bold: true })}
  ${text(60, 145, 'Nama: ______________________    Kelas: ____________    Tanggal: ____________', { size: 13, fill: INK })}
  ${out.join('\n  ')}
</svg>
`,
  );
});

for (const id of ['ev-fwd', 'ev-rwd']) {
  const path = `${OUT}/id-cfg-${id}.svg`;
  writeFileSync(path, readFileSync(path, 'utf8').replace('9,0:1', '8,65:1'));
}
