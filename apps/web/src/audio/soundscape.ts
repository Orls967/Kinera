import { useKineraStore } from '../store/useKineraStore';
import { useUiStore } from '../store/useUiStore';
import type { SimulationOutput } from '../types/kinera';
import { roadRoom, warningSound } from './mix';
import { playSound, setLoops, setRoom, type PlayOptions } from './sound';

const lastPlayed = new Map<string, number>();

/** Plays a sound, but not again within `ms`. Sliders change many times a second. */
function limited(name: string, ms: number, options?: PlayOptions) {
  const now = performance.now();
  if (now - (lastPlayed.get(name) ?? -Infinity) < ms) return;
  lastPlayed.set(name, now);
  playSound(name, options);
}

const codes = (out: SimulationOutput | null) => (out?.warnings ?? []).map((w) => w.code);

/** One sound for the most serious new warning, or a soft tone when the last one is gone. */
function onWarnings(before: SimulationOutput | null, after: SimulationOutput | null) {
  const old = codes(before);
  const fresh = codes(after).filter((c) => !old.includes(c));
  if (fresh.length > 0) {
    const worst = fresh.find((c) => warningSound(c) === 'a11y-warn-tier3-critical') ?? fresh.find((c) => c.startsWith('WARN')) ?? fresh[0];
    limited(warningSound(worst), 800, { gain: 0.8 });
  } else if (before && old.length > 0 && codes(after).length === 0) limited('a11y-sim-converged-ok', 1500, { gain: 0.5 });
}

let page = '/';

/** Quiet background and echo that belong to the page and the camera. */
function updatePlace() {
  const { ambience } = useUiStore.getState();
  const s = useKineraStore.getState();
  const simulator = page.startsWith('/simulator');
  const threeD = ['/', '/anatomy', '/journey'].includes(page);
  setLoops(
    'place',
    ambience && (simulator || threeD)
      ? [{ name: simulator ? 'ambience-dyno-control-room' : 'ambience-engineering-lab-roomtone', gain: 0.2 }]
      : [],
  );
  if (simulator && s.simActiveTab === 'dynamics') setRoom(roadRoom(s.simWheelMu.reduce((a, b) => a + b, 0) / 4));
  else if (simulator) setRoom('ir-chassis-dyno-cell');
  else if (threeD && s.cameraPreset === 'underbody-drivetrain') setRoom('ir-underbody-inspection-pit');
  else setRoom('ir-engineering-lab-bay');
}

export function pageChanged(path: string) {
  page = path;
  limited('ui-tab-switch-soft', 100);
  updatePlace();
}

/** Connects sounds to what changes in the app. Pages do not have to know about them. */
export function startSoundscape(path: string): () => void {
  page = path;
  let pointerOnCanvas = false;

  const offMain = useKineraStore.subscribe((s, p) => {
    if (useUiStore.getState().muted) return;
    if (s.activeConfigId !== p.activeConfigId)
      playSound(s.activeConfigId.includes('.ev-') ? 'ev-bms-contactor-engage' : 'ui-tab-switch-soft', { gain: 0.8 });
    if (s.unitMode !== p.unitMode) playSound('a11y-unit-mode-toggle', { gain: 0.5 });

    if (s.selectedComponentId !== p.selectedComponentId && s.selectedComponentId)
      playSound(pointerOnCanvas ? 'ui-component-select' : 'a11y-component-picked', { gain: pointerOnCanvas ? 1 : 0.5 });
    if (s.isolatedComponentId !== p.isolatedComponentId || s.soloIsolation !== p.soloIsolation)
      limited(s.isolatedComponentId ? 'ui-isolate-focus-in' : 'ui-isolate-focus-out', 100);
    if (s.cameraPresetTrigger !== p.cameraPresetTrigger) limited('ui-camera-preset-whoosh', 250, { gain: 0.7 });
    if (s.explodeFactor !== p.explodeFactor) limited('ui-explode-servo-sweep', 600, { gain: 0.7 });
    if (s.sectionCutEnabled !== p.sectionCutEnabled || s.sectionCutAxis !== p.sectionCutAxis)
      limited('a11y-section-plane-lock', 100, { gain: 0.5 });
    if (s.sectionCutOffset !== p.sectionCutOffset) limited('ui-section-cut-tick', 80);
    if (s.fourWdMode !== p.fourWdMode) playSound('mech-4wd-transfer-engage');
    // A new car also resets the gear, without a shift.
    const sameCar = s.activeConfigId === p.activeConfigId;
    if (sameCar && (s.simGearIndex !== p.simGearIndex || s.simDynamicsGear !== p.simDynamicsGear)) limited('mech-gear-shift-synchro', 100);
    if (s.simSteeringAngleRad !== p.simSteeringAngleRad) limited('foley-eps-steering-servo-whir', 350, { gain: 0.4, seconds: 0.3 });
    if (s.journeyEvRegen && !p.journeyEvRegen) playSound('ev-regen-decel-whine', { gain: 0.6 });

    if (s.simError && s.simError !== p.simError) limited('ui-error-validation-buzz', 800);
    if (s.powertrainOutput !== p.powertrainOutput) onWarnings(p.powertrainOutput, s.powertrainOutput);
    if (s.dynamicsOutput !== p.dynamicsOutput) onWarnings(p.dynamicsOutput, s.dynamicsOutput);
    if (s.comparisonOutput !== p.comparisonOutput && p.comparisonOutput) limited('a11y-sim-converged-ok', 1500, { gain: 0.5 });

    if (s.simActiveTab !== p.simActiveTab || s.cameraPreset !== p.cameraPreset || s.simWheelMu !== p.simWheelMu) updatePlace();
  });

  const offUi = useUiStore.subscribe((s, p) => {
    if (s.muted && !p.muted) ['place', 'engine', 'drive', 'journey'].forEach((c) => setLoops(c, []));
    if (s.muted) return;
    if (p.muted || s.ambience !== p.ambience) updatePlace();
    const fresh = s.toasts.find((t) => !p.toasts.some((o) => o.id === t.id));
    if (fresh?.kind === 'scenario-loaded') playSound('ui-preset-load-chime');
    else if (fresh?.kind === 'export-ready') playSound('ui-export-complete-chime');
    else if (fresh) playSound('a11y-warn-tier1-info', { gain: 0.4 });
  });

  const onPointer = (e: Event) => {
    pointerOnCanvas = e.target instanceof HTMLCanvasElement;
  };
  const onKey = () => {
    pointerOnCanvas = false;
  };
  const onClick = (e: Event) => {
    if (e.target instanceof Element && e.target.closest('[role="tab"], [data-testid^="sim-tab-"], [data-testid^="dynamics-subtab-"]'))
      limited('ui-tab-switch-soft', 100);
  };
  // A tick where a slider meets its start, middle or end.
  const onInput = (e: Event) => {
    const el = e.target;
    if (!(el instanceof HTMLInputElement) || el.type !== 'range') return;
    const [min, max, v] = [Number(el.min), Number(el.max || 100), el.valueAsNumber];
    const step = Number(el.step) || (max - min) / 100;
    if ([min, (min + max) / 2, max, 0].some((x) => Math.abs(v - x) < step / 2)) limited('ui-slider-detent-tick', 60);
  };
  const onFocus = (e: FocusEvent) => {
    const el = e.target;
    if (el instanceof Element && el.matches('.kin-viewport-stage:focus-visible')) limited('a11y-focus-3d-viewport', 500, { gain: 0.5 });
  };
  document.addEventListener('pointerdown', onPointer, true);
  document.addEventListener('keydown', onKey, true);
  document.addEventListener('click', onClick);
  document.addEventListener('input', onInput);
  document.addEventListener('focusin', onFocus);
  if (!useUiStore.getState().muted) updatePlace();

  return () => {
    offMain();
    offUi();
    document.removeEventListener('pointerdown', onPointer, true);
    document.removeEventListener('keydown', onKey, true);
    document.removeEventListener('click', onClick);
    document.removeEventListener('input', onInput);
    document.removeEventListener('focusin', onFocus);
  };
}
