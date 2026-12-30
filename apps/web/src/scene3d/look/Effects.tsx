import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useKineraStore } from '../../store/useKineraStore';
import { useLookStore } from '../../store/useLookStore';
import { useStudioStore } from '../../store/useStudioStore';
import type { VehicleConfiguration } from '../../types/kinera';
import { partPosition } from '../studio/partRegistry';
import { pose } from '../vehicle/pose';
import type { FloorId } from './catalog';
import { useTexture } from './Floor';
import { shaderMaterial } from './shaders';

const V = 'assets/textures/vfx/';
const S = 'assets/textures/vfx-sprites/vfx-';

/** What the driven tires throw up on each surface. */
const TIRE_SPRAY: Partial<Record<FloorId, string>> = {
  'dry-asphalt': `${V}tire-slip-smoke-soft.png`,
  concrete: `${V}tire-slip-smoke-soft.png`,
  gravel: `${V}tire-slip-smoke-soft.png`,
  skidpad: `${V}tire-slip-smoke-soft.png`,
  turntable: `${V}tire-slip-smoke-soft.png`,
  'wet-asphalt': `${S}wet-tire-spray-mist.png`,
  'packed-snow': `${S}snow-powder-puff.png`,
  ice: `${S}snow-powder-puff.png`,
  'split-mu': `${S}snow-powder-puff.png`,
};

const PUFFS = 7;

/** Puffs that leave a point, drift backwards, grow and fade. */
function Puffs({ path, origins, size = 0.5, opacity = 0.35 }: { path: string; origins: [number, number, number][]; size?: number; opacity?: number }) {
  const map = useTexture(path);
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    ref.current?.children.forEach((child, i) => {
      const sprite = child as THREE.Sprite;
      const o = origins[Math.floor(i / PUFFS)];
      const life = (t * 0.55 + (i % PUFFS) / PUFFS + i * 0.013) % 1;
      const sway = Math.sin(i * 12.9 + life * 4) * 0.08;
      sprite.position.set(o[0] + sway, o[1] + life * 0.4, o[2] - life * 1.1);
      sprite.scale.setScalar(size * (0.35 + life * 1.1));
      sprite.material.opacity = opacity * Math.sin(life * Math.PI);
    });
  });
  if (!map) return null;
  return (
    <group ref={ref}>
      {origins.flatMap((_, o) =>
        Array.from({ length: PUFFS }, (_, i) => (
          <sprite key={`${o}-${i}`} raycast={() => undefined}>
            <spriteMaterial map={map} transparent depthWrite={false} opacity={0} />
          </sprite>
        )),
      )}
    </group>
  );
}

const tmp = new THREE.Vector3();

/** Additive glow that follows instances of a component. */
function Glow({
  path,
  at,
  count = 1,
  size,
  strength,
  grid,
  offset = [0, 0, 0],
}: {
  path: string;
  at: string;
  count?: number;
  size: number;
  /** Opacity for instance i at time t. */
  strength: (t: number, i: number) => number;
  /** Frames across and down in a sprite sheet. */
  grid?: [number, number];
  offset?: [number, number, number];
}) {
  const base = useTexture(path);
  const seeThrough = useKineraStore((s) => s.shellTransparency > 0.4);
  const maps = useMemo(() => {
    if (!base) return null;
    return Array.from({ length: count }, () => {
      const t = base.clone();
      if (grid) t.repeat.set(1 / grid[0], 1 / grid[1]);
      return t;
    });
  }, [base, count, grid]);
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    ref.current?.children.forEach((child, i) => {
      const sprite = child as THREE.Sprite;
      sprite.visible = partPosition(at, i, tmp);
      if (!sprite.visible) return;
      const side = tmp.x < -0.3 ? -1 : 1;
      sprite.position.set(tmp.x + offset[0] * side, tmp.y + offset[1], tmp.z + offset[2]);
      sprite.material.opacity = Math.max(0, strength(t, i));
      if (grid && sprite.material.map) {
        const frame = Math.floor(t * 14 + i * 3) % (grid[0] * grid[1]);
        sprite.material.map.offset.set((frame % grid[0]) / grid[0], Math.floor(frame / grid[0]) / grid[1]);
      }
    });
  });
  if (!maps) return null;
  return (
    <group ref={ref}>
      {maps.map((map, i) => (
        <sprite key={i} scale={size} renderOrder={12} raycast={() => undefined}>
          <spriteMaterial map={map} transparent depthTest={!seeThrough} depthWrite={false} blending={THREE.AdditiveBlending} opacity={0} />
        </sprite>
      ))}
    </group>
  );
}

const CYLINDER_PHASE = [0, 360, 360, 0];
const SPARK_GRID: [number, number] = [2, 2];
const FLASH_GRID: [number, number] = [4, 2];
/** Crank degrees into the 720 degree cycle of cylinder i. */
const cycleDeg = (i: number) =>
  (((pose.crankAngle * 180) / Math.PI + CYLINDER_PHASE[i % 4] + (i % 3 === 0 ? 0 : 180)) % 720 + 720) % 720;

function CombustionGlow() {
  const ready = useLookStore((s) => s.shadersReady);
  const materials = useMemo(
    () =>
      ready
        ? [0, 1, 2, 3].map(() =>
            shaderMaterial(
              'combustion-chamber-flame',
              { uCrankDeg: { value: 0 } },
              { transparent: true, depthWrite: false, side: THREE.DoubleSide },
            ),
          )
        : [],
    [ready],
  );
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    ref.current?.children.forEach((g, i) => {
      g.visible = partPosition('ice.engine.piston', i, tmp);
      g.position.set(tmp.x, tmp.y + 0.05, tmp.z);
      const mat = materials[i];
      if (mat) mat.uniforms.uCrankDeg.value = cycleDeg(i);
    });
  });
  return (
    <group ref={ref}>
      {materials.map((m, i) =>
        m ? (
          <mesh key={i} material={m} raycast={() => undefined}>
            <cylinderGeometry args={[0.041, 0.041, 0.05, 24]} />
          </mesh>
        ) : null,
      )}
    </group>
  );
}

function ContactHeatmap({ config }: { config: VehicleConfiguration }) {
  const map = useTexture(`${V}contact-patch-pressure-heatmap.png`);
  const { wheelbaseM, trackWidthM } = config.specification;
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    const { loadRatio } = useStudioStore.getState().telemetry;
    ref.current?.children.forEach((c, i) => c.scale.set(1, Math.max(0.1, loadRatio[i]), 1));
  });
  if (!map) return null;
  return (
    <group ref={ref}>
      {[1, -1].flatMap((z) =>
        [1, -1].map((x) => (
          <mesh
            key={`${x}${z}`}
            position={[(x * trackWidthM) / 2, 0.011, (z * wheelbaseM) / 2]}
            rotation={[-Math.PI / 2, 0, 0]}
            raycast={() => undefined}
          >
            <planeGeometry args={[0.34, 0.42]} />
            <meshBasicMaterial map={map} transparent depthWrite={false} toneMapped={false} />
          </mesh>
        )),
      )}
    </group>
  );
}

/** Optional atmosphere: tire spray, exhaust heat, ignition, arcs and glowing brakes. */
export function Effects({ config }: { config: VehicleConfiguration }) {
  const { effects, floor } = useLookStore();
  const halfL = config.specification.wheelbaseM / 2;
  const halfT = config.specification.trackWidthM / 2;
  const origins = useMemo(
    () =>
      config.topology.drivenAxles.flatMap((axle) =>
        [1, -1].map((x): [number, number, number] => [x * halfT, 0.06, (axle === 'front' ? halfL : -halfL) - 0.25]),
      ),
    [config, halfL, halfT],
  );
  if (!effects) return null;
  const spray = TIRE_SPRAY[floor];
  const ice = config.powertrainType === 'ice';
  return (
    <>
      {spray && <Puffs path={spray} origins={origins} size={0.55} opacity={0.4} />}
      <ContactHeatmap config={config} />
      <Glow
        path={`${S}brake-disc-glow-flare.png`}
        at="vehicle.braking.disc-rotor"
        count={4}
        size={0.7}
        strength={() => useStudioStore.getState().telemetry.brakeHeat * 0.9}
      />
      {ice ? (
        <>
          <CombustionGlow />
          <Glow
            path={`${S}spark-arc-4frame.png`}
            at="ice.engine.piston"
            count={4}
            size={0.09}
            grid={SPARK_GRID}
            offset={[0, 0.09, 0]}
            strength={(_, i) => (Math.abs(cycleDeg(i) - 365) < 35 ? 1 : 0)}
          />
          <Glow
            path={`${V}combustion-spark-flash.png`}
            at="ice.engine.piston"
            count={4}
            size={0.14}
            grid={FLASH_GRID}
            offset={[0, 0.05, 0]}
            strength={(_, i) => (cycleDeg(i) > 370 && cycleDeg(i) < 460 ? 0.8 : 0)}
          />
          <Puffs path={`${S}exhaust-heat-shimmer.png`} origins={[[-0.35, 0.3, -halfL - 0.75]]} size={0.4} opacity={0.3} />
        </>
      ) : (
        ['front', 'rear'].map((axle) => (
          <Glow
            key={axle}
            path={`${S}electric-arc-discharge.png`}
            at={`ev.inverter.${axle}`}
            size={0.5}
            strength={(t) => 0.35 + 0.3 * Math.sin(t * 31) * Math.sin(t * 7)}
          />
        ))
      )}
    </>
  );
}
