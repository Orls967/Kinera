import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { LUTCubeLoader, type LUTCubeResult } from 'three/examples/jsm/loaders/LUTCubeLoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { LUTPass } from 'three/examples/jsm/postprocessing/LUTPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { assetUrl } from '../../assets/assets';
import { useAssetJson } from '../../assets/useAssetJson';
import { useKineraStore } from '../../store/useKineraStore';
import { useLookStore } from '../../store/useLookStore';
import { LUTS, lutPath, TIER_PIPELINES, VIEWS } from './catalog';
import { shaderMaterial } from './shaders';

interface Pipeline {
  lut3d?: string;
  postShader?: string;
  bloom?: { enabled: boolean; strength?: number };
}

const lutCache = new Map<string, Promise<LUTCubeResult>>();
function loadLut(path: string) {
  let pending = lutCache.get(path);
  if (!pending) {
    pending = new LUTCubeLoader().loadAsync(assetUrl(path));
    pending.catch(() => lutCache.delete(path));
    lutCache.set(path, pending);
  }
  return pending;
}

function useLut(path: string | null): THREE.Data3DTexture | null {
  const [state, setState] = useState<{ path: string; texture: THREE.Data3DTexture } | null>(null);
  useEffect(() => {
    if (!path) return;
    let live = true;
    loadLut(path)
      .then((r) => live && setState({ path, texture: r.texture3D }))
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [path]);
  return state && state.path === path ? state.texture : null;
}

/** Bloom, ink outlines and colour grading, only while the chosen look needs them. */
export function PostFx() {
  const tier = useKineraStore((s) => s.qualityTier);
  const { view, lut: chosenLut, shadersReady } = useLookStore();
  const tierPipe = useAssetJson<Pipeline>(TIER_PIPELINES[tier]);
  const viewPipe = useAssetJson<Pipeline>(VIEWS[view].pipeline ?? null);

  const file = LUTS.find((l) => l.id === chosenLut)?.path ?? (viewPipe?.lut3d ? lutPath(viewPipe.lut3d) : null);
  const lut = useLut(file);
  const bloom = view === 'studio' && tierPipe?.bloom?.enabled ? (tierPipe.bloom.strength ?? 0.2) : 0;
  const ink = shadersReady && viewPipe?.postShader === 'shader-depth-edge-contour';

  if (!lut && !bloom && !ink) return null;
  return <Composer lut={lut} bloom={bloom} ink={ink} />;
}

function Composer({ lut, bloom, ink }: { lut: THREE.Data3DTexture | null; bloom: number; ink: boolean }) {
  const { gl, scene, camera, size } = useThree();
  const dpr = useThree((s) => s.viewport.dpr);
  const tier = useKineraStore((s) => s.qualityTier);
  const inkRef = useRef<ShaderPass | null>(null);

  const composer = useMemo(() => {
    const target = new THREE.WebGLRenderTarget(16, 16, {
      type: THREE.HalfFloatType,
      samples: tier === 'low' ? 0 : 4,
    });
    const c = new EffectComposer(gl, target);
    c.addPass(new RenderPass(scene, camera));
    if (bloom > 0) c.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), bloom, 0.4, 1.6));
    c.addPass(new OutputPass());
    inkRef.current = null;
    if (ink) {
      const mat = shaderMaterial('depth-edge-contour', {
        tDiffuse: { value: null },
        uResolution: { value: new THREE.Vector2(1, 1) },
        uInkColor: { value: new THREE.Color('#7dd3fc') },
      });
      if (mat) {
        const pass = new ShaderPass(mat);
        inkRef.current = pass;
        c.addPass(pass);
      }
    }
    if (lut) c.addPass(new LUTPass({ lut, intensity: 1 }));
    return c;
  }, [gl, scene, camera, tier, bloom, ink, lut]);

  useEffect(() => {
    composer.setPixelRatio(dpr);
    composer.setSize(size.width, size.height);
    const pass = inkRef.current;
    if (pass) (pass.uniforms.uResolution.value as THREE.Vector2).set(size.width * dpr, size.height * dpr);
  }, [composer, size, dpr]);

  useEffect(
    () => () => {
      composer.passes.forEach((p) => p.dispose?.());
      composer.dispose();
    },
    [composer],
  );

  // Priority 1 replaces the default render call.
  useFrame((_, delta) => composer.render(delta), 1);
  return null;
}
