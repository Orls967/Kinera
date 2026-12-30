import type { ThreeElements } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useKineraStore } from '../../store/useKineraStore';
import { useModel } from '../vehicle/useModel';

const noRaycast = () => undefined;

/** Path of a models/ GLB, using the lighter LOD1 mesh on the medium and low tiers. */
export function useModelFile(name: string): string {
  const tier = useKineraStore((s) => s.qualityTier);
  return tier === 'high' ? `assets/models/${name}.glb` : `assets/models/lod1/${name}.glb`;
}

/**
 * A GLB from models/ used as scenery or an annotation. It ignores the pointer, so it never
 * blocks picking the car. `tint`, `opacity`, `matte` and `onTop` need a private copy of the materials.
 */
export function StudioModel({
  name,
  tint,
  opacity,
  matte = false,
  onTop = false,
  ...props
}: { name: string; tint?: string; opacity?: number; matte?: boolean; onTop?: boolean } & Omit<
  ThreeElements['group'],
  'name'
>) {
  const { scene } = useModel(useModelFile(name));
  const own = tint !== undefined || opacity !== undefined || matte || onTop;

  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.raycast = noRaycast;
      mesh.receiveShadow = matte;
      if (own) mesh.material = (mesh.material as THREE.Material).clone();
    });
    return clone;
  }, [scene, own, matte]);

  useEffect(() => {
    if (!own) return;
    model.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      if (tint) {
        mat.color.set(tint);
        mat.emissive?.set(tint);
      }
      if (opacity !== undefined) {
        mat.transparent = opacity < 1;
        mat.opacity = opacity;
        mat.depthWrite = opacity > 0.75;
      }
      if (onTop) {
        mat.depthTest = false;
        mat.transparent = true;
        mesh.renderOrder = 20;
      }
      if (matte) {
        if (mat.name !== 'accent_cyan') mat.color.set('#1b2430');
        mat.roughness = 0.92;
        mat.metalness = 0.15;
      }
      mat.needsUpdate = true;
    });
  }, [model, own, tint, opacity, matte, onTop]);

  return (
    <group {...props}>
      <primitive object={model} />
    </group>
  );
}
