import { useLookStore } from '../../store/useLookStore';
import {
  CALIBRATION_CARDS,
  CAMERA_RAILS,
  ENVIRONMENTS,
  FLOORS,
  LIGHTING_RIGS,
  LUTS,
  PAINTS,
  VIEWS,
  type FloorId,
  type PaintId,
  type ViewMode,
} from '../../scene3d/look/catalog';

function Pick({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { id: string; label: string }[];
}) {
  return (
    <label className="kin-look-field">
      <span>{label}</span>
      <select className="kin-select" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o.id} value={o.id}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

const fromRecord = (r: Record<string, string>) => Object.entries(r).map(([id, label]) => ({ id, label }));

/** Materials, light, floor and colour grading of the 3D view. */
export function LookPanel() {
  const look = useLookStore();
  const toggles = [
    ['decals', 'Plates and lettering'],
    ['effects', 'Spray, sparks and glow'],
    ['backdrop', 'Show surroundings'],
    ['vignette', 'Lens vignette'],
  ] as const;
  return (
    <div className="kin-look">
      <Pick
        label="View"
        value={look.view}
        onChange={(v) => look.set({ view: v as ViewMode })}
        options={Object.entries(VIEWS).map(([id, v]) => ({ id, label: v.label }))}
      />
      <Pick label="Floor" value={look.floor} onChange={(v) => look.set({ floor: v as FloorId })} options={fromRecord(FLOORS)} />
      <Pick label="Lamps" value={look.rig} onChange={(rig) => look.set({ rig })} options={LIGHTING_RIGS} />
      <Pick
        label="Surroundings"
        value={look.environment ?? ''}
        onChange={(v) => look.set({ environment: v || null })}
        options={[{ id: '', label: 'Match the lamps' }, ...ENVIRONMENTS]}
      />
      <Pick label="Body paint" value={look.paint} onChange={(v) => look.set({ paint: v as PaintId })} options={fromRecord(PAINTS)} />
      <Pick
        label="Colour grade"
        value={look.lut ?? ''}
        onChange={(v) => look.set({ lut: v || null })}
        options={[{ id: '', label: 'None' }, ...LUTS]}
      />
      <Pick
        label="Test chart"
        value={look.calibration ?? ''}
        onChange={(v) => look.set({ calibration: v || null })}
        options={[{ id: '', label: 'None' }, ...CALIBRATION_CARDS]}
      />
      <Pick
        label="Camera move"
        value={look.rail ?? ''}
        onChange={(v) => look.set({ rail: v || null })}
        options={[{ id: '', label: 'Free camera' }, ...CAMERA_RAILS]}
      />
      <div className="kin-studio-row">
        {toggles.map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={look[key]}
            className={`kin-btn kin-btn-sm ${look[key] ? 'kin-btn-primary' : ''}`}
            onClick={() => look.set({ [key]: !look[key] })}
          >
            {label}
          </button>
        ))}
        <button type="button" className="kin-btn kin-btn-sm" onClick={look.reset}>
          Reset look
        </button>
      </div>
    </div>
  );
}
