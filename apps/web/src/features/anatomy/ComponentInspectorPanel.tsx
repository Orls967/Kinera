import {
  Activity,
  AlertTriangle,
  BookOpen,
  Cpu,
  ExternalLink,
  Gauge,
  GitBranch,
  Layers,
  Wrench,
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { COMPONENT_KNOWLEDGE } from '../../data/componentKnowledge';
import { COMPONENT_BY_ID } from '../../data/components';
import { EQUATIONS } from '../../data/equations';
import { ENGINEERING_INSIGHTS } from '../../data/insights';
import { TECHNICAL_LIBRARY_MODULES } from '../../data/library';
import { REFERENCES } from '../../data/references';
import { ListenButton } from '../../audio/ListenButton';
import { partSound } from '../../audio/mix';
import { playSound, unmute } from '../../audio/sound';
import { AssetImage } from '../../shared/AssetImage';
import { Icon } from '../../shared/Icon';
import { KatexMath } from '../../shared/KatexMath';
import { ComponentDiagrams, componentThumb, ComponentStills } from './ComponentDiagrams';
import { ComponentModels } from './ComponentModels';
import { ReportButton } from '../../shared/ReportButton';
import { useKineraStore } from '../../store/useKineraStore';
import type { ComponentMetadata, ConfigId, RelationshipType } from '../../types/kinera';

type InspectorTab = 'overview' | 'anatomy' | 'physics' | 'limits';

interface Props {
  selectedComp: ComponentMetadata;
  activeConfigId: ConfigId;
  onOpenEquations: (equationIds: string[]) => void;
}

const RELATION_NAMES: Record<RelationshipType, string> = {
  mechanical_drive: 'turns',
  structural_mount: 'holds',
  electrical_hv_dc: 'high voltage DC',
  electrical_ac_phase: 'three-phase AC',
  control_signal: 'signal',
  hydraulic_pressure: 'brake fluid',
  tire_road_contact: 'road contact',
};
const RELATION_ICONS: Record<RelationshipType, string> = {
  mechanical_drive: 'flow/ico-rel-mechanical-drive',
  structural_mount: 'flow/ico-rel-structural-mount',
  electrical_hv_dc: 'flow/ico-rel-electrical-hv-dc',
  electrical_ac_phase: 'flow/ico-rel-electrical-ac-phase',
  control_signal: 'flow/ico-rel-control-signal',
  hydraulic_pressure: 'flow/ico-rel-hydraulic-pressure',
  tire_road_contact: 'flow/ico-rel-tire-road-contact',
};

export function ComponentInspectorPanel({ selectedComp, activeConfigId, onOpenEquations }: Props) {
  const navigate = useNavigate();
  const [tab, setTab] = useState<InspectorTab>('overview');

  const selectComponent = useKineraStore((s) => s.selectComponent);
  const setActiveConfigId = useKineraStore((s) => s.setActiveConfigId);
  const setSimActiveTab = useKineraStore((s) => s.setSimActiveTab);
  const setDynamicsSubTab = useKineraStore((s) => s.setDynamicsSubTab);
  const setSelectedInsightId = useKineraStore((s) => s.setSelectedInsightId);
  const setSelectedLibraryModuleId = useKineraStore((s) => s.setSelectedLibraryModuleId);

  const sound = partSound(selectedComp.id);
  const know = COMPONENT_KNOWLEDGE[selectedComp.id];

  const upstreamRels = selectedComp.relationships.filter(
    (r) => r.targetId === selectedComp.id && r.vehicleConfigurations.includes(activeConfigId),
  );
  const downstreamRels = selectedComp.relationships.filter(
    (r) => r.sourceId === selectedComp.id && r.vehicleConfigurations.includes(activeConfigId),
  );

  const compEqIds = know?.equationIds ?? [];
  const compEqs = compEqIds.map((id) => EQUATIONS[id]).filter(Boolean);
  const suppFormulas = know?.supplementalFormulas ?? [];

  const relatedInsights = (know?.relatedInsightIds ?? [])
    .map((id) => ENGINEERING_INSIGHTS.find((t) => t.id === id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const relatedLibraries = (know?.relatedLibraryIds ?? [])
    .map((id) => TECHNICAL_LIBRARY_MODULES.find((m) => m.id === id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const handleOpenSimulator = () => {
    if (!know?.simulatorLink) return;
    if (know.simulatorLink.configId) {
      setActiveConfigId(know.simulatorLink.configId);
    }
    setSimActiveTab(know.simulatorLink.tab);
    if (know.simulatorLink.subTab) {
      setDynamicsSubTab(know.simulatorLink.subTab);
    }
    navigate('/simulator');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }} data-testid="component-inspector">
      {/* Component Identity */}
      <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
        <AssetImage path={componentThumb(selectedComp.id)} title={selectedComp.name} style={{ flex: '0 0 76px' }} />
        <div style={{ minWidth: 0 }}>
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.3rem' }}>
          <span className="kin-badge kin-badge-cyan mono">{selectedComp.id}</span>
          <span className="kin-badge mono">{selectedComp.kind}</span>
        </div>
        <h3 style={{ margin: '0.15rem 0', fontSize: '1.02rem' }}>{selectedComp.name}</h3>
        {know?.aliases && know.aliases.length > 0 && (
          <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', marginBottom: '0.15rem' }}>
            Also known as: {know.aliases.join(' · ')}
          </div>
        )}
        <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
          {know?.classification ?? selectedComp.category} · {selectedComp.subsystemId}
        </div>
        {sound && (
          <div style={{ marginTop: '0.35rem' }}>
            <ListenButton
              label="Hear this part"
              onClick={() => {
                unmute();
                playSound(sound);
              }}
              testId="part-listen"
            />
          </div>
        )}
        </div>
      </div>

      {/* Progressive Disclosure Tabs */}
      <div style={{ display: 'flex', gap: '0.28rem', flexWrap: 'wrap' }} role="tablist" aria-label="Component knowledge sections">
        {(
          [
            { id: 'overview', label: 'Principle' },
            { id: 'anatomy', label: 'Anatomy' },
            { id: 'physics', label: `Physics (${compEqs.length + suppFormulas.length})` },
            { id: 'limits', label: 'Systems & Limits' },
          ] as { id: InspectorTab; label: string }[]
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`kin-btn kin-btn-sm ${tab === t.id ? 'kin-btn-primary' : ''}`}
            style={{ flex: '1 1 auto', fontSize: '0.72rem', padding: '0.28rem 0.45rem' }}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Overview & Working Principle */}
      {tab === 'overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
            {know?.overview ?? selectedComp.description}
          </p>

          <div style={{ background: 'rgba(14,17,22,0.65)', padding: '0.65rem', borderRadius: 6, border: '1px solid var(--border-hairline)' }}>
            <div style={{ fontSize: '0.71rem', textTransform: 'uppercase', color: 'var(--accent-cyan)', fontWeight: 600, marginBottom: '0.2rem' }}>
              Primary Engineering Function
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-primary)', lineHeight: 1.45 }}>
              {selectedComp.primaryFunction}
            </div>

            <div style={{ fontSize: '0.71rem', textTransform: 'uppercase', color: 'var(--accent-amber)', fontWeight: 600, marginTop: '0.55rem', marginBottom: '0.25rem' }}>
              Step-by-Step Working Principle
            </div>
            {know?.workingPrincipleSteps ? (
              <ol style={{ margin: 0, paddingLeft: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                {know.workingPrincipleSteps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            ) : (
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{selectedComp.operatingPrinciple}</div>
            )}
          </div>

          <ComponentDiagrams componentId={selectedComp.id} tab="overview" />

          {Object.keys(selectedComp.technicalSpecifications).length > 0 && (
            <div>
              <div style={{ fontSize: '0.74rem', fontWeight: 600, marginBottom: '0.3rem' }}>Reference Specifications</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {Object.entries(selectedComp.technicalSpecifications).map(([k, val]) => (
                  <div
                    key={k}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      fontSize: '0.75rem',
                      borderBottom: '1px solid var(--border-hairline)',
                      paddingBottom: '0.18rem',
                    }}
                  >
                    <span style={{ color: 'var(--text-muted)' }}>{k}</span>
                    <span className="mono" style={{ textAlign: 'right' }}>
                      {val && typeof val === 'object' ? `${val.value} ${val.unit}` : String(val ?? '—')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Internal Anatomy & 3D Representation */}
      {tab === 'anatomy' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <ComponentModels componentId={selectedComp.id} />
          <ComponentDiagrams componentId={selectedComp.id} tab="anatomy" />
          <ComponentStills componentId={selectedComp.id} />
          {know ? (
            <>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                <strong style={{ color: 'var(--text-primary)' }}>Structure Summary:</strong> {know.internalAnatomy.summary}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {know.internalAnatomy.parts.map((part) => (
                  <div
                    key={part.name}
                    style={{
                      background: 'rgba(14,17,22,0.65)',
                      border: '1px solid var(--border-hairline)',
                      borderRadius: 6,
                      padding: '0.55rem 0.65rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600, fontSize: '0.79rem', color: 'var(--accent-cyan)', marginBottom: '0.2rem' }}>
                      <Wrench size={12} />
                      {part.name}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-primary)', marginBottom: '0.18rem', lineHeight: 1.4 }}>
                      {part.role}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      Construction: {part.construction}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.28)', borderRadius: 6, padding: '0.55rem 0.65rem', fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                <strong style={{ color: '#93c5fd' }}>3D Representation Note:</strong> {know.internalAnatomy.representation3dNote}
              </div>
            </>
          ) : (
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No additional anatomy notes registered.</div>
          )}
        </div>
      )}

      {/* TAB 3: Parameters & Governing Equations */}
      {tab === 'physics' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <ComponentDiagrams componentId={selectedComp.id} tab="physics" />
          {know && know.parameters.length > 0 && (
            <div>
              <div style={{ fontSize: '0.74rem', fontWeight: 600, marginBottom: '0.35rem', color: 'var(--accent-cyan)' }}>
                Engineering Parameters
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {know.parameters.map((p) => (
                  <div
                    key={p.name}
                    style={{
                      background: 'rgba(14,17,22,0.65)',
                      border: '1px solid var(--border-hairline)',
                      borderRadius: 6,
                      padding: '0.5rem 0.6rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.2rem' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.78rem' }}>
                        {p.name} (<KatexMath latex={p.symbol} />)
                      </span>
                      <span className="kin-badge mono" style={{ fontSize: '0.68rem' }}>
                        {p.unit} · {p.role.replace('_', ' ')}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                      {p.meaning} <strong>Effect:</strong> {p.effectOnSystem}
                    </div>
                    <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--accent-amber)', marginTop: '0.2rem' }}>
                      Reference / Range: {p.typicalRange}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(compEqs.length > 0 || suppFormulas.length > 0) && (
            <div>
              <div style={{ fontSize: '0.74rem', fontWeight: 600, marginBottom: '0.35rem', color: 'var(--accent-amber)' }}>
                Governing Equations
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {compEqs.map((eq) => (
                  <div key={eq.id} style={{ background: '#0e1116', border: '1px solid var(--border-hairline)', borderRadius: 6, padding: '0.55rem 0.65rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.3rem', flexWrap: 'wrap' }}>
                      <strong style={{ fontSize: '0.78rem' }}>{eq.name}</strong>
                      <span className="kin-badge mono" style={{ fontSize: '0.66rem' }}>{eq.modelClass}</span>
                    </div>
                    <div style={{ margin: '0.4rem 0', overflowX: 'auto' }}>
                      <KatexMath latex={eq.latex} displayMode />
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', marginBottom: '0.35rem' }}>
                      {eq.variables.map((v) => (
                        <span key={v.symbol} className="kin-badge" style={{ fontSize: '0.68rem' }}>
                          <KatexMath latex={v.symbol} />: {v.meaning} [{v.unit}]
                        </span>
                      ))}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                      <strong>Assumptions:</strong> {eq.assumptions} · <strong>Valid:</strong> {eq.validityLimits}
                    </div>
                  </div>
                ))}

                {suppFormulas.map((sf) => (
                  <div key={sf.name} style={{ background: '#0e1116', border: '1px solid var(--border-hairline)', borderRadius: 6, padding: '0.55rem 0.65rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.3rem', flexWrap: 'wrap' }}>
                      <strong style={{ fontSize: '0.78rem' }}>{sf.name}</strong>
                      <span className="kin-badge mono" style={{ fontSize: '0.66rem' }}>physical context</span>
                    </div>
                    <div style={{ margin: '0.4rem 0', overflowX: 'auto' }}>
                      <KatexMath latex={sf.latex} displayMode />
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', marginBottom: '0.35rem' }}>
                      {sf.variables.map((v) => (
                        <span key={v.symbol} className="kin-badge" style={{ fontSize: '0.68rem' }}>
                          <KatexMath latex={v.symbol} />: {v.meaning} [{v.unit}]
                        </span>
                      ))}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                      <div>{sf.interpretation}</div>
                      <div><strong>Assumptions:</strong> {sf.assumptions} · <strong>Range:</strong> {sf.validityRange}</div>
                      <div><strong>Application:</strong> {sf.application}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: System Relationships, Limitations & References */}
      {tab === 'limits' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {know && (
            <div style={{ background: 'rgba(14,17,22,0.65)', border: '1px solid var(--border-hairline)', borderRadius: 6, padding: '0.55rem 0.65rem', fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent-cyan)', fontWeight: 600, marginBottom: '0.25rem' }}>
                <GitBranch size={13} />
                System Energy & Force Flow
              </div>
              <div><strong>Upstream:</strong> {know.systemRelationships.upstreamSummary}</div>
              <div><strong>Downstream:</strong> {know.systemRelationships.downstreamSummary}</div>
              <div><strong>Transfer:</strong> {know.systemRelationships.energyOrSignalFlow}</div>
            </div>
          )}

          {(upstreamRels.length > 0 || downstreamRels.length > 0) && (
            <div>
              <div style={{ fontSize: '0.74rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                Navigable Component Links
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                {upstreamRels.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className="kin-btn kin-btn-sm"
                    style={{ justifyContent: 'space-between', borderColor: 'rgba(59,130,246,0.4)' }}
                    onClick={() => selectComponent(r.sourceId)}
                  >
                    <span><Icon name={RELATION_ICONS[r.relationshipType]} /> ← {COMPONENT_BY_ID[r.sourceId]?.name ?? r.sourceId}</span>
                    <span className="mono" style={{ fontSize: '0.68rem', color: '#93c5fd' }}>
                      {RELATION_NAMES[r.relationshipType]}
                    </span>
                  </button>
                ))}
                {downstreamRels.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className="kin-btn kin-btn-sm"
                    style={{ justifyContent: 'space-between', borderColor: 'rgba(245,158,11,0.4)' }}
                    onClick={() => selectComponent(r.targetId)}
                  >
                    <span><Icon name={RELATION_ICONS[r.relationshipType]} /> → {COMPONENT_BY_ID[r.targetId]?.name ?? r.targetId}</span>
                    <span className="mono" style={{ fontSize: '0.68rem', color: '#fcd34d' }}>
                      {RELATION_NAMES[r.relationshipType]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {know && know.limitations.length > 0 && (
            <div style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 6, padding: '0.55rem 0.65rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent-amber)', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                <AlertTriangle size={13} />
                Engineering & Model Limitations
              </div>
              <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.45, display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                {know.limitations.map((lim, i) => (
                  <li key={i}>{lim}</li>
                ))}
              </ul>
            </div>
          )}

          <ComponentDiagrams componentId={selectedComp.id} tab="limits" />

          <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
            <strong style={{ color: 'var(--text-secondary)' }}>Verified References:</strong>
            {selectedComp.engineeringReferences.map((rid) => {
              const r = REFERENCES[rid];
              return r ? <div key={rid}>[{r.verificationStatus}] {r.citation}</div> : null;
            })}
          </div>
        </div>
      )}

      {/* Further Learning & Interactive Deep-Links */}
      <div style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: '0.6rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
        <div style={{ fontSize: '0.71rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>
          Continue Learning
        </div>

        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className="kin-btn kin-btn-sm kin-btn-primary" onClick={() => navigate('/journey')}>
            <Activity size={13} />
            Journey
          </button>
          <button
            type="button"
            className="kin-btn kin-btn-sm"
            onClick={() => onOpenEquations(compEqIds)}
            data-testid="component-equations-btn"
          >
            <BookOpen size={13} />
            Equations ({compEqs.length})
          </button>
          {know?.simulatorLink && (
            <button type="button" className="kin-btn kin-btn-sm" onClick={handleOpenSimulator}>
              <Gauge size={13} />
              {know.simulatorLink.label}
            </button>
          )}
          {know && (
            <ReportButton
              label="Spec sheet"
              testId="component-spec-btn"
              source={() => ({
                name: `kinera-${selectedComp.id.replace(/\./g, '-')}`,
                data: {
                  template: 'component-spec-export',
                  inputs: [
                    ['Component', selectedComp.name],
                    ['Id', selectedComp.id],
                    ['Type', know.classification],
                    ['Category', selectedComp.category],
                    ['Main parts', String(know.internalAnatomy.parts.length)],
                    ['Equations', String(compEqs.length)],
                  ],
                  chart: null,
                  side: { title: 'How it works', lines: know.workingPrincipleSteps.map((t, i) => `${i + 1}. ${t}`) },
                  results: know.parameters.map((p) => [p.name, p.typicalRange]),
                  notes: [know.overview, `Before it: ${know.systemRelationships.upstreamSummary}`, `After it: ${know.systemRelationships.downstreamSummary}`],
                  footer: new Date().toISOString().slice(0, 10),
                },
              })}
            />
          )}
        </div>

        {(relatedInsights.length > 0 || relatedLibraries.length > 0) && (
          <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
            {relatedInsights.map((ins) => (
              <button
                key={ins.id}
                type="button"
                className="kin-btn kin-btn-sm"
                style={{ fontSize: '0.7rem', padding: '0.2rem 0.45rem' }}
                onClick={() => {
                  setSelectedInsightId(ins.id);
                  navigate('/insights');
                }}
              >
                <Cpu size={11} />
                {ins.title}
                <ExternalLink size={10} />
              </button>
            ))}
            {relatedLibraries.map((mod) => (
              <button
                key={mod.id}
                type="button"
                className="kin-btn kin-btn-sm"
                style={{ fontSize: '0.7rem', padding: '0.2rem 0.45rem', borderColor: 'rgba(0,229,255,0.35)' }}
                onClick={() => {
                  setSelectedLibraryModuleId(mod.id);
                  navigate('/library');
                }}
              >
                <Layers size={11} />
                Mod {mod.number}: {mod.title}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
