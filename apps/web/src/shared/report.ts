import { assetUrl } from '../assets/assets';

export type ReportTemplate =
  | 'braking-abs-audit'
  | 'campus-lab-cover'
  | 'component-spec-export'
  | 'head-to-head-comparison'
  | 'lateral-handling'
  | 'longitudinal-run'
  | 'powertrain-summary'
  | 'traction-circle-audit';

export interface ReportSeries {
  label: string;
  color: string;
  points: { x: number; y: number }[];
}

export interface ReportData {
  template: ReportTemplate;
  /** Name / value pairs for the left box; at most ten are drawn. */
  inputs: [string, string][];
  chart: { title: string; xLabel: string; series: ReportSeries[] } | null;
  /** Text for the right box when there is no chart. Without it the box is ruled for handwriting. */
  side?: { title: string; lines: string[] };
  results: [string, string][];
  notes: string[];
  footer: string;
}

const NS = 'http://www.w3.org/2000/svg';
const PRINT_COLORS = ['#0369A1', '#B45309', '#047857', '#7C3AED', '#BE123C', '#0F172A', '#64748B'];

function fit(text: string, chars: number): string {
  return text.length > chars ? `${text.slice(0, chars - 1).trimEnd()}…` : text;
}

function wrapText(text: string, chars: number): string[] {
  const out: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    if (line && line.length + 1 + word.length > chars) {
      out.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) out.push(line);
  return out;
}

const short = (v: number) =>
  Math.abs(v) >= 1000 ? v.toFixed(0) : Math.abs(v) >= 10 ? v.toFixed(1) : v.toFixed(2);

/** Fills one of the A4 report drawings. Returns SVG markup. */
export async function renderReport(data: ReportData): Promise<string> {
  const res = await fetch(assetUrl(`assets/ui/reports-ux/report-a4-${data.template}.svg`));
  if (!res.ok) throw new Error('The report layout is not available');
  const svg = new DOMParser().parseFromString(await res.text(), 'image/svg+xml').documentElement;

  const add = (tag: string, attrs: Record<string, string | number>, text?: string) => {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    if (text !== undefined) el.textContent = text;
    svg.appendChild(el);
  };
  const write = (x: number, y: number, text: string, extra: Record<string, string | number> = {}) =>
    add('text', { x, y, fill: '#0F172A', 'font-family': 'system-ui,sans-serif', 'font-size': 12, ...extra }, text);

  // The blank ruling and the sample curve make room for real content.
  svg.querySelectorAll('line').forEach((l) => l.remove());
  svg.querySelector('#chart')?.remove();

  data.inputs.slice(0, 10).forEach(([k, v], i) => {
    const y = 230 + i * 19;
    write(84, y, fit(k, 34), { fill: '#334155' });
    write(524, y, fit(v, 34), { 'text-anchor': 'end', 'font-weight': 600 });
  });

  const title = svg.querySelector('#chart-title');
  if (data.chart && data.chart.series.length > 0) {
    if (title) title.textContent = data.chart.title.toUpperCase();
    const pts = data.chart.series.flatMap((s) => s.points).filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
    const box = { x: 636, y: 224, w: 400, h: 148 };
    const x0 = Math.min(...pts.map((p) => p.x));
    const x1 = Math.max(...pts.map((p) => p.x));
    let y0 = Math.min(0, ...pts.map((p) => p.y));
    let y1 = Math.max(...pts.map((p) => p.y));
    if (y1 - y0 < 1e-9) [y0, y1] = [y0 - 1, y1 + 1];
    const px = (v: number) => box.x + ((v - x0) / (x1 - x0 || 1)) * box.w;
    const py = (v: number) => box.y + box.h - ((v - y0) / (y1 - y0)) * box.h;
    add('path', { d: `M${box.x} ${box.y}V${box.y + box.h}H${box.x + box.w}`, fill: 'none', stroke: '#475569' });
    const axis = { fill: '#475569', 'font-size': 10 };
    write(box.x - 6, box.y + 8, short(y1), { ...axis, 'text-anchor': 'end' });
    write(box.x - 6, box.y + box.h, short(y0), { ...axis, 'text-anchor': 'end' });
    write(box.x, box.y + box.h + 14, short(x0), axis);
    write(box.x + box.w, box.y + box.h + 14, short(x1), { ...axis, 'text-anchor': 'end' });
    write(box.x + box.w / 2, box.y + box.h + 14, data.chart.xLabel, { ...axis, 'text-anchor': 'middle' });
    data.chart.series.slice(0, 7).forEach((s, i) => {
      const step = Math.max(1, Math.floor(s.points.length / 200));
      const d = s.points
        .filter((p, k) => (k % step === 0 || k === s.points.length - 1) && Number.isFinite(p.y))
        .map((p) => `${px(p.x).toFixed(1)},${py(p.y).toFixed(1)}`)
        .join(' ');
      const color = PRINT_COLORS[i];
      add('polyline', { points: d, fill: 'none', stroke: color, 'stroke-width': 2, 'stroke-dasharray': i % 2 ? '6 4' : 'none' });
      const col = i % 4;
      const row = Math.floor(i / 4);
      const wide = data.chart!.series.length > 3 ? 112 : 150;
      add('rect', { x: 592 + col * wide, y: 399 + row * 13, width: 10, height: 3, fill: color });
      write(606 + col * wide, 404 + row * 13, fit(s.label, wide > 120 ? 24 : 16), { 'font-size': 10 });
    });
  } else if (data.side) {
    if (title) title.textContent = data.side.title.toUpperCase();
    data.side.lines
      .flatMap((l) => wrapText(l, 76))
      .slice(0, 12)
      .forEach((l, i) => write(592, 230 + i * 16, l, { fill: '#334155', 'font-size': 11 }));
  } else {
    if (title) title.textContent = 'NOTES';
    for (let i = 0; i < 7; i++) add('line', { x1: 592, x2: 1035, y1: 236 + i * 26, y2: 236 + i * 26, stroke: '#CBD5E1' });
  }

  data.results.slice(0, 12).forEach(([k, v], i) => {
    const x = 84 + (i % 3) * 322;
    const y = 506 + Math.floor(i / 3) * 21;
    write(x, y, fit(k, 26), { fill: '#334155' });
    write(x + 300, y, fit(v, 24), { 'text-anchor': 'end', 'font-weight': 700 });
  });
  const start = 506 + Math.ceil(Math.min(12, data.results.length) / 3) * 21 + 6;
  data.notes
    .flatMap((n) => wrapText(n, 165))
    .slice(0, Math.floor((664 - start) / 16) + 1)
    .forEach((n, i) => write(84, start + i * 16, n, { fill: '#334155', 'font-size': 11 }));
  write(1059, 728, data.footer, { 'text-anchor': 'end', fill: '#475569', 'font-size': 11 });

  return new XMLSerializer().serializeToString(svg);
}

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Printable document: the A4 page, then every value under the session header. */
export async function reportDocument(pages: string[], appendix: { rows: [string, string][]; config: string; mode: string } | null) {
  let extra = '';
  if (appendix) {
    const header = await fetch(assetUrl('assets/marketing/template-sim-report-header.svg')).then((r) => r.text());
    const filled = header
      .replace(/Vehicle Config : _+/, `Vehicle Config : ${escape(fit(appendix.config, 32))}`)
      .replace(/Surface \/ Mode : _+/, `Surface / Mode : ${escape(fit(appendix.mode, 32))}`);
    extra = `<section class="appendix">${filled}<table>${appendix.rows
      .map(([k, v]) => `<tr><th>${escape(k)}</th><td>${escape(v)}</td></tr>`)
      .join('')}</table></section>`;
  }
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>KINERA report</title><style>
@page{size:A4 landscape;margin:0}
body{margin:0;font-family:system-ui,sans-serif;color:#0f172a;background:#fff}
section{page-break-after:always}section:last-child{page-break-after:auto}
section>svg{display:block;width:100%;height:auto}
.appendix{padding:0}.appendix table{columns:2;margin:6mm 10mm;width:calc(100% - 20mm);border-collapse:collapse;font-size:11px}
th{text-align:left;font-weight:500;color:#334155;width:34%}td,th{padding:3px 8px;border-bottom:1px solid #cbd5e1}
</style></head><body>${pages.map((p) => `<section>${p}</section>`).join('')}${extra}</body></html>`;
}
