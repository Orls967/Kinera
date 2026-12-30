import { useEffect, useRef, useState } from 'react';
import { ListenButton } from '../../audio/ListenButton';
import { engineLayers } from '../../audio/mix';
import { playSound, setLoops, unmute } from '../../audio/sound';
import { useKineraStore } from '../../store/useKineraStore';
import { useUiStore } from '../../store/useUiStore';

const SWEEP_SEC = 3;

/** Hear the engine or motor at the speed and throttle of the sliders, or run it through its speed range. */
export function EngineSound({ ev }: { ev: boolean }) {
  const rpm = useKineraStore((s) => s.simPrimeMoverRpm);
  const throttle = useKineraStore((s) => s.simThrottle);
  const muted = useUiStore((s) => s.muted);
  const [on, setOn] = useState(false);
  const [sweeping, setSweeping] = useState(false);
  const raf = useRef(0);

  const listening = on && !muted && !sweeping;
  useEffect(() => {
    setLoops('engine', listening ? engineLayers(ev, rpm, throttle) : []);
  }, [listening, ev, rpm, throttle]);

  useEffect(
    () => () => {
      cancelAnimationFrame(raf.current);
      setLoops('engine', []);
    },
    [],
  );

  const sweep = () => {
    unmute();
    playSound(ev ? 'loop-ev-pmsm-inverter-pwm' : 'loop-ice-i4-firing-sweep');
    const [lo, hi] = ev ? [0, 14000] : [800, 6500];
    const before = useKineraStore.getState().simPrimeMoverRpm;
    const start = performance.now();
    setSweeping(true);
    const tick = () => {
      const f = Math.min(1, (performance.now() - start) / 1000 / SWEEP_SEC);
      const { updateSimParams } = useKineraStore.getState();
      if (f < 1) {
        updateSimParams({ simPrimeMoverRpm: Math.round((lo + (hi - lo) * f) / 100) * 100 });
        raf.current = requestAnimationFrame(tick);
      } else {
        updateSimParams({ simPrimeMoverRpm: before });
        setSweeping(false);
      }
    };
    raf.current = requestAnimationFrame(tick);
  };

  return (
    <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.7rem' }}>
      <ListenButton
        label={on && !muted ? 'Stop the sound' : ev ? 'Hear the motor' : 'Hear the engine'}
        active={on && !muted}
        onClick={() => {
          if (on && !muted) setOn(false);
          else {
            unmute();
            setOn(true);
          }
        }}
        testId="engine-listen"
      />
      <button type="button" className="kin-btn kin-btn-sm" disabled={sweeping} onClick={sweep}>
        {ev ? 'Run 0 to 14,000 RPM' : 'Rev 800 to 6,500 RPM'}
      </button>
    </div>
  );
}
