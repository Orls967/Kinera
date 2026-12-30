import { useThree } from '@react-three/fiber';
import { useEffect, useState } from 'react';
import * as THREE from 'three';
import { assetBaseName } from '../../assets/assets';
import { useAssetJson } from '../../assets/useAssetJson';
import { useKineraStore } from '../../store/useKineraStore';
import { useLookStore } from '../../store/useLookStore';
import { LIGHTING_RIGS, TIER_PIPELINES, VIEWS } from './catalog';
import { loadEnvironment } from './environment';
import { loadTexture } from './textures';

interface RigLight {
  type: 'directional' | 'point' | 'hemisphere';
  position?: [number, number, number];
  intensity: number;
  color?: string;
  sky?: string;
  ground?: string;
}
interface Rig {
  hdri: string;
  exposure: number;
  lights: RigLight[];
}

/** Used until the rig file arrives and when it cannot be loaded. */
const FALLBACK: Rig = {
  hdri: 'studio-engineering-lab-1k.hdr',
  exposure: 1.05,
  lights: [
    { type: 'directional', position: [4.5, 6.2, 5], intensity: 2.1, color: '#F8FAFC' },
    { type: 'directional', position: [-5, 3.2, -3.5], intensity: 0.95, color: '#BFDBFE' },
  ],
};

/** Image-based light, background and the lamps of the chosen lighting rig. */
export function Lighting({ background }: { background: string }) {
  const scene = useThree((s) => s.scene);
  const gl = useThree((s) => s.gl);
  const tier = useKineraStore((s) => s.qualityTier);
  const { view, environment, rig: rigId, backdrop } = useLookStore();
  const rig = useAssetJson<Rig>(LIGHTING_RIGS.find((r) => r.id === rigId)?.path ?? null) ?? FALLBACK;
  const lowTier = useAssetJson<{ hdriFallback: string }>(tier === 'low' ? TIER_PIPELINES.low : null);
  const [env, setEnv] = useState<THREE.Texture | null>(null);

  let envId = environment ?? VIEWS[view].environment ?? assetBaseName(rig.hdri);
  if (view === 'print' && !environment) envId = 'studio-daylight-windtunnel-1k';
  if (!environment && envId === 'studio-engineering-lab-1k') {
    // The studio light has a small twin that is enough below the high tier.
    if (tier === 'medium') envId = 'studio-engineering-lab-256';
    if (tier === 'low' && lowTier) envId = assetBaseName(lowTier.hdriFallback);
  }

  useEffect(() => {
    let live = true;
    loadEnvironment(envId)
      ?.then((t) => live && setEnv(t))
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [envId]);

  useEffect(() => {
    scene.environment = env;
    scene.environmentIntensity = env && envId.startsWith('skybox') ? 0.7 : 0.45;
    return () => {
      scene.environment = null;
    };
  }, [scene, env, envId]);

  useEffect(() => {
    let live = true;
    const plain = new THREE.Color(background);
    scene.background = plain;
    scene.backgroundBlurriness = 0;
    if (backdrop && env) {
      scene.background = env;
      scene.backgroundBlurriness = 0.12;
    } else if (view !== 'print' && view !== 'contrast') {
      const image = view === 'blueprint' ? 'backdrop-blueprint-orthographic' : 'backdrop-lab-radial-vignette';
      void loadTexture(`assets/textures/env-backdrops/${image}.webp`, { color: true, repeat: false })
        .then((t) => {
          if (live) scene.background = t;
        })
        .catch(() => undefined);
    }
    return () => {
      live = false;
    };
  }, [scene, background, backdrop, env, view]);

  useEffect(() => {
    gl.toneMappingExposure = rig.exposure;
  }, [gl, rig.exposure]);

  return (
    <>
      <ambientLight intensity={0.25} color="#cbd5e1" />
      {rig.lights.map((l, i) =>
        l.type === 'hemisphere' ? (
          <hemisphereLight key={i} args={[l.sky, l.ground, l.intensity]} />
        ) : l.type === 'point' ? (
          <pointLight key={i} position={l.position} intensity={l.intensity} color={l.color} />
        ) : (
          <directionalLight
            key={`${rigId}-${i}`}
            position={l.position}
            intensity={l.intensity * 0.8}
            color={l.color}
            // Only the first lamp casts a shadow, and lamps in the pit would shadow nothing.
            castShadow={i === 0 && tier !== 'low' && (l.position?.[1] ?? 0) > 0}
            shadow-mapSize-width={tier === 'high' ? 1024 : 512}
            shadow-mapSize-height={tier === 'high' ? 1024 : 512}
          />
        ),
      )}
    </>
  );
}
