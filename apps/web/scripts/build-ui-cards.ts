/** Draws the six accessibility boards from what the app really does. */
import { readFileSync, writeFileSync } from 'node:fs';
import { SAFE_BY_CODE } from '../src/shared/colorSafe';
import { box, card, lines, text, wrap } from './svg-card';

const OUT = 'public/assets/ui/a11y-boards';
const CYAN = '#06B6D4';
const W = 640;

const head = (title: string, note: string) => [
  text(28, 42, title, { size: 21, fill: '#F8FAFC', bold: true }),
  lines(28, 66, wrap(note, W - 56, 13), 18, { size: 13, fill: '#A8B3C5' }),
];
const save = (name: string, h: number, title: string, body: string[]) =>
  writeFileSync(`${OUT}/a11y-board-${name}.svg`, card(W, h, title, CYAN, body));

/** Rows with a key on the left and what it does on the right. */
function table(name: string, title: string, note: string, rows: [string, string][]) {
  save(name, 104 + rows.length * 42, title, [
    ...head(title, note),
    ...rows.flatMap(([key, what], i) => {
      const y = 88 + i * 42;
      return [
        box(28, y, 176, 32, '#0F172A', '#26354D'),
        text(116, y + 21, key, { size: 12.5, fill: '#67E8F9', bold: true, mono: true, anchor: 'middle' }),
        text(222, y + 21, what, { size: 13.5, fill: '#E2E8F0' }),
      ];
    }),
  ]);
}

table('aria-screenreader-flow', 'Order for keyboards and screen readers', 'Tab moves through every page in this order.', [
  ['1  Skip link', 'Jumps past the menu to the page'],
  ['2  Menu', 'Six sections, the open one is marked'],
  ['3  Tools', 'Car, units, language, sound and help'],
  ['4  Page', 'Controls, results and pictures'],
  ['Notices', 'Read when you pause: saved, loaded, offline'],
  ['Errors', 'Read at once, with what to do next'],
]);
table('keyboard-shortcuts', 'Standard keys', 'These work everywhere, also when the letter shortcuts are off.', [
  ['Tab', 'Go to the next control'],
  ['Shift + Tab', 'Go to the previous control'],
  ['Enter or Space', 'Press the button in focus'],
  ['Arrow keys', 'Move a slider or change a picture'],
  ['Esc', 'Close the open window'],
  ['?', 'Open this help'],
]);
table('touch-trackpad-guide', 'Touch and trackpad', 'In the 3D view.', [
  ['Tap', 'Select a part'],
  ['One finger', 'Turn the car'],
  ['Two fingers', 'Move the view'],
  ['Pinch', 'Zoom in or out'],
  ['Trackpad scroll', 'Zoom in or out'],
]);
table('reduced-motion-modes', 'Less movement', 'Follows the reduced motion setting of your device.', [
  ['Camera', 'Jumps to the new view without a flight'],
  ['Drawings', 'Flow lines and animated pictures stand still'],
  ['Buttons', 'No fades or slides'],
  ['Turntable', 'Stands still until you turn it on'],
]);

const css = readFileSync('src/index.css', 'utf8');
const token = (name: string) => new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, 'i').exec(css)![1];
const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const PAIRS: [string, string, string][] = [
  ['Main text', token('text-primary'), token('bg-panel-solid')],
  ['Second text', token('text-secondary'), token('bg-panel-solid')],
  ['Notes', token('text-muted'), token('bg-panel-solid')],
  ['Links and values', token('accent-cyan'), token('bg-panel-solid')],
  ['Warnings', token('accent-amber'), token('bg-panel-solid')],
  ['Print sheets', '#0F172A', '#FFFFFF'],
];
save('contrast-audit-aaa', 104 + PAIRS.length * 42, 'Text contrast', [
  ...head('Text contrast', 'Measured from the app colors. WCAG AA needs 4.5 and AAA needs 7.'),
  ...PAIRS.flatMap(([name, fg, bg], i) => {
    const y = 88 + i * 42;
    const r = ratio(fg, bg);
    if (r < 4.5) throw new Error(`${name} has a contrast of only ${r.toFixed(2)}`);
    return [
      box(28, y, 236, 32, bg, '#26354D'),
      text(44, y + 21, `${name} Aa 123`, { size: 14, fill: fg, bold: true }),
      text(290, y + 21, `${fg.toUpperCase()} on ${bg.toUpperCase()}`, { size: 12, fill: '#A8B3C5', mono: true }),
      text(530, y + 21, `${r.toFixed(1)} : 1`, { size: 14, fill: '#F8FAFC', bold: true, anchor: 'end' }),
      text(612, y + 21, r >= 7 ? 'AAA' : 'AA', { size: 14, fill: '#34D399', bold: true, anchor: 'end' }),
    ];
  }),
]);

const codes = Object.entries(SAFE_BY_CODE);
save('okabe-ito-legend', 104 + Math.ceil(codes.length / 2) * 42, 'Color-blind safe charts', [
  ...head('Color-blind safe charts', 'Okabe-Ito colors, and a different dash for each car. Turn it on under Settings.'),
  ...codes.flatMap(([code, s], i) => {
    const x = 28 + (i % 2) * 296;
    const y = 88 + Math.floor(i / 2) * 42;
    return [
      box(x, y, 284, 32, '#0F172A', '#26354D'),
      `<line x1="${x + 14}" y1="${y + 16}" x2="${x + 104}" y2="${y + 16}" stroke="${s.color}" stroke-width="3.5"${s.dash ? ` stroke-dasharray="${s.dash}"` : ''}/>`,
      text(x + 120, y + 21, code, { size: 13, fill: '#E2E8F0', bold: true, mono: true }),
    ];
  }),
]);
