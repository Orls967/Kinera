import { Download } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { assetUrl, listAssetTree } from '../../assets/assets';
import { EngineeringChart } from '../../shared/EngineeringChart';

const NAMES: Record<string, string> = {
  'aerodynamic-rolling-resist-table': 'Drag and rolling resistance against speed',
  'bicycle-2dof-understeer-sweep': 'Understeer gradient against weight distribution',
  'braking-distance-abs-comparison': 'Stopping distance with sliding and rolling tires',
  'canonical-29-equations-index': 'Equation index',
  'canonical-76-components-index': 'Component index',
  'canonical-76-relations-graph': 'How components connect',
  'canonical-135-id-registry-export': 'All ids used by the app',
  'differential-split-mu-torque-table': 'Differential torque on split friction',
  'ev-battery-400v-ocv-soc-curve': 'Battery voltage against charge, 150 kW load',
  'ev-pmsm-110kw-front-envelope': 'Front motor torque and power, 110 kW',
  'ev-pmsm-150kw-efficiency-grid-2d': 'Motor efficiency grid, 150 kW',
  'ev-pmsm-150kw-envelope-curve': 'Rear motor torque and power, 150 kW',
  'ev-regen-energy-recovery-table': 'Energy recovered by regenerative braking',
  'friction-circle-combined-budget': 'Grip left for driving while cornering',
  'gear-ratios-6mt-vs-ev-speed-table': 'Road speed per gear',
  'golden-19-edge-cases-expected': 'Edge cases and engine responses',
  'golden-24-math-benchmarks': 'Hand-calculated reference values',
  'grade-climb-force-balance-table': 'Gravity force on a grade, 1,550 kg',
  'ice-i4-2000cc-wot-torque-curve': 'Engine torque, friction and power',
  'lab-experiment-worksheet-template': 'Empty table for lab measurements',
  'library-10-modules-curriculum-map': 'Library modules and references',
  'longitudinal-weight-transfer-table': 'Weight transfer against acceleration',
  'matched-baseline-reference-spec': 'Matched baseline values',
  'road-surfaces-friction-params': 'Road surfaces',
  'seven-configs-si-master-specs': 'Seven configurations, main data',
  'tractive-force-vs-speed-7configs': 'Wheel force against speed, seven cars',
  'unit-conversion-si-factors': 'Unit conversion factors',
  'fixture-schema-animation-seq': 'Example file: animation sequence',
  'fixture-schema-component': 'Example file: component',
  'fixture-schema-sim-input': 'Example file: simulation input',
  'fixture-schema-sim-output': 'Example file: simulation output',
  'fixture-schema-vehicle-config': 'Example file: vehicle configuration',
  'golden-bench-edge-19cases': 'Test list: edge cases',
  'golden-bench-sim-12cases': 'Test list: simulation',
  'golden-bench-topo-12cases': 'Test list: topology',
  'ref-2dof-understeer-speed-sweep': 'Yaw gain against speed',
  'ref-brake-rotor-thermal-fade': 'Pad friction against rotor temperature',
  'ref-ev-400v-ocv-soc-rint': 'Battery voltage and resistance against charge',
  'ref-pacejka-mu-slip-4surfaces': 'Friction against slip, four surfaces',
  'ref-pmsm-efficiency-grid-2d': 'Motor efficiency table',
};
const stem = (p: string) => p.split('/').pop()!.replace(/\.(csv|json)$/, '');
const kind = (p: string) => (p.endsWith('.csv') ? 'CSV' : 'JSON');
const nameOf = (p: string) => {
  const s = stem(p);
  return NAMES[s] ?? `Force and acceleration against speed, ${s.replace('sweep-perf-', '').toUpperCase()}`;
};

const COLORS = ['#00E5FF', '#F59E0B', '#10B981', '#A855F7', '#FB7185', '#3B82F6', '#CBD5E1'];
const FILES = listAssetTree('assets/datasets');

type Table = { head: string[]; rows: string[][] };

/** JSON files are shown as a table when they hold a list of flat records, else as text. */
function toTable(text: string, isCsv: boolean): Table | string {
  if (isCsv) {
    const [head, ...rows] = text.trim().split(/\r?\n/).map((l) => l.split(','));
    return { head, rows };
  }
  const json = JSON.parse(text) as Record<string, unknown>;
  const lists = Object.values(json).filter(
    (v): v is Record<string, unknown>[] => Array.isArray(v) && v.length > 1 && typeof v[0] === 'object' && !Array.isArray(v[0]),
  );
  const list = lists.sort((a, b) => b.length - a.length)[0];
  if (!list) return JSON.stringify(json, null, 2);
  const head = Object.keys(list[0]);
  return { head, rows: list.map((r) => head.map((h) => (typeof r[h] === 'object' ? JSON.stringify(r[h]) : String(r[h] ?? '')))) };
}

/** Reference tables behind the simulator, with a chart where the first column is a number. */
export function DatasetBrowser() {
  const [path, setPath] = useState(FILES.find((p) => p.includes('tractive-force')) ?? FILES[0]);
  const [text, setText] = useState<{ path: string; body: string | null }>({ path: '', body: null });

  useEffect(() => {
    let live = true;
    fetch(assetUrl(path))
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then((body) => live && setText({ path, body }))
      .catch(() => live && setText({ path, body: null }));
    return () => {
      live = false;
    };
  }, [path]);

  const table = useMemo(
    () => (text.path === path && text.body ? toTable(text.body, path.endsWith('.csv')) : null),
    [text, path],
  );
  const series = useMemo(() => {
    if (!table || typeof table === 'string') return [];
    const isNum = (c: number) => table.rows.every((r) => r[c] === '' || Number.isFinite(Number(r[c]))) && table.rows.some((r) => r[c] !== '');
    const xs = table.rows.map((r) => Number(r[0]));
    // A chart only makes sense when the first column rises steadily.
    if (!isNum(0) || xs.length < 5 || xs.some((x, i) => i > 0 && x <= xs[i - 1])) return [];
    return table.head
      .map((h, c) => ({ h, c }))
      // A second speed column is the same axis in another unit.
      .filter(({ h, c }) => c > 0 && isNum(c) && !(h.startsWith('speed_') && table.head[0].startsWith('speed_')))
      .slice(0, 7)
      .map(({ h, c }, i) => ({
        id: h,
        label: h,
        color: COLORS[i],
        points: table.rows.filter((r) => r[c] !== '').map((r) => ({ x: Number(r[0]), y: Number(r[c]) })),
      }));
  }, [table]);
  const [column, setColumn] = useState<string>('');
  const shown = series.some((s) => s.id === column) ? series.filter((s) => s.id === column) : series;

  return (
    <div className="kin-stack" data-testid="dataset-browser">
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'end' }}>
        <label className="kin-field" style={{ flex: '1 1 280px' }}>
          <span>Table or file</span>
          <select className="kin-select" value={path} onChange={(e) => setPath(e.target.value)}>
            {[...FILES]
              .sort((a, b) => nameOf(a).localeCompare(nameOf(b)))
              .map((p) => (
                <option key={p} value={p}>
                  {nameOf(p)} ({kind(p)})
                </option>
              ))}
          </select>
        </label>
        {series.length > 1 && (
          <label className="kin-field">
            <span>Column in the chart</span>
            <select className="kin-select mono" value={column} onChange={(e) => setColumn(e.target.value)}>
              <option value="">All</option>
              {series.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        )}
        <a className="kin-btn kin-btn-sm" href={assetUrl(path)} download>
          <Download size={13} />
          Download {kind(path)}
        </a>
      </div>
      {table === null && <p role="status">{text.path === path ? 'This file is not available offline yet.' : 'Loading…'}</p>}
      {shown.length > 0 && table && typeof table !== 'string' && (
        <EngineeringChart title={nameOf(path)} xLabel={table.head[0]} yLabel={column || 'Value'} series={shown} height={260} />
      )}
      {table &&
        (typeof table === 'string' ? (
          <pre className="kin-data-text">{table}</pre>
        ) : (
          <div className="kin-data-table" tabIndex={0} role="region" aria-label={nameOf(path)}>
            <table className="kin-table">
              <thead>
                <tr>
                  {table.head.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="mono">
                {table.rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((c, k) => (
                      <td key={k}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
    </div>
  );
}
