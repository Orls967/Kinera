import { AlertTriangle, ArrowRight, BookOpen, CheckCircle2, Layers, Link2, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { assetTitle, idToDashes } from '../../assets/assets';
import { DOMAIN_LEARNING, insightAssets } from '../../assets/learningAssets';
import { DYNAMICS_MODEL_INFO } from '../../data/componentKnowledge';
import { COMPONENT_BY_ID } from '../../data/components';
import { ENGINEERING_INSIGHTS } from '../../data/insights';
import { TECHNICAL_LIBRARY_MODULES } from '../../data/library';
import { AssetImage } from '../../shared/AssetImage';
import { EquationCard } from '../../shared/EquationCard';
import { ReferenceList } from '../../shared/ReferenceList';
import { Icon, StateArt } from '../../shared/Icon';
import { TOPICS_ID } from '../../i18n/indonesian';
import { useT } from '../../i18n/useT';
import { useUiStore } from '../../store/useUiStore';
import { useKineraStore } from '../../store/useKineraStore';
import { Problems, Quiz } from '../learning/Quiz';
import type { InsightDomain } from '../../types/kinera';

const DOMAINS: { id: 'all' | InsightDomain; label: string; icon?: string }[] = [
  { id: 'all', label: 'All Topics (37)' },
  { id: 'powertrain-fundamentals', label: 'Powertrain Fundamentals (10)', icon: 'domain/ico-domain-powertrain' },
  { id: 'vehicle-architecture', label: 'Vehicle Architecture (9)', icon: 'domain/ico-domain-architecture' },
  { id: 'vehicle-dynamics', label: 'Vehicle Dynamics (10)', icon: 'domain/ico-domain-dynamics' },
  { id: 'ev-engineering', label: 'EV Engineering (8)', icon: 'domain/ico-domain-ev' },
];

const TOPICS = ENGINEERING_INSIGHTS.map((topic, i) => ({ ...topic, indonesian: TOPICS_ID[i] }));

export function InsightsPage() {
  const navigate = useNavigate();
  const setActiveConfigId = useKineraStore((s) => s.setActiveConfigId);
  const selectComponent = useKineraStore((s) => s.selectComponent);
  const setSimActiveTab = useKineraStore((s) => s.setSimActiveTab);
  const setDynamicsSubTab = useKineraStore((s) => s.setDynamicsSubTab);
  const selectedInsightId = useKineraStore((s) => s.selectedInsightId);
  const setSelectedInsightId = useKineraStore((s) => s.setSelectedInsightId);
  const setSelectedLibraryModuleId = useKineraStore((s) => s.setSelectedLibraryModuleId);

  const t = useT();
  const lang = useUiStore((s) => s.lang);
  const [domain, setDomain] = useState<'all' | InsightDomain>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TOPICS.filter(
      (topic) =>
        (domain === 'all' || topic.group === domain) &&
        (!q ||
          [topic.title, topic.summary, topic.indonesian.title, topic.indonesian.summary].some((s) => s.toLowerCase().includes(q))),
    );
  }, [domain, search]);

  const activeId = selectedInsightId ?? filtered[0]?.id;
  const activeTopic = ENGINEERING_INSIGHTS.find((topic) => topic.id === activeId) ?? ENGINEERING_INSIGHTS[0];

  const pictures = insightAssets(activeTopic.id);
  const practice = DOMAIN_LEARNING[activeTopic.group];

  const handleOpenSimLink = () => {
    if (activeTopic.simLink.configId) {
      setActiveConfigId(activeTopic.simLink.configId);
    }
    if (activeTopic.simLink.route === '/simulator') {
      if (activeTopic.simLink.tab === 'powertrain' || activeTopic.simLink.tab === 'dynamics' || activeTopic.simLink.tab === 'comparison') {
        setSimActiveTab(activeTopic.simLink.tab);
      }
      if (
        activeTopic.simLink.subTab === 'longitudinal' ||
        activeTopic.simLink.subTab === 'lateral' ||
        activeTopic.simLink.subTab === 'braking' ||
        activeTopic.simLink.subTab === 'traction'
      ) {
        setDynamicsSubTab(activeTopic.simLink.subTab);
      }
    }
    navigate(activeTopic.simLink.route);
  };

  return (
    <div style={{ maxWidth: 1600, margin: '0 auto', padding: '1rem 1.25rem 2.5rem', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.9rem' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', margin: '0 0 0.2rem' }}>
            {t('Engineering Insights')}
          </h1>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            37 structured automotive engineering concepts linked directly to 3D components, Technical Library modules, and Rust/WASM simulations
          </div>
        </div>
        <div style={{ position: 'relative', minWidth: 260 }}>
          <Search size={14} style={{ position: 'absolute', left: 10, top: 10, color: 'var(--text-muted)' }} />
          <input
            type="search"
            className="kin-input"
            placeholder={t('Search insights...')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', paddingLeft: '1.9rem' }}
            aria-label="Search engineering insights"
          />
        </div>
      </div>

      {/* Domain Filter Pills */}
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
        {DOMAINS.map((d) => (
          <button
            key={d.id}
            type="button"
            className={`kin-btn kin-btn-sm ${domain === d.id ? 'kin-btn-primary' : ''}`}
            onClick={() => setDomain(d.id)}
          >
            {d.icon && <Icon name={d.icon} />}
            {t(d.label)}
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <StateArt name="state-no-search-results" alt="No results. Try another word or clear the filter.">
          <button type="button" className="kin-btn" onClick={() => { setSearch(''); setDomain('all'); }}>
            {t('Clear the filter')}
          </button>
        </StateArt>
      )}

      <div className="kin-reader">
        {/* Topic List */}
        <aside className="kin-panel" style={{ maxHeight: '72vh', overflowY: 'auto', padding: '0.6rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }} data-testid="insights-topic-list">
            {filtered.map((topic) => {
              const active = topic.id === activeTopic.id;
              const shown = lang === 'id' ? topic.indonesian : topic;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedInsightId(topic.id)}
                  style={{
                    textAlign: 'left',
                    padding: '0.6rem 0.7rem',
                    borderRadius: 6,
                    border: active ? '1px solid var(--accent-cyan)' : '1px solid var(--border-hairline)',
                    background: active ? 'var(--accent-cyan-dim)' : 'rgba(14,17,22,0.5)',
                    color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: '0.84rem', marginBottom: '0.18rem' }}>{shown.title}</div>
                  <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>{shown.summary}</div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Topic Detail */}
        <article className="kin-panel" style={{ padding: '1.25rem 1.4rem' }} data-testid="insight-detail">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.6rem' }}>
            <span className="kin-badge kin-badge-cyan mono">{activeTopic.id}</span>
            <span className="kin-badge">{activeTopic.group}</span>
          </div>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', margin: '0 0 0.45rem' }}>
            {activeTopic.title}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.55, margin: '0 0 0.85rem' }}>
            {activeTopic.summary}
          </p>

          {/* Prerequisites Navigation */}
          {activeTopic.prerequisites.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Prerequisites:</span>
              {activeTopic.prerequisites.map((preId) => {
                const pre = ENGINEERING_INSIGHTS.find((topic) => topic.id === preId);
                return (
                  <button
                    key={preId}
                    type="button"
                    className="kin-btn kin-btn-sm"
                    style={{ fontSize: '0.72rem', padding: '0.18rem 0.5rem' }}
                    onClick={() => {
                      setDomain('all');
                      setSelectedInsightId(preId);
                    }}
                  >
                    <Link2 size={11} />
                    {pre?.title ?? preId}
                  </button>
                );
              })}
            </div>
          )}

          {lang === 'id' && (
            <div lang="id">
              <AssetImage
                path={`assets/i18n/id/insights/id-${idToDashes(activeTopic.id)}.svg`}
                title={`Ringkasan: ${TOPICS_ID[ENGINEERING_INSIGHTS.indexOf(activeTopic)].title}`}
                style={{ marginBottom: '1rem', maxWidth: 620 }}
              />
            </div>
          )}

          <AssetImage path={pictures.hero} title={activeTopic.title} style={{ marginBottom: '1rem', maxWidth: 860 }} />

          {/* Learning Objectives */}
          <div style={{ background: 'rgba(14,17,22,0.65)', border: '1px solid var(--border-hairline)', borderRadius: 8, padding: '0.85rem 1rem', marginBottom: '1rem' }}>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--accent-cyan)', fontWeight: 600, marginBottom: '0.4rem' }}>
              Learning Objectives
            </div>
            <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.3rem', fontSize: '0.85rem' }}>
              {activeTopic.learningObjectives.map((obj, idx) => (
                <li key={idx}>{obj}</li>
              ))}
            </ul>
          </div>

          {/* Physical Background & Core Operating Principle */}
          {(activeTopic.background || activeTopic.corePrinciple) && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem', marginBottom: '1rem' }}>
              {activeTopic.background && (
                <div style={{ background: 'rgba(14,17,22,0.5)', border: '1px solid var(--border-hairline)', borderRadius: 8, padding: '0.8rem 0.95rem' }}>
                  <div style={{ fontSize: '0.73rem', textTransform: 'uppercase', color: 'var(--metal-silver)', fontWeight: 600, marginBottom: '0.3rem' }}>
                    Engineering Background
                  </div>
                  <div style={{ fontSize: '0.84rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    {activeTopic.background}
                  </div>
                </div>
              )}
              {activeTopic.corePrinciple && (
                <div style={{ background: 'rgba(0,229,255,0.05)', border: '1px solid rgba(0,229,255,0.25)', borderRadius: 8, padding: '0.8rem 0.95rem' }}>
                  <div style={{ fontSize: '0.73rem', textTransform: 'uppercase', color: 'var(--accent-cyan)', fontWeight: 600, marginBottom: '0.3rem' }}>
                    Core Operating Principle
                  </div>
                  <div style={{ fontSize: '0.84rem', lineHeight: 1.55, color: 'var(--text-primary)' }}>
                    {activeTopic.corePrinciple}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Detailed Technical Explanation */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1rem' }}>
            {activeTopic.explanation.map((p, i) => (
              <p key={i} style={{ margin: 0, fontSize: '0.89rem', lineHeight: 1.6, color: 'var(--text-primary)' }}>
                {p}
              </p>
            ))}
          </div>

          <div className="kin-pair" style={{ marginBottom: '1rem' }}>
            {pictures.animated.map((path) => (
              <AssetImage key={path} path={path} title={assetTitle(path, /^anim-svg-\d\d-/)} caption />
            ))}
            <AssetImage path={pictures.check} title={`Quick check: ${activeTopic.title}`} />
          </div>

          {/* Equations with Variables & SI Units */}
          {activeTopic.equationIds.length > 0 && (
            <div style={{ marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--metal-silver)', margin: '0 0 0.5rem' }}>
                Governing Equations, Variables & Assumptions
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {activeTopic.equationIds.map((eqId) => (
                  <EquationCard key={eqId} id={eqId} />
                ))}
              </div>
            </div>
          )}

          {/* Worked Numerical Example */}
          <div style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 8, padding: '0.85rem 1rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#6ee7b7', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
              <CheckCircle2 size={15} />
              Worked Numerical Example
            </div>
            <div style={{ fontSize: '0.85rem', marginBottom: '0.35rem', fontWeight: 500 }}>{activeTopic.workedExample.prompt}</div>
            {activeTopic.workedExample.steps && activeTopic.workedExample.steps.length > 0 && (
              <ol style={{ margin: '0 0 0.45rem', paddingLeft: '1.2rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {activeTopic.workedExample.steps.map((st, idx) => (
                  <li key={idx}>{st}</li>
                ))}
              </ol>
            )}
            <div className="mono" style={{ fontSize: '0.82rem', color: 'var(--text-primary)', marginBottom: activeTopic.workedExample.interpretation ? '0.3rem' : 0 }}>
              Result: {activeTopic.workedExample.resultSummary}
            </div>
            {activeTopic.workedExample.interpretation && (
              <div style={{ fontSize: '0.8rem', color: '#a7f3d0', lineHeight: 1.45 }}>
                <strong>Interpretation:</strong> {activeTopic.workedExample.interpretation}
              </div>
            )}
          </div>

          {/* Practical Application & System Relationships */}
          {(activeTopic.practicalApplication || activeTopic.systemRelationships) && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem', marginBottom: '1rem' }}>
              {activeTopic.practicalApplication && (
                <div style={{ background: 'rgba(14,17,22,0.55)', border: '1px solid var(--border-hairline)', borderRadius: 8, padding: '0.75rem 0.9rem' }}>
                  <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: 'var(--accent-cyan)', fontWeight: 600, marginBottom: '0.25rem' }}>
                    Practical Automotive Application
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {activeTopic.practicalApplication}
                  </div>
                </div>
              )}
              {activeTopic.systemRelationships && (
                <div style={{ background: 'rgba(14,17,22,0.55)', border: '1px solid var(--border-hairline)', borderRadius: 8, padding: '0.75rem 0.9rem' }}>
                  <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: 'var(--accent-amber)', fontWeight: 600, marginBottom: '0.25rem' }}>
                    Relationship With Other Systems
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {activeTopic.systemRelationships}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Assumptions & Limitations */}
          {activeTopic.assumptionsAndLimitations && activeTopic.assumptionsAndLimitations.length > 0 && (
            <div style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.28)', borderRadius: 8, padding: '0.75rem 0.95rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent-amber)', fontSize: '0.76rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                <AlertTriangle size={14} />
                Model Assumptions & Limitations
              </div>
              <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                {activeTopic.assumptionsAndLimitations.map((lim, i) => (
                  <li key={i}>{lim}</li>
                ))}
              </ul>
            </div>
          )}

          <details className="kin-details" style={{ marginBottom: '1rem' }}>
            <summary>Study cards to save or print</summary>
            <div className="kin-asset-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))' }}>
              {pictures.cards.map((c) => (
                <AssetImage key={c.path} path={c.path} title={c.title} group={pictures.cards} />
              ))}
            </div>
          </details>

          {/* Linked Components, Library Modules & Sim Deep Link */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', borderTop: '1px solid var(--border-hairline)', paddingTop: '0.85rem' }}>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {activeTopic.componentIds.map((cid) => {
                const dyn = DYNAMICS_MODEL_INFO[cid];
                if (dyn) {
                  return (
                    <button
                      key={cid}
                      type="button"
                      className="kin-btn kin-btn-sm mono"
                      onClick={() => {
                        setActiveConfigId(activeTopic.simLink.configId ?? dyn.defaultConfigId);
                        setSimActiveTab('dynamics');
                        setDynamicsSubTab(dyn.subTab);
                        navigate('/simulator');
                      }}
                    >
                      {dyn.name}
                    </button>
                  );
                }
                return (
                  <button
                    key={cid}
                    type="button"
                    className="kin-btn kin-btn-sm mono"
                    onClick={() => {
                      if (activeTopic.simLink.configId) setActiveConfigId(activeTopic.simLink.configId);
                      selectComponent(cid);
                      navigate('/anatomy');
                    }}
                  >
                    {COMPONENT_BY_ID[cid]?.name ?? cid}
                  </button>
                );
              })}

              {(activeTopic.relatedLibraryIds ?? []).map((modId) => {
                const mod = TECHNICAL_LIBRARY_MODULES.find((m) => m.id === modId);
                if (!mod) return null;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    className="kin-btn kin-btn-sm"
                    style={{ borderColor: 'rgba(0,229,255,0.4)' }}
                    onClick={() => {
                      setSelectedLibraryModuleId(mod.id);
                      navigate('/library');
                    }}
                  >
                    <Layers size={12} />
                    Module {mod.number}: {mod.title}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="kin-btn kin-btn-sm kin-btn-primary"
              onClick={handleOpenSimLink}
            >
              <BookOpen size={13} />
              {activeTopic.simLink.label}
              <ArrowRight size={13} />
            </button>
          </div>

          <div style={{ marginTop: '0.85rem' }}>
            <ReferenceList ids={activeTopic.referenceIds} />
          </div>

          <h3 style={{ fontSize: '0.95rem', margin: '1.4rem 0 0.6rem' }}>Practice: {practice.label}</h3>
          <div className="kin-stack">
            <Quiz key={practice.quiz} path={practice.quiz} title={`${practice.label} quiz`} certificate={practice.certificate} />
            <details className="kin-details">
              <summary>Open problems with answers</summary>
              <Problems problems={practice.problems} />
            </details>
          </div>
        </article>
      </div>
    </div>
  );
}
