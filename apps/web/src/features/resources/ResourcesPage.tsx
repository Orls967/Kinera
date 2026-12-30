import { useSearchParams } from 'react-router-dom';
import { listAssets } from '../../assets/assets';
import { useAssetJson } from '../../assets/useAssetJson';
import { TECHNICAL_LIBRARY_MODULES } from '../../data/library';
import { useT } from '../../i18n/useT';
import { DataFiles } from './DataFiles';
import { Roadmap } from './Roadmap';
import { SheetSet } from './SheetSet';

const moduleTitle = (path: string) => {
  const n = Number(/mod-?(\d\d)/.exec(path)?.[1]);
  return `${n}. ${TECHNICAL_LIBRARY_MODULES[n - 1].title}`;
};

const LABS = [
  'Power from torque and speed',
  'Best engine speed for changing up',
  'Electric against combustion drive',
  'Differentials on a split surface',
  'Transfer case and driveline wind-up',
  'Battery voltage under load',
  'Constant torque, then constant power',
  'Forces against the car',
  'Load transfer at launch',
  'Center of gravity and cornering balance',
  'Sharing grip between turning and driving',
  'Stopping distance and ABS',
];

function Teaching() {
  const t = useT();
  const tracks = useAssetJson<{ tracks: { id: string; title: string; estimatedMinutes: number }[] }>('assets/tokens/curriculum-learning-tracks.json')?.tracks;
  return (
    <>
      <SheetSet title={t('Slides')} note={t('Eight 16:9 slides for a lecture.')} paths={listAssets('assets/education/slides')} strip={/^slide-/} paper="A4 landscape" minWidth={260} />
      <SheetSet
        title={t('Lab sheets')}
        note={t('Each sheet lists the simulator settings, a table to fill in and three questions.')}
        paths={listAssets('assets/education/lab-sheets')}
        titleOf={(p) => {
          const n = Number(/sheet-(\d\d)/.exec(p)?.[1]);
          return `${n}. ${LABS[n - 1]}`;
        }}
        paper="A4"
      />
      <SheetSet title={t('Wall posters')} paths={listAssets('assets/education/posters-a3')} strip={/^poster-a3-/} paper="A3" />
      <SheetSet title={t('Flashcards')} note={t('Four cards per page, to cut out.')} paths={listAssets('assets/education/flashcards-a4')} titleOf={moduleTitle} paper="A4" />
      <SheetSet title={t('Module summaries')} paths={listAssets('assets/marketing/cheatsheets')} titleOf={moduleTitle} paper="A4" />
      <SheetSet title={t('Data sheets')} note={t('One page for each vehicle, plus the equations, units and glossary.')} paths={listAssets('assets/marketing/spec-sheets')} strip={/^datasheet-/} paper="A4" />
      <SheetSet title={t('Covers for printed packs')} paths={listAssets('assets/marketing/covers')} strip={/^cover-/} paper="A4" />
      <SheetSet title={t('Learning tracks')} paths={listAssets('assets/education/journeys')} strip={/^journey-map-/} minWidth={320}>
        {tracks && (
          <ul className="kin-code-list" style={{ marginTop: '0.8rem' }}>
            {tracks.map((track) => (
              <li key={track.id}>
                <strong className="mono">{track.id}</strong> {track.title}: {track.estimatedMinutes} min
              </li>
            ))}
          </ul>
        )}
      </SheetSet>
      <SheetSet title={t('Who KINERA is for')} paths={listAssets('assets/education/personas')} strip={/^persona-\d\d-/} minWidth={260} />
      <SheetSet title={t('Subject badges')} note={t('For a certificate or a class page.')} paths={listAssets('assets/roadmap').filter((p) => p.includes('/ui-quiz-badge-'))} strip={/^ui-quiz-badge-/} minWidth={130} />
    </>
  );
}

function MediaKit() {
  const t = useT();
  const promo = listAssets('assets/marketing/promo-kit');
  return (
    <>
      <SheetSet title={t('Logos')} paths={listAssets('icons', '.svg').filter((p) => p.includes('/brand-logo-'))} strip={/^brand-/} minWidth={220} />
      <SheetSet title={t('Screens of the app')} paths={[...listAssets('assets/ui/mockups'), ...listAssets('og').filter((p) => p.includes('pwa-screenshot'))]} strip={/^(mockup|pwa-screenshot)-/} minWidth={260} />
      <SheetSet title={t('Presentation stories')} paths={promo.filter((p) => p.includes('/story-'))} strip={/^story-/} minWidth={260} />
      <SheetSet
        title={t('Link previews and social banners')}
        paths={['assets/marketing/github-social-preview.png', 'og/og-image-main.png', 'og/twitter-card-large.png', 'assets/marketing/poster-7-configs-comparison.png', ...promo.filter((p) => p.includes('/social-'))]}
        strip={/^social-/}
        minWidth={260}
      />
      <SheetSet title={t('Release banners')} note={t('Versions 1.2 and 2.0 are planned, not released.')} paths={listAssets('assets/marketing/releases')} strip={/^release-banner-/} minWidth={300} />
      <SheetSet title={t('Badges')} paths={listAssets('assets/marketing/badges')} strip={/^badge-/} minWidth={200} />
    </>
  );
}

function Architecture() {
  const t = useT();
  const qa = listAssets('assets/diagrams/qa-validation');
  return (
    <>
      <SheetSet title={t('System architecture')} paths={listAssets('assets/docs/architecture')} strip={/^arch-/} minWidth={260} />
      <SheetSet title={t('Vehicle engineering')} paths={listAssets('assets/docs/engineering')} strip={/^doc-\d\d-/} minWidth={260} />
      <SheetSet title={t('Product, simulation and operation')} paths={listAssets('assets/docs/product-ops')} strip={/^doc-\d\d-/} minWidth={260} />
      <SheetSet title={t('Data contracts and quality')} paths={listAssets('assets/docs/contracts-qa')} strip={/^doc-\d\d-/} minWidth={260} />
      <SheetSet title={t('Measured figures')} note={t('Drawn from runs of the simulation engine.')} paths={listAssets('assets/marketing/promo-kit').filter((p) => p.includes('/paper-'))} strip={/^paper-fig/} minWidth={300} />
      <SheetSet title={t('Engine checks: scenarios')} note={t('Each card shows the input, the expected answer and what the engine returned.')} paths={qa.filter((p) => p.includes('-sim-'))} strip={/^qa-test-/} minWidth={260} />
      <SheetSet title={t('Engine checks: edge cases')} paths={qa.filter((p) => p.includes('-edge-'))} strip={/^qa-test-/} minWidth={260} />
      <SheetSet title={t('Engine checks: vehicle layouts')} paths={qa.filter((p) => !/-(sim|edge)-/.test(p))} strip={/^qa-test-/} minWidth={260} />
    </>
  );
}

const PARTS = ['teaching', 'roadmap', 'media', 'architecture', 'data'] as const;
type Part = (typeof PARTS)[number];
const VIEWS: Record<Part, () => JSX.Element> = { teaching: Teaching, roadmap: Roadmap, media: MediaKit, architecture: Architecture, data: DataFiles };

export function ResourcesPage() {
  const t = useT();
  const [params, setParams] = useSearchParams();
  const part = PARTS.find((p) => p === params.get('part')) ?? 'teaching';
  const labels: Record<Part, string> = {
    teaching: t('Teaching material'),
    roadmap: t('Planned work'),
    media: t('Media kit'),
    architecture: t('Architecture and checks'),
    data: t('Data and offline use'),
  };
  const View = VIEWS[part];

  return (
    <div style={{ maxWidth: 1600, margin: '0 auto', padding: '1rem 1.25rem 2.5rem', width: '100%' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', margin: '0 0 0.2rem' }}>{t('Resources')}</h1>
      <p style={{ margin: '0 0 0.9rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
        {t('Slides, posters, lab sheets, planned models and technical drawings to view, print or download.')}
      </p>
      <nav aria-label={t('Resources')} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.9rem' }}>
        {PARTS.map((p) => (
          <button
            key={p}
            type="button"
            className={`kin-btn kin-btn-sm ${p === part ? 'kin-btn-primary' : ''}`}
            aria-current={p === part ? 'page' : undefined}
            onClick={() => setParams({ part: p })}
            data-testid={`resources-${p}`}
          >
            {labels[p]}
          </button>
        ))}
      </nav>
      <div className="kin-stack" style={{ gap: '0.9rem' }}>
        <View />
      </div>
    </div>
  );
}
