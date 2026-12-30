import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useKineraStore } from '../../store/useKineraStore';
import { useLookStore } from '../../store/useLookStore';
import { STAGE_MODELS } from '../studio/catalog';
import { StudioModel } from '../studio/StudioModel';
import { type FloorId } from './catalog';
import { shaderMaterial } from './shaders';
import { applyPack, loadPack, loadTexture } from './textures';

const FLAT: [number, number, number] = [-Math.PI / 2, 0, 0];

/** Texture for a flat decal; null until loaded. */
export function useTexture(path: string | null, color = true, repeat = false): THREE.Texture | null {
  const [state, setState] = useState<{ path: string; texture: THREE.Texture } | null>(null);
  useEffect(() => {
    if (!path) return;
    let live = true;
    loadTexture(path, { color, repeat })
      .then((texture) => live && setState({ path, texture }))
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [path, color, repeat]);
  return state && state.path === path ? state.texture : null;
}

/** Image lying on the floor, `size` metres across. */
function FloorImage({
  path,
  size,
  position = [0, 0, 0],
  tile = 1,
  opacity = 1,
}: {
  path: string;
  size: [number, number];
  position?: [number, number, number];
  tile?: number;
  opacity?: number;
}) {
  const base = useTexture(path, true, tile !== 1);
  const map = useMemo(() => {
    if (!base || tile === 1) return base;
    const t = base.clone();
    t.repeat.set(tile, tile);
    return t;
  }, [base, tile]);
  if (!map) return null;
  return (
    <mesh rotation={FLAT} position={position} raycast={() => undefined}>
      <planeGeometry args={size} />
      <meshBasicMaterial map={map} transparent opacity={opacity} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

/** Tiled road or workshop surface with its own normal and roughness maps. */
function Ground({ pack, repeat = 7, alpha }: { pack: string; repeat?: number; alpha?: THREE.Texture | null }) {
  const material = useMemo(() => new THREE.MeshStandardMaterial({ color: '#2a2f36', roughness: 0.95 }), []);
  useEffect(() => () => material.dispose(), [material]);
  useEffect(() => {
    let live = true;
    void (async () => {
      const set = await loadPack(pack);
      if (!live) return;
      const tiled = (t: THREE.Texture) => {
        const c = t.clone();
        c.repeat.set(repeat, repeat);
        return c;
      };
      applyPack(material, set, { lite: true, repeat });
      material.metalness = 0;
      if (pack.endsWith('wet-asphalt')) {
        const puddles = tiled(await loadTexture('assets/textures/masks/mask-wet-asphalt-puddle-rough.png'));
        puddles.repeat.set(2, 2);
        material.roughnessMap = puddles;
      }
      if (pack.endsWith('packed-snow') || pack.endsWith('ice')) {
        material.emissiveMap = tiled(await loadTexture('assets/textures/masks/mask-packed-snow-sparkle.png'));
        material.emissive.set('#cfe8ff');
        material.emissiveIntensity = 0.5;
        material.color.set('#9fb4c4');
      }
      material.needsUpdate = true;
    })().catch(() => undefined);
    return () => {
      live = false;
    };
  }, [material, pack, repeat]);
  useEffect(() => {
    material.alphaMap = alpha ?? null;
    material.transparent = Boolean(alpha);
    material.needsUpdate = true;
  }, [material, alpha]);
  return (
    <mesh rotation={FLAT} position={[0, alpha ? 0.002 : 0, 0]} receiveShadow raycast={() => undefined} material={material}>
      <planeGeometry args={[14, 14]} />
    </mesh>
  );
}

function ShaderGround({ kind }: { kind: 'cad-grid' | 'surface-blend' }) {
  const ready = useLookStore((s) => s.shadersReady);
  const material = useMemo(() => {
    if (!ready) return null;
    return kind === 'cad-grid'
      ? shaderMaterial(
          'blueprint-wireframe-grid',
          {
            uBgColor: { value: new THREE.Color('#0E1116') },
            uMajorColor: { value: new THREE.Color('#3b6ea0') },
            uMinorColor: { value: new THREE.Color('#1c2d42') },
            uFadeRadius: { value: 12 },
          },
          { transparent: true, depthWrite: false },
        )
      : shaderMaterial('road-surface-blend', { uMuLeft: { value: 0.15 }, uMuRight: { value: 0.9 } });
  }, [ready, kind]);
  if (!material) return null;
  return (
    <mesh rotation={FLAT} material={material} raycast={() => undefined}>
      <planeGeometry args={kind === 'cad-grid' ? [26, 26] : [14, 14]} />
    </mesh>
  );
}

function SplitMu() {
  const mask = useTexture('assets/textures/env-backdrops/floor-split-mu-divider-mask.png', false);
  // The mask is black on the left of the image, which lies on the car's right side.
  return (
    <>
      <Ground pack="surfaces/surface-dry-asphalt" />
      {mask && <Ground pack="surfaces/surface-ice" alpha={mask} />}
    </>
  );
}

function Turntable() {
  return (
    <>
      <StudioModel name={STAGE_MODELS.turntable} position={[0, -0.032, 0]} matte />
      <StudioModel name={STAGE_MODELS.ticks} position={[0, 0.002, 0]} />
      <FloorImage
        path="assets/textures/vfx/floor-calibration-ring-decal.png"
        size={[6.1, 6.1]}
        position={[0, 0.003, 0]}
        opacity={0.8}
      />
      <FloorImage
        path="assets/textures/decals/decal-iso8855-floor-compass.png"
        size={[0.9, 0.9]}
        position={[1.95, 0.004, 0.2]}
        opacity={0.75}
      />
      <FloorImage
        path="assets/textures/decals-ext/decal-iso8855-floor-triad.png"
        size={[0.7, 0.7]}
        position={[-1.95, 0.004, 0.2]}
        opacity={0.75}
      />
    </>
  );
}

function FloorSurface({ id }: { id: FloorId }) {
  switch (id) {
    case 'turntable':
      return <Turntable />;
    case 'split-mu':
      return <SplitMu />;
    case 'surface-blend':
    case 'cad-grid':
      return <ShaderGround kind={id} />;
    case 'metric-grid':
      return (
        <FloorImage path="assets/textures/env-backdrops/floor-metric-grid-1m-10cm.png" size={[12, 12]} tile={12} />
      );
    case 'skidpad':
      return (
        <>
          <Ground pack="surfaces/surface-dry-asphalt" />
          <FloorImage
            path="assets/textures/env-backdrops/floor-skidpad-concentric-rings.png"
            size={[11, 11]}
            position={[0, 0.004, 0]}
          />
        </>
      );
    case 'concrete':
      return (
        <>
          <Ground pack="pbr-ext/concrete-dyno-floor" />
          {[1.75, -1.75].map((x) => (
            <mesh key={x} rotation={FLAT} position={[x, 0.004, 0]}>
              <planeGeometry args={[0.3, 6]} />
              <Stripes />
            </mesh>
          ))}
          <FloorImage
            path="assets/textures/decals-ext/decal-dyno-safety-hazard-stripe.png"
            size={[0.9, 0.9]}
            position={[2.6, 0.004, 0]}
          />
        </>
      );
    default:
      return <Ground pack={`surfaces/surface-${id}`} />;
  }
}

function Stripes() {
  const base = useTexture('assets/textures/env-backdrops/floor-dyno-safety-stripes.png', true, true);
  const map = useMemo(() => {
    if (!base) return null;
    const t = base.clone();
    t.rotation = Math.PI / 2;
    t.repeat.set(5, 1);
    return t;
  }, [base]);
  return map ? <meshBasicMaterial map={map} transparent /> : <meshBasicMaterial visible={false} />;
}

/** Floor under the car, hidden while the camera looks up from below it. */
export function Floor() {
  const tier = useKineraStore((s) => s.qualityTier);
  const { floor, view } = useLookStore();
  const id: FloorId = view === 'blueprint' ? 'cad-grid' : view === 'print' ? 'metric-grid' : floor;
  const ref = useRef<THREE.Group>(null);
  useFrame(({ camera }) => {
    if (ref.current) ref.current.visible = camera.position.y > -0.02;
  });
  return (
    <group ref={ref}>
      <FloorSurface key={id} id={id} />
      <FloorImage
        path="assets/textures/vfx/ground-blob-shadow-ao.png"
        size={[2.7, 5.2]}
        position={[0, 0.007, 0]}
        opacity={tier === 'low' ? 0.95 : 0.5}
      />
      {tier === 'low' && <StudioModel name={STAGE_MODELS.shadow} position={[0, 0.006, 0]} />}
    </group>
  );
}
