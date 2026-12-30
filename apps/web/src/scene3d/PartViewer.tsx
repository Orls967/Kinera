import { Bounds, Center, OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Suspense, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useModel, ModelBoundary } from './vehicle/useModel';

function Model({ path }: { path: string }) {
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
  return <primitive object={model} />;
}

/** Turntable for one GLB: a component, sub-part, cutaway or fastener, framed to fit. */
export function PartViewer({ path, label, height = 240 }: { path: string; label: string; height?: number }) {
  return (
    <div
      className="kin-part-viewer"
      style={{ height }}
      role="img"
      aria-label={`3D model: ${label}. Drag to rotate.`}
      data-testid="part-viewer"
    >
      <Canvas dpr={[1, 2]} camera={{ position: [1.2, 0.8, 1.4], fov: 32, near: 0.001, far: 60 }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 5, 4]} intensity={2.2} />
        <directionalLight position={[-4, 2, -3]} intensity={1.1} color="#9ecbff" />
        <ModelBoundary resetKey={path} fallback={null}>
          <Suspense fallback={null}>
            <Bounds key={path} fit clip observe margin={1.15} maxDuration={0.01}>
              <Center>
                <Model path={path} />
              </Center>
            </Bounds>
          </Suspense>
        </ModelBoundary>
        <OrbitControls makeDefault autoRotate autoRotateSpeed={1.2} enablePan={false} />
      </Canvas>
    </div>
  );
}
