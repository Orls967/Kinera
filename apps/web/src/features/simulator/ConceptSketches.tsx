import { listAssets } from '../../assets/assets';
import { AssetGallery } from '../../shared/AssetImage';

const DIR = 'assets/diagrams/chart-overlays';
const TITLES: Record<string, string> = {
  '01': 'Full and part throttle',
  '02': 'Where to shift gears',
  '03': 'Fuel cut above 6,800 RPM',
  '04': 'Constant torque, then constant power',
  '05': 'Where the motor is most efficient',
  '06': 'Battery voltage window',
  '07': 'Battery current and heat',
  '08': 'Differentials on split friction',
  '09': 'When drag overtakes rolling resistance',
  '10': 'Drag power grows with speed cubed',
  '11': 'Steepest climb',
  '12': 'Load transfer until a wheel lifts',
  '13': 'Launch grip: front or rear drive',
  '14': 'Where the linear tire model ends',
  '15': 'Understeer, neutral, oversteer',
  '16': 'Yaw response and critical speed',
  '17': 'Friction circle rings',
  '18': 'Grip left for accelerating',
  '19': 'ABS and locked wheels',
  '20': 'Ideal brake distribution',
  '21': 'Blending regenerative and friction brakes',
  '22': 'Time step and accuracy',
  '23': 'Matched baseline and native mass',
  '24': 'Efficiency against acceleration',
};
const SETS = {
  ice: ['01', '02', '03', '08'],
  ev: ['04', '05', '06', '07', '08'],
  longitudinal: ['09', '10', '11', '13', '22'],
  lateral: ['14', '15', '16'],
  braking: ['12', '19', '20', '21'],
  traction: ['17', '18'],
  comparison: ['23', '24'],
} as const;

const nrOf = (p: string) => /chart-ov-(\d\d)/.exec(p)?.[1] ?? '';

/** Typical curve shapes to compare the charts with. */
export function ConceptSketches({ set }: { set: keyof typeof SETS }) {
  const wanted = SETS[set] as readonly string[];
  return (
    <details className="kin-details">
      <summary>Typical curve shapes</summary>
      <AssetGallery
        paths={listAssets(DIR).filter((p) => wanted.includes(nrOf(p)))}
        titleOf={(p) => TITLES[nrOf(p)] ?? p}
        minWidth={220}
      />
    </details>
  );
}
