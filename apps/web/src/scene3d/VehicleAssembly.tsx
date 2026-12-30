import { useFrame } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { COMPONENT_ASSETS } from '../assets/assets';
import { COMPONENT_BY_ID } from '../data/components';
import { useKineraStore } from '../store/useKineraStore';
import type { QualityTier, VehicleConfiguration } from '../types/kinera';
import type { HighlightState } from './materials';
import { PowerFlowOverlay } from './PowerFlowOverlay';
import {
  assembliesFor,
  componentModelPath,
  modelPath,
  REFERENCE_PARTS,
  shellFor,
  type AssemblySpec,
  type LodLevel,
} from './vehicle/assemblies';
import { GlbPart } from './vehicle/GlbPart';
import { extractParts } from './vehicle/parts';
import { pose } from './vehicle/pose';
import { ModelBoundary, useCameraLod, useModel } from './vehicle/useModel';

const SHADOW_CASTERS = new Set([
  'vehicle.wheel.tire',
  'vehicle.structure.unibody',
  'vehicle.structure.ladder-frame',
  'ev.battery.enclosure',
]);

/** Front driveline parts that stop turning when the transfer case is in 2H. */
const FRONT_DRIVELINE_2H = new Set([
  'drivetrain.common.driveshaft-front',
  'drivetrain.4wd.front-differential',
  'drivetrain.common.axle-shaft-front-left',
  'drivetrain.common.axle-shaft-front-right',
]);

interface SceneProps {
  tier: QualityTier;
  lod: LodLevel;
  highlightState: HighlightState;
  clipPlanes: THREE.Plane[];
}

function AssemblyModel({
  spec,
  hiddenIds,
  idleIds,
  tier,
  lod,
  highlightState,
  clipPlanes,
}: SceneProps & { spec: AssemblySpec; hiddenIds: Set<string>; idleIds: Set<string> }) {
  const { scene } = useModel(modelPath('assemblies', spec.name, tier, lod));
  const parts = useMemo(() => extractParts(scene, tier === 'low'), [scene, tier]);
  const placements = useMemo(
    () => new Map(parts.map((p) => [p.key, spec.placement?.(p.canonicalId) ?? {}])),
    [parts, spec],
  );

  const shown = parts.filter((p) => !spec.skip?.(p.canonicalId) && !hiddenIds.has(p.canonicalId));
  const render = (list: typeof shown) =>
    list.map((part) => {
      const idle = idleIds.has(part.canonicalId);
      return (
        <GlbPart
          key={part.key}
          part={part}
          highlightState={highlightState}
          clipPlanes={clipPlanes}
          castShadow={SHADOW_CASTERS.has(part.canonicalId)}
          opacity={idle ? 0.3 : 1}
          {...placements.get(part.key)}
          {...(idle ? { motion: 'static' as const } : {})}
        />
      );
    });

  return (
    <group position={spec.position}>
      <group rotation={spec.rotation}>
        {render(shown.filter((p) => !spec.unrotated?.has(p.canonicalId)))}
      </group>
      {spec.unrotated && render(shown.filter((p) => spec.unrotated?.has(p.canonicalId)))}
    </group>
  );
}

function BodyShell({
  config,
  tier,
  lod,
  highlightState,
  clipPlanes,
}: SceneProps & { config: VehicleConfiguration }) {
  const { scene } = useModel(modelPath('shells', shellFor(config.id), tier, lod));
  const visible = useKineraStore((s) => s.visibleLayers.exterior);
  const shellTransparency = useKineraStore((s) => s.shellTransparency);
  const selectComponent = useKineraStore((s) => s.selectComponent);
  const groupRef = useRef<THREE.Group>(null);
  const structureId =
    config.id === 'vehicle.config.ice-4wd'
      ? 'vehicle.structure.ladder-frame'
      : 'vehicle.structure.unibody';

  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh) mesh.material = (mesh.material as THREE.Material).clone();
    });
    return clone;
  }, [scene]);

  const isolated = highlightState.isolatedId !== null && highlightState.isolatedId !== structureId;
  const hidden = isolated && highlightState.soloIsolation;

  useEffect(() => {
    const opacity = Math.max(0.05, 1 - shellTransparency) * (isolated ? 0.25 : 1);
    model.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      const glass = mat.name === 'cabin_glass';
      const light = mat.name.startsWith('led_');
      mat.transparent = light ? isolated : true;
      mat.opacity = light ? (isolated ? 0.25 : 1) : glass ? Math.min(0.55, opacity * 0.8) : opacity;
      mat.depthWrite = !glass && opacity > 0.75;
      mat.side = THREE.DoubleSide;
      mat.clippingPlanes = clipPlanes;
      mat.needsUpdate = true;
      mesh.renderOrder = light ? 0 : 5;
    });
  }, [model, shellTransparency, isolated, clipPlanes]);

  useFrame(() => {
    if (groupRef.current) groupRef.current.position.y = pose.explode * 0.95;
  });

  if (!visible || hidden) return null;
  return (
    <group
      ref={groupRef}
      onClick={(e) => {
        // A see-through shell must not block picking the parts behind it.
        if (shellTransparency > 0.4) return;
        e.stopPropagation();
        selectComponent(structureId);
      }}
    >
      <primitive object={model} />
    </group>
  );
}

function ReferencePart({
  id,
  position,
  lod,
  tier,
  highlightState,
  clipPlanes,
}: SceneProps & { id: string; position: [number, number, number] }) {
  const { scene } = useModel(componentModelPath(COMPONENT_ASSETS[id].glb, lod));
  const parts = useMemo(() => extractParts(scene, tier === 'low'), [scene, tier]);
  return (
    <group position={position}>
      {parts.map((part) => (
        <GlbPart key={part.key} part={part} highlightState={highlightState} clipPlanes={clipPlanes} />
      ))}
    </group>
  );
}

function VehicleModels({
  config,
  hiddenIds,
  idleIds,
  referenceId,
  ...scene
}: SceneProps & {
  config: VehicleConfiguration;
  hiddenIds: Set<string>;
  idleIds: Set<string>;
  referenceId: string | null;
}) {
  const halfL = config.specification.wheelbaseM * 0.5;
  const specs = useMemo(() => assembliesFor(config.id, halfL), [config.id, halfL]);
  return (
    <>
      {specs.map((spec) => (
        <AssemblyModel key={spec.name} spec={spec} hiddenIds={hiddenIds} idleIds={idleIds} {...scene} />
      ))}
      <BodyShell config={config} {...scene} />
      {referenceId && (
        <Suspense fallback={null}>
          <ReferencePart
            id={referenceId}
            position={REFERENCE_PARTS[referenceId].position(
              halfL,
              config.specification.tireEffectiveRadiusM,
              config.id,
            )}
            {...scene}
          />
        </Suspense>
      )}
    </>
  );
}

const WHEEL_SPEED = 2.6;
const SHAFT_RATIO = 3.9;
const CRANK_SPEED = 9.5;

/** Advances the shared pose once per frame, before the parts read it. */
function VehicleDriver() {
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1);
    const target = useKineraStore.getState().explodeFactor;
    const next = pose.explode + (target - pose.explode) * Math.min(1, dt * 10);
    pose.explode = Math.abs(target - next) < 0.0005 ? target : next;
    pose.wheelAngle = (pose.wheelAngle + WHEEL_SPEED * dt) % (Math.PI * 2);
    pose.shaftAngle = (pose.shaftAngle + WHEEL_SPEED * SHAFT_RATIO * dt) % (Math.PI * 2);
    pose.crankAngle = (pose.crankAngle + CRANK_SPEED * dt) % (Math.PI * 4);
  });
  return null;
}

export function VehicleAssembly({
  config,
  journeyHighlightIds,
  regenMode = false,
}: {
  config: VehicleConfiguration;
  journeyHighlightIds?: Set<string>;
  regenMode?: boolean;
}) {
  const selectedId = useKineraStore((s) => s.selectedComponentId);
  const hoveredId = useKineraStore((s) => s.hoveredComponentId);
  const isolatedId = useKineraStore((s) => s.isolatedComponentId);
  const soloIsolation = useKineraStore((s) => s.soloIsolation);
  const showRelationships = useKineraStore((s) => s.showRelationships);
  const showPowerFlow = useKineraStore((s) => s.showPowerFlow);
  const sectionCutEnabled = useKineraStore((s) => s.sectionCutEnabled);
  const sectionCutAxis = useKineraStore((s) => s.sectionCutAxis);
  const sectionCutOffset = useKineraStore((s) => s.sectionCutOffset);
  const fourWdMode = useKineraStore((s) => s.fourWdMode);
  const tier = useKineraStore((s) => s.qualityTier);
  const lod = useCameraLod();

  useEffect(() => {
    document.body.style.cursor = hoveredId ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hoveredId]);

  const highlightState = useMemo<HighlightState>(() => {
    const upstreamIds = new Set<string>();
    const downstreamIds = new Set<string>();
    if (showRelationships && selectedId) {
      COMPONENT_BY_ID[selectedId]?.relationships.forEach((r) => {
        if (!r.vehicleConfigurations.includes(config.id)) return;
        if (r.targetId === selectedId) upstreamIds.add(r.sourceId);
        if (r.sourceId === selectedId) downstreamIds.add(r.targetId);
      });
    }
    return {
      selectedId,
      hoveredId,
      upstreamIds,
      downstreamIds,
      isolatedId,
      soloIsolation,
      activeJourneyIds: journeyHighlightIds ?? new Set<string>(),
    };
  }, [selectedId, hoveredId, isolatedId, soloIsolation, showRelationships, config.id, journeyHighlightIds]);

  const clipPlanes = useMemo(() => {
    if (!sectionCutEnabled) return [];
    const normal = new THREE.Vector3(
      sectionCutAxis === 'x' ? -1 : 0,
      sectionCutAxis === 'y' ? -1 : 0,
      sectionCutAxis === 'z' ? -1 : 0,
    );
    return [new THREE.Plane(normal, sectionCutOffset)];
  }, [sectionCutEnabled, sectionCutAxis, sectionCutOffset]);

  const referenceId = selectedId && REFERENCE_PARTS[selectedId] ? selectedId : null;
  const hiddenIds = useMemo(() => {
    const ids = new Set<string>();
    if (!referenceId) return ids;
    const replaces = REFERENCE_PARTS[referenceId].replaces;
    if (replaces) ids.add(replaces);
    if (referenceId === 'ice.transmission.automatic-conceptual') ids.add('ice.transmission.transaxle');
    if (referenceId.startsWith('ev.motor')) {
      // Single-motor cars have one e-axle, so the reference motor replaces whichever is fitted.
      if (config.id !== 'vehicle.config.ev-dual-awd') {
        ids.add('ev.motor.front');
        ids.add('ev.motor.rear');
      }
    }
    return ids;
  }, [referenceId, config.id]);

  const idleIds = useMemo(
    () =>
      config.id === 'vehicle.config.ice-4wd' && fourWdMode === '2H'
        ? FRONT_DRIVELINE_2H
        : new Set<string>(),
    [config.id, fourWdMode],
  );

  const shared = { config, hiddenIds, idleIds, referenceId, highlightState, clipPlanes };

  return (
    <group name="VehicleAssemblyRoot">
      <VehicleDriver />
      <ModelBoundary
        resetKey={`${config.id}-${tier}-${lod}`}
        // The lowest LOD is precached, so the car still renders offline.
        fallback={
          <Suspense fallback={null}>
            <VehicleModels {...shared} tier="low" lod={2} />
          </Suspense>
        }
      >
        <Suspense fallback={null}>
          <VehicleModels {...shared} tier={tier} lod={lod} />
        </Suspense>
      </ModelBoundary>
      <PowerFlowOverlay
        config={config}
        visible={showPowerFlow}
        regenMode={regenMode}
        fourWdMode={fourWdMode}
      />
    </group>
  );
}
