import { assetUrl } from '../../assets/assets';
import { LutBar } from '../../shared/LutBar';
import type { PowertrainSnapshot } from '../../types/kinera';

/** Plot area of the two map drawings, in their viewBox units. */
const MAPS = {
  ev: { file: 'map-ev-pmsm-efficiency-contour', x: [0, 14000], y: [0, 350], title: 'Motor efficiency map' },
  ice: { file: 'map-ice-i4-2000cc-torque-bsfc', x: [500, 7300], y: [-40, 240], title: 'Engine torque map' },
} as const;
const AREA = { x: 100, y: 75, w: 1040, h: 480 };

/** Engine or motor map with the current operating point. */
export function OperatingMap({ kind, snap, dual }: { kind: 'ev' | 'ice'; snap: PowertrainSnapshot; dual: boolean }) {
  const map = MAPS[kind];
  // The map shows one 150 kW motor; the two-motor car gives the rear motor 60% by default.
  const torque = dual ? snap.primeMoverTorqueNm * 0.6 : snap.primeMoverTorqueNm;
  const px = AREA.x + ((snap.primeMoverRpm - map.x[0]) / (map.x[1] - map.x[0])) * AREA.w;
  const py = AREA.y + AREA.h - ((torque - map.y[0]) / (map.y[1] - map.y[0])) * AREA.h;
  const cx = Math.max(AREA.x, Math.min(AREA.x + AREA.w, px));
  const cy = Math.max(AREA.y, Math.min(AREA.y + AREA.h, py));
  const label = `${snap.primeMoverRpm.toFixed(0)} RPM, ${torque.toFixed(0)} N·m`;
  return (
    <div className="kin-panel">
      <div className="kin-panel-header">
        <h3 className="kin-panel-title">{map.title}</h3>
        <span className="kin-badge mono">{label}</span>
      </div>
      <div className="kin-panel-body kin-stack">
        <div style={{ position: 'relative' }}>
          <img src={assetUrl(`assets/animations/${map.file}.svg`)} alt={map.title} style={{ width: '100%', display: 'block' }} />
          <svg viewBox="0 0 1200 640" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} role="img" aria-label={`Operating point: ${label}`}>
            <path d={`M${AREA.x} ${cy}H${cx}V${AREA.y + AREA.h}`} fill="none" stroke="#F8FAFC" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="6 6" />
            <circle cx={cx} cy={cy} r="11" fill="#E11D48" stroke="#F8FAFC" strokeWidth="3.5" />
          </svg>
        </div>
        {dual && (
          <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
            Shown for the rear motor at a 60% share of the total torque.
          </p>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '0.8rem' }}>
          <LutBar lut="efficiency" label="Overall efficiency" value={snap.overallEfficiency * 100} max={100} unit="%" digits={1} />
          <LutBar
            lut="torque"
            label="Highest wheel torque"
            value={Math.max(...snap.wheelTorquesNm.map(Math.abs))}
            max={kind === 'ev' ? 2000 : 3000}
            unit="N·m"
          />
        </div>
      </div>
    </div>
  );
}
