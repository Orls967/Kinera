import { assetUrl } from '../assets/assets';
import { useUiStore } from '../store/useUiStore';

const LUTS = {
  efficiency: 'lut-ev-efficiency-contour',
  friction: 'lut-friction-utilization',
  heat: 'lut-thermal-braking',
  torque: 'lut-torque-intensity',
} as const;

const SAFE_LUTS = {
  efficiency: 'lut-a11y-efficiency-plasma',
  friction: 'lut-a11y-friction-okabe',
  heat: 'lut-a11y-thermal-cividis',
  torque: 'lut-a11y-torque-viridis',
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
  const colorSafe = useUiStore((s) => s.colorSafe);
  const file = colorSafe ? `assets/ui/a11y/${SAFE_LUTS[lut]}.png` : `assets/animations/${LUTS[lut]}.png`;
  const at = Math.max(0, Math.min(1, (value - min) / (max - min || 1)));
  return (
    <div className="kin-lut">
      <div className="kin-lut-label">
        <span>{label}</span>
        <span className="mono">
          {value.toFixed(digits)} {unit}
        </span>
      </div>
      <div className="kin-lut-track" style={{ backgroundImage: `url(${assetUrl(file)})` }}>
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
