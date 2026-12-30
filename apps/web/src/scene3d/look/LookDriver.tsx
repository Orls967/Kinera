import { useFrame } from '@react-three/fiber';
import { useEffect } from 'react';
import { useAssetJson } from '../../assets/useAssetJson';
import { useLookStore } from '../../store/useLookStore';
import { useStudioStore } from '../../store/useStudioStore';
import { pose } from '../vehicle/pose';
import { CALIBRATION_CARDS } from './catalog';
import { useTexture } from './Floor';
import { loadShaders, shared } from './shaders';

const DEG = 180 / Math.PI;

/** Loads the shader files and feeds their uniforms from the scene's live values. */
export function LookDriver({ regenMode, windup }: { regenMode: boolean; windup: boolean }) {
  useEffect(() => {
    loadShaders()
      .then(() => useLookStore.getState().set({ shadersReady: true }))
      .catch(() => undefined);
  }, []);

  useFrame(({ clock, camera }) => {
    const t = clock.getElapsedTime();
    const tel = useStudioStore.getState().telemetry;
    shared.uTime.value = t;
    shared.uCameraPos.value.copy(camera.position);
    shared.uCrankDeg.value = (pose.crankAngle * DEG) % 720;
    shared.uElectricalAngle.value = pose.shaftAngle * 4;
    shared.uRegenMode.value = regenMode ? 1 : 0;
    shared.uTempNorm.value = 0.15 + tel.brakeHeat * 0.85;
    shared.uSoc.value = tel.soc;
    shared.uSpeedNorm.value = tel.speedNorm;
    shared.uRpmNorm.value = 0.25 + tel.speedNorm * 0.6;
    shared.uCompression.value = Math.min(1, Math.abs(pose.jounce[0] + pose.jounce[2]) * 9 + Math.abs(pose.pitch) * 12 + 0.12);
    shared.uNormalLoadNorm.value = tel.loadRatio[0];
    shared.uSlipRatio.value = tel.utilization[0] * 0.3;
    shared.uTwistRad.value = 0.4 + tel.torqueLR[1] * 0.8;
    shared.uWindupAlert.value = windup ? 0.5 + 0.5 * Math.sin(t * 4) : 0;
  });
  return null;
}

interface Palette {
  canvasBg: string;
}

/** Canvas colour of the active view. */
export function useBackground(palettePath: string | undefined, fallback: string): string {
  return useAssetJson<Palette>(palettePath ?? null)?.canvasBg ?? fallback;
}

/** Test chart standing beside the car, for judging colour, sharpness and scale. */
export function CalibrationCard() {
  const id = useLookStore((s) => s.calibration);
  const texture = useTexture(CALIBRATION_CARDS.find((c) => c.id === id)?.path ?? null);
  if (!texture) return null;
  const image = texture.image as { width: number; height: number };
  return (
    // One metre tall, turned toward the default camera.
    <mesh position={[1.9, 0.55, -0.6]} rotation={[0, 0.75, 0]} raycast={() => undefined}>
      <planeGeometry args={[image.width / image.height, 1]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}
