import { useState } from 'react';
import { listAssets } from '../../assets/assets';
import { VEHICLE_CONFIGURATIONS } from '../../data/configs';
import { AssetGallery, AssetImage } from '../../shared/AssetImage';
import type { ConfigId } from '../../types/kinera';

const PICTURES: Record<string, string> = {
  'ev-fwd|ev-rwd': 'cmp-ev-fwd-vs-ev-rwd',
  'ev-rwd|ev-dual-awd': 'cmp-ev-rwd-vs-ev-dual-awd',
  'ice-awd|ice-4wd': 'cmp-ice-awd-vs-4wd',
  'ice-awd|ev-dual-awd': 'cmp-ice-awd-vs-ev-dual-awd',
  'ice-fwd|ev-fwd': 'cmp-ice-fwd-vs-ev-fwd',
  'ice-fwd|ice-rwd': 'cmp-ice-fwd-vs-rwd',
  'ice-rwd|ice-awd': 'cmp-ice-rwd-vs-awd',
  'ice-rwd|ev-rwd': 'cmp-ice-rwd-vs-ev-rwd',
};
const TOPICS = ['cmp-unibody-vs-ladder', 'cmp-pmsm-vs-induction'];
const TOPIC_TITLES: Record<string, string> = {
  'cmp-unibody-vs-ladder': 'Unibody and ladder frame',
  'cmp-pmsm-vs-induction': 'Permanent magnet and induction motor',
};
const slug = (id: ConfigId) => id.replace('vehicle.config.', '');
const ORDER = VEHICLE_CONFIGURATIONS.map((c) => c.id);

/** Two cars side by side: main numbers, and an illustration for eight of the pairs. */
export function HeadToHead({ selected }: { selected: ConfigId[] }) {
  const [pair, setPair] = useState<[ConfigId, ConfigId] | null>(null);
  const [a, b] = [...(pair ?? [selected[0], selected[1]])].sort((x, y) => ORDER.indexOf(x) - ORDER.indexOf(y));
  const same = a === b;
  const card = `assets/diagrams/comparisons-matrix/cmp-pair-${slug(a)}-vs-${slug(b)}.svg`;
  const picture = PICTURES[`${slug(a)}|${slug(b)}`];
  const title = `${slug(a).toUpperCase()} and ${slug(b).toUpperCase()}`;

  const pick = (which: 0 | 1, id: ConfigId) => setPair(which === 0 ? [id, b] : [a, id]);

  return (
    <div className="kin-panel" data-testid="head-to-head">
      <div className="kin-panel-header" style={{ flexWrap: 'wrap', gap: '0.5rem' }}>
        <h3 className="kin-panel-title">Two cars side by side</h3>
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          {([a, b] as const).map((id, i) => (
            <select
              key={i}
              className="kin-select mono"
              aria-label={i === 0 ? 'First car' : 'Second car'}
              value={id}
              onChange={(e) => pick(i as 0 | 1, e.target.value as ConfigId)}
            >
              {VEHICLE_CONFIGURATIONS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code}
                </option>
              ))}
            </select>
          ))}
        </div>
      </div>
      <div className="kin-panel-body kin-stack">
        {same ? (
          <p style={{ margin: 0 }}>Choose two different cars.</p>
        ) : (
          <div className="kin-asset-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))' }}>
            <AssetImage path={card} title={`${title}: main numbers`} />
            {picture && <AssetImage path={`assets/marketing/comparisons/${picture}.webp`} title={`${title}: layout`} />}
          </div>
        )}
        <details className="kin-details">
          <summary>Construction and motor types</summary>
          <AssetGallery
            paths={listAssets('assets/marketing/comparisons').filter((p) => TOPICS.some((t) => p.includes(t)))}
            titleOf={(p) => TOPIC_TITLES[TOPICS.find((t) => p.includes(t)) ?? ''] ?? p}
            minWidth={300}
          />
        </details>
      </div>
    </div>
  );
}
