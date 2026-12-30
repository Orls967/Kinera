import { assetUrl } from '../../assets/assets';
import { CONFIG_BY_ID } from '../../data/configs';
import { useUiStore } from '../../store/useUiStore';
import type { ConfigId } from '../../types/kinera';

const GROUPS = {
  gas2: { label: 'Gasoline, two driven wheels', color: '#F59E0B', pattern: 'dots-grid' },
  gas4: { label: 'Gasoline, four driven wheels', color: '#EF4444', pattern: 'crosshatch' },
  electric: { label: 'Electric', color: '#3B82F6', pattern: 'hatch-diagonal' },
};

function groupOf(id: ConfigId): keyof typeof GROUPS {
  const cfg = CONFIG_BY_ID[id];
  if (cfg.powertrainType === 'ev') return 'electric';
  return cfg.topology.drivenAxles.length > 1 ? 'gas4' : 'gas2';
}

/** Time to 100 km/h as bars. Patterns replace the colors in color-blind safe mode. */
export function LaunchBars({ rows }: { rows: { id: ConfigId; code: string; sec: number }[] }) {
  const colorSafe = useUiStore((s) => s.colorSafe);
  if (rows.length === 0) return null;
  const max = Math.max(...rows.map((r) => r.sec));
  const fill = (g: keyof typeof GROUPS) =>
    colorSafe
      ? { backgroundImage: `url(${assetUrl(`assets/ui/a11y/pattern-a11y-${GROUPS[g].pattern}.svg`)})`, backgroundSize: 16 }
      : { background: GROUPS[g].color };
  const used = [...new Set(rows.map((r) => groupOf(r.id)))];
  return (
    <div className="kin-panel" data-testid="launch-bars">
      <div className="kin-panel-header">
        <h3 className="kin-panel-title">Time to 100 km/h, shorter is quicker</h3>
      </div>
      <div className="kin-panel-body">
        <div className="kin-bars">
          {[...rows]
            .sort((a, b) => a.sec - b.sec)
            .map((r) => (
              <div key={r.id} className="kin-bar-row">
                <span className="mono">{r.code}</span>
                <span className="kin-bar" style={{ width: `${(r.sec / max) * 100}%`, ...fill(groupOf(r.id)) }} />
                <span className="mono">{r.sec.toFixed(1)} s</span>
              </div>
            ))}
        </div>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '0.7rem', fontSize: '0.75rem' }}>
          {used.map((g) => (
            <span key={g} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ width: 22, height: 14, borderRadius: 3, ...fill(g) }} />
              {GROUPS[g].label}
            </span>
          ))}
        </div>
        {colorSafe && (
          <img
            src={assetUrl('assets/ui/a11y/pattern-a11y-dash-legend.svg')}
            alt="Line style of each car in the charts above"
            style={{ width: '100%', maxWidth: 420, marginTop: '0.8rem' }}
          />
        )}
      </div>
    </div>
  );
}
