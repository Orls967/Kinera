import { Bounds, Center, OrbitControls } from '@react-three/drei';
import { Canvas, useThree } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { Icon } from '../shared/Icon';
import { MATERIAL_PACKS } from './look/catalog';
import { loadEnvironment } from './look/environment';
import { applyPack, loadPack, loadTexture } from './look/textures';
import { useModel, ModelBoundary } from './vehicle/useModel';

/** `pack:<folder>`, `matcap:<path>`, `hatch:<path>`, or null for the model's own colours. */
export type Finish = string | null;

async function applyFinish(finish: string, own: THREE.MeshStandardMaterial): Promise<THREE.Material> {
  const [kind, id] = [finish.slice(0, finish.indexOf(':')), finish.slice(finish.indexOf(':') + 1)];
  if (kind === 'pack') {
    const mat = new THREE.MeshStandardMaterial();
    applyPack(mat, await loadPack(id));
    if (own.transparent) {
      mat.transparent = true;
      mat.opacity = own.opacity;
    }
    return mat;
  }
  if (kind === 'matcap') return new THREE.MeshMatcapMaterial({ matcap: await loadTexture(id, { color: true, repeat: false }) });
  const map = (await loadTexture(id, { color: true })).clone();
  map.repeat.set(2, 2);
  return new THREE.MeshBasicMaterial({ map });
}

function Model({ path, finish }: { path: string; finish: Finish }) {
  const { scene } = useModel(path);
  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh) mesh.material = (mesh.material as THREE.Material).clone();
    });
    return clone;
  }, [scene]);
  useEffect(
    () => () =>
      model.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.isMesh) (mesh.material as THREE.Material).dispose();
      }),
    [model],
  );

  useEffect(() => {
    let live = true;
    model.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const own = (mesh.userData.own ??= mesh.material) as THREE.MeshStandardMaterial;
      if (!finish) {
        const pack = MATERIAL_PACKS[own.name];
        mesh.material = own;
        if (pack && !own.map) {
          loadPack(pack)
            .then((p) => live && applyPack(own, p, { keepColor: own.transparent }))
            .catch(() => undefined);
        }
        return;
      }
      applyFinish(finish, own)
        .then((mat) => {
          if (live) mesh.material = mat;
        })
        .catch(() => undefined);
    });
    return () => {
      live = false;
    };
  }, [model, finish]);

  return <primitive object={model} />;
}

function StudioLight() {
  const scene = useThree((s) => s.scene);
  useEffect(() => {
    let live = true;
    loadEnvironment('studio-engineering-lab-256')
      ?.then((t) => {
        if (live) scene.environment = t;
      })
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [scene]);
  return <ambientLight intensity={0.3} />;
}

/** Turntable for one GLB: a component, sub-part, cutaway or fastener, framed to fit. */
export function PartViewer({
  path,
  label,
  finish = null,
  height = 240,
}: {
  path: string;
  label: string;
  finish?: Finish;
  height?: number;
}) {
  const [failed, setFailed] = useState<string | null>(null);
  if (failed === path) {
    return (
      <div className="kin-part-viewer kin-state-art" style={{ height, alignContent: 'center' }} role="note">
        <Icon name="diagnostics/ico-err-asset-glb-failed" size={44} />
        <span>This 3D model could not be loaded. Check the connection and open it again.</span>
      </div>
    );
  }

  return (
    <div
      className="kin-part-viewer"
      style={{ height }}
      role="img"
      aria-label={`3D model: ${label}. Drag to rotate.`}
      data-testid="part-viewer"
    >
      <Canvas dpr={[1, 2]} camera={{ position: [1.2, 0.8, 1.4], fov: 32, near: 0.001, far: 60 }}>
        <StudioLight />
        <directionalLight position={[3, 5, 4]} intensity={1.6} />
        <ModelBoundary resetKey={path} fallback={null} onFail={() => setFailed(path)}>
          <Suspense fallback={null}>
            <Bounds key={path} fit clip observe margin={1.15} maxDuration={0.01}>
              <Center>
                <Model path={path} finish={finish} />
              </Center>
            </Bounds>
          </Suspense>
        </ModelBoundary>
        <OrbitControls makeDefault autoRotate autoRotateSpeed={1.2} enablePan={false} />
      </Canvas>
    </div>
  );
}
