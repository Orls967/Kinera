import { playSound } from './sound';

const NOTES = 20;
const STEP_SEC = 0.13;

/** Plays a line as a row of short tones: higher values sound higher, and the peak gets its own tone. */
export function playCurve(points: { x: number; y: number }[], lo: number, hi: number) {
  const valid = points.filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
  if (valid.length < 2) return;
  const x0 = valid[0].x;
  const x1 = valid[valid.length - 1].x;
  let i = 0;
  const heights = Array.from({ length: NOTES }, (_, n) => {
    const x = x0 + ((x1 - x0) * n) / (NOTES - 1);
    while (i < valid.length - 2 && valid[i + 1].x < x) i++;
    const [a, b] = [valid[i], valid[i + 1]];
    const y = b.x === a.x ? b.y : a.y + ((b.y - a.y) * (x - a.x)) / (b.x - a.x);
    return Math.min(1, Math.max(0, (y - lo) / (hi - lo || 1)));
  });
  const peak = heights.indexOf(Math.max(...heights));
  heights.forEach((h, n) =>
    playSound(n === peak ? 'a11y-chart-sonify-peak' : 'a11y-chart-sonify-rise', {
      delay: n * STEP_SEC,
      gain: 0.5,
      rate: n === peak ? 1 : 0.5 * 4 ** h,
      seconds: 0.1,
    }),
  );
}
