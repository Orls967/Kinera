import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Suspense, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { assetUrl } from '../assets/assets';
import { CONFIG_BY_ID } from '../data/configs';
import { StateArt } from '../shared/Icon';
import { useKineraStore } from '../store/useKineraStore';
import { useLookStore } from '../store/useLookStore';
import { useStudioStore } from '../store/useStudioStore';
import { CameraRig } from './CameraRig';
import { VIEWS } from './look/catalog';
import { Floor } from './look/Floor';
import { Lighting } from './look/Lighting';
import { CalibrationCard, LookDriver, useBackground } from './look/LookDriver';
import { PostFx } from './look/PostFx';
import { LabProp, TrajectoryDemo } from './studio/Stage';
import { useCadCursor } from './useCadCursor';
import { VehicleAssembly } from './VehicleAssembly';

function RendererTelemetryAndClipping() {
  const { gl } = useThree();
  const setSceneStats = useKineraStore((s) => s.setSceneStats);
  const qualityTier = useKineraStore((s) => s.qualityTier);
  const setQualityTier = useKineraStore((s) => s.setQualityTier);
  const accFrames = useRef(0);
  const accTime = useRef(0);
  const lowFpsStreak = useRef(0);

  useEffect(() => {
    gl.localClippingEnabled = true;
  }, [gl]);

  useFrame((_, delta) => {
    // Runs before drawing, so the counters still hold the previous frame.
    accFrames.current += 1;
    accTime.current += delta;
    if (accTime.current >= 0.75) {
      const fps = Math.round(accFrames.current / accTime.current);
      const info = gl.info.render; // The frame that has just been drawn.
      setSceneStats({
        triangles: info.triangles,
        drawCalls: info.calls,
        fps,
      });
      if (fps < 28) {
        lowFpsStreak.current += 1;
        if (lowFpsStreak.current >= 4 && qualityTier === 'high') {
          setQualityTier('medium');
        } else if (lowFpsStreak.current >= 6 && qualityTier === 'medium') {
          setQualityTier('low');
        }
      } else {
        lowFpsStreak.current = 0;
      }
      accFrames.current = 0;
      accTime.current = 0;
    }
    gl.info.reset();
  });

  return null;
}

let webglSupport: boolean | null = null;
function hasWebgl(): boolean {
  if (webglSupport === null) {
    try {
      const gl = document.createElement('canvas').getContext('webgl2');
      webglSupport = Boolean(gl);
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
    } catch {
      webglSupport = false;
    }
  }
  return webglSupport;
}

/** Pre-rendered picture for browsers without WebGL. */
function fallbackStill(configId: string, preset: string): string {
  const slug = configId.replace('vehicle.config.', '');
  return preset === 'isometric-front'
    ? `assets/renders/states/state-${slug}-chassis-reveal.webp`
    : `assets/renders/camera-presets/cam-${slug}-${preset}.webp`;
}

export function KineraViewport({
  autoRotate = false,
  journeyHighlightIds,
  regenMode = false,
  height = '100%',
  studio = false,
}: {
  autoRotate?: boolean;
  journeyHighlightIds?: Set<string>;
  regenMode?: boolean;
  height?: string | number;
  studio?: boolean;
}) {
  const activeConfigId = useKineraStore((s) => s.activeConfigId);
  const qualityTier = useKineraStore((s) => s.qualityTier);
  const selectComponent = useKineraStore((s) => s.selectComponent);
  const [webglError, setWebglError] = useState<string | null>(() =>
    hasWebgl() ? null : 'This browser cannot show WebGL graphics',
  );
  const cameraPreset = useKineraStore((s) => s.cameraPreset);
  const config = CONFIG_BY_ID[activeConfigId];
  const softbox = useStudioStore((s) => studio && s.labProp === 'overhead-softbox-rig');

  const { view, vignette } = useLookStore();
  const windup = useKineraStore((s) => s.activeConfigId === 'vehicle.config.ice-4wd' && s.fourWdMode !== '2H');
  const background = useBackground(VIEWS[view].palette, view === 'print' ? '#ffffff' : '#0e1116');

  const dpr: [number, number] =
    qualityTier === 'high' ? [1, 2] : qualityTier === 'medium' ? [1, 1.5] : [1, 1];

  const stageRef = useRef<HTMLDivElement>(null);
  useCadCursor(stageRef);

  if (webglError) {
    return (
      <div
        className="kin-viewport-stage"
        style={{
          height,
          display: 'grid',
          placeItems: 'center',
          padding: '1.5rem',
          textAlign: 'center',
        }}
      >
        <div>
          <img
            src={assetUrl(fallbackStill(activeConfigId, cameraPreset))}
            alt={`${config.code} still view`}
            style={{ width: '100%', maxWidth: 720, borderRadius: 'var(--radius-md)', marginBottom: '0.9rem' }}
          />
          <StateArt name="state-webgl-fallback" alt="3D is not available. Showing a still picture instead." width={220} />
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', maxWidth: 420, margin: '0 auto 0.8rem' }}>
            {webglError}. This is <strong>{config.code}</strong> from the selected camera angle.
          </p>
          <button
            type="button"
            className="kin-btn kin-btn-primary"
            onClick={() => setWebglError(null)}
          >
            Try 3D again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={stageRef}
      className="kin-viewport-stage"
      style={{ height }}
      tabIndex={0}
      role="group"
      aria-label={`3D view of ${config.code}. Keys 1 to 7 change the camera, question mark lists all keys.`}
      data-testid="kinera-3d-viewport"
    >
      <Canvas
        shadows={qualityTier !== 'low'}
        dpr={dpr}
        camera={{ position: [3.4, 1.75, 3.6], fov: 40, near: 0.1, far: 80 }}
        gl={{ antialias: qualityTier !== 'low', powerPreference: 'high-performance' }}
        onPointerMissed={() => selectComponent(null)}
        onCreated={({ gl }) => {
          gl.localClippingEnabled = true;
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          // A composed frame is several render calls; count them all.
          gl.info.autoReset = false;
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setWebglError('WebGL rendering context was lost');
          });
        }}
      >
        <Lighting background={background} />
        <LookDriver regenMode={regenMode} windup={windup} />
        {softbox && <directionalLight position={[0, 6, 0]} intensity={1.6} color="#ffffff" />}
        <Suspense fallback={null}>
          <Floor />
        </Suspense>
        {studio && (
          <>
            <LabProp config={config} />
            <TrajectoryDemo />
            <CalibrationCard />
          </>
        )}

        <VehicleAssembly
          config={config}
          journeyHighlightIds={journeyHighlightIds}
          regenMode={regenMode}
          studio={studio}
        />

        <CameraRig autoRotate={autoRotate} />
        <RendererTelemetryAndClipping />
        <PostFx />
      </Canvas>
      {vignette && view === 'studio' && (
        <img
          className="kin-viewport-vignette"
          src={assetUrl('assets/textures/env-backdrops/lens-vignette-lab-subtle.png')}
          alt=""
          aria-hidden="true"
        />
      )}
    </div>
  );
}
