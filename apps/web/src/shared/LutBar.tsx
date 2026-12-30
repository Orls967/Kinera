import { assetUrl } from '../assets/assets';

const LUTS = {
  efficiency: 'lut-ev-efficiency-contour',
  friction: 'lut-friction-utilization',
  heat: 'lut-thermal-braking',
  torque: 'lut-torque-intensity',
} as const;

/** Color scale with a marker at the current value. */
export function LutBar({
  lut,
  label,
  value,
  min = 0,
  max,
  unit,
  digits = 0,
}: {
  lut: keyof typeof LUTS;
  label: string;
  value: number;
  min?: number;
  max: number;
  unit: string;
  digits?: number;
}) {
  const at = Math.max(0, Math.min(1, (value - min) / (max - min || 1)));
  return (
    <div className="kin-lut">
      <div className="kin-lut-label">
        <span>{label}</span>
        <span className="mono">
          {value.toFixed(digits)} {unit}
        </span>
      </div>
      <div className="kin-lut-track" style={{ backgroundImage: `url(${assetUrl(`assets/animations/${LUTS[lut]}.png`)})` }}>
        <span style={{ left: `${at * 100}%` }} />
      </div>
      <div className="kin-lut-label" style={{ color: 'var(--text-muted)' }}>
        <span className="mono">{min}</span>
        <span className="mono">
          {max} {unit}
        </span>
      </div>
    </div>
  );
}
