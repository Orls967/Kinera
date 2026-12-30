import { Icon } from '../../shared/Icon';

const SURFACE_PRESETS = [
  { label: 'Dry asphalt', mu: 0.9, icon: 'dry-asphalt' },
  { label: 'Wet asphalt', mu: 0.55, icon: 'wet-asphalt' },
  { label: 'Gravel', mu: 0.45, icon: 'gravel' },
  { label: 'Snow', mu: 0.3, icon: 'snow' },
  { label: 'Ice', mu: 0.15, icon: 'ice' },
];

/** Road surface buttons. None is marked when the wheels stand on different surfaces. */
export function SurfacePicker({ mu, onPick, labelledBy }: { mu: number[]; onPick: (mu: number) => void; labelledBy: string }) {
  const same = mu.every((m) => m === mu[0]);
  return (
    <div className="kin-choice" role="group" aria-labelledby={labelledBy}>
      {SURFACE_PRESETS.map((s) => {
        const on = same && mu[0] === s.mu;
        return (
          <button
            key={s.icon}
            type="button"
            aria-pressed={on}
            className={`kin-btn kin-btn-sm ${on ? 'kin-btn-primary' : ''}`}
            onClick={() => onPick(s.mu)}
          >
            <Icon name={`sim/ico-surface-${s.icon}`} size={18} />
            {s.label}
            <span className="mono">{s.mu.toFixed(2)}</span>
          </button>
        );
      })}
    </div>
  );
}
