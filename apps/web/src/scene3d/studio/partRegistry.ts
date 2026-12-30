import * as THREE from 'three';

/** Rendered mesh of every component on screen, so overlays can attach to moving parts. */
const meshes = new Map<string, THREE.InstancedMesh>();
const matrix = new THREE.Matrix4();
const toRoot = new THREE.Matrix4();

/** Group the car hangs in; positions are reported in its local space. */
export const partRoot: { current: THREE.Object3D | null } = { current: null };

export function registerPart(id: string, mesh: THREE.InstancedMesh | null) {
  if (mesh) meshes.set(id, mesh);
}

export function unregisterPart(id: string, mesh: THREE.InstancedMesh | null) {
  if (meshes.get(id) === mesh) meshes.delete(id);
}

export function partInstanceCount(id: string): number {
  return meshes.get(id)?.count ?? 0;
}

/** Position of one instance of a component relative to the car, or false when it is not on screen. */
export function partPosition(id: string, index: number, out: THREE.Vector3): boolean {
  const mesh = meshes.get(id);
  if (!mesh || index >= mesh.count) return false;
  mesh.getMatrixAt(index, matrix);
  out.setFromMatrixPosition(matrix).applyMatrix4(mesh.matrixWorld);
  if (partRoot.current) out.applyMatrix4(toRoot.copy(partRoot.current.matrixWorld).invert());
  return true;
}

export function partCentre(id: string, out: THREE.Vector3): boolean {
  const mesh = meshes.get(id);
  if (!mesh) return false;
  const p = new THREE.Vector3();
  out.set(0, 0, 0);
  for (let i = 0; i < mesh.count; i++) {
    partPosition(id, i, p);
    out.add(p);
  }
  out.divideScalar(mesh.count);
  return true;
}
