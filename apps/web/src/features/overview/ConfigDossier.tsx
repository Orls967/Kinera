import { useState } from 'react';
import { listAssets } from '../../assets/assets';
import { AssetGallery, AssetImage } from '../../shared/AssetImage';
import { useT } from '../../i18n/useT';
import { Icon } from '../../shared/Icon';
import { useUiStore } from '../../store/useUiStore';
import type { ConfigId, VehicleConfiguration } from '../../types/kinera';

const D = 'assets/diagrams';

export const configSlug = (id: ConfigId) => id.replace('vehicle.config.', '');

const VIEW_LABELS: Record<string, string> = {
  'chassis-reveal': 'Chassis visible',
  'powertrain-reveal': 'Powertrain visible',
  'exploded-100': 'Exploded',
  'front-axle': 'Front axle',
  'rear-axle': 'Rear axle',
  'side-profile': 'Side',
  'top-plan': 'Top',
  'underbody-drivetrain': 'Drivetrain, low angle',
  'powertrain-focus': 'Powertrain',
};

/** Animated energy paths that apply to a configuration. */
export function powerFlowDiagrams(slug: string): { path: string; title: string }[] {
  const at = (name: string, title: string) => ({ path: `${D}/powerflow-animated/pf-anim-${name}.svg`, title });
  if (slug === 'ice-4wd') {
    return [
      at('ice-4wd-2h', '2H, rear axle only'),
      at('ice-4wd-4h', '4H, both axles locked'),
      at('ice-4wd-4l', '4L, low range'),
    ];
  }
  if (slug === 'ev-dual-awd') return [at('ev-dual-awd', 'Driving'), at('ev-regen-dual', 'Regenerative braking')];
  return [at(slug, 'Driving')];
}

const TABS = [
  { id: 'layout', label: 'Layout' },
  { id: 'views', label: 'Three views' },
  { id: 'flow', label: 'Power flow' },
  { id: 'performance', label: 'Performance' },
  { id: 'mass', label: 'Mass' },
  { id: 'energy', label: 'Energy' },
  { id: 'pictures', label: 'Pictures' },
] as const;
type TabId = (typeof TABS)[number]['id'];

const NOTES: Record<TabId, string> = {
  layout: 'Where the parts sit, seen from above, with the distances the simulator uses.',
  views: 'Side, front and top outlines with the measured wheelbase, track and center of gravity.',
  flow: 'The path energy takes from its source to the driven tires.',
  performance: 'Wheel force against speed, with the road load on level ground and on grades.',
  mass: 'An estimated split of the curb mass. The total matches the simulator; the shares are typical values.',
  energy: 'Where the stored energy goes at a steady operating point. Typical values, not a simulator result.',
  pictures: 'Still views from the 3D model.',
};

/** Drawings and stills of one configuration. */
export function ConfigDossier({ config }: { config: VehicleConfiguration }) {
  const [tab, setTab] = useState<TabId>('layout');
  const slug = configSlug(config.id);
  const lang = useUiStore((s) => s.lang);
  const t = useT();
  const single: Partial<Record<TabId, { path: string; title: string }>> = {
    layout: { path: `${D}/configs/blueprint-${slug}.svg`, title: `${config.code} layout` },
    views: { path: `${D}/blueprints-3view/bp3v-${slug}.svg`, title: `${config.code} three views` },
    performance: { path: `${D}/config-perf-sheets/perf-sheet-${slug}.svg`, title: `${config.code} wheel force and road load` },
    mass: { path: `${D}/mass-packaging/mass-${slug}.svg`, title: `${config.code} mass split` },
    energy: { path: `${D}/energy-sankey/sankey-${slug}.svg`, title: `${config.code} energy balance` },
  };
  const image = single[tab];
  const flows = powerFlowDiagrams(slug);
  const stills = [
    ...listAssets('assets/renders/states').filter((p) => p.includes(`/state-${slug}-`)),
    ...listAssets('assets/renders/camera-presets').filter((p) => p.includes(`/cam-${slug}-`)),
  ];

  return (
    <section className="kin-panel" style={{ marginBottom: '1.25rem' }} data-testid="config-dossier">
      <div className="kin-panel-header" style={{ flexWrap: 'wrap', gap: '0.5rem' }}>
        <h2 className="kin-panel-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Icon name={`layouts/ico-layout-${slug}`} size={28} />
          {config.code} {t('drawings')}
        </h2>
        <div role="tablist" aria-label="Configuration drawings" style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              className={`kin-btn kin-btn-sm ${tab === item.id ? 'kin-btn-primary' : ''}`}
              onClick={() => setTab(item.id)}
            >
              {t(item.label)}
            </button>
          ))}
        </div>
      </div>
      <div className="kin-panel-body">
        <p style={{ margin: '0 0 0.8rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{NOTES[tab]}</p>
        {lang === 'id' && tab === 'layout' && (
          <AssetImage path={`assets/i18n/id/id-cfg-${slug}.svg`} title={`Ringkasan ${config.code}`} style={{ maxWidth: 560, margin: '0 auto 0.8rem' }} />
        )}
        {image && (
          <AssetImage key={image.path} path={image.path} title={image.title} style={{ maxWidth: 980, margin: '0 auto' }} />
        )}
        {tab === 'flow' && (
          <AssetGallery paths={flows.map((f) => f.path)} titleOf={(p) => flows.find((f) => f.path === p)?.title ?? p} minWidth={340} />
        )}
        {tab === 'pictures' && (
          <AssetGallery
            paths={stills}
            titleOf={(p) => VIEW_LABELS[Object.keys(VIEW_LABELS).find((k) => p.endsWith(`-${k}.webp`)) ?? ''] ?? p}
            minWidth={260}
          />
        )}
      </div>
    </section>
  );
}
