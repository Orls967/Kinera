/** Draws the 12 printable lab sheets from lab-sheets.txt. Run: npm run assets:docs */
import { readFileSync, writeFileSync } from 'node:fs';
import { esc, lines, text, wrap } from './svg-card';

const [INK, SOFT, LINE, BLUE] = ['#0F172A', '#475569', '#94A3B8', '#1D4ED8'];
const [X, W] = [46, 702];

const sheets = readFileSync('scripts/lab-sheets.txt', 'utf8').split(/\n\s*\n/).filter((b) => !b.startsWith('#'));
for (const sheet of sheets) {
  const [head, ...rest] = sheet.trim().split('\n');
  const [file, title, tab, minutes] = head.split(' | ');
  const get = (key: string) => rest.filter((l) => l.startsWith(`${key}:`)).map((l) => l.slice(key.length + 2));
  const nr = file.slice(10, 12);
  const out: string[] = [];
  let y = 150;
  const heading = (s: string) => { out.push(text(X, y, s, { size: 14, fill: BLUE, bold: true })); y += 21; };
  const body = (s: string, x = X, size = 13) => { const ls = wrap(s, X + W - x, size); out.push(lines(x, y, ls, 19, { size, fill: INK })); y += ls.length * 19; };
  const rule = (at: number, x1 = X, x2 = X + W, color = LINE) => out.push(`<line x1="${x1}" x2="${x2}" y1="${at}" y2="${at}" stroke="${color}"/>`);

  heading('Goal'); body(get('goal')[0]); y += 13;
  heading('Setup'); body(`${tab}. ${get('set')[0]}`); y += 13;
  heading('Equations');
  out.push(`<rect x="${X}" y="${y - 15}" width="${W}" height="34" rx="5" fill="#F1F5F9"/>`, text(X + 14, y + 7, get('eq')[0].replace(/ {2,}/g, '\u2003\u2003'), { size: 13.5, fill: INK, bold: true }));
  y += 47;
  heading('Predict first'); body(get('predict')[0]);
  y += 14; rule(y); y += 28; rule(y); y += 30;

  heading('Measure');
  const cols = get('cols')[0].split(' | ');
  const rows = get('rows')[0].split(' | ');
  const first = Math.max(...rows.map((r) => r.length)) > 11 ? 168 : 118;
  const cw = (W - first) / (cols.length - 1);
  const at = (i: number) => (i ? X + first + (i - 1) * cw : X);
  const heads = cols.map((c, i) => wrap(c, (i ? cw : first) - 12, 11.5));
  const hh = Math.max(...heads.map((h) => h.length)) * 14 + 14;
  const top = y - 8;
  out.push(`<rect x="${X}" y="${top}" width="${W}" height="${hh}" fill="#E2E8F0"/>`);
  heads.forEach((h, i) => out.push(lines(at(i) + 7, top + 18, h, 14, { size: 11.5, fill: INK, bold: true })));
  const rh = 31;
  rows.forEach((r, i) => out.push(text(X + 7, top + hh + i * rh + 20, r, { size: 12.5, fill: INK })));
  const bottom = top + hh + rows.length * rh;
  for (let i = 0; i <= rows.length; i++) rule(top + hh + i * rh);
  rule(top);
  [...cols.map((_, i) => at(i)), X + W].forEach((x) => out.push(`<line x1="${x}" x2="${x}" y1="${top}" y2="${bottom}" stroke="${LINE}"/>`));
  y = bottom + 34;

  heading('Explain');
  const qs = get('q').map((q) => wrap(q, W - 24, 13));
  const room = (1064 - y - qs.reduce((n, q) => n + q.length * 19, 0)) / qs.length;
  if (room < 44) throw new Error(`${file}: only ${room.toFixed(0)} px per answer`);
  qs.forEach((q, i) => {
    out.push(text(X, y, `${i + 1}.`, { size: 13, fill: BLUE, bold: true }), lines(X + 24, y, q, 19, { size: 13, fill: INK }));
    const n = Math.min(3, Math.floor((room - 12) / 25));
    for (let k = 1; k <= n; k++) rule(y + (q.length - 1) * 19 + 5 + k * 25, X + 24, X + W, '#CBD5E1');
    y += q.length * 19 + room;
  });

  writeFileSync(
    `public/assets/education/lab-sheets/${file}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 794 1123" width="794" height="1123" role="img" aria-label="${esc(`Lab ${nr}: ${title}`)}">
  <rect width="794" height="1123" fill="#FFFFFF"/>
  <rect width="794" height="6" fill="${BLUE}"/>
  ${text(X, 44, `KINERA LAB ${nr}`, { size: 12, fill: BLUE, bold: true, mono: true })}
  ${text(X + W, 44, `About ${minutes} minutes`, { size: 12, fill: SOFT, anchor: 'end' })}
  ${text(X, 76, title, { size: 25, fill: INK, bold: true })}
  ${text(X, 112, 'Name', { size: 12, fill: SOFT })}${text(X + 380, 112, 'Class', { size: 12, fill: SOFT })}${text(X + 545, 112, 'Date', { size: 12, fill: SOFT })}
  <path d="M ${X + 42} 114 H ${X + 360} M ${X + 418} 114 H ${X + 530} M ${X + 580} 114 H ${X + W}" stroke="${LINE}"/>
  ${out.join('\n  ')}
  <line x1="${X}" x2="${X + W}" y1="1078" y2="1078" stroke="${LINE}"/>
  ${text(X, 1100, 'Marks: prediction 20, measurements 40, explanation 40', { size: 11, fill: SOFT })}
  ${text(X + W, 1100, 'All values in SI units unless a column says otherwise', { size: 11, fill: SOFT, anchor: 'end' })}
</svg>
`,
  );
}
console.log(`${sheets.length} lab sheets`);
