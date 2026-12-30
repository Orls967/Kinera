import { ChevronDown, ChevronUp, Compass, PlayCircle } from 'lucide-react';
import { useState } from 'react';
import { EQUATIONS } from '../../data/equations';
import { KatexMath } from '../../shared/KatexMath';
import type { SimulatorTabGuide } from '../../types/kinera';

interface Props {
  guide: SimulatorTabGuide;
  onApplyExample?: () => void;
  defaultOpen?: boolean;
}

export function SimModelGuidePanel({ guide, onApplyExample, defaultOpen = false }: Props) {
  const [open, setOpen] = useState(defaultOpen);
  const eqs = guide.governingEquationIds.map((id) => EQUATIONS[id]).filter(Boolean);

  return (
    <div className="kin-panel" style={{ borderColor: open ? 'rgba(0,229,255,0.4)' : undefined }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        data-testid={`sim-guide-toggle-${guide.id}`}
        style={{
          width: '100%',
          background: 'transparent',
          border: 'none',
          color: 'var(--text-primary)',
          padding: '0.65rem 0.9rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', fontWeight: 600 }}>
          <Compass size={15} style={{ color: 'var(--accent-cyan)' }} />
          Engineering Model Guide: {guide.title}
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.73rem', color: 'var(--text-muted)' }}>
          {open ? 'Hide Details' : 'Model, Equations, Assumptions & Example'}
          {open ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </span>
      </button>

      {open && (
        <div
          style={{
            borderTop: '1px solid var(--border-hairline)',
            padding: '0.85rem 1rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '0.85rem',
            fontSize: '0.78rem',
            lineHeight: 1.5,
            color: 'var(--text-secondary)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div>
              <strong style={{ color: 'var(--accent-cyan)' }}>1. Physical Model:</strong> {guide.physicalModel}
            </div>
            <div>
              <strong style={{ color: 'var(--accent-cyan)' }}>2. Numerical Method:</strong> {guide.numericalMethod}
            </div>
            <div>
              <strong style={{ color: 'var(--accent-cyan)' }}>3. Assumptions:</strong>
              <ul style={{ margin: '0.2rem 0 0', paddingLeft: '1.1rem' }}>
                {guide.assumptions.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>
            <div>
              <strong style={{ color: 'var(--accent-amber)' }}>4. Validity & Limitations:</strong>
              <ul style={{ margin: '0.2rem 0 0', paddingLeft: '1.1rem' }}>
                {guide.validityConditions.map((v, i) => (
                  <li key={`v-${i}`}>{v}</li>
                ))}
                {guide.limitations.map((l, i) => (
                  <li key={`l-${i}`}>{l}</li>
                ))}
              </ul>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <div>
              <strong style={{ color: 'var(--accent-cyan)' }}>5. Interpreting Results:</strong>
              <ul style={{ margin: '0.2rem 0 0', paddingLeft: '1.1rem' }}>
                {guide.interpretationGuide.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>

            <div style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 6, padding: '0.6rem 0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.25rem' }}>
                <strong style={{ color: '#6ee7b7' }}>Example Scenario: {guide.exampleScenario.title}</strong>
                {onApplyExample && (
                  <button
                    type="button"
                    className="kin-btn kin-btn-sm kin-btn-primary"
                    onClick={onApplyExample}
                    data-testid={`load-example-${guide.id}`}
                  >
                    <PlayCircle size={13} />
                    Load Example
                  </button>
                )}
              </div>
              <div style={{ marginBottom: '0.2rem' }}>{guide.exampleScenario.description}</div>
              <div style={{ color: 'var(--text-primary)' }}>
                <strong>Expected Observation:</strong> {guide.exampleScenario.expectedObservation}
              </div>
            </div>

            {eqs.length > 0 && (
              <div>
                <strong style={{ color: 'var(--accent-cyan)' }}>6. Key Governing Formulas:</strong>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.3rem' }}>
                  {eqs.slice(0, 4).map((eq) => (
                    <div key={eq.id} style={{ background: '#0e1116', border: '1px solid var(--border-hairline)', borderRadius: 6, padding: '0.35rem 0.55rem' }}>
                      <div style={{ fontSize: '0.69rem', color: 'var(--text-muted)' }}>{eq.name}</div>
                      <KatexMath latex={eq.latex} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
