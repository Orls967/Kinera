import { Line } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStudioStore } from '../../store/useStudioStore';
import type { VehicleConfiguration } from '../../types/kinera';
import { useTexture } from '../look/Floor';
import { demoClock } from './demoClock';
import { HARDWARE, labPropModel, STAGE_MODELS } from './catalog';
import { partInstanceCount, partPosition } from './partRegistry';
import { StudioModel } from './StudioModel';

export function LabProp({ config }: { config: VehicleConfiguration }) {
  const id = useStudioStore((s) => s.labProp);
  if (id === 'none') return null;
  const front = config.specification.wheelbaseM / 2;
  // The mic array stands beside the prime mover, wherever that is.
  const z = id === 'acoustic-mic-array' && config.id === 'vehicle.config.ev-rwd' ? -2 * front : 0;
  return (
    <Suspense fallback={null}>
      <StudioModel name={labPropModel(id)} position={[0, 0.004, z]} />
      {id === 'overhead-softbox-rig' && <SoftboxGlow />}
    </Suspense>
  );
}

/** Lit diffuser panels under the softbox frame. */
function SoftboxGlow() {
  const map = useTexture('assets/textures/env-backdrops/reflection-softbox-strip-alpha.png');
  return map ? (
    <>
      {[-0.9, 0.9].map((x) => (
        <mesh key={x} position={[x, 3.27, 0]} rotation={[Math.PI / 2, 0, Math.PI / 2]} raycast={() => undefined}>
          <planeGeometry args={[4.2, 1.1]} />
          <meshBasicMaterial map={map} transparent side={THREE.DoubleSide} toneMapped={false} />
        </mesh>
      ))}
    </>
  ) : null;
}

const tmp = new THREE.Vector3();

/** Fasteners and sensors that travel with the component they are fitted to. */
export function Hardware() {
  const on = useStudioStore((s) => s.showHardware);
  return on ? (
    <Suspense fallback={null}>
      {Object.entries(HARDWARE).flatMap(([file, item]) =>
        item.mounts.flatMap((mount, m) =>
          [0, 1, 2, 3].map((index) => (
            <Mounted key={`${file}-${m}-${index}`} {...mount} index={index}>
              <StudioModel name={`detail-kit/detail-${file}`} />
            </Mounted>
          )),
        ),
      )}
    </Suspense>
  ) : null;
}

function Mounted({
  at,
  offset,
  rotation = [0, 0, 0],
  index,
  children,
}: {
  at: string;
  offset: [number, number, number];
  rotation?: [number, number, number];
  index: number;
  children: React.ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    // Corner parts have one instance per wheel; everything else gets a single copy.
    const count = partInstanceCount(at);
    g.visible = index < count && partPosition(at, index, tmp);
    if (!g.visible) return;
    const side = count > 1 && tmp.x < 0 ? -1 : 1;
    g.position.set(tmp.x + offset[0] * side, tmp.y + offset[1], tmp.z + offset[2]);
    g.scale.x = side;
  });
  return (
    <group ref={ref} rotation={rotation}>
      {children}
    </group>
  );
}

const TRACE_SECONDS = 6;

/** Step-steer path of the bicycle model: yaw builds up with time constant tau, then holds. */
function tracePath(yawRate: number, tau: number, speed: number): { p: [number, number, number]; yaw: number }[] {
  const out: { p: [number, number, number]; yaw: number }[] = [];
  let x = 0;
  let z = -2.1;
  const dt = 0.05;
  for (let t = 0; t <= TRACE_SECONDS; t += dt) {
    const yaw = yawRate * (t - tau * (1 - Math.exp(-t / tau)));
    out.push({ p: [x + 1.2, 0.03, z], yaw });
    x += Math.sin(yaw) * speed * dt;
    z += Math.cos(yaw) * speed * dt;
  }
  return out;
}

export function TrajectoryDemo() {
  const demoId = useStudioStore((s) => s.demo?.id);
  return demoId === 'anim.inspection.vehicle-trajectory' ? (
    <Suspense fallback={null}>
      <TrajectoryMarkers />
    </Suspense>
  ) : null;
}

function TrajectoryMarkers() {
  // Same steering input: the understeering car runs a wider arc than the oversteering one.
  const paths = useMemo(
    () => [
      { color: '#00E5FF', points: tracePath(0.07, 0.35, 0.7) },
      { color: '#F59E0B', points: tracePath(0.17, 0.6, 0.7) },
    ],
    [],
  );
  const refs = useRef<(THREE.Group | null)[]>([]);
  useFrame(() => {
    paths.forEach((path, i) => {
      const g = refs.current[i];
      if (!g) return;
      const at = path.points[Math.min(path.points.length - 1, Math.floor(demoClock.progress * path.points.length))];
      g.position.set(...at.p);
      g.rotation.y = at.yaw;
    });
  });
  return (
    <>
      {paths.map((path, i) => (
        <group key={path.color}>
          <Line points={path.points.map((q) => q.p)} color={path.color} lineWidth={2} />
          <group
            ref={(el) => {
              refs.current[i] = el;
            }}
          >
            <StudioModel name={STAGE_MODELS.trajectory} tint={path.color} scale={0.8} />
          </group>
        </group>
      ))}
    </>
  );
}
