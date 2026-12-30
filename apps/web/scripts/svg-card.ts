/** Small helpers shared by the scripts that draw SVG cards from app data. */
export const SANS = 'Inter,system-ui,sans-serif';
export const MONO = "'JetBrains Mono',ui-monospace,monospace";

export const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Breaks on spaces; `width` and `size` are in SVG units. */
export function wrap(text: string, width: number, size: number, mono = false): string[] {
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

export interface TextStyle {
  size: number;
  fill: string;
  bold?: boolean;
  mono?: boolean;
  anchor?: 'end' | 'middle';
}
export const text = (x: number, y: number, s: string, o: TextStyle) =>
  `<text x="${x}" y="${y}" fill="${o.fill}" font-family="${o.mono ? MONO : SANS}" font-size="${o.size}"${o.bold ? ' font-weight="700"' : ''}${o.anchor ? ` text-anchor="${o.anchor}"` : ''}>${esc(s)}</text>`;
export const lines = (x: number, y: number, ls: string[], lead: number, o: TextStyle) =>
  ls.map((l, i) => text(x, +(y + i * lead).toFixed(1), l, o)).join('\n  ');
export const box = (x: number, y: number, w: number, h: number, fill: string, stroke: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}"/>`;

export function card(w: number, h: number, label: string, accent: string, body: string[]) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">
  <rect x="0.75" y="0.75" width="${w - 1.5}" height="${h - 1.5}" rx="9" fill="#0B111C" stroke="#26354D" stroke-width="1.5"/>
  <rect x="9" y="0" width="${w - 18}" height="3.5" fill="${accent}"/>
  ${body.join('\n  ')}
</svg>
`;
}

/** Line plot scaled to a box, with its axis ranges written along the edges. */
export function plot(
  x: number,
  y: number,
  w: number,
  h: number,
  pts: [number, number][],
  color: string,
): string {
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const [x0, x1] = [Math.min(...xs), Math.max(...xs)];
  let [y0, y1] = [Math.min(...ys), Math.max(...ys)];
  if (y1 - y0 < 1e-9) [y0, y1] = [y0 - 1, y1 + 1];
  const px = (v: number) => (x + 6 + ((v - x0) / (x1 - x0 || 1)) * (w - 12)).toFixed(1);
  const py = (v: number) => (y + h - 6 - ((v - y0) / (y1 - y0)) * (h - 12)).toFixed(1);
  const zero = y0 < 0 && y1 > 0 ? `<line x1="${x}" x2="${x + w}" y1="${py(0)}" y2="${py(0)}" stroke="#334155" stroke-dasharray="3 3"/>` : '';
  return `${box(x, y, w, h, '#0F172A', '#1E293B')}${zero}<polyline points="${pts.map((p) => `${px(p[0])},${py(p[1])}`).join(' ')}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>`;
}

/** Short number for labels. */
export const num = (v: number) =>
  Math.abs(v) >= 1000 ? Math.round(v).toLocaleString('en-US') : `${+v.toFixed(Math.abs(v) >= 100 ? 0 : Math.abs(v) >= 10 ? 1 : 2)}`;
