import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { COMPONENT_BY_ID } from '../../data/components';
import type { SystemLayerId } from '../../types/kinera';

export interface PartInstance {
  /** GLB node name, e.g. `FL_tire` or `piston_3`. */
  name: string;
  position: THREE.Vector3;
  explode: THREE.Vector3;
  /** Right-hand corner parts reuse the left-hand mesh turned half a revolution. */
  mirrored: boolean;
}

export interface PartSurface {
  materialName: string;
  geometry: THREE.BufferGeometry;
  source: THREE.MeshStandardMaterial;
}

/** One component of an assembly: identical nodes (four tires, four pistons) share one entry. */
export interface VehiclePart {
  key: string;
  canonicalId: string;
  layer: SystemLayerId;
  clippable: boolean;
  instances: PartInstance[];
  surfaces: PartSurface[];
}

interface NodeExtras {
  canonicalId?: string;
  layer?: SystemLayerId;
  clippable?: boolean;
  explodeVector?: [number, number, number];
}

const RIGHT_CORNER = /^(cv_)?(FR|RR)(_|$)/;

function meshesOf(node: THREE.Object3D): THREE.Mesh[] {
  const found: THREE.Mesh[] = [];
  // Stop at children that are components of their own.
  const visit = (obj: THREE.Object3D, top: boolean) => {
    if (!top && (obj.userData as NodeExtras).canonicalId) return;
    if ((obj as THREE.Mesh).isMesh) found.push(obj as THREE.Mesh);
    obj.children.forEach((c) => visit(c, false));
  };
  visit(node, true);
  return found;
}

function mergeByMaterial(node: THREE.Object3D, flatten: boolean): PartSurface[] {
  const inverse = new THREE.Matrix4().copy(node.matrixWorld).invert();
  const groups = new Map<string, { source: THREE.MeshStandardMaterial; geos: THREE.BufferGeometry[] }>();
  for (const mesh of meshesOf(node)) {
    const source = mesh.material as THREE.MeshStandardMaterial;
    const local = new THREE.Matrix4().multiplyMatrices(inverse, mesh.matrixWorld);
    const geo = mesh.geometry.clone().applyMatrix4(local);
    const key = flatten ? (source.transparent ? 'blend' : 'flat') : source.name;
    if (flatten) {
      const count = geo.attributes.position.count;
      const colors = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) source.color.toArray(colors, i * 3);
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    }
    const entry = groups.get(key) ?? { source, geos: [] };
    entry.geos.push(geo);
    groups.set(key, entry);
  }
  return [...groups.entries()].map(([materialName, g]) => {
    const geometry = g.geos.length === 1 ? g.geos[0] : (mergeGeometries(g.geos) ?? g.geos[0]);
    let source = g.source;
    if (flatten) {
      source = new THREE.MeshStandardMaterial({
        name: materialName,
        vertexColors: true,
        metalness: 0.45,
        roughness: 0.5,
        transparent: g.source.transparent,
        opacity: g.source.opacity,
        depthWrite: g.source.depthWrite,
      });
    }
    return { materialName, geometry, source };
  });
}

const cache = new WeakMap<THREE.Object3D, Map<boolean, VehiclePart[]>>();

/**
 * Splits an assembly GLB into its components. Primitives are merged per material and
 * repeated nodes become instances, which keeps a full car within the draw-call budget.
 * `flatten` bakes material colours into vertices so each component costs one draw call.
 */
export function extractParts(scene: THREE.Object3D, flatten: boolean): VehiclePart[] {
  const cached = cache.get(scene)?.get(flatten);
  if (cached) return cached;

  scene.updateMatrixWorld(true);
  const parts = new Map<string, VehiclePart>();
  scene.traverse((node) => {
    const extras = node.userData as NodeExtras;
    if (!extras.canonicalId || meshesOf(node).length === 0) return;
    const id = extras.canonicalId;
    const mirrored = RIGHT_CORNER.test(node.name);
    const position = new THREE.Vector3().setFromMatrixPosition(node.matrixWorld);
    const explode = new THREE.Vector3(...(extras.explodeVector ?? [0, 0, 0]));
    if (mirrored) explode.x *= -1;
    const instance: PartInstance = { name: node.name, position, explode, mirrored };
    const existing = parts.get(id);
    if (existing) {
      existing.instances.push(instance);
      return;
    }
    parts.set(id, {
      key: id,
      canonicalId: id,
      layer: extras.layer ?? COMPONENT_BY_ID[id]?.layer ?? 'structure',
      clippable: extras.clippable ?? false,
      instances: [instance],
      surfaces: mergeByMaterial(node, flatten),
    });
  });

  const result = [...parts.values()];
  const byFlag = cache.get(scene) ?? new Map<boolean, VehiclePart[]>();
  byFlag.set(flatten, result);
  cache.set(scene, byFlag);
  return result;
}
