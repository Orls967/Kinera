import type { FourWdMode, VehicleConfiguration } from '../../types/kinera';

const D = 'assets/diagrams/journey/journey-';
const R = 'assets/renders/journey-stages/stage-';

/** Schematic and 3D still for each stage id made by buildJourneyStagesForConfig. */
const STAGES: Record<string, { diagram: string; still: string; regen?: string }> = {
  'ice-intake-fuel': { diagram: 'ice-01-intake-fuel', still: 'ice-01-intake-fuel' },
  'ice-four-stroke': { diagram: 'ice-02-four-stroke', still: 'ice-02-four-stroke' },
  'ice-crankshaft': { diagram: 'ice-03-crankshaft', still: 'ice-03-crankshaft' },
  'ice-clutch': { diagram: 'ice-04-clutch', still: 'ice-04-clutch' },
  'ice-gearbox': { diagram: 'ice-05-gearbox', still: 'ice-05-gearbox' },
  'ice-rwd-driveshaft': { diagram: 'ice-06-rwd-driveshaft', still: 'ice-06-rwd-driveshaft' },
  'ice-awd-center-diff': { diagram: 'ice-06-awd-center-diff', still: 'ice-07-awd-center-diff' },
  'ice-4wd-transfer-case': { diagram: 'ice-06-4wd-transfer-case', still: 'ice-08-4wd-transfer-case' },
  'ice-differentials': { diagram: 'ice-07-differentials', still: 'ice-09-differentials' },
  'ice-axles-wheels': { diagram: 'ice-08-axles-wheels', still: 'ice-10-axles-wheels' },
  'ev-battery-bms': { diagram: 'ev-01-battery-bms', still: 'ev-01-battery-bms', regen: 'ev-regen-06-battery-charge' },
  'ev-inverter': { diagram: 'ev-02-inverter', still: 'ev-02-inverter', regen: 'ev-regen-05-inverter-rect' },
  'ev-motor': { diagram: 'ev-03-motor', still: 'ev-03-motor', regen: 'ev-regen-04-motor-gen' },
  'ev-reduction': { diagram: 'ev-04-reduction-diff-wheels', still: 'ev-04-reduction', regen: 'ev-regen-03-reduction' },
  'ev-differential': { diagram: 'ev-04-reduction-diff-wheels', still: 'ev-05-differential', regen: 'ev-regen-02-differential' },
  'ev-wheels': { diagram: 'ev-04-reduction-diff-wheels', still: 'ev-06-wheels', regen: 'ev-regen-01-wheels' },
};

export function stageImages(stageId: string, regen: boolean): { diagram: string; still: string } | null {
  const s = STAGES[stageId];
  if (!s) return null;
  return { diagram: `${D}${s.diagram}.svg`, still: `${R}${regen && s.regen ? s.regen : s.still}.webp` };
}

/** Animated overview of the current energy path. */
export function flowDiagram(config: VehicleConfiguration, regen: boolean, mode: FourWdMode): string {
  const slug = config.id.replace('vehicle.config.', '');
  const name =
    slug === 'ice-4wd' ? `ice-4wd-${mode.toLowerCase()}` : slug === 'ev-dual-awd' && regen ? 'ev-regen-dual' : slug;
  return `assets/diagrams/powerflow-animated/pf-anim-${name}.svg`;
}
