import { useFrame } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import { useAssetJson } from '../../assets/useAssetJson';
import { useKineraStore } from '../../store/useKineraStore';
import { NEUTRAL_TELEMETRY, useStudioStore, type SceneTelemetry } from '../../store/useStudioStore';
import type { AnimationSequence } from '../../types/kinera';
import { pose, resetPose } from '../vehicle/pose';
import { demoClock } from './demoClock';
import { KINEMATICS_DEMOS, SEQUENCE_FILES, SEQUENCE_OVERLAYS, sequenceIdOf, sequencePath } from './demos';

const UI_INTERVAL = 0.12;

/** Plays the selected demo: poses the car every frame, updates the panel a few times a second. */
export function DemoDriver() {
  const demoId = useStudioStore((s) => s.demo?.id ?? null);
  const kin = KINEMATICS_DEMOS.find((d) => d.id === demoId);
  const seqFile = SEQUENCE_FILES.find((f) => sequenceIdOf(f) === demoId);
  const kinData = useAssetJson<Record<string, unknown>>(kin?.file ?? null);
  const sequence = useAssetJson<AnimationSequence>(seqFile ? sequencePath(seqFile) : null);
  const uiTimer = useRef(0);
  const stepRef = useRef(-1);

  useEffect(() => {
    demoClock.progress = 0;
    stepRef.current = -1;
    resetPose();
    if (!demoId) return;
    const studio = useStudioStore.getState();
    const main = useKineraStore.getState();
    const before = {
      shell: main.shellTransparency,
      explode: main.explodeFactor,
      fourWd: main.fourWdMode,
    };
    if (kin) {
      studio.setOverlays(kin.overlays);
      studio.set({ highlightIds: kin.highlight });
      main.setCameraPreset(kin.camera);
      main.setShellTransparency(Math.max(0.82, before.shell));
    } else {
      studio.setOverlays(SEQUENCE_OVERLAYS[demoId] ?? []);
    }
    return () => {
      resetPose();
      const s = useKineraStore.getState();
      s.setShellTransparency(before.shell);
      s.setExplodeFactor(before.explode);
      if (s.fourWdMode !== before.fourWd) s.setFourWdMode(before.fourWd);
    };
  }, [demoId, kin]);

  // Leaving the page ends the demo, so another page never inherits its pose.
  useEffect(() => () => useStudioStore.getState().stopDemo(), []);

  useFrame((_, delta) => {
    const studio = useStudioStore.getState();
    if (!studio.demo) return;
    const duration = kin?.durationSec ?? sequence?.durationSec;
    if (!duration || (kin && !kinData)) return;
    if (studio.demo.playing) {
      demoClock.progress = (demoClock.progress + Math.min(delta, 0.1) / duration) % 1;
    }
    const p = demoClock.progress;
    uiTimer.current += delta;
    const updateUi = uiTimer.current > UI_INTERVAL;
    if (updateUi) uiTimer.current = 0;

    if (kin && kinData) {
      const frame = kin.frame(p, kinData);
      if (frame.telemetry) Object.assign(live, NEUTRAL_TELEMETRY, frame.telemetry);
      if (!updateUi) return;
      if (frame.telemetry) studio.set({ telemetry: { ...live } });
      studio.updateDemo({ progress: p, readout: frame.readout });
      const main = useKineraStore.getState();
      if (frame.fourWdMode && main.fourWdMode !== frame.fourWdMode) main.setFourWdMode(frame.fourWdMode);
      return;
    }

    if (!sequence) return;
    const t = p * sequence.durationSec;
    const index = Math.max(
      0,
      sequence.steps.findIndex((s) => t >= s.startTimeSec && t < s.endTimeSec),
    );
    const step = sequence.steps[index];
    const local = (t - step.startTimeSec) / (step.endTimeSec - step.startTimeSec);
    poseSequence(sequence.id, step.id, local, p, updateUi);
    if (stepRef.current !== index) {
      stepRef.current = index;
      studio.set({ highlightIds: step.targetComponentIds });
      if (step.cameraPresetId) useKineraStore.getState().setCameraPreset(step.cameraPresetId);
      studio.updateDemo({ caption: step.educationalPurpose, readout: [{ label: 'Step', value: step.label }] });
    }
    if (updateUi) studio.updateDemo({ progress: p });
  });

  return null;
}

const live: SceneTelemetry = { ...NEUTRAL_TELEMETRY };

/** Extra motion for the sequences that move the car rather than only light components. */
function poseSequence(sequence: string, step: string, local: number, p: number, updateUi: boolean) {
  const main = useKineraStore.getState();
  const studio = useStudioStore.getState();
  const swell = Math.sin(local * Math.PI);
  if (sequence === 'anim.journey.ice-four-stroke') {
    pose.crankRate = 0;
    pose.crankAngle = p * Math.PI * 4;
  } else if (sequence === 'anim.inspection.explode-assembly') {
    if (updateUi) main.setExplodeFactor(Math.sin(p * Math.PI));
  } else if (sequence === 'anim.cinematic.exterior-chassis-reveal') {
    if (updateUi) main.setShellTransparency(step === 'exterior-fade' ? local * 0.82 : 0.82);
  } else if (sequence === 'anim.inspection.weight-transfer-cues') {
    pose.pitch = step === 'accel-squat' ? -swell * 0.035 : step === 'brake-dive' ? swell * 0.045 : 0;
    pose.roll = step === 'corner-roll' ? swell * 0.05 : 0;
    const d = swell * 0.4;
    const loadRatio: SceneTelemetry['loadRatio'] =
      step === 'accel-squat'
        ? [1 - d, 1 - d, 1 + d, 1 + d]
        : step === 'brake-dive'
          ? [1 + d, 1 + d, 1 - d, 1 - d]
          : [1 - d, 1 + d, 1 - d, 1 + d];
    if (updateUi) studio.set({ telemetry: { ...NEUTRAL_TELEMETRY, loadRatio } });
  } else if (sequence === 'anim.inspection.differential-action') {
    if (!updateUi) return;
    const torqueLR: SceneTelemetry['torqueLR'] = step === 'split-mu-lock' ? [0.2, 1] : [0.7, 0.7];
    studio.set({ telemetry: { ...NEUTRAL_TELEMETRY, torqueLR } });
  }
}
