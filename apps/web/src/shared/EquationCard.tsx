import { REFERENCES } from '../data/references';
import { EQUATIONS } from '../data/equations';
import { equationPictures } from '../assets/learningAssets';
import { assetUrl } from '../assets/assets';
import type { EquationClass } from '../types/kinera';
import { AssetImage } from './AssetImage';
import { KatexMath } from './KatexMath';

const MODEL_CLASS: Record<EquationClass, { file: string; alt: string }> = {
  exact_identity: { file: 'exact-identity', alt: 'Exact identity: exact by definition' },
  idealized_model: { file: 'idealized-model', alt: 'Idealized model: physics law, ideal parts' },
  educational_approximation: { file: 'educational-approx', alt: 'Educational approximation: simplified for learning' },
  empirical_map: { file: 'empirical-map', alt: 'Empirical map: curve read from a table' },
};

/** One equation with its symbols, limits and pictures. */
export function EquationCard({ id, showSource = false }: { id: string; showSource?: boolean }) {
  const eq = EQUATIONS[id];
  if (!eq) return null;
  const ref = REFERENCES[eq.referenceId];
  const pictures = equationPictures(id);
  return (
    <div className="kin-equation">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
        <strong style={{ fontSize: '0.88rem' }}>{eq.name}</strong>
        <img
          src={assetUrl(`assets/ui/badges/badge-${MODEL_CLASS[eq.modelClass].file}.svg`)}
          alt={MODEL_CLASS[eq.modelClass].alt}
          width={164}
          height={40}
        />
      </div>
      <div style={{ margin: '0.5rem 0', overflowX: 'auto' }}>
        <KatexMath latex={eq.latex} displayMode />
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.45rem' }}>
        {eq.variables.map((v) => (
          <span key={v.symbol} className="kin-badge" style={{ fontSize: '0.72rem' }}>
            <KatexMath latex={v.symbol} /> : {v.meaning} [{v.unit}]
          </span>
        ))}
      </div>
      <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
        <strong>Assumptions:</strong> {eq.assumptions} · <strong>Valid for:</strong> {eq.validityLimits}
      </div>
      {showSource && ref && (
        <div style={{ marginTop: '0.45rem', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
          Source ({ref.verificationStatus}): {ref.citation}
        </div>
      )}
      <details className="kin-details" style={{ marginTop: '0.55rem' }}>
        <summary>Picture, unit check and rearranged forms</summary>
        <div className="kin-asset-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 220px), 1fr))' }}>
          {pictures.map((p) => (
            <AssetImage key={p.path} path={p.path} title={p.title} group={pictures} />
          ))}
        </div>
      </details>
    </div>
  );
}
