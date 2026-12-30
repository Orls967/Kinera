import { Check, Download, PlayCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { assetUrl, listAssets } from '../../assets/assets';
import { loadAssetJson } from '../../assets/useAssetJson';
import { AssetImage } from '../../shared/AssetImage';
import { useUiStore } from '../../store/useUiStore';
import { useKineraStore } from '../../store/useKineraStore';
import { parseScenario, type LoadedScenario, type ScenarioFile } from './scenarios';

/** Names for the files that carry no title of their own. */
const TITLES: Record<string, string> = {
  '01': 'Highway cruise, front-wheel drive',
  '02': 'Full-throttle launch, rear-wheel drive',
  '03': 'Ice on one side, open differential',
  '04': 'Ice on one side, locked differential',
  '05': 'Low range on a gravel climb',
  '06': '4H on dry pavement in a turn',
  '07': 'Motor above base speed',
  '08': 'Front and rear motor split',
  '09': 'Regenerative braking',
  '10': 'Empty battery cutoff',
  '11': 'Climbing a 15% grade',
  '12': 'Run up to top speed',
  '13': 'Understeer with the weight forward',
  '14': 'Oversteer with the weight rearward',
  '15': 'Past the limit of the linear model',
  '16': 'Wet stop with ABS on',
  '17': 'Wet stop with ABS off',
  '18': 'Full throttle in a gravel corner',
  '19': 'Seven cars, dry road, matched baseline',
  '20': 'Seven cars, snow, native mass',
};

interface Entry {
  nr: string;
  json: string;
  image: string;
}
const ENTRIES: Entry[] = [
  ...listAssets('assets/scenarios'),
  ...listAssets('assets/scenarios-ext'),
]
  .filter((p) => p.endsWith('.kinera.json'))
  .map((json) => {
    const ext = json.includes('scenarios-ext');
    return {
      nr: /scen-?(\d\d)/.exec(json)?.[1] ?? '',
      json,
      image: json.replace('.kinera.json', ext ? '-preview.svg' : '.svg'),
    };
  });

export function applyScenario(s: LoadedScenario) {
  const store = useKineraStore.getState();
  store.setActiveConfigId(s.configId);
  store.updateSimParams(s.settings);
  store.setSimResults({ simError: null });
  store.setSimActiveTab(s.tab);
  if (s.subTab) store.setDynamicsSubTab(s.subTab);
  if (s.comparison) {
    store.setComparisonConfigIds(s.comparison.ids);
    store.setMatchedBaselineLock(s.comparison.matched);
  }
}

type Filter = 'all' | LoadedScenario['tab'];
type Item = Entry & { title: string; load: LoadedScenario };

export function ScenarioLibrary({ onLoaded }: { onLoaded?: () => void }) {
  const [items, setItems] = useState<Item[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    Promise.all(
      ENTRIES.map((e) =>
        loadAssetJson<ScenarioFile>(e.json)
          .then((file) => ({
            ...e,
            title: 'title' in file ? file.title : (TITLES[e.nr] ?? e.nr),
            load: parseScenario(file),
          }))
          .catch(() => null),
      ),
    ).then((r) => live && setItems(r.filter((x): x is Item => x !== null)));
    return () => {
      live = false;
    };
  }, []);

  const shown = items.filter((i) => filter === 'all' || i.load.tab === filter);
  const group = shown.map((i) => ({ path: i.image, title: i.title }));

  return (
    <div className="kin-stack" data-testid="scenario-library">
      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }} role="group" aria-label="Filter scenarios">
        {(
          [
            ['all', `All ${items.length || ''}`],
            ['powertrain', 'Powertrain'],
            ['dynamics', 'Dynamics'],
            ['comparison', 'Comparison'],
          ] as [Filter, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            className={`kin-btn kin-btn-sm ${filter === id ? 'kin-btn-primary' : ''}`}
            onClick={() => setFilter(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="kin-asset-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 230px), 1fr))' }}>
        {shown.map((i) => (
          <div key={i.json} className="kin-scenario">
            <AssetImage path={i.image} title={i.title} group={group} />
            <strong>{i.title}</strong>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              <button
                type="button"
                className={`kin-btn kin-btn-sm ${active === i.json ? 'kin-btn-primary' : ''}`}
                style={{ flex: 1 }}
                data-testid={`load-scenario-${i.nr}`}
                onClick={() => {
                  applyScenario(i.load);
                  setActive(i.json);
                  useUiStore.getState().toast('scenario-loaded');
                  onLoaded?.();
                }}
              >
                {active === i.json ? <Check size={13} /> : <PlayCircle size={13} />}
                {active === i.json ? 'Loaded' : 'Load'}
              </button>
              <a className="kin-btn kin-btn-sm" href={assetUrl(i.json)} download aria-label={`Download ${i.title}`}>
                <Download size={13} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
