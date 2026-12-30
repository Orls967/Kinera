import { Download } from 'lucide-react';
import { useState } from 'react';
import { assetBaseName, assetUrl, listAssets } from '../../assets/assets';
import { ListenButton } from '../../audio/ListenButton';
import { playSound, unmute } from '../../audio/sound';
import { useT } from '../../i18n/useT';
import { PartViewer } from '../../scene3d/PartViewer';
import { SheetSet } from './SheetSet';

interface RoadmapModel {
  file: string;
  name: string;
  text: string;
  sound?: string;
}

const MODELS: RoadmapModel[] = [
  { file: 'model-ev-tri-motor-torque-vectoring', name: 'Three-motor EV', text: 'One front motor and two rear motors. Each rear wheel gets its own torque, so the car can be turned by driving one side harder.' },
  { file: 'model-hev-ecvt-power-split', name: 'Hybrid power-split gearbox', text: 'A planetary gearset joins the engine and two electric machines. Changing the speed of one machine changes the overall ratio without steps.' },
  { file: 'overlay-3d-esc-brake-intervention', name: 'Stability control braking', text: 'Shows which wheel is braked to correct a skid: the outer front wheel for oversteer, the inner rear wheel for understeer.' },
  { file: 'v2-model-800v-sic-dual-inverter', name: '800 V silicon carbide inverter', text: 'Double the voltage carries the same power with half the current, so conduction losses in the same cable fall to a quarter.' },
  { file: 'v2-model-active-aero-rear-wing', name: 'Active rear wing', text: 'Changes its angle with speed and braking to trade drag against downforce.' },
  { file: 'v2-model-active-air-spring-strut', name: 'Air spring strut', text: 'Air pressure carries the car in place of a steel coil. Adding or releasing air sets the ride height.', sound: 'foley-air-spring-release' },
  { file: 'v2-model-brake-by-wire-emb', name: 'Electromechanical brake', text: 'An electric motor in the caliper presses the pads. No hydraulic line reaches the wheel.' },
  { file: 'v2-model-dual-clutch-dct-cutaway', name: 'Dual-clutch gearbox', text: 'Odd and even gears have their own clutch. The next gear is already engaged, so a shift only swaps clutches.' },
  { file: 'v2-model-heat-pump-octovalve', name: 'Heat pump and coolant valve', text: 'One valve block routes coolant between battery, motor, cabin and radiator, so waste heat can be used again.' },
  { file: 'v2-model-hydrogen-fcev-stack', name: 'Hydrogen fuel cell stack', text: 'Hydrogen and oxygen react in stacked cells and give electricity, water and heat.' },
  { file: 'v2-model-in-wheel-hub-motor', name: 'Hub motor', text: 'The motor sits inside the wheel and needs no driveshaft, at the cost of more unsprung mass.' },
  { file: 'v2-model-rear-wheel-steering', name: 'Rear-wheel steering', text: 'Turns the rear wheels a few degrees: against the front wheels when parking, with them at speed.' },
  { file: 'v2-model-solid-state-cell-pack', name: 'Solid-state battery', text: 'A solid electrolyte replaces the liquid one between the electrodes.' },
  { file: 'v2-model-torsional-crank-damper', name: 'Crankshaft damper', text: 'A ring on rubber at the nose of the crankshaft absorbs its twisting vibration.' },
  { file: 'v2-model-vgt-turbocharger-cutaway', name: 'Variable-geometry turbocharger', text: 'Movable vanes narrow the path to the turbine at low exhaust flow, so boost builds earlier.', sound: 'foley-turbo-spool-whistle' },
];

export function Roadmap() {
  const t = useT();
  const [model, setModel] = useState(MODELS[0]);
  const [full, setFull] = useState(false);
  const fullPath =
    [...listAssets('assets/roadmap', '.glb'), ...listAssets('assets/roadmap/v2-models', '.glb')].find((p) => assetBaseName(p) === model.file) ?? '';
  const path = full ? fullPath : `assets/models/lod1/roadmap/${model.file}.glb`;

  return (
    <>
      <p className="kin-note-planned" role="note" data-testid="roadmap-notice">
        {t('Planned work. Nothing in this section is part of the simulator, and its numbers are not used by any result in KINERA.')}
      </p>
      <section className="kin-panel kin-resource">
        <header>
          <div>
            <h2>{t('Planned 3D models')}</h2>
          </div>
        </header>
        <div className="kin-pair">
          <div>
            <PartViewer path={path} label={model.name} height={340} />
          </div>
          <div className="kin-stack" aria-live="polite">
            <h3 style={{ margin: 0 }}>{model.name}</h3>
            <p style={{ margin: 0, lineHeight: 1.55 }}>{model.text}</p>
            <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontSize: '0.84rem' }}>
              <input type="checkbox" checked={full} onChange={(e) => setFull(e.target.checked)} />
              {t('Full detail')}
            </label>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {model.sound && (
                <ListenButton
                  label={t('Listen')}
                  onClick={() => {
                    unmute();
                    if (model.sound) playSound(model.sound);
                  }}
                />
              )}
              <a className="kin-btn kin-btn-sm" href={assetUrl(fullPath)} download>
                <Download size={13} />
                {t('Download')} GLB
              </a>
            </div>
          </div>
        </div>
        <div className="kin-model-picker" data-testid="roadmap-models">
          {MODELS.map((m) => (
            <button key={m.file} type="button" aria-pressed={m === model} onClick={() => setModel(m)}>
              <img src={assetUrl(`assets/renders/roadmap-3d/render3d-${m.file}.webp`)} alt="" loading="lazy" />
              <span>{m.name}</span>
            </button>
          ))}
        </div>
      </section>
      <SheetSet
        title={t('Planned layouts and models of behavior')}
        paths={[...listAssets('assets/roadmap').filter((p) => /\/(blueprint|diag)-/.test(p)), ...listAssets('assets/roadmap/v2-diagrams')]}
        strip={/^(v2-)?(diag|blueprint)-/}
        minWidth={260}
      />
    </>
  );
}
