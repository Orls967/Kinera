import { useFrame } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useRef, type ReactNode } from 'react';
import * as THREE from 'three';
import { COMPONENT_ASSETS } from '../assets/assets';
import { COMPONENT_BY_ID } from '../data/components';
import { useKineraStore } from '../store/useKineraStore';
import { useLookStore } from '../store/useLookStore';
import { useStudioStore } from '../store/useStudioStore';
import type { QualityTier, VehicleConfiguration } from '../types/kinera';
import { Decals } from './look/Decals';
import { Effects } from './look/Effects';
import { paintMaterial } from './look/materials';
import { shaderMaterial } from './look/shaders';
import type { HighlightState } from './materials';
import { PowerFlowOverlay } from './PowerFlowOverlay';
import { rimModel, VARIANT_MODELS } from './studio/catalog';
import { DemoDriver } from './studio/DemoDriver';
import { InspectionAids, Overlays } from './studio/Overlays';
import { partRoot } from './studio/partRegistry';
import { Hardware } from './studio/Stage';
import { StudioModel, useModelFile } from './studio/StudioModel';
import {
  assembliesFor,
  componentModelPath,
  modelPath,
  REFERENCE_PARTS,
  shellFor,
  type AssemblySpec,
  type LodLevel,
} from './vehicle/assemblies';
import { GlbPart, type PartMotion } from './vehicle/GlbPart';
import { extractParts, type VehiclePart } from './vehicle/parts';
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

/** Motions of parts that stay with the wheels when the body pitches or rolls. */
const UNSPRUNG: PartMotion[] = ['wheel', 'corner', 'axle'];

const FASCIA_POSITION: [number, number, number] = [0, 0.46, 1.99];

interface SceneProps {
  tier: QualityTier;
  lod: LodLevel;
  highlightState: HighlightState;
  clipPlanes: THREE.Plane[];
}

/** Tilts its children with the sprung mass, about the roll centre near axle height. */
function SprungGroup({ children }: { children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => ref.current?.rotation.set(pose.pitch, 0, pose.roll));
  return (
    <group position={[0, 0.35, 0]} ref={ref}>
      <group position={[0, -0.35, 0]}>{children}</group>
    </group>
  );
}

/** A fitted part drawn with the mesh of an accessory, e.g. a different rim design. */
function SwappedPart({
  model,
  part,
  tier,
  ...props
}: { model: string; part: VehiclePart; tier: QualityTier } & Omit<Parameters<typeof GlbPart>[0], 'part'>) {
  const { scene } = useModel(useModelFile(model));
  const swapped = useMemo(() => {
    const surfaces = extractParts(scene, tier === 'low').flatMap((p) => p.surfaces);
    return { ...part, key: `${part.key}-${model}`, surfaces };
  }, [scene, part, tier, model]);
  return <GlbPart part={swapped} {...props} />;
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

  const rimStyle = useStudioStore((s) => s.rimStyle);
  const slottedRotors = useStudioStore((s) => s.slottedRotors);
  const swapFor = (id: string) => {
    if (id === 'vehicle.wheel.rim' && rimStyle !== 'standard') return rimModel(rimStyle);
    if (id === 'vehicle.braking.disc-rotor' && slottedRotors) return VARIANT_MODELS.rotor;
    return null;
  };

  const shown = parts.filter((p) => !spec.skip?.(p.canonicalId) && !hiddenIds.has(p.canonicalId));
  const render = (list: typeof shown) =>
    list.map((part) => {
      const idle = idleIds.has(part.canonicalId);
      const props = {
        highlightState,
        clipPlanes,
        castShadow: SHADOW_CASTERS.has(part.canonicalId),
        opacity: idle ? 0.3 : 1,
        ...placements.get(part.key),
        ...(idle ? { motion: 'static' as const } : {}),
      };
      const swap = swapFor(part.canonicalId);
      return swap ? (
        <Suspense key={part.key} fallback={<GlbPart part={part} {...props} />}>
          <SwappedPart model={swap} part={part} tier={tier} {...props} />
        </Suspense>
      ) : (
        <GlbPart key={part.key} part={part} {...props} />
      );
    });

  const placed = (list: typeof shown) =>
    list.length > 0 && (
      <group position={spec.position}>
        <group rotation={spec.rotation}>
          {render(list.filter((p) => !spec.unrotated?.has(p.canonicalId)))}
        </group>
        {spec.unrotated && render(list.filter((p) => spec.unrotated?.has(p.canonicalId)))}
      </group>
    );
  const sprung = (p: VehiclePart) => !UNSPRUNG.includes(placements.get(p.key)?.motion ?? 'static');

  return (
    <>
      <SprungGroup>{placed(shown.filter(sprung))}</SprungGroup>
      {placed(shown.filter((p) => !sprung(p)))}
    </>
  );
}

/** Bolt-on body panels: fascias, roof rack and the EV floor cover. */
function BodyAccessories({ config }: { config: VehicleConfiguration }) {
  const visible = useKineraStore((s) => s.visibleLayers.exterior);
  const isolated = useKineraStore((s) => s.isolatedComponentId !== null);
  const seeThrough = useKineraStore((s) => s.shellTransparency > 0.5);
  const { fascia, roofRack, aeroUnderbody } = useStudioStore();
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (ref.current) ref.current.position.y = pose.explode * 0.95;
  });
  if (!visible || isolated) return null;
  const ev = config.powertrainType === 'ev';
  const offroad = config.id === 'vehicle.config.ice-4wd';
  return (
    <Suspense fallback={null}>
      <group ref={ref}>
        {fascia && !offroad && !seeThrough && (
          <StudioModel
            name={ev ? VARIANT_MODELS.fasciaEv : VARIANT_MODELS.fasciaIce}
            position={FASCIA_POSITION}
          />
        )}
        {roofRack && offroad && !seeThrough && <StudioModel name={VARIANT_MODELS.roofRack} position={[0, -0.06, -0.16]} />}
      </group>
      {aeroUnderbody && ev && <StudioModel name={VARIANT_MODELS.underbody} />}
    </Suspense>
  );
}

function shellXrayMaterial() {
  return shaderMaterial(
    'xray-fresnel-shell',
    {
      uBaseColor: { value: new THREE.Color('#0B2948') },
      uRimColor: { value: new THREE.Color('#00E5FF') },
      uFresnelPower: { value: 2.6 },
      uOpacity: { value: 0.35 },
    },
    { transparent: true, depthWrite: false, side: THREE.DoubleSide },
  );
}

/** Paint shaders come with a see-through alpha of their own; the transparency slider replaces it. */
function fadeShader(mat: THREE.ShaderMaterial, opacity: number) {
  const op = mat.name === 'shader:xray-fresnel-shell' ? '*=' : '=';
  if (!mat.uniforms.uFade) {
    mat.uniforms.uFade = { value: 1 };
    mat.fragmentShader = `uniform float uFade;\n${mat.fragmentShader.replace(/\}\s*$/, `  gl_FragColor.a ${op} uFade;\n}`)}`;
    mat.needsUpdate = true;
  }
  mat.uniforms.uFade.value = opacity;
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

  const { view, paint, shadersReady } = useLookStore();
  useEffect(() => {
    model.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.userData.glb ??= mesh.material;
      const glb = mesh.userData.glb as THREE.MeshStandardMaterial;
      let mat: THREE.Material | null = null;
      if (shadersReady && glb.name.startsWith('body_') && (view === 'studio' || view === 'print')) {
        mat = paintMaterial(paint, glb.color);
      } else if (shadersReady && (view === 'xray' || view === 'blueprint') && !glb.name.startsWith('led_')) {
        mat = shellXrayMaterial();
      } else if (view === 'analysis' && shadersReady && glb.name.startsWith('body_')) {
        mat = paintMaterial('aero', glb.color);
      }
      if (mesh.material !== glb) (mesh.material as THREE.Material).dispose();
      mesh.material = mat ?? glb;
    });
  }, [model, view, paint, shadersReady]);

  const isolated = highlightState.isolatedId !== null && highlightState.isolatedId !== structureId;
  const hidden = isolated && highlightState.soloIsolation;

  useEffect(() => {
    const opacity = Math.max(0.05, 1 - shellTransparency) * (isolated ? 0.25 : 1);
    model.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mat = mesh.material as THREE.Material;
      const name = (mesh.userData.glb as THREE.Material).name;
      const glass = name === 'cabin_glass';
      const light = name.startsWith('led_');
      if (mat instanceof THREE.ShaderMaterial) {
        // The shader files write their own alpha, so scale it at the end of the program.
        fadeShader(mat, opacity);
      }
      mat.transparent = light ? isolated : true;
      mat.opacity = light ? (isolated ? 0.25 : 1) : glass ? Math.min(0.55, opacity * 0.8) : opacity;
      mat.depthWrite = !glass && opacity > 0.75;
      // A half-transparent paint shader draws both sides in one pass, so it shows its front only.
      mat.side =
        mat.depthWrite || mat.name === 'shader:xray-fresnel-shell' || !(mat instanceof THREE.ShaderMaterial)
          ? THREE.DoubleSide
          : THREE.FrontSide;
      mat.clippingPlanes = clipPlanes;
      mat.needsUpdate = true;
      mesh.renderOrder = light ? 0 : 5;
    });
  }, [model, shellTransparency, isolated, clipPlanes, view, paint, shadersReady]);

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
      <SprungGroup>
        <BodyShell config={config} {...scene} />
        <BodyAccessories config={config} />
      </SprungGroup>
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
    pose.wheelAngle = (pose.wheelAngle + WHEEL_SPEED * pose.wheelRate * dt) % (Math.PI * 2);
    pose.shaftAngle = (pose.shaftAngle + WHEEL_SPEED * SHAFT_RATIO * pose.wheelRate * pose.shaftRate * dt) % (Math.PI * 2);
    pose.crankAngle = (pose.crankAngle + CRANK_SPEED * pose.crankRate * dt) % (Math.PI * 4);
  });
  return null;
}

export function VehicleAssembly({
  config,
  journeyHighlightIds,
  regenMode = false,
  studio = false,
}: {
  config: VehicleConfiguration;
  journeyHighlightIds?: Set<string>;
  regenMode?: boolean;
  /** Shows the overlays, hardware and demos chosen in the studio panel. */
  studio?: boolean;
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
  const onRamp = useStudioStore((s) => studio && s.labProp === 'grade-test-ramp-15pct');
  const demoHighlight = useStudioStore((s) => s.highlightIds);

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
      activeJourneyIds: new Set([...(journeyHighlightIds ?? []), ...(studio ? demoHighlight : [])]),
    };
  }, [selectedId, hoveredId, isolatedId, soloIsolation, showRelationships, config.id, journeyHighlightIds, studio, demoHighlight]);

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
    <group
      name="VehicleAssemblyRoot"
      ref={(g) => {
        partRoot.current = g;
      }}
      // The grade ramp climbs 15% toward +Z and stands 0.61 m tall at its middle.
      position={onRamp ? [0, 0.615, 0] : [0, 0, 0]}
      rotation={onRamp ? [-Math.atan(0.15), 0, 0] : [0, 0, 0]}
    >
      <VehicleDriver />
      {studio && <DemoDriver />}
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
      {studio && (
        <>
          <InspectionAids config={config} />
          <Overlays config={config} />
          <Hardware />
          <Effects config={config} />
        </>
      )}
      {highlightState.activeJourneyIds.size === 0 && <Decals config={config} />}
    </group>
  );
}
