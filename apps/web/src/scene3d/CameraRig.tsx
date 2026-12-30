import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { useKineraStore } from '../store/useKineraStore';
import { useAssetJson } from '../assets/useAssetJson';
import { useLookStore } from '../store/useLookStore';
import { useStudioStore } from '../store/useStudioStore';
import type { CameraPresetId } from '../types/kinera';
import { CAMERA_RAILS } from './look/catalog';

const PRESET_MAP: Record<
  CameraPresetId,
  { pos: [number, number, number]; target: [number, number, number]; fov: number }
> = {
  'isometric-front': { pos: [3.4, 1.75, 3.6], target: [0, 0.52, 0], fov: 40 },
  'side-profile': { pos: [5.0, 0.85, 0.0], target: [0, 0.55, 0], fov: 35 },
  'top-plan': { pos: [0, 5.8, 0.05], target: [0, 0.4, 0], fov: 36 },
  'front-axle': { pos: [1.9, 0.88, 2.15], target: [0, 0.42, 1.35], fov: 38 },
  'rear-axle': { pos: [1.9, 0.88, -2.15], target: [0, 0.42, -1.35], fov: 38 },
  'underbody-drivetrain': { pos: [2.7, 0.58, 2.15], target: [0, 0.3, 0], fov: 40 },
  'powertrain-focus': { pos: [1.35, 1.55, 2.35], target: [0, 0.5, 0.85], fov: 36 },
};

interface Rail {
  durationSec: number;
  keyframes: { t: number; pos: [number, number, number]; target: [number, number, number] }[];
}

/** Rail files put +X forward and height second; the scene has +Z forward and +X left. */
const isoToScene = ([x, y, z]: [number, number, number]) => new THREE.Vector3(z, y, x);

export function CameraRig({
  autoRotate = false,
}: {
  autoRotate?: boolean;
}) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();
  const aspect = useThree((s) => s.size.width / Math.max(1, s.size.height));
  // Presets are framed for wide viewports; step back when the stage is narrow.
  const fit = Math.round(Math.min(1.9, Math.max(1, 1.45 / aspect)) * 20) / 20;
  const cameraPreset = useKineraStore((s) => s.cameraPreset);
  const cameraPresetTrigger = useKineraStore((s) => s.cameraPresetTrigger);
  const turntable = useStudioStore((s) => s.demo?.id === 'anim.cinematic.turntable-360' && s.demo.playing);
  const activeConfigId = useKineraStore((s) => s.activeConfigId);

  const desiredPos = useRef(new THREE.Vector3(3.4, 1.75, 3.6));
  const desiredTarget = useRef(new THREE.Vector3(0, 0.52, 0));
  const animating = useRef(false);

  useEffect(() => {
    let spec = PRESET_MAP[cameraPreset] ?? PRESET_MAP['isometric-front'];
    if (cameraPreset === 'powertrain-focus') {
      if (activeConfigId === 'vehicle.config.ev-rwd') {
        spec = { pos: [1.65, 0.85, -1.7], target: [0, 0.35, -1.2], fov: 36 };
      } else if (activeConfigId === 'vehicle.config.ev-dual-awd') {
        spec = { pos: [2.5, 1.3, 0.2], target: [0, 0.35, 0], fov: 40 };
      }
    }
    desiredTarget.current.set(...spec.target);
    desiredPos.current.set(...spec.pos).sub(desiredTarget.current).multiplyScalar(fit).add(desiredTarget.current);
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = spec.fov;
      camera.updateProjectionMatrix();
    }
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      camera.position.copy(desiredPos.current);
      if (controlsRef.current) {
        controlsRef.current.target.copy(desiredTarget.current);
        controlsRef.current.update();
      }
      animating.current = false;
    } else {
      animating.current = true;
    }
  }, [cameraPreset, cameraPresetTrigger, activeConfigId, camera, fit]);

  const railId = useLookStore((s) => s.rail);
  const rail = useAssetJson<Rail>(CAMERA_RAILS.find((r) => r.id === railId)?.path ?? null);
  const railTime = useRef(0);
  useEffect(() => {
    railTime.current = 0;
  }, [rail]);

  useFrame((_, delta) => {
    if (rail && controlsRef.current) {
      animating.current = false;
      railTime.current += Math.min(delta, 0.1);
      const t = Math.min(railTime.current, rail.durationSec);
      const i = Math.max(1, rail.keyframes.findIndex((k) => k.t >= t));
      const [a, b] = [rail.keyframes[i - 1], rail.keyframes[i]];
      const k = THREE.MathUtils.smoothstep(t, a.t, b.t);
      camera.position.copy(isoToScene(a.pos)).lerp(isoToScene(b.pos), k);
      controlsRef.current.target.copy(isoToScene(a.target)).lerp(isoToScene(b.target), k);
      controlsRef.current.update();
      if (railTime.current >= rail.durationSec) useLookStore.getState().set({ rail: null });
      return;
    }
    if (!animating.current || !controlsRef.current) return;
    const alpha = Math.min(1, delta * 6.5);
    camera.position.lerp(desiredPos.current, alpha);
    controlsRef.current.target.lerp(desiredTarget.current, alpha);
    controlsRef.current.update();
    if (
      camera.position.distanceTo(desiredPos.current) < 0.02 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.02
    ) {
      // Snap the rest of the way: a residue of centimetres skews the heading in the top view.
      camera.position.copy(desiredPos.current);
      controlsRef.current.target.copy(desiredTarget.current);
      controlsRef.current.update();
      animating.current = false;
    }
  });

  const maxPolar =
    railId || cameraPreset === 'underbody-drivetrain' ? Math.PI * 0.85 : (88 * Math.PI) / 180;

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      minDistance={0.6}
      maxDistance={12.0}
      maxPolarAngle={maxPolar}
      autoRotate={autoRotate || turntable}
      // 5 at 60 fps is one turn in 12 s, the length of the turntable sequence.
      autoRotateSpeed={turntable ? 5 : 0.9}
      onStart={() => {
        animating.current = false;
      }}
    />
  );
}
