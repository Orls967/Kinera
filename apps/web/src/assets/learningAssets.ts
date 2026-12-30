import { listAssets } from './assets';
import { ENGINEERING_INSIGHTS } from '../data/insights';
import { EQUATIONS } from '../data/equations';
import type { InsightDomain } from '../types/kinera';

const pad = (n: number) => String(n).padStart(2, '0');
const ALL_EQUATIONS = Object.keys(EQUATIONS);

/** Numbered files such as `ins-07-gear-ratios.svg` or `cover-mod-07-ev-motors.svg`. */
const numbered = (files: string[], nr: number) => files.filter((f) => new RegExp(`(^|-)m?(mod)?${pad(nr)}-`).test(f.slice(f.lastIndexOf('/') + 1)));

const ANIMATED = listAssets('assets/diagrams/animated');
/** Animated drawing number → position of the insight topic that it explains. */
const ANIMATED_TOPIC: Record<number, number> = {
  1: 5, 2: 5, 3: 8, 4: 8, 5: 9, 6: 9, 7: 14, 8: 32, 9: 33, 10: 34, 11: 36, 12: 30, 13: 24, 14: 27, 15: 29, 16: 28, 17: 18, 18: 20, 19: 37, 20: 31,
};
/** Animated drawing number → Library module. */
const ANIMATED_MODULE: Record<number, number> = {
  1: 2, 2: 2, 3: 3, 4: 3, 5: 4, 6: 4, 7: 5, 8: 7, 9: 7, 10: 7, 11: 6, 12: 6, 13: 8, 14: 8, 15: 9, 16: 10, 17: 5, 18: 1, 19: 6, 20: 2,
};
const animatedFor = (map: Record<number, number>, nr: number) =>
  Object.keys(map).filter((k) => map[Number(k)] === nr).flatMap((k) => numbered(ANIMATED, Number(k)));

export function insightAssets(topicId: string) {
  const nr = ENGINEERING_INSIGHTS.findIndex((t) => t.id === topicId) + 1;
  const slug = topicId.replace(/^insight\./, '').replace(/\./g, '-');
  return {
    hero: numbered(listAssets('assets/diagrams/insights'), nr)[0],
    check: numbered(listAssets('assets/diagrams/insights-worked'), nr)[0],
    animated: animatedFor(ANIMATED_TOPIC, nr),
    cards: [
      { path: `assets/diagrams/insights-prereqs/prereq-${slug}.svg`, title: 'Learning path' },
      { path: `assets/diagrams/insights-challenges/chal-${slug}.svg`, title: 'Question' },
      { path: `assets/diagrams/insights-practical/prac-${slug}.svg`, title: 'In practice' },
      { path: `assets/diagrams/insights-limits/valid-${slug}.svg`, title: 'Model limits' },
    ],
  };
}

/** Print sheets, look-alike symbols and extra equations that belong to each module. */
const PRINT_PHYSICS: Record<number, number[]> = { 1: [13, 12], 2: [6], 4: [5], 6: [8], 7: [7], 8: [1, 2, 9, 10], 9: [4], 10: [3, 11] };
const LOOKALIKES: Record<number, number[]> = { 3: [3], 4: [10], 5: [5, 6], 8: [1, 4, 9], 9: [2, 7], 10: [8] };
const EXTRA_EQUATIONS: Record<number, number[]> = { 2: [1], 5: [2, 3, 4], 10: [5, 6] };

export function moduleAssets(nr: number) {
  const one = (files: string[]) => numbered(files, nr)[0];
  const several = (files: string[], numbers: number[] = []) => numbers.flatMap((n) => numbered(files, n));
  const print = listAssets('assets/diagrams/print-light');
  return {
    cover: moduleCover(nr),
    principle: one(listAssets('assets/diagrams/operating-principles')),
    animated: animatedFor(ANIMATED_MODULE, nr),
    symbols: one(listAssets('assets/diagrams/library-fundamentals')),
    mechanism: one(listAssets('assets/diagrams/library-mechanisms')),
    applications: one(listAssets('assets/diagrams/library-applications')),
    assumptions: one(listAssets('assets/diagrams/library-assumptions')),
    tradeoff: one(listAssets('assets/diagrams/library-tradeoffs')),
    lab: one(listAssets('assets/diagrams/library-labs')),
    worked: one(listAssets('assets/diagrams/library-worked')),
    lookalikes: several(listAssets('assets/diagrams/glossary'), LOOKALIKES[nr]),
    extraEquations: several(listAssets('assets/diagrams/equations').filter((f) => f.includes('eq-supp-')), EXTRA_EQUATIONS[nr]),
    print: [
      ...numbered(print.filter((f) => f.includes('light-lib-')), nr),
      ...several(print.filter((f) => f.includes('light-phys-')), PRINT_PHYSICS[nr]),
      ...(nr === 5 ? print.filter((f) => f.includes('light-cfg-')) : []),
    ],
    exam: numbered(listAssets('assets/education/quizzes-ext', '.json'), nr)[0],
  };
}

export const moduleCover = (nr: number) => numbered(listAssets('assets/diagrams/library/covers'), nr)[0];

/** Drawn version of a module diagram, for example `diag.ev.battery-bus`. */
export const diagramPicture = (diagramId: string) => `assets/diagrams/library/${diagramId.replace(/\./g, '-')}.svg`;

/** Glossary cards are numbered over all modules, so they are found by name. */
export function termCard(term: string): string | undefined {
  const slug = term.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return listAssets('assets/diagrams/glossary-terms').find((f) => f.endsWith(`-${slug}.svg`) && /term-\d\d-/.test(f) && f.replace(/^.*term-\d\d-/, '') === `${slug}.svg`);
}

export function equationPictures(id: string) {
  const [, group, name] = id.split('.');
  const prefix = { powertrain: 'pwt', ev: 'ev', dynamics: 'dyn' }[group];
  const nr = ALL_EQUATIONS.filter((e) => e.startsWith(`eq.${group}.`)).indexOf(id) + 1;
  const picture = listAssets('assets/diagrams/equations').find((f) => f.includes(`/eq-${prefix}-${pad(nr)}-`));
  return [
    ...(picture ? [{ path: picture, title: `${EQUATIONS[id].name}: picture` }] : []),
    { path: `assets/diagrams/eq-dimensions/dim-${group}-${name}.svg`, title: `${EQUATIONS[id].name}: unit check` },
    { path: `assets/diagrams/eq-rearrangements/alg-${group}-${name}.svg`, title: `${EQUATIONS[id].name}: rearranged` },
  ];
}

export function referencePictures(id: string) {
  const slug = id.replace(/^ref\.(book|standard)\./, '').replace(/\./g, '-');
  return { badge: `assets/ui/references/ref-badge-${slug}.svg`, map: `assets/diagrams/reference-maps/ref-map-${slug}.svg` };
}

export interface Problem {
  picture: string;
  answer: string;
}
const problem = (nr: number, answer: string): Problem => ({ picture: numbered(listAssets('assets/education/quizzes', '.svg'), nr)[0], answer });

export const DOMAIN_LEARNING: Record<InsightDomain, { label: string; quiz: string; certificate: string; problems: Problem[] }> = {
  'powertrain-fundamentals': {
    label: 'Powertrain Fundamentals',
    quiz: 'assets/education/quizzes/quiz-powertrain.json',
    certificate: 'assets/education/certificates/cert-a4-powertrain-mastery.svg',
    problems: [
      problem(1, 'Open: 2 × 250 = 500 N·m. Limited slip: 250 + (2.5 × 250 + 40) = 915 N·m. Locked: 250 + 1,350 = 1,600 N·m.'),
      problem(2, 'Near the power peak, at about 6,400 RPM. Wheel force at a given speed depends on power, so holding the gear past the torque peak pays off.'),
    ],
  },
  'vehicle-architecture': {
    label: 'Vehicle Architecture',
    quiz: 'assets/education/quizzes/quiz-architecture.json',
    certificate: 'assets/education/certificates/cert-a4-architecture-mastery.svg',
    problems: [
      problem(8, '3.62 × 2.48 × 4.10 = 36.81. In 4H the front and rear shafts are locked together with no center differential, so the driveline twists when the axles travel different distances in a turn.'),
    ],
  },
  'vehicle-dynamics': {
    label: 'Vehicle Dynamics',
    quiz: 'assets/education/quizzes/quiz-dynamics.json',
    certificate: 'assets/education/certificates/cert-a4-dynamics-mastery.svg',
    problems: [
      problem(3, 'K_us falls and can change sign: the car goes from understeer to oversteer. An oversteering car becomes unstable above its critical speed.'),
      problem(4, '√(1 − 0.8²) = 0.60, so 60% of the grip is left.'),
      problem(5, 'About 0.75 or a little more. The front share of the brake force must be at least as large as the front share of the load, or the rear axle locks first.'),
    ],
  },
  'ev-engineering': {
    label: 'EV Engineering',
    quiz: 'assets/education/quizzes/quiz-ev.json',
    certificate: 'assets/education/certificates/cert-a4-ev-engineering-mastery.svg',
    problems: [
      problem(6, 'ω = 150,000 / 310 = 483.9 rad/s, which is 4,621 RPM. At 10,000 RPM the torque limit is 143.2 N·m.'),
      problem(7, 'V_term = 400 − 400 × 0.065 = 374 V. The heat is 400² × 0.065 = 10.4 kW.'),
    ],
  },
};
