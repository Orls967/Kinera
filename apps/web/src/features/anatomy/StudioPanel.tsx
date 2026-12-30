import { Pause, Play, Square } from 'lucide-react';
import { useState } from 'react';
import { LAB_CAMERA, LAB_PROPS, OVERLAY_IDS, OVERLAYS, RIM_STYLES, type LabPropId, type RimStyle } from '../../scene3d/studio/catalog';
import {
  KINEMATICS_DEMOS,
  SEQUENCE_FILES,
  sequenceAvailable,
  sequenceIdOf,
  sequenceLabel,
} from '../../scene3d/studio/demos';
import { useKineraStore } from '../../store/useKineraStore';
import { useStudioStore } from '../../store/useStudioStore';
import type { VehicleConfiguration } from '../../types/kinera';
import { LookPanel } from './LookPanel';

type Tab = 'demos' | 'look' | 'overlays' | 'lab' | 'parts';

const TABS: { id: Tab; label: string }[] = [
  { id: 'demos', label: 'Animations' },
  { id: 'look', label: 'Look and light' },
  { id: 'overlays', label: 'Overlays' },
  { id: 'lab', label: 'Lab equipment' },
  { id: 'parts', label: 'Accessories' },
];

const GROUPS = [...new Set(OVERLAY_IDS.map((id) => OVERLAYS[id].group))];

function Toggle({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      className={`kin-btn kin-btn-sm ${on ? 'kin-btn-primary' : ''}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export function StudioPanel({ config }: { config: VehicleConfiguration }) {
  const [tab, setTab] = useState<Tab | null>(null);
  const studio = useStudioStore();
  const setCameraPreset = useKineraStore((s) => s.setCameraPreset);
  const { demo } = studio;
  const ev = config.powertrainType === 'ev';
  const offroad = config.id === 'vehicle.config.ice-4wd';

  const pickDemo = (id: string) => (demo?.id === id ? studio.stopDemo() : studio.startDemo(id));

  const pickLab = (id: LabPropId) => {
    studio.set({ labProp: id });
    const camera = LAB_CAMERA[id];
    if (camera) setCameraPreset(camera);
  };

  return (
    <div className="kin-panel kin-studio" data-testid="studio-panel">
      <div className="kin-studio-row" role="tablist" aria-label="Studio tools">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`kin-btn kin-btn-sm ${tab === t.id ? 'kin-btn-primary' : ''}`}
            onClick={() => setTab(tab === t.id ? null : t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {demo && (
        <div className="kin-studio-demo">
          <button
            type="button"
            className="kin-btn kin-btn-sm"
            aria-label={demo.playing ? 'Pause animation' : 'Play animation'}
            onClick={() => studio.updateDemo({ playing: !demo.playing })}
          >
            {demo.playing ? <Pause size={13} /> : <Play size={13} />}
          </button>
          <button type="button" className="kin-btn kin-btn-sm" aria-label="Stop animation" onClick={studio.stopDemo}>
            <Square size={13} />
          </button>
          <progress value={demo.progress} max={1} aria-label="Animation progress" />
          <dl>
            {demo.readout.map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                <dd className="mono">{r.value}</dd>
              </div>
            ))}
          </dl>
          {demo.caption && <p>{demo.caption}</p>}
        </div>
      )}

      {tab === 'demos' && (
        <>
          <h3>Mechanisms</h3>
          <div className="kin-studio-row">
            {KINEMATICS_DEMOS.filter((d) => d.available(config)).map((d) => (
              <Toggle key={d.id} on={demo?.id === d.id} onClick={() => pickDemo(d.id)}>
                {d.label}
              </Toggle>
            ))}
          </div>
          <h3>Guided sequences</h3>
          <div className="kin-studio-row">
            {SEQUENCE_FILES.filter((f) => sequenceAvailable(sequenceIdOf(f), config.id)).map((f) => (
              <Toggle key={f} on={demo?.id === sequenceIdOf(f)} onClick={() => pickDemo(sequenceIdOf(f))}>
                {sequenceLabel(f)}
              </Toggle>
            ))}
          </div>
        </>
      )}

      {tab === 'look' && <LookPanel />}

      {tab === 'overlays' &&
        GROUPS.map((group) => (
          <div key={group}>
            <h3>{group}</h3>
            <div className="kin-studio-row">
              {OVERLAY_IDS.filter((id) => OVERLAYS[id].group === group)
                .filter((id) => (id !== 'soc' || ev) && (id !== 'windup' || offroad))
                .map((id) => (
                  <Toggle key={id} on={Boolean(studio.overlays[id])} onClick={() => studio.toggleOverlay(id)}>
                    {OVERLAYS[id].label}
                  </Toggle>
                ))}
            </div>
          </div>
        ))}

      {tab === 'lab' && (
        <div className="kin-studio-row">
          {(Object.keys(LAB_PROPS) as LabPropId[])
            .filter((id) => id !== 'ev-dc-fast-charger-prop' || ev)
            .map((id) => (
              <Toggle key={id} on={studio.labProp === id} onClick={() => pickLab(id)}>
                {LAB_PROPS[id]}
              </Toggle>
            ))}
        </div>
      )}

      {tab === 'parts' && (
        <>
          <h3>Rims</h3>
          <div className="kin-studio-row">
            {(Object.keys(RIM_STYLES) as RimStyle[]).map((id) => (
              <Toggle key={id} on={studio.rimStyle === id} onClick={() => studio.set({ rimStyle: id })}>
                {RIM_STYLES[id]}
              </Toggle>
            ))}
          </div>
          <h3>Fitted parts</h3>
          <div className="kin-studio-row">
            <Toggle on={studio.slottedRotors} onClick={() => studio.set({ slottedRotors: !studio.slottedRotors })}>
              Slotted and drilled rotors
            </Toggle>
            <Toggle on={studio.showHardware} onClick={() => studio.set({ showHardware: !studio.showHardware })}>
              Fasteners and sensors
            </Toggle>
            {!offroad && (
              <Toggle on={studio.fascia} onClick={() => studio.set({ fascia: !studio.fascia })}>
                {ev ? 'Closed aero fascia' : 'Open grille fascia'}
              </Toggle>
            )}
            {offroad && (
              <Toggle on={studio.roofRack} onClick={() => studio.set({ roofRack: !studio.roofRack })}>
                Roof rack and snorkel
              </Toggle>
            )}
            {ev && (
              <Toggle on={studio.aeroUnderbody} onClick={() => studio.set({ aeroUnderbody: !studio.aeroUnderbody })}>
                Flat aero underbody
              </Toggle>
            )}
          </div>
        </>
      )}
    </div>
  );
}
