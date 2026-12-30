import { BookOpen, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CONFIG_BY_ID } from '../../data/configs';
import { SIMULATOR_GUIDES } from '../../data/simulatorGuides';
import { simulationClient } from '../../simulation/SimulationClient';
import { formatAngularSpeed, formatPower, formatTorque } from '../../simulation/units';
import { EngineeringChart } from '../../shared/EngineeringChart';
import { Gauge } from '../../shared/Gauge';
import { EquationDrawer } from '../../shared/EquationDrawer';
import { InputParamHelp, OutputMetricHelp } from '../../shared/ParamHelp';
import { useKineraStore } from '../../store/useKineraStore';
import type { DiffMode, ErrorEnvelope, FourWdMode } from '../../types/kinera';
import { ReportButton } from '../../shared/ReportButton';
import { ConceptSketches } from './ConceptSketches';
import { SimErrorPanel, SimWarnings } from './Diagnostics';
import { HudWidget } from './HudWidget';
import { OperatingMap } from './OperatingMap';
import { SimModelGuidePanel } from './SimModelGuidePanel';
import { buildPowertrainInput } from './simInputs';
import { powertrainReport } from './simReports';

const SURFACE_PRESETS = [
  { label: 'Dry Asphalt (0.90)', mu: 0.9 },
  { label: 'Wet Asphalt (0.55)', mu: 0.55 },
  { label: 'Gravel (0.45)', mu: 0.45 },
  { label: 'Packed Snow (0.30)', mu: 0.3 },
  { label: 'Ice (0.15)', mu: 0.15 },
];

export function PowertrainSimTab() {
  const activeConfigId = useKineraStore((s) => s.activeConfigId);
  const unitMode = useKineraStore((s) => s.unitMode);
  const simThrottle = useKineraStore((s) => s.simThrottle);
  const simGearIndex = useKineraStore((s) => s.simGearIndex);
  const simPrimeMoverRpm = useKineraStore((s) => s.simPrimeMoverRpm);
  const simDiffMode = useKineraStore((s) => s.simDiffMode);
  const simEvFrontSplit = useKineraStore((s) => s.simEvFrontSplit);
  const simWheelMu = useKineraStore((s) => s.simWheelMu);
  const simInitialSoc = useKineraStore((s) => s.simInitialSoc);
  const simAggregateEffOverride = useKineraStore((s) => s.simAggregateEffOverride);
  const fourWdMode = useKineraStore((s) => s.fourWdMode);
  const simSteeringAngleRad = useKineraStore((s) => s.simSteeringAngleRad);
  const setFourWdMode = useKineraStore((s) => s.setFourWdMode);
  const powertrainOutput = useKineraStore((s) => s.powertrainOutput);
  const lastComputeMs = useKineraStore((s) => s.lastComputeMs);
  const simError = useKineraStore((s) => s.simError);
  const updateSimParams = useKineraStore((s) => s.updateSimParams);
  const setSimResults = useKineraStore((s) => s.setSimResults);
  const resetSimToConfigDefaults = useKineraStore((s) => s.resetSimToConfigDefaults);

  const [showEq, setShowEq] = useState(false);
  const [effOverrideText, setEffOverrideText] = useState('');

  const config = CONFIG_BY_ID[activeConfigId];
  const isEv = config.powertrainType === 'ev';
  // The ICE slider passes the 6,800 RPM redline so the fuel cut can be seen.
  const maxRpm = isEv ? 14000 : 7500;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const input = buildPowertrainInput(useKineraStore.getState());

      setSimResults({ simRunning: true });
      simulationClient
        .evaluatePowertrain(input)
        .then(({ output, durationMs }) => {
          setSimResults({
            wasmStatus: 'ready',
            simRunning: false,
            lastComputeMs: durationMs,
            simError: null,
            powertrainOutput: output,
          });
        })
        .catch((err: ErrorEnvelope) => {
          if (err?.error?.code === 'CANCELLED') return;
          setSimResults({
            simRunning: false,
            simError: err,
          });
        });
    }, 20);
    return () => window.clearTimeout(timer);
  }, [
    activeConfigId,
    config.id,
    isEv,
    simThrottle,
    simGearIndex,
    simPrimeMoverRpm,
    simDiffMode,
    simEvFrontSplit,
    simWheelMu,
    simInitialSoc,
    simAggregateEffOverride,
    fourWdMode,
    simSteeringAngleRad,
    setSimResults,
  ]);

  // Reference Torque & Power Envelope Curve for Charting
  const curveSeries = useMemo(() => {
    const tPts: { x: number; y: number }[] = [];
    const pPts: { x: number; y: number }[] = [];
    if (isEv) {
      const tPeak = config.id === 'vehicle.config.ev-dual-awd' ? 510 : 310;
      const pPeak = config.id === 'vehicle.config.ev-dual-awd' ? 240 : 150;
      for (let rpm = 0; rpm <= 14000; rpm += 500) {
        const w = (2 * Math.PI * rpm) / 60;
        const tMax = w < 1e-4 ? tPeak : Math.min(tPeak, (pPeak * 1000) / w);
        const tOut = tMax * simThrottle;
        const pKw = (tOut * w) / 1000;
        tPts.push({ x: rpm, y: tOut });
        pPts.push({ x: rpm, y: pKw });
      }
    } else {
      const pts: [number, number][] = [
        [800, 135],
        [1500, 158],
        [2500, 182],
        [3500, 198],
        [4400, 205],
        [5500, 194],
        [6400, 176],
        [6800, 162],
      ];
      for (const [rpm, wot] of pts) {
        const fric = 15 + 0.0025 * rpm;
        const tOut = simThrottle * wot - (1 - simThrottle) * fric;
        const w = (2 * Math.PI * rpm) / 60;
        tPts.push({ x: rpm, y: tOut });
        pPts.push({ x: rpm, y: (tOut * w) / 1000 });
      }
    }
    return [
      { id: 'torque', label: 'Torque (N·m)', color: '#00E5FF', points: tPts },
      { id: 'power', label: 'Power (kW)', color: '#F59E0B', dashed: '5 3', points: pPts },
    ];
  }, [isEv, config.id, simThrottle]);

  const snap = powertrainOutput?.powertrainSnapshot;
  const omegaFmt = formatAngularSpeed(snap?.primeMoverOmegaRadS ?? 0, unitMode);
  const powerFmt = formatPower(snap?.primeMoverPowerW ?? 0, unitMode);
  const lossFmt = formatPower(snap?.powerLossesW ?? 0, unitMode);
  const torqueFmt = formatTorque(snap?.primeMoverTorqueNm ?? 0);

  const guide = SIMULATOR_GUIDES.powertrain;
  const inGuide = Object.fromEntries(guide.inputs.map((i) => [i.id, i]));
  const outGuide = Object.fromEntries(guide.outputs.map((o) => [o.id, o]));

  const applySplitMuExample = () => {
    updateSimParams({
      simGearIndex: 1,
      simPrimeMoverRpm: isEv ? 2000 : 3500,
      simThrottle: 1.0,
      simWheelMu: [0.15, 0.9, 0.15, 0.9],
      simDiffMode: 'open',
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <SimModelGuidePanel guide={guide} onApplyExample={applySplitMuExample} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '0.9rem' }}>
      {/* Controls Panel */}
      <div className="kin-panel">
        <div className="kin-panel-header">
          <h3 className="kin-panel-title">Powertrain Controls · {config.code}</h3>
          <div style={{ display: 'flex', gap: '0.35rem' }}>
            <button type="button" className="kin-btn kin-btn-sm" onClick={() => setShowEq(true)}>
              <BookOpen size={13} />
              Equations
            </button>
            <button
              type="button"
              className="kin-btn kin-btn-sm"
              onClick={() => {
                setEffOverrideText('');
                resetSimToConfigDefaults();
              }}
              data-testid="powertrain-reset-btn"
            >
              <RotateCcw size={13} />
              Reset
            </button>
          </div>
        </div>

        <div className="kin-panel-body">
          <div className="kin-slider-row">
            <div className="kin-slider-label">
              <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                {isEv ? 'Motor Speed' : 'Engine Speed'}
                {inGuide.rpm && <InputParamHelp guide={inGuide.rpm} />}
              </span>
              <span className="mono">{simPrimeMoverRpm} RPM</span>
            </div>
            <input
              type="range"
              min={0}
              max={maxRpm}
              step={100}
              value={simPrimeMoverRpm}
              onChange={(e) => updateSimParams({ simPrimeMoverRpm: Number(e.target.value) })}
              className="kin-range"
              aria-label="Prime mover RPM"
              data-testid="sim-rpm-slider"
            />
          </div>

          <div className="kin-slider-row">
            <div className="kin-slider-label">
              <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                Throttle Demand (u_th)
                {inGuide.throttle && <InputParamHelp guide={inGuide.throttle} />}
              </span>
              <span className="mono">{Math.round(simThrottle * 100)}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={simThrottle}
              onChange={(e) => updateSimParams({ simThrottle: Number(e.target.value) })}
              className="kin-range"
              aria-label="Throttle demand"
              data-testid="sim-throttle-slider"
            />
          </div>

          {!isEv ? (
            <div style={{ marginBottom: '0.7rem' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '0.3rem', display: 'inline-flex', alignItems: 'center' }}>
                6-Speed Manual Gear Selection
                {inGuide.gear && <InputParamHelp guide={inGuide.gear} />}
              </div>
              <div style={{ display: 'flex', gap: '0.28rem', flexWrap: 'wrap' }}>
                {[-1, 0, 1, 2, 3, 4, 5, 6].map((g) => (
                  <button
                    key={g}
                    type="button"
                    className={`kin-btn kin-btn-sm mono ${simGearIndex === g ? 'kin-btn-primary' : ''}`}
                    onClick={() => updateSimParams({ simGearIndex: g })}
                  >
                    {g === -1 ? 'R' : g === 0 ? 'N' : g}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="kin-slider-row">
              <div className="kin-slider-label">
                <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                  Battery State of Charge (SOC)
                  {inGuide.soc && <InputParamHelp guide={inGuide.soc} />}
                </span>
                <span className="mono">{Math.round(simInitialSoc * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={simInitialSoc}
                onChange={(e) => updateSimParams({ simInitialSoc: Number(e.target.value) })}
                className="kin-range"
                aria-label="Initial SOC"
              />
            </div>
          )}

          {config.id === 'vehicle.config.ice-4wd' && (
            <div style={{ marginBottom: '0.7rem' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--accent-amber)', marginBottom: '0.3rem' }}>
                Transfer Case Range Mode
              </div>
              <div style={{ display: 'flex', gap: '0.35rem' }}>
                {(['2H', '4H', '4L'] as FourWdMode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`kin-btn kin-btn-sm mono ${fourWdMode === m ? 'kin-btn-primary' : ''}`}
                    style={{ flex: 1 }}
                    onClick={() => setFourWdMode(m)}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <div className="kin-slider-row" style={{ marginTop: '0.6rem', marginBottom: 0 }}>
                <div className="kin-slider-label">
                  <span>Road wheel angle (wind-up check)</span>
                  <span className="mono">{((simSteeringAngleRad * 180) / Math.PI).toFixed(1)}°</span>
                </div>
                <input
                  type="range"
                  min={-0.4}
                  max={0.4}
                  step={0.01}
                  value={simSteeringAngleRad}
                  onChange={(e) => updateSimParams({ simSteeringAngleRad: Number(e.target.value) })}
                  className="kin-range"
                  aria-label="Road wheel angle"
                />
              </div>
            </div>
          )}

          {(config.id === 'vehicle.config.ev-dual-awd' || config.id === 'vehicle.config.ice-awd') && (
            <div className="kin-slider-row">
              <div className="kin-slider-label">
                <span>Front / Rear Torque Allocation</span>
                <span className="mono">
                  {Math.round(simEvFrontSplit * 100)}% F / {Math.round((1 - simEvFrontSplit) * 100)}% R
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={simEvFrontSplit}
                onChange={(e) => updateSimParams({ simEvFrontSplit: Number(e.target.value) })}
                className="kin-range"
              />
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '0.7rem' }}>
            <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                Differential Mode
                {inGuide.diff_mode && <InputParamHelp guide={inGuide.diff_mode} />}
              </span>
              <select
                className="kin-select"
                style={{ width: '100%', marginTop: '0.25rem' }}
                value={simDiffMode}
                onChange={(e) => updateSimParams({ simDiffMode: e.target.value as DiffMode })}
              >
                {config.supportedDiffModes.map((dm) => (
                  <option key={dm} value={dm}>
                    {dm.toUpperCase()}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
              Surface Preset (All Wheels)
              <select
                className="kin-select"
                style={{ width: '100%', marginTop: '0.25rem' }}
                value={simWheelMu[0]}
                onChange={(e) => {
                  const m = Number(e.target.value);
                  updateSimParams({ simWheelMu: [m, m, m, m] });
                }}
              >
                {SURFACE_PRESETS.map((sp) => (
                  <option key={sp.label} value={sp.mu}>
                    {sp.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '0.7rem' }}>
            <div className="kin-slider-row" style={{ marginBottom: 0 }}>
              <div className="kin-slider-label">
                <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                  Left Side mu (Split-mu)
                  {inGuide.split_mu && <InputParamHelp guide={inGuide.split_mu} />}
                </span>
                <span className="mono">{simWheelMu[0].toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={1.2}
                step={0.05}
                value={simWheelMu[0]}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  updateSimParams({ simWheelMu: [val, simWheelMu[1], val, simWheelMu[3]] });
                }}
                className="kin-range"
              />
            </div>
            <div className="kin-slider-row" style={{ marginBottom: 0 }}>
              <div className="kin-slider-label">
                <span>Right Side mu</span>
                <span className="mono">{simWheelMu[1].toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={1.2}
                step={0.05}
                value={simWheelMu[1]}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  updateSimParams({ simWheelMu: [simWheelMu[0], val, simWheelMu[2], val] });
                }}
                className="kin-range"
              />
            </div>
          </div>

          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center' }}>
              Custom Aggregate Efficiency Override (optional, 0.06–1.00)
              {inGuide.eff_override && <InputParamHelp guide={inGuide.eff_override} />}
            </span>
            <input
              type="number"
              step="0.01"
              placeholder="Auto stage-by-stage (no double-count)"
              value={effOverrideText}
              onChange={(e) => {
                setEffOverrideText(e.target.value);
                const parsed = Number(e.target.value);
                if (e.target.value.trim() === '') {
                  updateSimParams({ simAggregateEffOverride: null });
                } else if (Number.isFinite(parsed)) {
                  updateSimParams({ simAggregateEffOverride: parsed });
                }
              }}
              className="kin-input mono"
            />
          </label>
        </div>
      </div>

      {/* Results & Curves */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {simError && <SimErrorPanel error={simError} />}
        <SimWarnings warnings={powertrainOutput?.warnings ?? []} />

        {snap && (
          <div className="kin-instruments" data-testid="powertrain-instruments">
            <Gauge id={isEv ? 'evRpm' : 'iceRpm'} value={snap.primeMoverRpm} />
            <Gauge id="power" value={snap.primeMoverPowerW / 1000} />
            {isEv && <Gauge id="soc" value={simInitialSoc * 100} />}
            {!isEv && <HudWidget id="gear" value={{ gear: simGearIndex }} />}
            {config.id === 'vehicle.config.ice-4wd' && <HudWidget id="transfer" value={{ mode: fourWdMode }} height={84} />}
            {isEv && (
              <>
                <HudWidget
                  id="battery"
                  value={{
                    soc: simInitialSoc,
                    volts: snap.batteryCurrentA ? (snap.batteryPowerW ?? 0) / snap.batteryCurrentA : null,
                    amps: snap.batteryCurrentA ?? 0,
                  }}
                  height={84}
                />
                <HudWidget id="evPower" value={{ kw: (snap.batteryPowerW ?? 0) / 1000, maxKw: 300 }} height={78} />
              </>
            )}
            <HudWidget
              id="split"
              value={{ front: snap.axleTorquesNm[0] / (snap.axleTorquesNm[0] + snap.axleTorquesNm[1] || 1) }}
              height={84}
            />
            <HudWidget id="splitMu" value={{ left: simWheelMu[0], right: simWheelMu[1] }} height={84} />
          </div>
        )}

        {snap && (
          <div className="kin-panel">
            <div className="kin-panel-header">
              <h3 className="kin-panel-title">Drivetrain Torque & Power Cascade</h3>
              <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                {lastComputeMs !== null && (
                  <span className="kin-badge kin-badge-emerald mono">WASM {lastComputeMs.toFixed(2)} ms</span>
                )}
                <ReportButton source={() => powertrainReport(curveSeries)} />
              </div>
            </div>
            <div className="kin-panel-body">
              <div className="kin-metric-grid" data-testid="powertrain-metrics">
                <div className="kin-metric-card">
                  <div className="kin-metric-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Angular Speed</span>
                    {outGuide.omega && <OutputMetricHelp guide={outGuide.omega} />}
                  </div>
                  <div className="kin-metric-value">
                    {omegaFmt.value}
                    <span className="kin-metric-unit">{omegaFmt.unit}</span>
                  </div>
                </div>
                <div className="kin-metric-card">
                  <div className="kin-metric-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Prime Mover Torque</span>
                    {outGuide.pm_torque && <OutputMetricHelp guide={outGuide.pm_torque} />}
                  </div>
                  <div className="kin-metric-value">
                    {torqueFmt.value}
                    <span className="kin-metric-unit">{torqueFmt.unit}</span>
                  </div>
                </div>
                <div className="kin-metric-card">
                  <div className="kin-metric-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Shaft Power</span>
                    {outGuide.shaft_power && <OutputMetricHelp guide={outGuide.shaft_power} />}
                  </div>
                  <div className="kin-metric-value">
                    {powerFmt.value}
                    <span className="kin-metric-unit">{powerFmt.unit}</span>
                  </div>
                </div>
                <div className="kin-metric-card">
                  <div className="kin-metric-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Total Tractive Force</span>
                    {outGuide.tractive_force && <OutputMetricHelp guide={outGuide.tractive_force} />}
                  </div>
                  <div className="kin-metric-value" data-testid="metric-tractive-force">
                    {snap.tractiveForceTotalN.toFixed(1)}
                    <span className="kin-metric-unit">N</span>
                  </div>
                </div>
                <div className="kin-metric-card">
                  <div className="kin-metric-label">Axle Torques (F / R)</div>
                  <div className="kin-metric-value" style={{ fontSize: '0.9rem' }}>
                    {snap.axleTorquesNm[0].toFixed(0)} / {snap.axleTorquesNm[1].toFixed(0)}
                    <span className="kin-metric-unit">N·m</span>
                  </div>
                </div>
                <div className="kin-metric-card">
                  <div className="kin-metric-label">Driveshaft RPM</div>
                  <div className="kin-metric-value">
                    {snap.driveshaftRpm !== null ? snap.driveshaftRpm.toFixed(0) : 'N/A'}
                    <span className="kin-metric-unit">{snap.driveshaftRpm !== null ? 'RPM' : ''}</span>
                  </div>
                </div>
                <div className="kin-metric-card">
                  <div className="kin-metric-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Stage Losses</span>
                    {outGuide.stage_losses && <OutputMetricHelp guide={outGuide.stage_losses} />}
                  </div>
                  <div className="kin-metric-value">
                    {lossFmt.value}
                    <span className="kin-metric-unit">{lossFmt.unit}</span>
                  </div>
                </div>
                <div className="kin-metric-card">
                  <div className="kin-metric-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Overall Efficiency</span>
                    {outGuide.overall_eff && <OutputMetricHelp guide={outGuide.overall_eff} />}
                  </div>
                  <div className="kin-metric-value">
                    {(snap.overallEfficiency * 100).toFixed(1)}
                    <span className="kin-metric-unit">%</span>
                  </div>
                </div>
              </div>

              {/* Per-Wheel Torque & RPM Table */}
              <div style={{ marginTop: '0.85rem', overflowX: 'auto' }}>
                <table className="kin-table">
                  <thead>
                    <tr>
                      <th>Wheel</th>
                      <th>Torque (N·m)</th>
                      <th>Speed (RPM)</th>
                      <th>Surface mu</th>
                    </tr>
                  </thead>
                  <tbody className="mono">
                    {(['FL', 'FR', 'RL', 'RR'] as const).map((wLabel, idx) => (
                      <tr key={wLabel}>
                        <td>{wLabel}</td>
                        <td>{snap.wheelTorquesNm[idx].toFixed(1)}</td>
                        <td>{snap.wheelRpm[idx].toFixed(1)}</td>
                        <td>{simWheelMu[idx].toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {isEv && snap.batteryPowerW !== null && snap.batteryPowerW !== undefined && (
                <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  <span className="kin-badge kin-badge-cyan mono">
                    Battery DC Power: {formatPower(snap.batteryPowerW, unitMode).value}{' '}
                    {formatPower(snap.batteryPowerW, unitMode).unit}
                  </span>
                  <span className="kin-badge mono">
                    Battery Current: {(snap.batteryCurrentA ?? 0).toFixed(1)} A
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        <EngineeringChart
          title={isEv ? 'EV PMSM Torque & Power Envelope' : '2.0L NA Inline-4 Torque & Power Curve'}
          xLabel="Prime Mover Speed (RPM)"
          yLabel="Torque (N·m) / Power (kW)"
          series={curveSeries}
          height={230}
          markers={[
            isEv
              ? { x: 4621, label: 'Base speed 4,621 RPM', color: '#A855F7' }
              : { x: 6800, label: 'Redline 6,800 RPM', color: '#EF4444' },
            { x: snap?.primeMoverRpm ?? simPrimeMoverRpm, label: 'Now', color: '#F8FAFC' },
          ]}
        />
        {snap && <OperatingMap kind={isEv ? 'ev' : 'ice'} snap={snap} dual={config.id === 'vehicle.config.ev-dual-awd'} />}
        <ConceptSketches set={isEv ? 'ev' : 'ice'} />
      </div>
      </div>

      {showEq && (
        <EquationDrawer
          equationIds={[
            'eq.powertrain.angular-velocity',
            'eq.powertrain.mechanical-power',
            'eq.powertrain.gearbox-torque',
            'eq.powertrain.tractive-force',
            'eq.powertrain.open-diff',
            'eq.powertrain.lsd-diff',
            'eq.ev.motor-envelope',
            'eq.ev.electrical-power',
          ]}
          onClose={() => setShowEq(false)}
        />
      )}
    </div>
  );
}
