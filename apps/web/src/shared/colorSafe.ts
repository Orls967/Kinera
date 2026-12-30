/** Okabe-Ito color and dash of each car, as in assets/ui/a11y/pattern-a11y-dash-legend.svg. */
export const SAFE_BY_CODE: Record<string, { color: string; dash?: string }> = {
  'ICE-FWD': { color: '#E69F00' },
  'ICE-RWD': { color: '#D55E00', dash: '6 3' },
  'ICE-AWD': { color: '#CC79A7', dash: '2 2' },
  'ICE-4WD': { color: '#F0E442', dash: '8 3 2 3' },
  'EV-FWD': { color: '#56B4E9' },
  'EV-RWD': { color: '#0072B2', dash: '6 3' },
  'EV-DUAL-AWD': { color: '#009E73', dash: '10 2 2 2' },
};
const ORDER = ['#E69F00', '#56B4E9', '#009E73', '#F0E442', '#CC79A7', '#D55E00', '#0072B2'];
const DASHES = [undefined, '6 3', '2 2', '8 3 2 3', '10 2 2 2', '4 2', '12 4'];

/** Color and dash for the nth line of a chart, or for a car when the label is its code. */
export function safeStyle(label: string, index: number): { color: string; dash?: string } {
  return SAFE_BY_CODE[label] ?? { color: ORDER[index % ORDER.length], dash: DASHES[index % DASHES.length] };
}
