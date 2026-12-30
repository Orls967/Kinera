import { assetUrl } from '../assets/assets';

const G = 'assets/textures/gauges/gauge-';

/** Dial faces: 0 sits at -135 degrees, `max` at +135. */
const DIALS = {
  soc: { file: 'battery-soc-400v-bar', max: 100, color: '#00E5FF', label: 'Battery charge', unit: '%' },
  brakeBias: { file: 'brake-bias-balance-bar', max: 100, color: '#EF4444', label: 'Front brake share', unit: '%' },
  evRpm: { file: 'ev-tachometer-0-14krpm', max: 14000, color: '#00E5FF', label: 'Motor speed', unit: 'RPM' },
  gForce: { file: 'g-force-friction-meter', max: 1.2, color: '#EF4444', label: 'Combined acceleration', unit: 'g' },
  iceRpm: { file: 'ice-tachometer-0-7000rpm', max: 7000, color: '#F59E0B', label: 'Engine speed', unit: 'RPM' },
  power: { file: 'power-regen-kw-arc', max: 260, color: '#10B981', label: 'Power', unit: 'kW' },
  speed: { file: 'speedometer-0-240kmh', max: 240, color: '#00E5FF', label: 'Speed', unit: 'km/h' },
  steering: { file: 'steering-wheel-angle-dial', max: 30, color: '#00E5FF', label: 'Road wheel angle', unit: 'deg' },
} as const;

export type GaugeId = keyof typeof DIALS;

/** Round instrument. Negative values are shown by size, with their sign in the readout. */
export function Gauge({ id, value, size = 132, digits = 0 }: { id: GaugeId; value: number; size?: number; digits?: number }) {
  const dial = DIALS[id];
  const safe = Number.isFinite(value) ? value : 0;
  const angle = -135 + 270 * Math.min(1, Math.abs(safe) / dial.max);
  const readout = `${safe.toFixed(digits)} ${dial.unit}`;
  return (
    <div className="kin-gauge" style={{ width: size }} role="img" aria-label={`${dial.label}: ${readout}`}>
      <img src={assetUrl(`${G}${dial.file}.svg`)} alt="" />
      <svg viewBox="0 0 512 512" aria-hidden="true">
        <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: '256px 266px' }} className="kin-gauge-needle">
          <path d="M250 276 L256 92 L262 276 Z" fill={dial.color} />
        </g>
        <text x="256" y="478" textAnchor="middle" fill="#F8FAFC" fontSize="30" fontWeight="700" fontFamily="var(--font-mono)">
          {readout}
        </text>
      </svg>
    </div>
  );
}
