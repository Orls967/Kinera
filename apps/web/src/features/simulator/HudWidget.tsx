import { useEffect, useMemo, useState } from 'react';
import { assetUrl } from '../../assets/assets';

const FILES = {
  transfer: '4wd-transfer-selector',
  abs: 'abs-modulation-pulse',
  battery: 'battery-soc-thermal-pill',
  evPower: 'ev-regen-power-bar',
  loads: 'four-corner-load-bar',
  friction: 'friction-circle-mini',
  gear: 'gear-position-shift-gate',
  grade: 'grade-pitch-inclinometer',
  matched: 'matched-baseline-seal',
  pedals: 'pedal-throttle-brake-bars',
  splitMu: 'split-mu-left-right-gauge',
  steering: 'steering-wheel-angle-dial',
  split: 'torque-split-front-rear',
  understeer: 'understeer-gradient-meter',
} as const;

export interface HudValues {
  transfer: { mode: '2H' | '4H' | '4L' };
  abs: { state: 'active' | 'ready' | 'off' };
  battery: { soc: number; volts: number | null; amps: number };
  evPower: { kw: number; maxKw: number };
  loads: { n: [number, number, number, number]; max: number };
  friction: { x: number; y: number };
  gear: { gear: number };
  grade: { rad: number };
  matched: { on: boolean };
  pedals: { throttle: number; brake: number };
  splitMu: { left: number; right: number };
  steering: { rad: number };
  split: { front: number };
  understeer: { kus: number };
}
export type HudId = keyof HudValues;

const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const set = (el: Element | undefined, attrs: Record<string, string | number>) => {
  for (const [k, v] of Object.entries(attrs)) el?.setAttribute(k, String(v));
};
const say = (el: Element | undefined, text: string) => {
  if (el) el.textContent = text;
};
const surface = (mu: number) =>
  mu >= 0.75 ? 'DRY' : mu >= 0.5 ? 'WET' : mu >= 0.4 ? 'GRAVEL' : mu >= 0.25 ? 'SNOW' : 'ICE';

/** Writes live values into the parsed drawing. Element order follows the asset files. */
const PATCH: { [K in HudId]: (svg: Element, v: HudValues[K]) => string } = {
  transfer(svg, { mode }) {
    const rects = [...svg.querySelectorAll('rect')].slice(2);
    const texts = [...svg.querySelectorAll('text')];
    ['2H', '4H', '4L'].forEach((m, i) => {
      const on = m === mode;
      set(rects[i], {
        fill: on ? '#F59E0B' : '#0F172A',
        opacity: on ? 0.24 : 1,
        stroke: on ? '#F59E0B' : '#334155',
        'stroke-width': on ? 1.6 : 1,
      });
      set(texts[i + 1], { fill: on ? '#F59E0B' : '#94A3B8' });
    });
    say(texts[4], mode === '2H' ? 'REAR AXLE ONLY' : mode === '4H' ? 'HIGH RANGE · LOCKED' : 'LOW RANGE 2.48:1 · LOCKED');
    return `Transfer case in ${mode}`;
  },
  abs(svg, { state }) {
    const color = state === 'active' ? '#10B981' : state === 'ready' ? '#94A3B8' : '#EF4444';
    const texts = svg.querySelectorAll('text');
    set(svg.querySelectorAll('rect')[2], { fill: color, stroke: color });
    set(texts[1], { fill: color });
    say(texts[1], state.toUpperCase());
    svg.querySelector('path')?.setAttribute('stroke', state === 'active' ? '#06B6D4' : '#334155');
    say(texts[2], state === 'active' ? 'HOLDING 95% OF PEAK GRIP' : state === 'ready' ? 'GRIP NOT EXCEEDED' : 'LOCKED WHEELS CAN SLIDE');
    return `ABS ${state}`;
  },
  battery(svg, { soc, volts, amps }) {
    const color = soc <= 0.1 ? '#EF4444' : soc <= 0.25 ? '#F59E0B' : '#10B981';
    const texts = svg.querySelectorAll('text');
    set(svg.querySelectorAll('rect')[4], { width: 102 * clamp(soc), fill: color });
    say(texts[1], `${Math.round(soc * 100)}%`);
    say(texts[2], `${volts ? `${volts.toFixed(0)} V  ·  ` : ''}${amps.toFixed(0)} A`);
    return `Battery ${Math.round(soc * 100)} percent, ${amps.toFixed(0)} amperes`;
  },
  evPower(svg, { kw, maxKw }) {
    const rects = svg.querySelectorAll('rect');
    const texts = svg.querySelectorAll('text');
    const back = 76 * clamp(-kw / maxKw);
    set(rects[3], { x: 90 - back, width: back });
    set(rects[4], { x: 92, width: 114 * clamp(kw / maxKw) });
    say(texts[1], kw < 0 ? `${kw.toFixed(0)} kW REGEN` : 'REGEN');
    say(texts[2], kw >= 0 ? `${kw.toFixed(0)} kW DRIVE` : 'DRIVE');
    return `Battery power ${kw.toFixed(0)} kilowatts`;
  },
  loads(svg, { n, max }) {
    const rects = svg.querySelectorAll('rect');
    n.forEach((v, i) => set(rects[4 + i * 2], { width: 38 * clamp(v / max) }));
    const total = n.reduce((a, b) => a + b, 0) || 1;
    set(svg.querySelector('circle') ?? undefined, {
      cx: 100 + 22 * ((n[1] + n[3] - n[0] - n[2]) / total),
      cy: 67 - 35 * ((n[0] + n[1] - n[2] - n[3]) / total),
    });
    return `Wheel loads front left ${n[0].toFixed(0)}, front right ${n[1].toFixed(0)}, rear left ${n[2].toFixed(0)}, rear right ${n[3].toFixed(0)} newtons`;
  },
  friction(svg, { x, y }) {
    const size = Math.hypot(x, y);
    const k = 46 * Math.min(1, 1 / Math.max(size, 1));
    const px = 70 + x * k;
    const py = 76 - y * k;
    set(svg.querySelectorAll('line')[2], { x2: px, y2: py });
    set(svg.querySelectorAll('circle')[2], { cx: px, cy: py, fill: size >= 0.99 ? '#E11D48' : '#06B6D4' });
    say(svg.querySelectorAll('text')[1], `${Math.round(size * 100)}% OF GRIP`);
    return `Using ${Math.round(size * 100)} percent of grip`;
  },
  gear(svg, { gear }) {
    const spots: Record<number, [number, number]> = { 1: [38, 42], 2: [38, 106], 3: [70, 42], 4: [70, 106], 5: [102, 42], 6: [102, 106] };
    const [cx, cy] = spots[gear] ?? [70, 74];
    set(svg.querySelector('circle') ?? undefined, { cx, cy });
    const texts = [...svg.querySelectorAll('text')];
    for (const t of texts.slice(1)) set(t, { fill: t.textContent === String(gear) ? '#06B6D4' : '#CBD5E1' });
    const name = gear === 0 ? 'NEUTRAL' : gear < 0 ? 'REVERSE' : `GEAR ${gear}`;
    say(texts[0], `6MT · ${name}`);
    return `Gearbox: ${name.toLowerCase()}`;
  },
  grade(svg, { rad }) {
    const a = clamp(rad, -0.35, 0.35);
    const dy = 64 * Math.tan(a);
    set(svg.querySelector('line') ?? undefined, { y1: 67 + dy, y2: 67 - dy });
    set(svg.querySelector('g') ?? undefined, { transform: `translate(80,61) rotate(${(-a * 180) / Math.PI})` });
    const pct = Math.tan(rad) * 100;
    const label = `${pct > 0 ? '+' : ''}${pct.toFixed(0)}% GRADE (${((rad * 180) / Math.PI).toFixed(1)}°)`;
    say(svg.querySelectorAll('text')[1], label);
    return `Road grade ${pct.toFixed(0)} percent`;
  },
  matched(svg, { on }) {
    const color = on ? '#10B981' : '#64748B';
    const texts = svg.querySelectorAll('text');
    set(svg.querySelector('circle') ?? undefined, { fill: color, stroke: color });
    set(svg.querySelector('path') ?? undefined, { stroke: color });
    set(texts[0], { fill: color });
    say(texts[0], `MATCHED BASELINE ${on ? 'ON' : 'OFF'}`);
    if (!on) say(texts[1], 'Each car keeps its own mass');
    return `Matched baseline ${on ? 'on' : 'off'}`;
  },
  pedals(svg, { throttle, brake }) {
    const rects = svg.querySelectorAll('rect');
    const texts = svg.querySelectorAll('text');
    [throttle, brake].forEach((v, i) => set(rects[3 + i * 2], { y: 130 - 100 * clamp(v), height: 100 * clamp(v) }));
    say(texts[1], `${Math.round(throttle * 100)}%`);
    say(texts[2], `${Math.round(brake * 100)}%`);
    say(texts[0], 'THROTTLE · BRAKE');
    set(texts[0], { 'font-size': 7.5 });
    return `Throttle ${Math.round(throttle * 100)} percent, brake ${Math.round(brake * 100)} percent`;
  },
  splitMu(svg, { left, right }) {
    const texts = svg.querySelectorAll('text');
    say(texts[1], `LEFT ${surface(left)}`);
    say(texts[2], `μ=${left.toFixed(2)}`);
    say(texts[3], `RIGHT ${surface(right)}`);
    say(texts[4], `μ=${right.toFixed(2)}`);
    say(texts[5], left === right ? 'SAME GRIP ON BOTH SIDES' : 'GRIP DIFFERS SIDE TO SIDE');
    return `Friction left ${left.toFixed(2)}, right ${right.toFixed(2)}`;
  },
  steering(svg, { rad }) {
    const deg = (rad * 180) / Math.PI;
    // The wheel turns about 15 times as far as the tires.
    const turn = clamp(-deg * 15, -180, 180);
    const wheel = [...svg.querySelectorAll('line'), ...[...svg.querySelectorAll('rect')].slice(2)];
    // The drawing itself is turned by 12 degrees.
    wheel.forEach((el, i) => set(el, { transform: `rotate(${turn - 12 + (i === 2 ? 12 : 0)} 70 76)` }));
    say(svg.querySelectorAll('text')[1], `${deg.toFixed(1)}° AT TIRES`);
    return `Road wheel angle ${deg.toFixed(1)} degrees`;
  },
  split(svg, { front }) {
    const f = clamp(front);
    const rects = svg.querySelectorAll('rect');
    const texts = svg.querySelectorAll('text');
    set(rects[3], { width: 168 * f });
    set(rects[4], { x: 16 + 168 * f, width: 168 * (1 - f) });
    set(texts[1], { x: 16 + 84 * f, visibility: f < 0.2 ? 'hidden' : 'visible' });
    set(texts[2], { x: 16 + 168 * f + 84 * (1 - f), visibility: f > 0.8 ? 'hidden' : 'visible' });
    say(texts[1], `${Math.round(f * 100)}% F`);
    say(texts[2], `${Math.round((1 - f) * 100)}% R`);
    say(texts[3], 'SHARE OF AXLE TORQUE');
    return `Axle torque ${Math.round(f * 100)} percent front`;
  },
  understeer(svg, { kus }) {
    const x = 110 + clamp((kus * 1000) / 5, -1, 1) * 90;
    svg.querySelector('polygon')?.setAttribute('points', `${x},31 ${x - 6},22 ${x + 6},22`);
    say(svg.querySelectorAll('text')[0], `K_us ${(kus * 1000).toFixed(2)} mrad/(m/s²)`);
    return `Understeer gradient ${(kus * 1000).toFixed(2)} milliradians per meter per second squared`;
  },
};

const sources = new Map<string, Promise<string>>();
function loadSvg(path: string): Promise<string> {
  let pending = sources.get(path);
  if (!pending) {
    pending = fetch(assetUrl(path)).then((r) => (r.ok ? r.text() : Promise.reject(new Error(path))));
    pending.catch(() => sources.delete(path));
    sources.set(path, pending);
  }
  return pending;
}

/** One small instrument drawn from its asset file with the current simulator values. */
export function HudWidget<K extends HudId>({ id, value, height = 104 }: { id: K; value: HudValues[K]; height?: number }) {
  const path = `assets/ui/hud-widgets/hud-${FILES[id]}.svg`;
  const [source, setSource] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    loadSvg(path)
      .then((t) => live && setSource(t))
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [path]);

  const key = JSON.stringify(value);
  const drawn = useMemo(() => {
    if (!source) return null;
    const svg = new DOMParser().parseFromString(source, 'image/svg+xml').documentElement;
    const label = PATCH[id](svg, JSON.parse(key) as HudValues[K]);
    const [, , w, h] = (svg.getAttribute('viewBox') ?? '0 0 1 1').split(' ').map(Number);
    return { label, ratio: w / h, src: `data:image/svg+xml,${encodeURIComponent(svg.outerHTML)}` };
  }, [source, id, key]);

  if (!drawn) return <div style={{ height, width: height }} aria-hidden="true" />;
  return <img className="kin-hud" src={drawn.src} alt={drawn.label} title={drawn.label} style={{ height, width: height * drawn.ratio }} />;
}
