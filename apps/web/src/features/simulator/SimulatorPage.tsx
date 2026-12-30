import { Database, Download, FlaskConical, Info, Layers, LifeBuoy, PlayCircle, Scale, Sliders } from 'lucide-react';
import { useState } from 'react';
import { AssetImage } from '../../shared/AssetImage';
import { ReportButton } from '../../shared/ReportButton';
import { printHtml } from '../../shared/saveFile';
import { assetUrl } from '../../assets/assets';
import { CONFIG_BY_ID } from '../../data/configs';
import { useKineraStore } from '../../store/useKineraStore';
import { ComparisonSimTab } from './ComparisonSimTab';
import { DynamicsSimTab } from './DynamicsSimTab';
import { DatasetBrowser } from './DatasetBrowser';
import { DiagnosticsGuide } from './Diagnostics';
import { PowertrainSimTab } from './PowertrainSimTab';
import { ScenarioLibrary } from './ScenarioLibrary';
import { labCover } from './simReports';

const WORKSHEET = 'assets/marketing/template-lab-worksheet-grid.svg';
const TOOLS = [
  { id: 'scenarios', label: 'Scenarios', icon: PlayCircle },
  { id: 'data', label: 'Reference data', icon: Database },
  { id: 'diagnostics', label: 'Warnings and errors', icon: LifeBuoy },
  { id: 'lab', label: 'Lab sheets', icon: FlaskConical },
] as const;
type ToolId = (typeof TOOLS)[number]['id'];

function LabSheets() {
  return (
    <div className="kin-stack">
      <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
        A cover page with the current setup filled in, and a blank worksheet for measurements. Both are A4 landscape.
      </p>
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        <ReportButton label="Lab report cover" source={labCover} testId="open-lab-cover" />
        <button
          type="button"
          className="kin-btn kin-btn-sm"
          onClick={() => {
            fetch(assetUrl(WORKSHEET))
              .then((r) => r.text())
              .then((svg) =>
                printHtml(
                  `<!doctype html><title>KINERA lab worksheet</title><style>@page{size:A4 landscape;margin:0}body{margin:0}svg{display:block;width:100%;height:auto}</style>${svg}`,
                ),
              )
              .catch(() => undefined);
          }}
        >
          Print worksheet
        </button>
      </div>
      <AssetImage path={WORKSHEET} title="Lab worksheet" style={{ maxWidth: 640 }} />
    </div>
  );
}

export function SimulatorPage() {
  const activeTab = useKineraStore((s) => s.simActiveTab);
  const setActiveTab = useKineraStore((s) => s.setSimActiveTab);
  const activeConfigId = useKineraStore((s) => s.activeConfigId);
  const wasmStatus = useKineraStore((s) => s.wasmStatus);
  const powertrainOutput = useKineraStore((s) => s.powertrainOutput);
  const dynamicsOutput = useKineraStore((s) => s.dynamicsOutput);
  const comparisonOutput = useKineraStore((s) => s.comparisonOutput);
  const config = CONFIG_BY_ID[activeConfigId];
  const [tool, setTool] = useState<ToolId | null>(null);

  const handleExportJson = () => {
    const payload =
      activeTab === 'powertrain'
        ? powertrainOutput
        : activeTab === 'dynamics'
          ? dynamicsOutput
          : comparisonOutput;
    if (!payload) return;
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kinera-${config.code.toLowerCase()}-${activeTab}.kinera.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ maxWidth: 1640, margin: '0 auto', padding: '1rem 1.25rem 2.5rem', width: '100%' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem',
          marginBottom: '0.85rem',
        }}
      >
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', margin: '0 0 0.2rem' }}>
            Engineering Simulator
          </h1>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            Active Platform: <strong style={{ color: 'var(--accent-cyan)' }}>{config.code}</strong> — {config.name}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <span className={`kin-badge mono ${wasmStatus === 'degraded' ? 'kin-badge-red' : 'kin-badge-emerald'}`}>
            Engine: {wasmStatus === 'degraded' ? 'WASM Degraded' : 'Rust/WASM Worker'}
          </span>
          <button
            type="button"
            className="kin-btn kin-btn-sm"
            onClick={handleExportJson}
            disabled={!powertrainOutput && !dynamicsOutput && !comparisonOutput}
          >
            <Download size={13} />
            Export .kinera.json
          </button>
        </div>
      </div>

      {/* Mandatory Disclosure Banner */}
      <div className="kin-disclaimer" style={{ marginBottom: '0.9rem' }}>
        <Info size={16} />
        <span>
          <strong>Simulated Model Estimate:</strong> All outputs execute deterministically inside the Rust/WASM physics
          worker using strict SI units under documented V1 reduced-order educational assumptions (steady-state engine/motor
          curves, quasi-static load transfer, 2-DOF linear bicycle model). Not verified production vehicle telemetry.
        </span>
      </div>

      {/* Simulator Module Selector */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <button
          type="button"
          className={`kin-btn ${activeTab === 'powertrain' ? 'kin-btn-primary' : ''}`}
          onClick={() => setActiveTab('powertrain')}
          data-testid="sim-tab-powertrain"
        >
          <Sliders size={15} />
          Powertrain Simulation
        </button>
        <button
          type="button"
          className={`kin-btn ${activeTab === 'dynamics' ? 'kin-btn-primary' : ''}`}
          onClick={() => setActiveTab('dynamics')}
          data-testid="sim-tab-dynamics"
        >
          <Layers size={15} />
          Vehicle Dynamics Simulation
        </button>
        <button
          type="button"
          className={`kin-btn ${activeTab === 'comparison' ? 'kin-btn-primary' : ''}`}
          onClick={() => setActiveTab('comparison')}
          data-testid="sim-tab-comparison"
        >
          <Scale size={15} />
          Configuration Comparison
        </button>
      </div>

      <div style={{ display: 'flex', gap: '0.35rem', marginBottom: '0.9rem', flexWrap: 'wrap' }} role="group" aria-label="Simulator tools">
        {TOOLS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className={`kin-btn kin-btn-sm ${tool === id ? 'kin-btn-primary' : ''}`}
            aria-expanded={tool === id}
            data-testid={`sim-tool-${id}`}
            onClick={() => setTool(tool === id ? null : id)}
          >
            <Icon size={13} />
            {label}
          </button>
        ))}
      </div>
      {tool && (
        <section className="kin-panel" style={{ marginBottom: '1rem' }} aria-label={TOOLS.find((t) => t.id === tool)?.label}>
          <div className="kin-panel-body">
            {tool === 'scenarios' && <ScenarioLibrary />}
            {tool === 'data' && <DatasetBrowser />}
            {tool === 'diagnostics' && <DiagnosticsGuide />}
            {tool === 'lab' && <LabSheets />}
          </div>
        </section>
      )}

      {activeTab === 'powertrain' && <PowertrainSimTab />}
      {activeTab === 'dynamics' && <DynamicsSimTab />}
      {activeTab === 'comparison' && <ComparisonSimTab />}
    </div>
  );
}
