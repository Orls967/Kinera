import { esc, num, SANS, text, wrap } from './svg-card';

export type Pt = [number, number];
export const range = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);

export interface Theme { ink: string; soft: string; grid: string; plot: string }
export const DARK: Theme = { ink: '#E2E8F0', soft: '#94A3B8', grid: '#1E293B', plot: '#0F172A' };
export const LIGHT: Theme = { ink: '#0F172A', soft: '#475569', grid: '#E2E8F0', plot: '#FFFFFF' };

export interface Series { pts: Pt[]; color: string; name?: string; dash?: string; dots?: boolean }
export interface Axes {
  xl: string;
  yl: string;
  xt: number[];
  yt: number[];
  series: Series[];
  size?: number;
  /** Text at a point of the chart. */
  marks?: { at: Pt; t: string; dx?: number; dy?: number; anchor?: 'end' | 'middle' }[];
  xLabels?: string[];
}

/** Line chart with a legend row on top, ticks and axis titles. The ticks set the range. */
export function axes(x: number, y: number, w: number, h: number, th: Theme, o: Axes): string[] {
  const s = o.size ?? 11;
  const [x0, x1, y0, y1] = [o.xt[0], o.xt[o.xt.length - 1], o.yt[0], o.yt[o.yt.length - 1]];
  const px = (v: number) => +(x + ((v - x0) / (x1 - x0)) * w).toFixed(1);
  const py = (v: number) => +(y + h - ((v - y0) / (y1 - y0)) * h).toFixed(1);
  let lx = x;
  const wide = Math.max(...o.yt.map((v) => num(v).length)) * s * 0.62;
  return [
    ...o.series.filter((q) => q.name).map((q) => {
      const at = lx;
      lx += 30 + q.name!.length * s * 0.58 + 18;
      return `<line x1="${at}" x2="${at + 22}" y1="${y - s * 1.5}" y2="${y - s * 1.5}" stroke="${q.color}" stroke-width="3"${q.dash ? ` stroke-dasharray="${q.dash}"` : ''}/>${text(at + 28, y - s * 1.15, q.name!, { size: s, fill: th.ink })}`;
    }),
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${th.plot}" stroke="${th.grid}"/>`,
    ...o.xt.map((v, i) => `<line x1="${px(v)}" x2="${px(v)}" y1="${y}" y2="${y + h}" stroke="${th.grid}"/>${text(px(v), y + h + s * 1.35, o.xLabels?.[i] ?? num(v), { size: s * 0.92, fill: th.soft, mono: true, anchor: 'middle' })}`),
    ...o.yt.map((v) => `<line x1="${x}" x2="${x + w}" y1="${py(v)}" y2="${py(v)}" stroke="${th.grid}"/>${text(x - 6, py(v) + s * 0.34, num(v), { size: s * 0.92, fill: th.soft, mono: true, anchor: 'end' })}`),
    ...o.series.map((q) => `<polyline points="${q.pts.map((p) => `${px(p[0])},${py(Math.max(y0, Math.min(y1, p[1])))}`).join(' ')}" fill="none" stroke="${q.color}" stroke-width="${(s / 4.6).toFixed(1)}" stroke-linejoin="round"${q.dash ? ` stroke-dasharray="${q.dash}"` : ''}/>`),
    ...o.series.filter((q) => q.dots).flatMap((q) => q.pts.map((p) => `<circle cx="${px(p[0])}" cy="${py(p[1])}" r="${s / 3}" fill="${q.color}"/>`)),
    ...(o.marks ?? []).map((m) => text(px(m.at[0]) + (m.dx ?? 0), py(m.at[1]) + (m.dy ?? 0), m.t, { size: s, fill: th.ink, bold: true, anchor: m.anchor })),
    text(x + w / 2, y + h + s * 3, o.xl, { size: s * 1.05, fill: th.ink, anchor: 'middle' }),
    `<text transform="translate(${(x - wide - s * 1.6).toFixed(1)} ${y + h / 2}) rotate(-90)" text-anchor="middle" fill="${th.ink}" font-family="${SANS}" font-size="${s * 1.05}">${esc(o.yl)}</text>`,
  ];
}

export interface Bar { name: string; value: number; label: string; color: string }
/** Horizontal bars with the value written behind each one. */
export function bars(x: number, y: number, w: number, row: number, th: Theme, list: Bar[], size: number, nameW: number): string[] {
  const max = Math.max(...list.map((b) => b.value));
  const full = w - nameW - size * 9;
  return list.flatMap((b, i) => {
    const at = y + i * row;
    const len = Math.max(2, (b.value / max) * full);
    return [
      text(x + nameW - 12, at + row * 0.5, b.name, { size, fill: th.ink, bold: true, anchor: 'end' }),
      `<rect x="${x + nameW}" y="${(at + row * 0.12).toFixed(1)}" width="${len.toFixed(1)}" height="${(row * 0.6).toFixed(1)}" rx="3" fill="${b.color}"/>`,
      text(+(x + nameW + len + 10).toFixed(1), at + row * 0.5, b.label, { size, fill: th.ink, mono: true }),
    ];
  });
}

export const para = (x: number, y: number, s: string, width: number, size: number, fill: string, lead = size * 1.4) =>
  wrap(s, width, size).map((l, i) => text(x, +(y + i * lead).toFixed(1), l, { size, fill })).join('\n  ');
