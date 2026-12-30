import { BookOpen } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CONFIG_BY_ID } from '../../data/configs';
import { SIMULATOR_GUIDES } from '../../data/simulatorGuides';
import { simulationClient } from '../../simulation/SimulationClient';
import { formatAngle, formatSpeed, radToDeg } from '../../simulation/units';
import { EngineeringChart } from '../../shared/EngineeringChart';
import { LutBar } from '../../shared/LutBar';
import { EquationDrawer } from '../../shared/EquationDrawer';
import { Icon } from '../../shared/Icon';
import { SurfacePicker } from './SurfacePicker';
import { InputParamHelp, OutputMetricHelp } from '../../shared/ParamHelp';
import { useKineraStore } from '../../store/useKineraStore';
import type { ErrorEnvelope } from '../../types/kinera';
import { ReportButton } from '../../shared/ReportButton';
import { ConceptSketches } from './ConceptSketches';
import { SimErrorPanel, SimWarnings } from './Diagnostics';
import { DynamicsInstruments } from './DynamicsInstruments';
import { SimModelGuidePanel } from './SimModelGuidePanel';
import { buildDynamicsInput, type DynamicsSubTab } from './simInputs';
import { dynamicsReport } from './simReports';

export function DynamicsSimTab() {
  const subTab = useKineraStore((s) => s.dynamicsSubTab);
  const setSubTab = useKineraStore((s) => s.setDynamicsSubTab);
  const [showEq, setShowEq] = useState(false);

  const activeConfigId = useKineraStore((s) => s.activeConfigId);
  const unitMode = useKineraStore((s) => s.unitMode);
  const simThrottle = useKineraStore((s) => s.simThrottle);
  const simBrakeDemand = useKineraStore((s) => s.simBrakeDemand);
  const simSteeringAngleRad = useKineraStore((s) => s.simSteeringAngleRad);
  const simInitialSpeedMps = useKineraStore((s) => s.simInitialSpeedMps);
  const simRoadGradeRad = useKineraStore((s) => s.simRoadGradeRad);
  const simWheelMu = useKineraStore((s) => s.simWheelMu);
  const simMassOverrideKg = useKineraStore((s) => s.simMassOverrideKg);
  const simCdOverride = useKineraStore((s) => s.simCdOverride);
  const simCrrOverride = useKineraStore((s) => s.simCrrOverride);
  const simCgFrontOverrideM = useKineraStore((s) => s.simCgFrontOverrideM);
  const simFrontBrakeBias = useKineraStore((s) => s.simFrontBrakeBias);
  const simAbsEnabled = useKineraStore((s) => s.simAbsEnabled);
  const simDurationSec = useKineraStore((s) => s.simDurationSec);
  const simDiffMode = useKineraStore((s) => s.simDiffMode);
  const simDynamicsGear = useKineraStore((s) => s.simDynamicsGear);
  const simInitialSoc = useKineraStore((s) => s.simInitialSoc);
  const fourWdMode = useKineraStore((s) => s.fourWdMode);

  const dynamicsOutput = useKineraStore((s) => s.dynamicsOutput);
  const benchmarkOutput = useKineraStore((s) => s.benchmarkOutput);
  const simError = useKineraStore((s) => s.simError);
  const lastComputeMs = useKineraStore((s) => s.lastComputeMs);
  const updateSimParams = useKineraStore((s) => s.updateSimParams);
  const setSimResults = useKineraStore((s) => s.setSimResults);
  const resetSimToConfigDefaults = useKineraStore((s) => s.resetSimToConfigDefaults);

  const config = CONFIG_BY_ID[activeConfigId];
  const spec = config.specification;

  const effectiveMass = simMassOverrideKg ?? spec.massKg;
  const effectiveCd = simCdOverride ?? spec.dragCoefficient;
  const effectiveCrr = simCrrOverride ?? spec.rollingResistanceCoeff;
  const effectiveCgFront = simCgFrontOverrideM ?? spec.cgToFrontAxleM;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const input = buildDynamicsInput(useKineraStore.getState(), subTab);

      setSimResults({ simRunning: true });
      Promise.all([
        simulationClient.runDynamics(input),
        simulationClient.runBenchmark({ ...input, mode: 'performance_benchmark' }),
      ])
        .then(([dynRes, benchRes]) => {
          setSimResults({
            wasmStatus: 'ready',
            simRunning: false,
            lastComputeMs: dynRes.durationMs,
            simError: null,
            dynamicsOutput: dynRes.output,
            benchmarkOutput: benchRes.output,
          });
        })
        .catch((err: ErrorEnvelope) => {
          if (err?.error?.code === 'CANCELLED') return;
          setSimResults({ simRunning: false, simError: err });
        });
    }, 30);
    return () => window.clearTimeout(timer);
  }, [
    subTab,
    activeConfigId,
    effectiveMass,
    effectiveCd,
    effectiveCrr,
    effectiveCgFront,
    simFrontBrakeBias,
    simThrottle,
    simBrakeDemand,
    simSteeringAngleRad,
    simInitialSpeedMps,
    simRoadGradeRad,
    simWheelMu,
    simAbsEnabled,
    simDurationSec,
    simDiffMode,
    simDynamicsGear,
    simInitialSoc,
    fourWdMode,
    setSimResults,
  ]);

  const frames = useMemo(() => dynamicsOutput?.timeSeries ?? [], [dynamicsOutput]);
  const lastFrame = frames[frames.length - 1];
  const perf = benchmarkOutput?.summaryMetrics;

  const speedMultiplier = unitMode === 'si' ? 1 : 3.6;
  const speedUnit = unitMode === 'si' ? 'm/s' : 'km/h';

  const longSpeedSeries = useMemo(
    () => [
      {
        id: 'speed',
        label: `Speed (${speedUnit})`,
        color: '#00E5FF',
        points: frames.map((f) => ({ x: f.timeSec, y: f.speedMps * speedMultiplier })),
      },
    ],
    [frames, speedMultiplier, speedUnit],
  );

  const forceSeries = useMemo(
    () => [
      {
        id: 'f-trac',
        label: 'Tractive (N)',
        color: '#10B981',
        points: frames.map((f) => ({ x: f.timeSec, y: f.tractiveForceN })),
      },
      {
        id: 'f-drag',
        label: 'Aero Drag (N)',
        color: '#F59E0B',
        points: frames.map((f) => ({ x: f.timeSec, y: f.dragForceN })),
      },
      {
        id: 'f-roll',
        label: 'Rolling + Grade (N)',
        color: '#3B82F6',
        dashed: '4 3',
        points: frames.map((f) => ({ x: f.timeSec, y: f.rollingForceN + f.gradeForceN })),
      },
    ],
    [frames],
  );

  const latYawSeries = useMemo(
    () => [
      {
        id: 'yaw-rate',
        label: 'Yaw Rate (deg/s)',
        color: '#00E5FF',
        points: frames.map((f) => ({ x: f.timeSec, y: radToDeg(f.yawRateRadS) })),
      },
      {
        id: 'ay',
        label: 'Lateral Accel (m/s²)',
        color: '#F59E0B',
        dashed: '5 3',
        points: frames.map((f) => ({ x: f.timeSec, y: f.accelLatMps2 })),
      },
    ],
    [frames],
  );

  const xyPathSeries = useMemo(
    () => [
      {
        id: 'xy-path',
        label: 'Vehicle CG Trajectory (X, Y m)',
        color: '#10B981',
        points: frames.map((f) => ({ x: f.worldXM, y: f.worldYM })),
      },
    ],
    [frames],
  );

  const kusVal = dynamicsOutput?.summaryMetrics?.understeerGradientRadPerMps2?.value ?? 0;
  const handlingLabel =
    Math.abs(kusVal) < 1e-5 ? 'Neutral Steer' : kusVal > 0 ? 'Understeer (K_us > 0)' : 'Oversteer (K_us < 0)';

  const guide = SIMULATOR_GUIDES[`dynamics-${subTab}`];
  const inGuide = Object.fromEntries(guide.inputs.map((i) => [i.id, i]));
  const outGuide = Object.fromEntries(guide.outputs.map((o) => [o.id, o]));

  const applySubTabExample = () => {
    if (subTab === 'longitudinal') {
      updateSimParams({ simInitialSpeedMps: 0, simRoadGradeRad: 0.149, simDurationSec: 8.0, simThrottle: 1.0 });
    } else if (subTab === 'lateral') {
      updateSimParams({ simInitialSpeedMps: 25, simSteeringAngleRad: 0.03, simCgFrontOverrideM: 1.65, simDurationSec: 5.0 });
    } else if (subTab === 'braking') {
      updateSimParams({ simWheelMu: [0.55, 0.55, 0.55, 0.55], simInitialSpeedMps: 28, simBrakeDemand: 1.0, simFrontBrakeBias: 0.7 });
    } else {
      updateSimParams({ simWheelMu: [0.45, 0.45, 0.45, 0.45], simSteeringAngleRad: 0.06, simInitialSpeedMps: 15, simThrottle: 1.0 });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      {/* Sub-navigation Tabs */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {(
            [
              { id: 'longitudinal', label: '1. Longitudinal & Grade', icon: 'longitudinal' },
              { id: 'lateral', label: '2. Lateral Bicycle Model', icon: 'lateral' },
              { id: 'braking', label: '3. Braking & Weight Transfer', icon: 'braking' },
              { id: 'traction', label: '4. Friction Circle & Performance', icon: 'tire-traction' },
            ] as { id: DynamicsSubTab; label: string; icon: string }[]
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              className={`kin-btn kin-btn-sm ${subTab === t.id ? 'kin-btn-primary' : ''}`}
              onClick={() => setSubTab(t.id)}
              data-testid={`dynamics-subtab-${t.id}`}
            >
              <Icon name={`domain/ico-dyn-${t.icon}`} size={18} />
              {t.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
          {lastComputeMs !== null && (
            <span className="kin-badge kin-badge-emerald mono">RK4 WASM {lastComputeMs.toFixed(2)} ms</span>
          )}
          <ReportButton
            disabled={!lastFrame}
            source={() =>
              dynamicsReport(subTab, subTab === 'lateral' ? latYawSeries : longSpeedSeries)
            }
          />
          <button type="button" className="kin-btn kin-btn-sm" onClick={() => setShowEq(true)}>
            <BookOpen size={13} />
            Equations
          </button>
          <button type="button" className="kin-btn kin-btn-sm" onClick={resetSimToConfigDefaults}>
            <Icon name="controls/ctrl-sim-reset-defaults" />
            Reset
          </button>
        </div>
      </div>

      <SimModelGuidePanel key={guide.id} guide={guide} onApplyExample={applySubTabExample} />

      {simError && <SimErrorPanel error={simError} />}
      <SimWarnings warnings={dynamicsOutput?.warnings ?? []} />
      {lastFrame && <DynamicsInstruments frames={frames} subTab={subTab} kus={kusVal} warnings={dynamicsOutput?.warnings ?? []} />}

      <div style={{ display: 'grid', gap: '0.9rem' }} className="kin-sim-split">
        {/* Left Parameters */}
        <div className="kin-panel">
          <div className="kin-panel-header">
            <h3 className="kin-panel-title">Model Parameters (SI)</h3>
            <span className="kin-badge mono">{config.code}</span>
          </div>
          <div className="kin-panel-body">
            <div className="kin-slider-row">
              <div className="kin-slider-label">
                <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                  Vehicle Mass (m)
                  {SIMULATOR_GUIDES['dynamics-longitudinal'].inputs[0] && (
                    <InputParamHelp guide={SIMULATOR_GUIDES['dynamics-longitudinal'].inputs[0]} />
                  )}
                </span>
                <span className="mono">{effectiveMass} kg</span>
              </div>
              <input
                type="range"
                min={800}
                max={3200}
                step={20}
                value={effectiveMass}
                onChange={(e) => updateSimParams({ simMassOverrideKg: Number(e.target.value) })}
                className="kin-range"
              />
            </div>

            <div className="kin-slider-row">
              <div className="kin-slider-label">
                <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                  Initial Speed (v₀)
                  {SIMULATOR_GUIDES['dynamics-longitudinal'].inputs[1] && (
                    <InputParamHelp guide={SIMULATOR_GUIDES['dynamics-longitudinal'].inputs[1]} />
                  )}
                </span>
                <span className="mono">
                  {formatSpeed(simInitialSpeedMps, unitMode).value} {formatSpeed(simInitialSpeedMps, unitMode).unit}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={45}
                step={1}
                value={simInitialSpeedMps}
                onChange={(e) => updateSimParams({ simInitialSpeedMps: Number(e.target.value) })}
                className="kin-range"
              />
            </div>

            <div className="kin-slider-row">
              <div className="kin-slider-label">
                <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                  Tire-Road Friction (μ)
                  {SIMULATOR_GUIDES['dynamics-traction'].inputs[0] && (
                    <InputParamHelp guide={SIMULATOR_GUIDES['dynamics-traction'].inputs[0]} />
                  )}
                </span>
                <span className="mono">{simWheelMu[0].toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.05}
                max={1.2}
                step={0.05}
                value={simWheelMu[0]}
                onChange={(e) => {
                  const m = Number(e.target.value);
                  updateSimParams({ simWheelMu: [m, m, m, m] });
                }}
                className="kin-range"
              />
              <span className="kin-sr" id="dyn-surface">Road surface</span>
              <SurfacePicker labelledBy="dyn-surface" mu={simWheelMu} onPick={(m) => updateSimParams({ simWheelMu: [m, m, m, m] })} />
            </div>

            {(subTab === 'longitudinal' || subTab === 'braking') && (
              <>
                <div className="kin-slider-row">
                  <div className="kin-slider-label">
                    <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                      Road Grade (θ)
                      {inGuide.grade && <InputParamHelp guide={inGuide.grade} />}
                    </span>
                    <span className="mono">{(Math.tan(simRoadGradeRad) * 100).toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min={-0.25}
                    max={0.3}
                    step={0.01}
                    value={simRoadGradeRad}
                    onChange={(e) => updateSimParams({ simRoadGradeRad: Number(e.target.value) })}
                    className="kin-range"
                  />
                </div>
                <div className="kin-slider-row">
                  <div className="kin-slider-label">
                    <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                      Drag Coefficient (C_d)
                      {inGuide.cd && <InputParamHelp guide={inGuide.cd} />}
                    </span>
                    <span className="mono">{effectiveCd.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min={0.18}
                    max={0.65}
                    step={0.01}
                    value={effectiveCd}
                    onChange={(e) => updateSimParams({ simCdOverride: Number(e.target.value) })}
                    className="kin-range"
                  />
                </div>
              </>
            )}

            {(subTab === 'lateral' || subTab === 'traction') && (
              <>
                <div className="kin-slider-row">
                  <div className="kin-slider-label">
                    <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                      Road-Wheel Steer (δ)
                      {(inGuide.steer ?? inGuide.steer_traction) && (
                        <InputParamHelp guide={inGuide.steer ?? inGuide.steer_traction} />
                      )}
                    </span>
                    <span className="mono">
                      {formatAngle(simSteeringAngleRad, unitMode).value} {formatAngle(simSteeringAngleRad, unitMode).unit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={-0.25}
                    max={0.25}
                    step={0.005}
                    value={simSteeringAngleRad}
                    onChange={(e) => updateSimParams({ simSteeringAngleRad: Number(e.target.value) })}
                    className="kin-range"
                  />
                </div>
                <div className="kin-slider-row">
                  <div className="kin-slider-label">
                    <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                      CG Distance to Front Axle (a)
                      {inGuide.cg_front && <InputParamHelp guide={inGuide.cg_front} />}
                    </span>
                    <span className="mono">{effectiveCgFront.toFixed(2)} m</span>
                  </div>
                  <input
                    type="range"
                    min={0.7}
                    max={spec.wheelbaseM - 0.7}
                    step={0.02}
                    value={effectiveCgFront}
                    onChange={(e) => updateSimParams({ simCgFrontOverrideM: Number(e.target.value) })}
                    className="kin-range"
                  />
                </div>
              </>
            )}

            {subTab === 'braking' && (
              <>
                <div className="kin-slider-row">
                  <div className="kin-slider-label">
                    <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                      Brake Demand
                      {inGuide.brake_demand && <InputParamHelp guide={inGuide.brake_demand} />}
                    </span>
                    <span className="mono">{Math.round((simBrakeDemand || 0.85) * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0.1}
                    max={1}
                    step={0.05}
                    value={simBrakeDemand || 0.85}
                    onChange={(e) => updateSimParams({ simBrakeDemand: Number(e.target.value) })}
                    className="kin-range"
                  />
                </div>
                <div className="kin-slider-row">
                  <div className="kin-slider-label">
                    <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                      Front Brake Bias
                      {inGuide.brake_bias && <InputParamHelp guide={inGuide.brake_bias} />}
                    </span>
                    <span className="mono">{Math.round(simFrontBrakeBias * 100)}% F</span>
                  </div>
                  <input
                    type="range"
                    min={0.45}
                    max={0.85}
                    step={0.05}
                    value={simFrontBrakeBias}
                    onChange={(e) => updateSimParams({ simFrontBrakeBias: Number(e.target.value) })}
                    className="kin-range"
                  />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <button
                    type="button"
                    className={`kin-btn kin-btn-sm ${simAbsEnabled ? 'kin-btn-primary' : ''}`}
                    onClick={() => updateSimParams({ simAbsEnabled: !simAbsEnabled })}
                  >
                    Conceptual ABS: {simAbsEnabled ? 'ENABLED' : 'DISABLED'}
                  </button>
                  {inGuide.abs_toggle && <InputParamHelp guide={inGuide.abs_toggle} />}
                </div>
              </>
            )}

            <div className="kin-slider-row" style={{ marginTop: '0.6rem' }}>
              {config.powertrainType === 'ice' && subTab !== 'braking' && (
                <label className="kin-field" style={{ margin: '0 0 0.7rem' }}>
                  <span>Gear held during the run</span>
                  <select
                    className="kin-select mono"
                    value={simDynamicsGear}
                    onChange={(e) => updateSimParams({ simDynamicsGear: Number(e.target.value) })}
                  >
                    {[1, 2, 3, 4, 5, 6].map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <div className="kin-slider-label">
                <span>Simulation Duration</span>
                <span className="mono">{simDurationSec.toFixed(1)} s</span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                step={0.5}
                value={simDurationSec}
                onChange={(e) => updateSimParams({ simDurationSec: Number(e.target.value) })}
                className="kin-range"
              />
            </div>
          </div>
        </div>

        {/* Right Visualizations */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', minWidth: 0 }}>
          {subTab === 'longitudinal' && (
            <>
              <div className="kin-metric-grid">
                <div className="kin-metric-card">
                  <div className="kin-metric-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Final Speed</span>
                    {outGuide.final_speed && <OutputMetricHelp guide={outGuide.final_speed} />}
                  </div>
                  <div className="kin-metric-value">
                    {formatSpeed(lastFrame?.speedMps ?? 0, unitMode).value}
                    <span className="kin-metric-unit">{speedUnit}</span>
                  </div>
                </div>
                <div className="kin-metric-card">
                  <div className="kin-metric-label">Distance Covered</div>
                  <div className="kin-metric-value">
                    {(lastFrame?.distanceM ?? 0).toFixed(1)}
                    <span className="kin-metric-unit">m</span>
                  </div>
                </div>
                <div className="kin-metric-card">
                  <div className="kin-metric-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Peak Acceleration</span>
                    {outGuide.peak_accel && <OutputMetricHelp guide={outGuide.peak_accel} />}
                  </div>
                  <div className="kin-metric-value">
                    {Math.max(0, ...frames.map((f) => f.accelLongMps2)).toFixed(2)}
                    <span className="kin-metric-unit">m/s²</span>
                  </div>
                </div>
                <div className="kin-metric-card">
                  <div className="kin-metric-label">Aero Drag @ End</div>
                  <div className="kin-metric-value">
                    {(lastFrame?.dragForceN ?? 0).toFixed(0)}
                    <span className="kin-metric-unit">N</span>
                  </div>
                </div>
              </div>
              <EngineeringChart
                title="Longitudinal Speed vs. Time"
                xLabel="Time (s)"
                yLabel={`Speed (${speedUnit})`}
                series={longSpeedSeries}
                height={215}
              />
              <EngineeringChart
                title="Force Balance Breakdown"
                xLabel="Time (s)"
                yLabel="Force (N)"
                series={forceSeries}
                height={215}
              />
            </>
          )}

          {subTab === 'lateral' && (
            <>
              <div className="kin-metric-grid">
                <div className="kin-metric-card">
                  <div className="kin-metric-label">Handling Regime</div>
                  <div className="kin-metric-value" style={{ fontSize: '0.88rem' }}>{handlingLabel}</div>
                </div>
                <div className="kin-metric-card">
                  <div className="kin-metric-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Understeer Gradient</span>
                    {outGuide.kus && <OutputMetricHelp guide={outGuide.kus} />}
                  </div>
                  <div className="kin-metric-value">
                    {(kusVal * 1000).toFixed(2)}
                    <span className="kin-metric-unit">mrad/(m/s²)</span>
                  </div>
                </div>
                <div className="kin-metric-card">
                  <div className="kin-metric-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Yaw Rate @ End</span>
                    {outGuide.yaw_rate && <OutputMetricHelp guide={outGuide.yaw_rate} />}
                  </div>
                  <div className="kin-metric-value">
                    {radToDeg(lastFrame?.yawRateRadS ?? 0).toFixed(1)}
                    <span className="kin-metric-unit">deg/s</span>
                  </div>
                </div>
                <div className="kin-metric-card">
                  <div className="kin-metric-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Front / Rear Slip</span>
                    {outGuide.slip_angles && <OutputMetricHelp guide={outGuide.slip_angles} />}
                  </div>
                  <div className="kin-metric-value" style={{ fontSize: '0.88rem' }}>
                    {radToDeg(lastFrame?.slipAngleFrontRad ?? 0).toFixed(2)}° /{' '}
                    {radToDeg(lastFrame?.slipAngleRearRad ?? 0).toFixed(2)}°
                  </div>
                </div>
              </div>
              <EngineeringChart
                title="2-DOF Bicycle Yaw Rate & Lateral Acceleration"
                xLabel="Time (s)"
                yLabel="deg/s | m/s²"
                series={latYawSeries}
                height={215}
              />
              <EngineeringChart
                title="2D Vehicle World Trajectory (X, Y)"
                xLabel="World X (m)"
                yLabel="World Y (m)"
                series={xyPathSeries}
                height={215}
                equalAspect
              />
            </>
          )}

          {subTab === 'braking' && lastFrame && (
            <>
              <div className="kin-metric-grid">
                <div className="kin-metric-card">
                  <div className="kin-metric-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Stopping Distance</span>
                    {outGuide.stopping_dist && <OutputMetricHelp guide={outGuide.stopping_dist} />}
                  </div>
                  <div className="kin-metric-value">
                    {lastFrame.distanceM.toFixed(2)}
                    <span className="kin-metric-unit">m</span>
                  </div>
                </div>
                <div className="kin-metric-card">
                  <div className="kin-metric-label">Peak Deceleration</div>
                  <div className="kin-metric-value">
                    {Math.min(0, ...frames.map((f) => f.accelLongMps2)).toFixed(2)}
                    <span className="kin-metric-unit">m/s²</span>
                  </div>
                </div>
                <div className="kin-metric-card">
                  <div className="kin-metric-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Total Normal Load Sum</span>
                    {outGuide.wheel_loads && <OutputMetricHelp guide={outGuide.wheel_loads} />}
                  </div>
                  <div className="kin-metric-value">
                    {lastFrame.wheelNormalLoadsN.reduce((a, b) => a + b, 0).toFixed(0)}
                    <span className="kin-metric-unit">N</span>
                  </div>
                </div>
              </div>

              {/* 4-Wheel Dynamic Load Bars */}
              <div className="kin-panel" style={{ padding: '0.9rem' }}>
                <h4 className="kin-panel-title" style={{ marginBottom: '0.65rem' }}>
                  4-Wheel Quasi-Static Vertical Normal Loads (F_z)
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.65rem' }}>
                  {(['FL', 'FR', 'RL', 'RR'] as const).map((label, idx) => {
                    const fz = lastFrame.wheelNormalLoadsN[idx];
                    const pct = Math.min(100, (fz / (effectiveMass * 9.81 * 0.5)) * 100);
                    return (
                      <div key={label} style={{ background: '#0e1116', padding: '0.6rem', borderRadius: 6, border: '1px solid var(--border-hairline)' }}>
                        <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{label}</div>
                        <div className="mono" style={{ fontSize: '1rem', fontWeight: 600, margin: '0.25rem 0' }}>
                          {fz.toFixed(0)} N
                        </div>
                        <div style={{ height: 8, background: '#1c232e', borderRadius: 4, overflow: 'hidden' }}>
                          <div style={{ width: `${pct}%`, height: '100%', background: 'var(--accent-cyan)' }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <EngineeringChart
                title="Braking Deceleration Speed Profile"
                xLabel="Time (s)"
                yLabel={`Speed (${speedUnit})`}
                series={longSpeedSeries}
                height={215}
              />
              <div className="kin-panel" style={{ padding: '0.8rem 0.9rem' }}>
                <LutBar
                  lut="heat"
                  label="Highest brake power, which becomes heat"
                  value={Math.max(0, ...frames.map((f) => (-f.accelLongMps2 * effectiveMass * f.speedMps) / 1000))}
                  max={800}
                  unit="kW"
                />
              </div>
            </>
          )}

          {subTab === 'traction' && (
            <>
              {lastFrame && (
                <div className="kin-panel" style={{ padding: '0.9rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
                    <h4 className="kin-panel-title" style={{ margin: 0 }}>
                      Simplified Tire Friction Circle Utilization
                    </h4>
                    {outGuide.util && <OutputMetricHelp guide={outGuide.util} />}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem' }}>
                    {(['FL', 'FR', 'RL', 'RR'] as const).map((label, idx) => {
                      const util = lastFrame.frictionUtilization[idx];
                      const fz = lastFrame.wheelNormalLoadsN[idx];
                      const color = util >= 0.99 ? '#EF4444' : util >= 0.85 ? '#F59E0B' : '#00E5FF';
                      return (
                        <div key={label} style={{ textAlign: 'center', background: '#0e1116', padding: '0.65rem', borderRadius: 6, border: '1px solid var(--border-hairline)' }}>
                          <div className="mono" style={{ fontSize: '0.78rem', marginBottom: '0.3rem' }}>{label} · {(util * 100).toFixed(0)}%</div>
                          <svg width="96" height="96" viewBox="-50 -50 100 100">
                            <circle cx="0" cy="0" r="42" fill="none" stroke="#262f3d" strokeWidth="1.5" />
                            <line x1="-42" y1="0" x2="42" y2="0" stroke="#1c232e" />
                            <line x1="0" y1="-42" x2="0" y2="42" stroke="#1c232e" />
                            <circle cx="0" cy="0" r={Math.min(42, util * 42)} fill={color} fillOpacity="0.22" stroke={color} strokeWidth="2" />
                          </svg>
                          <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                            F_max = {(simWheelMu[idx] * fz).toFixed(0)} N
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {lastFrame && (
                <div className="kin-panel" style={{ padding: '0.8rem 0.9rem' }}>
                  <LutBar
                    lut="friction"
                    label="Highest tire use in the run"
                    value={Math.max(...frames.map((f) => Math.max(...f.frictionUtilization))) * 100}
                    max={100}
                    unit="%"
                  />
                </div>
              )}

              {perf && (
                <div className="kin-panel" style={{ padding: '0.9rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem', flexWrap: 'wrap', gap: '0.4rem' }}>
                    <h4 className="kin-panel-title" style={{ margin: 0 }}>Vehicle Performance Benchmark</h4>
                    <span className="kin-badge kin-badge-amber">
                      Simulated Model Estimate — Not Production Vehicle Data
                    </span>
                  </div>
                  <div className="kin-metric-grid" data-testid="performance-estimates">
                    <div className="kin-metric-card">
                      <div className="kin-metric-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>0–100 km/h</span>
                        {outGuide.zero_to_100 && <OutputMetricHelp guide={outGuide.zero_to_100} />}
                      </div>
                      <div className="kin-metric-value">{perf.zeroTo100KmhSec.value.toFixed(2)}<span className="kin-metric-unit">s</span></div>
                    </div>
                    <div className="kin-metric-card">
                      <div className="kin-metric-label">Quarter-Mile (402 m)</div>
                      <div className="kin-metric-value">{perf.quarterMileSec.value.toFixed(2)}<span className="kin-metric-unit">s</span></div>
                    </div>
                    <div className="kin-metric-card">
                      <div className="kin-metric-label">Est. Top Speed</div>
                      <div className="kin-metric-value">
                        {formatSpeed(perf.topSpeedMps.value, unitMode).value}
                        <span className="kin-metric-unit">{speedUnit}</span>
                      </div>
                    </div>
                    <div className="kin-metric-card">
                      <div className="kin-metric-label">100–0 km/h Braking</div>
                      <div className="kin-metric-value">{perf.braking100To0M.value.toFixed(1)}<span className="kin-metric-unit">m</span></div>
                    </div>
                    <div className="kin-metric-card">
                      <div className="kin-metric-label">Max Gradeability</div>
                      <div className="kin-metric-value">{perf.maxGradeabilityPct.value.toFixed(1)}<span className="kin-metric-unit">%</span></div>
                    </div>
                    <div className="kin-metric-card">
                      <div className="kin-metric-label">Cruise Consumption</div>
                      <div className="kin-metric-value">{perf.cruiseEnergyWhPerKm.value.toFixed(0)}<span className="kin-metric-unit">Wh/km</span></div>
                    </div>
                    <div className="kin-metric-card">
                      <div className="kin-metric-label">Power-to-Weight</div>
                      <div className="kin-metric-value">{perf.powerToWeightWPerKg.value.toFixed(1)}<span className="kin-metric-unit">W/kg</span></div>
                    </div>
                    <div className="kin-metric-card">
                      <div className="kin-metric-label">Max Cornering Cap</div>
                      <div className="kin-metric-value">{(perf.maxLateralAccelMps2.value / 9.80665).toFixed(2)}<span className="kin-metric-unit">g</span></div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
          <ConceptSketches set={subTab} />
        </div>
      </div>

      {showEq && (
        <EquationDrawer
          equationIds={[
            'eq.dynamics.longitudinal-net-force',
            'eq.dynamics.aero-drag',
            'eq.dynamics.bicycle-lateral',
            'eq.dynamics.bicycle-yaw',
            'eq.dynamics.understeer-gradient',
            'eq.dynamics.braking-force',
            'eq.dynamics.weight-transfer-longitudinal',
            'eq.dynamics.weight-transfer-lateral',
            'eq.dynamics.friction-circle',
          ]}
          onClose={() => setShowEq(false)}
        />
      )}
    </div>
  );
}
