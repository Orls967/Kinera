import { HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { listAssets } from '../assets/assets';
import type { SimulatorInputGuide, SimulatorOutputGuide } from '../types/kinera';
import { AssetImage } from './AssetImage';

const PARAMS = 'assets/diagrams/params';
/** Values without a picture of their own. */
const PARAM_ALIAS: Record<string, string> = {
  mu_traction: 'in-split-mu',
  comp_mu: 'in-split-mu',
  steer_traction: 'in-steer',
  zero_to_100: 'out-perf-energy',
  cruise_wh_km: 'out-perf-energy',
  power_to_weight: 'out-perf-energy',
};

/** The symbol card and the curve computed by the engine for one parameter. */
function ParamPictures({ id, side }: { id: string; side: 'in' | 'out' }) {
  const dashed = id.replace(/_/g, '-');
  const card = `${PARAMS}/param-${PARAM_ALIAS[id] ?? `${side}-${dashed}`}.svg`;
  const curve = `assets/diagrams/param-sensitivity/sens-${dashed}.svg`;
  const images = [
    ...(listAssets('assets/diagrams/param-sensitivity').includes(curve) ? [{ path: curve, title: 'Curve from the simulator' }] : []),
    ...(listAssets(PARAMS).includes(card) ? [{ path: card, title: 'In short' }] : []),
  ];
  return (
    <div className="kin-stack" style={{ marginTop: '0.45rem', gap: '0.4rem' }}>
      {images.map((i) => (
        <AssetImage key={i.path} path={i.path} title={i.title} group={images} />
      ))}
    </div>
  );
}

interface InputHelpProps {
  guide: SimulatorInputGuide;
}

export function InputParamHelp({ guide }: InputHelpProps) {
  const [open, setOpen] = useState(false);
  return (
    <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={`Info about ${guide.name}`}
        aria-expanded={open}
        title={`${guide.name} (${guide.unit}) — Click for physical meaning`}
        style={{
          background: 'transparent',
          border: 'none',
          color: open ? 'var(--accent-cyan)' : 'var(--text-muted)',
          cursor: 'pointer',
          padding: '0 0.2rem',
          display: 'inline-flex',
          alignItems: 'center',
        }}
      >
        <HelpCircle size={13} />
      </button>
      {open && (
        <div
          role="note"
          style={{
            position: 'absolute',
            top: '1.35rem',
            left: 0,
            zIndex: 50,
            width: 'min(290px, 80vw)',
            background: '#11161f',
            border: '1px solid var(--accent-cyan)',
            borderRadius: 8,
            padding: '0.6rem 0.7rem',
            boxShadow: '0 10px 26px rgba(0,0,0,0.65)',
            maxHeight: 'min(520px, 70vh)',
            overflowY: 'auto',
            fontSize: '0.73rem',
            lineHeight: 1.45,
            color: 'var(--text-secondary)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
            <strong style={{ color: 'var(--text-primary)' }}>
              {guide.name} {guide.symbol ? `(${guide.symbol})` : ''}
            </strong>
            <span className="kin-badge mono" style={{ fontSize: '0.64rem' }}>
              {guide.unit}
            </span>
          </div>
          <div style={{ marginBottom: '0.25rem' }}>{guide.definition}</div>
          <div style={{ marginBottom: '0.2rem' }}>
            <strong style={{ color: 'var(--accent-cyan)' }}>Significance:</strong> {guide.physicalSignificance}
          </div>
          <div>
            <strong style={{ color: '#6ee7b7' }}>↑ Increase:</strong> {guide.effectIncrease}
          </div>
          <div>
            <strong style={{ color: '#fcd34d' }}>↓ Decrease:</strong> {guide.effectDecrease}
          </div>
          <div className="mono" style={{ marginTop: '0.2rem', fontSize: '0.66rem', color: 'var(--text-muted)' }}>
            Control: {guide.controlType === 'user_controlled' ? 'User-controlled input' : 'Derived'}
          </div>
          <ParamPictures id={guide.id} side="in" />
        </div>
      )}
    </span>
  );
}

interface OutputHelpProps {
  guide: SimulatorOutputGuide;
}

export function OutputMetricHelp({ guide }: OutputHelpProps) {
  const [open, setOpen] = useState(false);
  return (
    <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={`Explain ${guide.name}`}
        aria-expanded={open}
        title={`Explain ${guide.name}`}
        style={{
          background: 'transparent',
          border: 'none',
          color: open ? 'var(--accent-cyan)' : 'var(--text-muted)',
          cursor: 'pointer',
          padding: '0 0.15rem',
          display: 'inline-flex',
          alignItems: 'center',
        }}
      >
        <HelpCircle size={12} />
      </button>
      {open && (
        <div
          role="note"
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: 0,
            zIndex: 50,
            width: 'min(285px, 78vw)',
            background: '#11161f',
            border: '1px solid var(--accent-cyan)',
            borderRadius: 8,
            padding: '0.6rem 0.7rem',
            boxShadow: '0 10px 26px rgba(0,0,0,0.65)',
            maxHeight: 'min(520px, 70vh)',
            overflowY: 'auto',
            fontSize: '0.72rem',
            lineHeight: 1.45,
            color: 'var(--text-secondary)',
            textAlign: 'left',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
            <strong style={{ color: 'var(--text-primary)' }}>
              {guide.name} {guide.symbol ? `(${guide.symbol})` : ''}
            </strong>
            <span className="kin-badge mono" style={{ fontSize: '0.64rem' }}>
              {guide.unit}
            </span>
          </div>
          <div style={{ marginBottom: '0.2rem' }}>{guide.represents}</div>
          <div><strong style={{ color: 'var(--accent-cyan)' }}>Calculation:</strong> {guide.calculation}</div>
          <div><strong>Influenced by:</strong> {guide.influencedBy}</div>
          <div><strong style={{ color: '#6ee7b7' }}>Interpret:</strong> {guide.interpretation}</div>
          <div style={{ color: 'var(--accent-amber)', marginTop: '0.15rem' }}>
            <strong>Limit:</strong> {guide.limitations}
          </div>
          <ParamPictures id={guide.id} side="out" />
        </div>
      )}
    </span>
  );
}
