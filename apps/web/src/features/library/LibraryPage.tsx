import { AlertTriangle, ArrowRight, BookOpen, CheckCircle2, Cpu, Link2, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { assetTitle, assetUrl, listAssets } from '../../assets/assets';
import { diagramPicture, moduleAssets, moduleCover, termCard } from '../../assets/learningAssets';
import { DYNAMICS_MODEL_INFO } from '../../data/componentKnowledge';
import { COMPONENT_BY_ID } from '../../data/components';
import { ENGINEERING_INSIGHTS } from '../../data/insights';
import { TECHNICAL_LIBRARY_MODULES } from '../../data/library';
import { AssetGallery, AssetImage } from '../../shared/AssetImage';
import { EquationCard } from '../../shared/EquationCard';
import { KatexMath } from '../../shared/KatexMath';
import { ReferenceList } from '../../shared/ReferenceList';
import { StateArt } from '../../shared/Icon';
import { printHtml } from '../../shared/saveFile';
import { MODULES_ID } from '../../i18n/indonesian';
import { useGlossaryId, useT } from '../../i18n/useT';
import { useUiStore } from '../../store/useUiStore';
import { useKineraStore } from '../../store/useKineraStore';
import { Quiz } from '../learning/Quiz';
import { LibraryDiagram } from './LibraryDiagrams';

function cardTitle(path: string): string {
  if (path.includes('library-worked')) return 'Worked example';
  if (path.includes('library-mechanisms')) return 'How it is built';
  if (path.includes('library-assumptions')) return 'What the model leaves out';
  return assetTitle(path, /^eq-supp-\d\d-/);
}

const summaryId = (n: number) => listAssets('assets/i18n/id').filter((p) => p.includes('/id-mod-'))[n - 1];
const labId = (n: number) => listAssets('assets/i18n/id/labs')[n - 1];

export function LibraryPage() {
  const navigate = useNavigate();
  const setActiveConfigId = useKineraStore((s) => s.setActiveConfigId);
  const selectComponent = useKineraStore((s) => s.selectComponent);
  const setSimActiveTab = useKineraStore((s) => s.setSimActiveTab);
  const setDynamicsSubTab = useKineraStore((s) => s.setDynamicsSubTab);
  const setSelectedInsightId = useKineraStore((s) => s.setSelectedInsightId);
  const selectedLibraryModuleId = useKineraStore((s) => s.selectedLibraryModuleId);
  const setSelectedLibraryModuleId = useKineraStore((s) => s.setSelectedLibraryModuleId);

  const t = useT();
  const lang = useUiStore((s) => s.lang);
  const glossaryId = useGlossaryId();
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TECHNICAL_LIBRARY_MODULES.filter(
      (m) =>
        !q ||
        MODULES_ID[m.number - 1].title.toLowerCase().includes(q) ||
        m.title.toLowerCase().includes(q) ||
        m.subtitle.toLowerCase().includes(q) ||
        m.overview.scope.toLowerCase().includes(q),
    );
  }, [search]);

  const mod =
    TECHNICAL_LIBRARY_MODULES.find((m) => m.id === selectedLibraryModuleId) ??
    filtered[0] ??
    TECHNICAL_LIBRARY_MODULES[0];

  const pictures = moduleAssets(mod.number);

  return (
    <div style={{ maxWidth: 1600, margin: '0 auto', padding: '1rem 1.25rem 2.5rem', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.9rem' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', margin: '0 0 0.2rem' }}>
            {t('Technical Library')}
          </h1>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            10 structured automotive engineering modules built on the 9-part academic reference specification
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <button type="button" className="kin-btn" onClick={() => navigate('/resources')} data-testid="open-resources">
          {t('Resources')}
        </button>
        <div style={{ position: 'relative', minWidth: 260 }}>
          <Search size={14} style={{ position: 'absolute', left: 10, top: 10, color: 'var(--text-muted)' }} />
          <input
            type="search"
            className="kin-input"
            placeholder={t('Search library modules...')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', paddingLeft: '1.9rem' }}
            aria-label="Search technical library"
          />
        </div>
        </div>
      </div>

      {filtered.length === 0 && (
        <StateArt name="state-no-search-results" alt="No results. Try another word or clear the filter.">
          <button type="button" className="kin-btn" onClick={() => setSearch('')}>
            {t('Clear the filter')}
          </button>
        </StateArt>
      )}

      <div className="kin-reader">
        {/* Module Navigation */}
        <aside className="kin-panel" style={{ padding: '0.65rem', height: 'fit-content' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.38rem' }} data-testid="library-module-list">
            {filtered.map((m) => {
              const active = m.id === mod.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedLibraryModuleId(m.id)}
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
                  <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center' }}>
                    <img src={assetUrl(moduleCover(m.number))} alt="" width={42} height={42} loading="lazy" />
                    <div>
                      <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)' }}>
                        MODULE {m.number.toString().padStart(2, '0')}
                      </div>
                      <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{lang === 'id' ? MODULES_ID[m.number - 1].title : m.title}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* 9-Part Structured Module Reader */}
        <article className="kin-panel" style={{ padding: '1.3rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1.15rem' }} data-testid="library-module-reader">
          <div>
            <span className="kin-badge kin-badge-cyan mono" style={{ marginBottom: '0.4rem' }}>
              MODULE {mod.number.toString().padStart(2, '0')} · {mod.id}
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', margin: '0.2rem 0' }}>{mod.title}</h2>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{mod.subtitle}</div>
          </div>

          {lang === 'id' && (
            <div className="kin-pair" lang="id">
              <AssetImage path={summaryId(mod.number)} title={`Ringkasan modul ${mod.number}`} />
              <div>
                <AssetImage path={labId(mod.number)} title={`Lembar praktikum ${mod.number}`} style={{ maxWidth: 220 }} />
                <button
                  type="button"
                  className="kin-btn kin-btn-sm"
                  style={{ marginTop: '0.5rem' }}
                  onClick={() => {
                    fetch(assetUrl(labId(mod.number)))
                      .then((r) => r.text())
                      .then((svg) =>
                        printHtml(
                          `<!doctype html><title>KINERA praktikum ${mod.number}</title><style>@page{size:A4;margin:0}body{margin:0}svg{display:block;width:100%;height:auto}</style>${svg}`,
                        ),
                      )
                      .catch(() => undefined);
                  }}
                >
                  Cetak lembar praktikum
                </button>
              </div>
              {mod.number === 1 && <AssetImage path="assets/i18n/id/id-guide-iso8855-si.svg" title="Sumbu ISO 8855 dan satuan SI" />}
            </div>
          )}

          {/* 1. Overview */}
          <section>
            <h3 className="kin-panel-title" style={{ marginBottom: '0.4rem' }}>1. Overview</h3>
            <p style={{ margin: '0 0 0.5rem', fontSize: '0.88rem', lineHeight: 1.55 }}>{mod.overview.scope}</p>
            <ul style={{ margin: '0 0 0.5rem', paddingLeft: '1.2rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {mod.overview.learningObjectives.map((obj, idx) => (
                <li key={idx}>{obj}</li>
              ))}
            </ul>
            {mod.overview.prerequisites.length > 0 && (
              <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center', flexWrap: 'wrap', marginTop: '0.35rem' }}>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>Prerequisites:</span>
                {mod.overview.prerequisites.map((preId) => {
                  const preMod = TECHNICAL_LIBRARY_MODULES.find((m) => m.id === preId);
                  return (
                    <button
                      key={preId}
                      type="button"
                      className="kin-btn kin-btn-sm"
                      style={{ fontSize: '0.72rem', padding: '0.18rem 0.5rem' }}
                      onClick={() => setSelectedLibraryModuleId(preId)}
                    >
                      <Link2 size={11} />
                      {preMod ? `Module ${preMod.number}: ${preMod.title}` : preId}
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* 2. Fundamentals + Technical Diagram */}
          <section>
            <h3 className="kin-panel-title" style={{ marginBottom: '0.4rem' }}>2. Fundamentals & Reference Diagram</h3>
            {mod.fundamentals.map((f, i) => (
              <p key={i} style={{ margin: '0 0 0.45rem', fontSize: '0.88rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                {f}
              </p>
            ))}
            <LibraryDiagram diagramId={mod.diagramId} />
            <div className="kin-pair" style={{ marginTop: '0.75rem' }}>
              {mod.diagramId && <AssetImage path={diagramPicture(mod.diagramId)} title={`${mod.title}: overview`} />}
              <AssetImage path={pictures.symbols} title={`${mod.title}: symbols and units`} />
            </div>
          </section>

          {/* 3. Component Breakdown */}
          <section>
            <h3 className="kin-panel-title" style={{ marginBottom: '0.45rem' }}>3. Component Breakdown</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.55rem' }}>
              {mod.componentIds.map((cid) => {
                const dyn = DYNAMICS_MODEL_INFO[cid];
                if (dyn) {
                  return (
                    <button
                      key={cid}
                      type="button"
                      className="kin-panel"
                      style={{ padding: '0.65rem', textAlign: 'left', cursor: 'pointer', background: '#0e1116' }}
                      onClick={() => {
                        setActiveConfigId(dyn.defaultConfigId);
                        setSimActiveTab('dynamics');
                        setDynamicsSubTab(dyn.subTab);
                        navigate('/simulator');
                      }}
                    >
                      <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--accent-amber)' }}>{cid}</div>
                      <div style={{ fontWeight: 600, fontSize: '0.83rem', color: 'var(--text-primary)' }}>{dyn.name}</div>
                      <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{dyn.summary}</div>
                    </button>
                  );
                }

                const c = COMPONENT_BY_ID[cid];
                return (
                  <button
                    key={cid}
                    type="button"
                    className="kin-panel"
                    style={{ padding: '0.65rem', textAlign: 'left', cursor: 'pointer', background: '#0e1116' }}
                    onClick={() => {
                      if (c?.vehicleConfigurations[0]) setActiveConfigId(c.vehicleConfigurations[0]);
                      selectComponent(cid);
                      navigate('/anatomy');
                    }}
                  >
                    <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--accent-cyan)' }}>{cid}</div>
                    <div style={{ fontWeight: 600, fontSize: '0.83rem', color: 'var(--text-primary)' }}>{c?.name ?? cid}</div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{c?.primaryFunction}</div>
                  </button>
                );
              })}
            </div>
            <div style={{ maxWidth: 560, marginTop: '0.75rem' }}>
              <AssetImage path={pictures.applications} title={`${mod.title}: which cars use it`} />
            </div>
          </section>

          {/* 4. Operating Principles & Mechanisms */}
          <section>
            <h3 className="kin-panel-title" style={{ marginBottom: '0.4rem' }}>4. Operating Principles & Mechanisms</h3>
            <ul style={{ margin: '0 0 0.5rem', paddingLeft: '1.2rem', fontSize: '0.87rem', lineHeight: 1.6 }}>
              {mod.operatingPrinciples.map((op, i) => (
                <li key={i}>{op}</li>
              ))}
            </ul>
            {mod.mechanismsAndAnatomy && mod.mechanismsAndAnatomy.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.45rem' }}>
                {mod.mechanismsAndAnatomy.map((mech, i) => (
                  <div
                    key={i}
                    style={{
                      background: 'rgba(14,17,22,0.6)',
                      border: '1px solid var(--border-hairline)',
                      borderRadius: 6,
                      padding: '0.55rem 0.7rem',
                      fontSize: '0.82rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.5,
                    }}
                  >
                    {mech}
                  </div>
                ))}
              </div>
            )}
            <AssetImage path={pictures.principle} title={`${mod.title}: how it works`} style={{ marginTop: '0.75rem' }} />
            <div className="kin-pair" style={{ marginTop: '0.75rem' }}>
              {pictures.animated.map((path) => (
                <AssetImage key={path} path={path} title={assetTitle(path, /^anim-svg-\d\d-/)} caption />
              ))}
            </div>
          </section>

          {/* 5. Equations, Mathematical Models & Worked Examples */}
          <section>
            <h3 className="kin-panel-title" style={{ marginBottom: '0.45rem' }}>5. Equations, Mathematical Models & Worked Examples</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {mod.equationIds.map((eqId) => (
                <EquationCard key={eqId} id={eqId} />
              ))}

              {mod.workedExamples &&
                mod.workedExamples.map((ex, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: 'rgba(16,185,129,0.08)',
                      border: '1px solid rgba(16,185,129,0.3)',
                      borderRadius: 8,
                      padding: '0.85rem 1rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#6ee7b7', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                      <CheckCircle2 size={15} />
                      Worked Example: {ex.title}
                    </div>
                    <div style={{ fontSize: '0.83rem', marginBottom: '0.3rem' }}>
                      <strong>Given:</strong> {ex.given}
                    </div>
                    <ol style={{ margin: '0 0 0.35rem', paddingLeft: '1.2rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      {ex.steps.map((s, sIdx) => (
                        <li key={sIdx}>{s}</li>
                      ))}
                    </ol>
                    <div className="mono" style={{ fontSize: '0.81rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                      Result: {ex.result}
                    </div>
                    <div style={{ fontSize: '0.79rem', color: '#a7f3d0' }}>
                      <strong>Engineering Interpretation:</strong> {ex.interpretation}
                    </div>
                  </div>
                ))}
            </div>
            <details className="kin-details" style={{ marginTop: '0.75rem' }}>
              <summary>Study cards{pictures.extraEquations.length > 0 ? ' and equations outside the simulator' : ''}</summary>
              <AssetGallery paths={[pictures.worked, pictures.mechanism, pictures.assumptions, ...pictures.extraEquations]} titleOf={cardTitle} minWidth={280} />
            </details>
          </section>

          {/* 6. Engineering Applications & Model Limitations */}
          <section>
            <h3 className="kin-panel-title" style={{ marginBottom: '0.4rem' }}>6. Engineering Applications & Model Limitations</h3>
            <ul style={{ margin: '0 0 0.6rem', paddingLeft: '1.2rem', fontSize: '0.87rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
              {mod.engineeringApplications.map((app, i) => (
                <li key={i}>{app}</li>
              ))}
            </ul>
            {mod.assumptionsAndLimitations && mod.assumptionsAndLimitations.length > 0 && (
              <div style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.28)', borderRadius: 6, padding: '0.65rem 0.85rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent-amber)', fontSize: '0.76rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  <AlertTriangle size={13} />
                  Model Assumptions & Limitations
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  {mod.assumptionsAndLimitations.map((lim, i) => (
                    <li key={i}>{lim}</li>
                  ))}
                </ul>
              </div>
            )}
            <div style={{ maxWidth: 560, marginTop: '0.75rem' }}>
              <AssetImage path={pictures.tradeoff} title={`${mod.title}: trade-off`} />
            </div>
          </section>

          {/* 7. Related Simulations & Linked Engineering Insights */}
          <section>
            <h3 className="kin-panel-title" style={{ marginBottom: '0.45rem' }}>7. Related Simulations & Concept Deep-Links</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.6rem', marginBottom: '0.65rem' }}>
              {mod.relatedSimulations.map((sim, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#0e1116',
                    border: '1px solid var(--border-hairline)',
                    borderRadius: 6,
                    padding: '0.65rem 0.8rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.45rem',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.84rem', marginBottom: '0.2rem' }}>{sim.title}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>{sim.description}</div>
                  </div>
                  <button
                    type="button"
                    className="kin-btn kin-btn-sm kin-btn-primary"
                    style={{ alignSelf: 'flex-start' }}
                    onClick={() => {
                      setActiveConfigId(sim.configId);
                      if (sim.tab) setSimActiveTab(sim.tab);
                      if (sim.subTab) setDynamicsSubTab(sim.subTab);
                      navigate(sim.route);
                    }}
                  >
                    <BookOpen size={13} />
                    Launch Simulation
                    <ArrowRight size={13} />
                  </button>
                </div>
              ))}
            </div>

            <div style={{ maxWidth: 480, marginBottom: '0.75rem' }}>
              <AssetImage path={pictures.lab} title={`${mod.title}: simulator lab`} />
            </div>

            {mod.linkedInsightIds.length > 0 && (
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Linked Engineering Insights Topics
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {mod.linkedInsightIds.map((insId) => {
                    const ins = ENGINEERING_INSIGHTS.find((t) => t.id === insId);
                    return (
                      <button
                        key={insId}
                        type="button"
                        className="kin-btn kin-btn-sm"
                        onClick={() => {
                          setSelectedInsightId(insId);
                          navigate('/insights');
                        }}
                      >
                        <Cpu size={12} />
                        {ins?.title ?? insId}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          {/* 8. Glossary */}
          <section>
            <h3 className="kin-panel-title" style={{ marginBottom: '0.4rem' }}>8. Glossary</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '0.5rem' }}>
              {mod.glossaryTerms.map((g) => {
                const id = glossaryId(g.term);
                return (
                <div key={g.term} style={{ background: '#0e1116', padding: '0.55rem 0.7rem', borderRadius: 6, border: '1px solid var(--border-hairline)' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
                    <span>{g.term}</span>
                    {id && id.name !== g.term && <span lang="id" style={{ color: 'var(--text-secondary)' }}>· {id.name}</span>}
                    {g.symbol ? (
                      <span style={{ color: 'var(--accent-amber)', fontSize: '0.78rem' }}>
                        (<KatexMath latex={g.symbol} />)
                      </span>
                    ) : null}
                    {g.unit ? <span className="mono" style={{ color: 'var(--accent-cyan)', fontSize: '0.74rem' }}>[{g.unit}]</span> : null}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }} lang={id ? 'id' : undefined}>
                    {id?.definition ?? g.definition}
                  </div>
                </div>
                );
              })}
            </div>
            <details className="kin-details" style={{ marginTop: '0.75rem' }}>
              <summary>Glossary cards{pictures.lookalikes.length > 0 ? ' and symbols that look alike' : ''}</summary>
              <AssetGallery
                paths={[...mod.glossaryTerms.flatMap((g) => termCard(g.term) ?? []), ...pictures.lookalikes]}
                titleOf={(p) => assetTitle(p, /^(term|gloss)-\d\d-/)}
              />
            </details>
          </section>

          {/* 9. References */}
          <section style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: '0.75rem' }}>
            <h3 className="kin-panel-title" style={{ marginBottom: '0.35rem' }}>9. Verified References</h3>
            <ReferenceList ids={mod.referenceIds} />
          </section>

          <section>
            <h3 className="kin-panel-title" style={{ marginBottom: '0.5rem' }}>Module Exam & Print Sheets</h3>
            <Quiz key={pictures.exam} path={pictures.exam} title={`Module ${mod.number} exam`} />
            <details className="kin-details" style={{ marginTop: '0.75rem' }}>
              <summary>Print sheets on white paper</summary>
              <AssetGallery paths={pictures.print} titleOf={(p) => assetTitle(p, /^light-(lib|phys|cfg)-(\d\d-)?/)} minWidth={260} />
            </details>
          </section>
        </article>
      </div>
    </div>
  );
}
