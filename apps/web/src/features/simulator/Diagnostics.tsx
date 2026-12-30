import { AlertCircle, ChevronDown, ChevronRight, Info } from 'lucide-react';
import { useState } from 'react';
import { listAssets } from '../../assets/assets';
import { AssetGallery, AssetImage } from '../../shared/AssetImage';
import { Icon } from '../../shared/Icon';
import type { ErrorEnvelope } from '../../types/kinera';

const CARDS = 'assets/diagrams/warnings';
const PLAYBOOKS = 'assets/diagrams/diagnostics-playbooks';

const WARN_CARD: Record<string, string> = {
  WARN_4WD_WINDUP_RISK: '4wd-windup',
  WARN_BATTERY_DEPLETED: 'battery-depleted',
  WARN_CRITICAL_SPEED_APPROACHED: 'critical-speed',
  WARN_LINEAR_BICYCLE_EXCEEDED: 'linear-bicycle',
  WARN_PERF_TIMEOUT: 'perf-timeout',
  WARN_RPM_CLAMPED: 'rpm-clamped',
  WARN_TRACTION_SATURATED: 'traction-saturated',
  WARN_WHEEL_LIFT: 'wheel-lift',
  WARN_WHEEL_LOCK_FRONT: 'wheel-lock-front',
  WARN_WHEEL_LOCK_REAR: 'wheel-lock-rear',
};

const ERR_ICON: Record<string, string> = {
  ERR_SCHEMA_VERSION_MISMATCH: 'schema-mismatch',
  ERR_TOPO_DISCONNECTED_PATH: 'topo-disconnected',
  ERR_TOPO_UNSUPPORTED_CONFIG: 'topo-unsupported',
};

/** Icon of a warning or error code, or null for codes without one. */
function diagnosticIcon(code: string): string | null {
  const warn = WARN_CARD[code];
  if (warn) return `diagnostics/ico-warn-${warn}`;
  const err = ERR_ICON[code] ?? code.replace(/^ERR_(SIM_)?/, '').toLowerCase().replace(/_/g, '-');
  const path = `assets/ui/icons/diagnostics/ico-err-${err}.svg`;
  return listAssets('assets/ui/icons/diagnostics').includes(path) ? `diagnostics/ico-err-${err}` : null;
}

const playbook = (code: string) => {
  const path = `${PLAYBOOKS}/playbook-${code.toLowerCase().replace(/_/g, '-')}.svg`;
  return listAssets(PLAYBOOKS).includes(path) ? path : null;
};

function diagnosticImages(code: string): { path: string; title: string }[] {
  const card = WARN_CARD[code];
  const steps = playbook(code);
  return [
    ...(card ? [{ path: `${CARDS}/warn-card-${card}.svg`, title: `${code}: what happened` }] : []),
    ...(steps ? [{ path: steps, title: `${code}: what to do` }] : []),
  ];
}

/** Engine messages; each opens the card that explains it. */
export function SimWarnings({ warnings }: { warnings: { code: string; message: string }[] }) {
  const [open, setOpen] = useState<string | null>(null);
  if (warnings.length === 0) return null;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }} data-testid="sim-warnings">
      {warnings.map((w) => {
        const images = diagnosticImages(w.code);
        const info = w.code.startsWith('INFO');
        const isOpen = open === w.code;
        return (
          <div key={w.code} className="kin-disclaimer" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '0.5rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              {info || !diagnosticIcon(w.code) ? <Info size={15} /> : <Icon name={diagnosticIcon(w.code)!} size={26} />}
              <span className="mono" style={{ fontWeight: 700 }}>{w.code}</span>
              <span style={{ flex: '1 1 220px' }}>{w.message}</span>
              {images.length > 0 && (
                <button
                  type="button"
                  className="kin-btn kin-btn-sm"
                  aria-expanded={isOpen}
                  aria-label={`Explain ${w.code}`}
                  onClick={() => setOpen(isOpen ? null : w.code)}
                >
                  {isOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                  Explain
                </button>
              )}
            </div>
            {isOpen && (
              <div className="kin-asset-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))' }}>
                {images.map((i) => (
                  <AssetImage key={i.path} path={i.path} title={i.title} group={images} />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function SimErrorPanel({ error }: { error: ErrorEnvelope }) {
  const steps = playbook(error.error.code);
  return (
    <div className="kin-panel" style={{ borderColor: 'var(--accent-red)', padding: '0.75rem' }} role="alert">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#fca5a5', fontWeight: 600 }}>
        {diagnosticIcon(error.error.code) ? <Icon name={diagnosticIcon(error.error.code)!} size={26} /> : <AlertCircle size={16} />}
        <span className="mono">{error.error.code}</span>
      </div>
      <div style={{ fontSize: '0.82rem', marginTop: '0.25rem' }}>{error.error.message}</div>
      {steps && (
        <AssetImage path={steps} title={`${error.error.code}: what to do`} style={{ maxWidth: 480, marginTop: '0.6rem' }} />
      )}
    </div>
  );
}

/** Every warning and error the engine can return. */
export function DiagnosticsGuide() {
  const codeOf = (p: string) =>
    p.split('/').pop()!.replace(/^playbook-/, '').replace(/\.svg$/, '').toUpperCase().replace(/-/g, '_');
  const all = listAssets(PLAYBOOKS);
  const groups: [string, string[]][] = [
    ['Warnings: the run continues', all.filter((p) => codeOf(p).startsWith('WARN'))],
    ['Errors: the run stops', all.filter((p) => codeOf(p).startsWith('ERR'))],
  ];
  return (
    <div className="kin-stack">
      <h3 className="kin-panel-title">What each warning looks like</h3>
      <AssetGallery
        paths={listAssets(CARDS)}
        titleOf={(p) => Object.keys(WARN_CARD).find((k) => p.endsWith(`/warn-card-${WARN_CARD[k]}.svg`)) ?? p}
        minWidth={260}
      />
      {groups.map(([title, paths]) => (
        <div key={title} className="kin-stack">
          <h3 className="kin-panel-title">{title}</h3>
          <ul className="kin-code-list">
            {paths.flatMap((p) => {
              const icon = diagnosticIcon(codeOf(p));
              return icon ? (
                <li key={p}>
                  <Icon name={icon} size={24} />
                  <span className="mono">{codeOf(p)}</span>
                </li>
              ) : (
                []
              );
            })}
          </ul>
          <AssetGallery paths={paths} titleOf={codeOf} minWidth={300} />
        </div>
      ))}
    </div>
  );
}
