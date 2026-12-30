import { useFrame, type ThreeEvent } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useKineraStore } from '../../store/useKineraStore';
import { getHighlightEmissive, type HighlightState } from '../materials';
import { registerPart, unregisterPart } from '../studio/partRegistry';
import { pose } from './pose';
import type { PartInstance, VehiclePart } from './parts';

export type PartMotion =
  | 'static'
  | 'wheel'
  | 'corner'
  | 'axle'
  | 'shaft-x'
  | 'shaft-z'
  | 'crank'
  | 'piston'
  | 'rod';

export interface PartPlacement {
  offset?: (instance: PartInstance) => [number, number, number];
  scale?: number;
  motion?: PartMotion;
}

interface GlbPartProps extends PartPlacement {
  part: VehiclePart;
  highlightState: HighlightState;
  clipPlanes: THREE.Plane[];
  /** Multiplies material opacity; used by the body shell slider and 2H greying. */
  opacity?: number;
  castShadow?: boolean;
}

const CRANK_RADIUS = 0.043;
const CRANK_Y = -0.08;
const ROD_LENGTH = 0.14;
const CYLINDER_PHASE = [0, Math.PI, Math.PI, 0];
const HALF_TURN = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI);
const X = new THREE.Vector3(1, 0, 0);
const Y = new THREE.Vector3(0, 1, 0);
const Z = new THREE.Vector3(0, 0, 1);

const tmpPos = new THREE.Vector3();
const tmpQuat = new THREE.Quaternion();
const tmpQ2 = new THREE.Quaternion();
const tmpScale = new THREE.Vector3();
const tmpMatrix = new THREE.Matrix4();

function cornerIndex(inst: PartInstance): number {
  return (inst.position.z > 0 ? 0 : 2) + (inst.position.x > 0 ? 0 : 1);
}

function composeInstance(inst: PartInstance, index: number, placement: PartPlacement, out: THREE.Matrix4) {
  const off = placement.offset?.(inst) ?? [0, 0, 0];
  tmpPos.set(inst.position.x + off[0], inst.position.y + off[1], inst.position.z + off[2]);
  tmpQuat.identity();
  const f = pose.explode;

  switch (placement.motion) {
    case 'wheel':
    case 'corner': {
      const corner = cornerIndex(inst);
      const front = corner < 2;
      tmpPos.y += pose.jounce[corner];
      if (front) {
        // Steer about the wheel centre plane, 0.05 m inboard of the tire.
        const steer = corner === 0 ? pose.steerLeft : pose.steerRight;
        tmpQuat.setFromAxisAngle(Y, steer);
      }
      const camber = pose.camber[front ? 0 : 1] * (corner % 2 === 0 ? 1 : -1);
      if (camber) tmpQuat.multiply(tmpQ2.setFromAxisAngle(Z, camber));
      if (placement.motion === 'wheel') {
        tmpQuat.multiply(tmpQ2.setFromAxisAngle(X, pose.wheelAngle));
      }
      break;
    }
    case 'axle':
      tmpQuat.setFromAxisAngle(X, pose.wheelAngle);
      break;
    case 'shaft-x':
      tmpQuat.setFromAxisAngle(X, pose.shaftAngle);
      break;
    case 'shaft-z':
      tmpQuat.setFromAxisAngle(Z, pose.shaftAngle);
      break;
    case 'crank':
      tmpQuat.setFromAxisAngle(Z, pose.crankAngle);
      break;
    case 'piston':
    case 'rod': {
      const ang = pose.crankAngle + CYLINDER_PHASE[index % 4];
      const pinX = -Math.sin(ang) * CRANK_RADIUS;
      const pinY = Math.cos(ang) * CRANK_RADIUS;
      const wristY = pinY + Math.sqrt(ROD_LENGTH ** 2 - pinX ** 2);
      if (placement.motion === 'piston') {
        tmpPos.x = 0;
        tmpPos.y = CRANK_Y + wristY;
      } else {
        tmpPos.x = pinX * 0.5;
        tmpPos.y = CRANK_Y + (pinY + wristY) * 0.5;
        tmpQuat.setFromAxisAngle(Z, Math.asin(pinX / ROD_LENGTH));
      }
      break;
    }
  }

  tmpPos.addScaledVector(inst.explode, f);
  if (inst.mirrored) tmpQuat.multiply(HALF_TURN);
  tmpScale.setScalar(placement.scale ?? 1);
  return out.compose(tmpPos, tmpQuat, tmpScale);
}

export function GlbPart({
  part,
  highlightState,
  clipPlanes,
  opacity = 1,
  castShadow = false,
  offset,
  scale,
  motion = 'static',
}: GlbPartProps) {
  const selectComponent = useKineraStore((s) => s.selectComponent);
  const hoverComponent = useKineraStore((s) => s.hoverComponent);
  const visible = useKineraStore((s) => s.visibleLayers[part.layer]);
  const meshRefs = useRef<(THREE.InstancedMesh | null)[]>([]);
  const lastExplode = useRef(-1);

  const hi = getHighlightEmissive(part.canonicalId, highlightState);
  const hidden = !visible || hi.hidden;

  const materials = useMemo(() => part.surfaces.map((s) => s.source.clone()), [part]);
  useEffect(() => () => materials.forEach((m) => m.dispose()), [materials]);

  useEffect(() => {
    materials.forEach((mat, i) => {
      const src = part.surfaces[i].source;
      if (hi.intensity > 0) {
        mat.emissive.set(hi.color);
        mat.emissiveIntensity = hi.intensity;
      } else {
        mat.emissive.copy(src.emissive);
        mat.emissiveIntensity = src.emissiveIntensity;
      }
      const alpha = src.opacity * opacity * hi.opacityMul;
      const transparent = src.transparent || alpha < 0.999;
      if (mat.transparent !== transparent) mat.needsUpdate = true;
      mat.transparent = transparent;
      mat.opacity = alpha;
      mat.depthWrite = !transparent || alpha > 0.75;
      const planes = part.clippable ? clipPlanes : [];
      if ((mat.clippingPlanes?.length ?? 0) !== planes.length) mat.needsUpdate = true;
      mat.clippingPlanes = planes;
      mat.side = src.transparent || planes.length > 0 ? THREE.DoubleSide : src.side;
    });
  }, [materials, part, hi.color, hi.intensity, hi.opacityMul, opacity, clipPlanes]);

  useFrame(() => {
    if (hidden) return;
    const moving = motion !== 'static';
    if (!moving && lastExplode.current === pose.explode) return;
    const exploded = lastExplode.current !== pose.explode;
    lastExplode.current = pose.explode;
    part.instances.forEach((inst, i) => {
      composeInstance(inst, i, { offset, scale, motion }, tmpMatrix);
      for (const mesh of meshRefs.current) mesh?.setMatrixAt(i, tmpMatrix);
    });
    for (const mesh of meshRefs.current) {
      if (!mesh) continue;
      mesh.instanceMatrix.needsUpdate = true;
      // Raycasting caches this sphere; drop it whenever parts travel.
      if (exploded) mesh.boundingSphere = null;
    }
  });

  useEffect(() => {
    const mesh = hidden ? null : meshRefs.current[0];
    registerPart(part.canonicalId, mesh);
    return () => unregisterPart(part.canonicalId, mesh);
  }, [hidden, part]);

  useEffect(() => {
    lastExplode.current = -1;
  }, [hidden, part, offset, scale, motion]);

  if (hidden) return null;

  return (
    <group
      userData={{ canonicalId: part.canonicalId }}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        selectComponent(part.canonicalId);
      }}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        hoverComponent(part.canonicalId);
      }}
      onPointerOut={() => hoverComponent(null)}
    >
      {part.surfaces.map((s, i) => (
        <instancedMesh
          key={`${part.key}-${s.materialName}-${part.instances.length}`}
          ref={(el) => {
            meshRefs.current[i] = el;
          }}
          args={[s.geometry, materials[i], part.instances.length]}
          frustumCulled={false}
          castShadow={castShadow}
        />
      ))}
    </group>
  );
}
