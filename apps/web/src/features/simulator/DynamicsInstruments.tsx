import { useEffect, useMemo, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { driveLayers } from '../../audio/mix';
import { playSound, setLoops } from '../../audio/sound';
import { Gauge } from '../../shared/Gauge';
import { useKineraStore } from '../../store/useKineraStore';
import type { TimeSeriesFrame } from '../../types/kinera';
import { Icon } from '../../shared/Icon';
import { HudWidget } from './HudWidget';
import type { DynamicsSubTab } from './simInputs';

const G = 9.80665;

/** Instruments for one moment of the run, with a time slider and playback in real time. */
export function DynamicsInstruments({
  frames,
  subTab,
  kus,
  warnings,
}: {
  frames: TimeSeriesFrame[];
  subTab: DynamicsSubTab;
  kus: number;
  warnings: { code: string }[];
}) {
  const [index, setIndex] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const simThrottle = useKineraStore((s) => s.simThrottle);
  const simBrakeDemand = useKineraStore((s) => s.simBrakeDemand);
  const simSteeringAngleRad = useKineraStore((s) => s.simSteeringAngleRad);
  const simRoadGradeRad = useKineraStore((s) => s.simRoadGradeRad);
  const simFrontBrakeBias = useKineraStore((s) => s.simFrontBrakeBias);
  const simAbsEnabled = useKineraStore((s) => s.simAbsEnabled);
  const simWheelMu = useKineraStore((s) => s.simWheelMu);
  const configId = useKineraStore((s) => s.activeConfigId);
  const gear = useKineraStore((s) => s.simDynamicsGear);

  useEffect(() => {
    setIndex(null);
    setPlaying(false);
  }, [frames]);

  const last = frames.length - 1;
  const at = Math.min(index ?? last, last);
  const frame = frames[at];

  useEffect(() => {
    if (!playing) return;
    const start = performance.now();
    const from = frames[at === last ? 0 : at].timeSec;
    let raf = 0;
    const tick = () => {
      const t = from + (performance.now() - start) / 1000;
      const next = frames.findIndex((f) => f.timeSec >= t);
      if (next < 0) {
        setIndex(last);
        setPlaying(false);
        return;
      }
      setIndex(next);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // Playback starts from the position at the moment Play is pressed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, frames, last]);

  const maxLoad = useMemo(() => Math.max(1, ...frames.flatMap((f) => f.wheelNormalLoadsN)), [frames]);
  const braking = subTab === 'braking';
  const trailBraking = subTab === 'traction' && simThrottle === 0;
  const brake = braking ? Math.max(0.2, simBrakeDemand || 0.85) : trailBraking ? simBrakeDemand : 0;
  const steers = subTab === 'lateral' || subTab === 'traction';
  const mu = simWheelMu.reduce((a, b) => a + b, 0) / 4;
  const absActive = simAbsEnabled && warnings.some((w) => w.code === 'INFO_ABS_ACTIVE');

  // The run is heard only while it plays.
  useEffect(() => {
    setLoops(
      'drive',
      playing
        ? driveLayers({ configId, frame, mu, throttle: braking || trailBraking ? 0 : simThrottle, brake, gear, absActive })
        : [],
    );
  }, [playing, configId, frame, mu, braking, trailBraking, simThrottle, brake, gear, absActive]);
  useEffect(() => () => setLoops('drive', []), []);

  const togglePlay = () => {
    setPlaying(!playing);
    if (playing) return;
    // The nose dips under braking and lifts at launch.
    playSound('suspension-bump-compression', { gain: 0.5, delay: 0.1 });
    if (brake > 0) playSound('brake-pad-bite-dry', { gain: 0.8 });
    if (brake > 0 && configId.includes('.ev-')) playSound('ev-regen-decel-whine', { gain: 0.5 });
  };

  const gTotal = Math.hypot(frame.accelLongMps2, frame.accelLatMps2) / G;

  return (
    <div className="kin-panel" data-testid="dynamics-instruments">
      <div className="kin-instruments" style={{ padding: '0.75rem 0.75rem 0.4rem' }}>
        <Gauge id="speed" value={frame.speedMps * 3.6} />
        <Gauge id="gForce" value={gTotal} digits={2} />
        {braking && <Gauge id="brakeBias" value={simFrontBrakeBias * 100} />}
        {steers && <Gauge id="steering" value={(simSteeringAngleRad * 180) / Math.PI} digits={1} />}
        <HudWidget id="pedals" value={{ throttle: braking || trailBraking ? 0 : simThrottle, brake }} />
        {subTab === 'longitudinal' && <HudWidget id="grade" value={{ rad: simRoadGradeRad }} />}
        {steers && <HudWidget id="steering" value={{ rad: simSteeringAngleRad }} />}
        {subTab === 'lateral' && <HudWidget id="understeer" value={{ kus }} height={84} />}
        {(braking || trailBraking) && (
          <HudWidget
            id="abs"
            value={{ state: !simAbsEnabled ? 'off' : absActive ? 'active' : 'ready' }}
            height={78}
          />
        )}
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
          <Icon name="domain/ico-dyn-weight-transfer" size={30} />
          <HudWidget id="loads" value={{ n: frame.wheelNormalLoadsN, max: maxLoad }} />
        </span>
        <HudWidget
          id="friction"
          value={{
            // The arrow shows the push on the car: forward is up, a left turn points left.
            x: +(-frame.accelLatMps2 / (mu * G || 1)).toFixed(3),
            y: +(frame.accelLongMps2 / (mu * G || 1)).toFixed(3),
          }}
        />
      </div>
      <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', padding: '0 0.75rem 0.65rem' }}>
        <button
          type="button"
          className="kin-btn kin-btn-sm"
          onClick={togglePlay}
          aria-label={playing ? 'Pause playback' : 'Play the run'}
        >
          {playing ? <Pause size={13} /> : <Play size={13} />}
        </button>
        <input
          type="range"
          className="kin-range"
          min={0}
          max={last}
          value={at}
          aria-label="Time in the run"
          onChange={(e) => {
            setPlaying(false);
            setIndex(Number(e.target.value));
          }}
        />
        <span className="mono" style={{ fontSize: '0.76rem', whiteSpace: 'nowrap' }}>{frame.timeSec.toFixed(2)} s</span>
      </div>
    </div>
  );
}
