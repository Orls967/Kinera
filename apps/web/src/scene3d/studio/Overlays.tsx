import { useFrame } from '@react-three/fiber';
import { Suspense, useMemo, useRef, type ReactNode } from 'react';
import * as THREE from 'three';
import { COMPONENT_BY_ID } from '../../data/components';
import { useKineraStore } from '../../store/useKineraStore';
import { useLookStore } from '../../store/useLookStore';
import { useStudioStore } from '../../store/useStudioStore';
import type { VehicleConfiguration } from '../../types/kinera';
import { useTexture } from '../look/Floor';
import { shaderMaterial } from '../look/shaders';
import { pose } from '../vehicle/pose';
import { useModel } from '../vehicle/useModel';
import {
  OVERLAY_IDS,
  OVERLAY_MODELS,
  sectionCapModel,
  STAGE_MODELS,
  trackScale,
  type OverlayId,
} from './catalog';
import { partCentre } from './partRegistry';
import { StudioModel, useModelFile } from './StudioModel';

const telemetry = () => useStudioStore.getState().telemetry;

/** Runs `update` each frame on a group's children; index 0..3 = FL, FR, RL, RR. */
function Animated({ update, children }: { update: (g: THREE.Group, t: number) => void; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) update(ref.current, clock.getElapsedTime());
  });
  return <group ref={ref}>{children}</group>;
}

/** Fills the friction circle with colour as the tire nears its grip limit. */
function UtilizationRing({ corner }: { corner: number }) {
  const ready = useLookStore((s) => s.shadersReady);
  const material = useMemo(
    () =>
      ready
        ? shaderMaterial(
            'friction-circle-ring',
            { uUtilization: { value: 0 } },
            { transparent: true, depthWrite: false },
          )
        : null,
    [ready],
  );
  useFrame(() => {
    if (material) material.uniforms.uUtilization.value = telemetry().utilization[corner];
  });
  if (!material) return null;
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} material={material} raycast={() => undefined}>
      <planeGeometry args={[0.76, 0.76]} />
    </mesh>
  );
}

/** Hatched cut face of the section plane. */
function SectionCap({ config, offset }: { config: VehicleConfiguration; offset: number }) {
  const { scene } = useModel(useModelFile(sectionCapModel(config.id)));
  const ready = useLookStore((s) => s.shadersReady);
  const pattern = useTexture('assets/textures/patterns-iso128/iso128-hatch-steel-45.png', true, true);
  const material = useMemo(() => {
    const hatch =
      ready &&
      shaderMaterial(
        'section-cut-hatch',
        {
          // Keeps everything above the floor; the glow line then marks the ground contact.
          uClipPlane: { value: new THREE.Vector4(0, 1, 0, 0) },
          uHatchColor: { value: new THREE.Color('#00E5FF') },
          uFillColor: { value: new THREE.Color('#151A22') },
          uHatchScale: { value: 26 },
        },
        { transparent: true, side: THREE.DoubleSide },
      );
    if (hatch) {
      hatch.fragmentShader = hatch.fragmentShader.replace('vec4(col, 1.0)', 'vec4(col, 0.3)');
      hatch.depthWrite = false;
      return hatch;
    }
    return new THREE.MeshBasicMaterial({ map: pattern, transparent: true, opacity: 0.35, depthWrite: false });
  }, [ready, pattern]);
  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.material = material;
      mesh.raycast = () => undefined;
    });
    return clone;
  }, [scene, material]);
  return <primitive object={model} position={[offset - 0.012, 0, 0]} />;
}

function OverlayModel({ id, config }: { id: OverlayId; config: VehicleConfiguration }) {
  const spec = config.specification;
  const halfL = spec.wheelbaseM / 2;
  const halfT = spec.trackWidthM / 2;
  const r = spec.tireEffectiveRadiusM;
  const cgZ = halfL - spec.cgToFrontAxleM;
  const corners: [number, number][] = [
    [halfT, halfL],
    [-halfT, halfL],
    [halfT, -halfL],
    [-halfT, -halfL],
  ];
  const model = OVERLAY_MODELS[id];
  const roof = config.id === 'vehicle.config.ice-4wd' ? 1.95 : 1.55;
  const drivenZ = config.topology.drivenAxles.includes('rear') ? -halfL : halfL;

  switch (id) {
    case 'cg':
      return <StudioModel name={model} position={[0, spec.cgHeightM, cgZ]} />;
    case 'axes':
      return <StudioModel name={model} position={[0, spec.cgHeightM, cgZ]} />;
    case 'dimensions':
      return <StudioModel name={model} scale={[trackScale(spec.trackWidthM), 1, halfL / 1.35]} />;
    case 'aero':
      return (
        <Animated
          update={(g, t) => {
            const v = telemetry().speedNorm;
            g.position.z = -((t * (0.4 + v)) % 1) * 0.25;
          }}
        >
          <StudioModel name={model} scale={[1, roof / 1.5, 1]} />
        </Animated>
      );
    case 'loads':
      return (
        <Animated
          update={(g) =>
            g.children.forEach((c, i) => c.scale.set(1, Math.max(0.03, telemetry().loadRatio[i] * 0.55), 1))
          }
        >
          {corners.map(([x, z], i) => (
            <StudioModel key={i} name={model} position={[x + Math.sign(x) * 0.32, 0, z]} />
          ))}
        </Animated>
      );
    case 'friction':
      return (
        <Animated
          update={(g) => {
            const { utilization, accelG, loadRatio } = telemetry();
            g.children.forEach((c, i) => {
              c.scale.setScalar(Math.max(0.2, loadRatio[i]));
              const arrow = c.getObjectByName('FrictionVectorArrow');
              if (arrow) {
                arrow.rotation.y = Math.atan2(accelG[1], accelG[0]);
                arrow.scale.setScalar(Math.max(0.05, utilization[i]));
              }
            });
          }}
        >
          {corners.map(([x, z], i) => (
            <group key={i} position={[x, 0.012, z]}>
              <StudioModel name={model} />
              <UtilizationRing corner={i} />
            </group>
          ))}
        </Animated>
      );
    case 'forces':
      return (
        <Animated
          update={(g) => {
            const { utilization, accelG } = telemetry();
            const heading = Math.atan2(accelG[1], accelG[0]);
            g.children.forEach((c, i) => {
              c.rotation.y = heading;
              c.scale.set(1, 1, Math.max(0.05, utilization[i] * 0.9));
            });
          }}
        >
          {corners.map(([x, z], i) => (
            <StudioModel key={i} name={model} position={[x + Math.sign(x) * 0.2, 0.1, z]} />
          ))}
        </Animated>
      );
    case 'torque':
      return (
        <Animated
          update={(g, t) =>
            g.children.forEach((c, i) => {
              const ratio = telemetry().torqueLR[i % 2];
              c.rotation.x = t * 2.2 * Math.sign(ratio || 1);
              c.scale.setScalar(0.6 + 1.2 * Math.abs(ratio));
            })
          }
        >
          {config.topology.drivenAxles.flatMap((axle) =>
            [1, -1].map((side) => (
              <group key={`${axle}${side}`} position={[side * halfT * 0.62, r, axle === 'front' ? halfL : -halfL]}>
                <StudioModel name={model} rotation={[0, 0, Math.PI / 2]} />
              </group>
            )),
          )}
        </Animated>
      );
    case 'footprint':
      return (
        <Animated
          update={(g) =>
            g.children.forEach((c, i) => c.scale.set(1, 1, Math.max(0.05, telemetry().loadRatio[i])))
          }
        >
          {corners.map(([x, z], i) => (
            <StudioModel key={i} name={model} position={[x, 0.006, z]} />
          ))}
        </Animated>
      );
    case 'attitude':
      // The static ghost box stays put; the sprung mass moves inside it.
      return <StudioModel name={model} scale={[trackScale(spec.trackWidthM), 1, halfL / 1.35]} />;
    case 'steer':
      return (
        <Animated
          update={(g) => {
            const steer = pose.steerLeft + pose.steerRight;
            g.scale.x = steer < -0.001 ? -1 : 1;
          }}
        >
          <StudioModel name={model} position={[0, 0.06, -halfL]} scale={[1, 1, halfL / 0.7]} />
        </Animated>
      );
    case 'slip':
      return (
        <Animated
          update={(g) => {
            const { slipFrontRad, slipRearRad } = telemetry();
            g.children.forEach((c, i) => {
              const alpha = i < 2 ? slipFrontRad : slipRearRad;
              const steer = i === 0 ? pose.steerLeft : i === 1 ? pose.steerRight : 0;
              c.rotation.y = steer - Math.PI / 2;
              c.scale.set(1.1, 1, Math.sign(alpha || 1) * Math.max(0.05, Math.abs(alpha) / 0.12));
            });
          }}
        >
          {corners.map(([x, z], i) => (
            <StudioModel key={i} name={model} position={[x, 0.05, z]} />
          ))}
        </Animated>
      );
    case 'yaw':
      return (
        <Animated
          update={(g, t) => {
            const { yawRate } = telemetry();
            g.rotation.y = Math.sin(t * 0.8) * 0.1 + yawRate * 0.8;
            g.scale.x = yawRate < 0 ? -1 : 1;
          }}
        >
          <StudioModel name={model} position={[0, roof + 0.18, 0]} />
        </Animated>
      );
    case 'travel':
      return (
        <Animated update={(g) => g.children.forEach((c, i) => (c.position.y = 0.5 + pose.jounce[i]))}>
          {corners.map(([x, z], i) => (
            <StudioModel key={i} name={model} position={[x - Math.sign(x) * 0.2, 0.5, z]} />
          ))}
        </Animated>
      );
    case 'lift':
      return (
        <Animated
          update={(g, t) =>
            g.children.forEach((c, i) => {
              const light = telemetry().loadRatio[i] < 0.1;
              c.visible = !light || Math.sin(t * 9) > -0.3;
              c.scale.y = light ? 1.4 : 0.8;
            })
          }
        >
          {corners.map(([x, z], i) => (
            <StudioModel key={i} name={model} position={[x + Math.sign(x) * 0.18, 0.2, z]} />
          ))}
        </Animated>
      );
    case 'windup':
      return (
        <Animated update={(g, t) => (g.rotation.z = Math.sin(t * 2) * 0.6)}>
          <group position={[0, 0.36, 0]} rotation={[0, Math.PI / 2, 0]}>
            <StudioModel name={model} scale={[1.6, 1, 1]} />
          </group>
        </Animated>
      );
    case 'heat':
      return (
        <Animated
          update={(g, t) =>
            g.children.forEach((c, i) => {
              const heat = telemetry().brakeHeat * (i < 2 ? 1 : 0.6);
              c.visible = heat > 0.04;
              c.scale.set(0.8 + heat * 0.4, 0.5 + heat * (0.9 + 0.1 * Math.sin(t * 6 + i)), 0.8 + heat * 0.4);
            })
          }
        >
          {corners.map(([x, z], i) => (
            <StudioModel key={i} name={model} position={[x, r, z]} />
          ))}
        </Animated>
      );
    case 'soc':
      return (
        <Animated update={(g) => (g.children[0].scale.y = Math.max(0.05, telemetry().soc))}>
          <StudioModel name={model} position={[0, 0.42, 0]} />
        </Animated>
      );
    case 'grade':
      return <StudioModel name={model} position={[halfT + 0.45, 0.3, -0.3]} rotation={[0, Math.PI / 2, 0]} />;
    case 'splitMu':
      return <StudioModel name={model} position={[0, 0.015, 0]} rotation={[0, Math.PI / 2, 0]} />;
    case 'stopping':
      return (
        <StudioModel name={model} position={[-halfT - 0.9, 0, halfL + 0.4]} rotation={[0, -Math.PI / 2, 0]} scale={1.2} />
      );
    default:
      return <StudioModel name={model} position={[0, 0, drivenZ]} />;
  }
}

/** Bezier links from the selected component to its upstream and downstream neighbours. */
function RelationLinks({ config }: { config: VehicleConfiguration }) {
  const selectedId = useKineraStore((s) => s.selectedComponentId);
  const links = useMemo(
    () =>
      (selectedId ? (COMPONENT_BY_ID[selectedId]?.relationships ?? []) : [])
        .filter((rel) => rel.vehicleConfigurations.includes(config.id))
        .map((rel) => ({ from: rel.sourceId, to: rel.targetId, up: rel.targetId === selectedId })),
    [selectedId, config.id],
  );
  const ref = useRef<THREE.Group>(null);
  const a = useMemo(() => new THREE.Vector3(), []);
  const b = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    ref.current?.children.forEach((child, i) => {
      const link = links[i];
      const ok = link && partCentre(link.from, a) && partCentre(link.to, b);
      const length = a.distanceTo(b);
      child.visible = Boolean(ok) && length > 0.05;
      if (!child.visible) return;
      child.position.copy(a);
      child.lookAt(b);
      child.scale.set(1, 1, length);
    });
  });

  return (
    <group ref={ref}>
      {links.map((l) => (
        <group key={`${l.from}>${l.to}`}>
          <StudioModel name={STAGE_MODELS.relation} onTop tint={l.up ? '#3B82F6' : '#F59E0B'} />
        </group>
      ))}
    </group>
  );
}

function SectionFrame({ config }: { config: VehicleConfiguration }) {
  const axis = useKineraStore((s) => s.sectionCutAxis);
  const offset = useKineraStore((s) => s.sectionCutOffset);
  const position: [number, number, number] =
    axis === 'x' ? [offset, 0, 0] : axis === 'y' ? [0, offset, 0] : [0, 0, offset];
  const rotation: [number, number, number] =
    axis === 'x' ? [0, Math.PI / 2, 0] : axis === 'y' ? [Math.PI / 2, 0, 0] : [0, 0, 0];
  const size: [number, number, number] = axis === 'x' ? [1.75, 1, 1] : axis === 'y' ? [1, 2.2, 1] : [1, 1, 1];
  return (
    <>
      <group position={position}>
        <group rotation={rotation} position={axis === 'y' ? [0, 0, -2.2] : [0, 0, 0]}>
          <StudioModel name={STAGE_MODELS.laser} scale={size} />
        </group>
      </group>
      {axis === 'x' && Math.abs(offset) < 0.75 && (
        <SectionCap config={config} offset={offset} />
      )}
    </>
  );
}

export function Overlays({ config }: { config: VehicleConfiguration }) {
  const overlays = useStudioStore((s) => s.overlays);
  return (
    <>
      {OVERLAY_IDS.filter((id) => overlays[id]).map((id) => (
        <Suspense key={id} fallback={null}>
          <OverlayModel id={id} config={config} />
        </Suspense>
      ))}
    </>
  );
}

/** Annotations driven by the existing Anatomy controls: section cut and relations. */
export function InspectionAids({ config }: { config: VehicleConfiguration }) {
  const sectionCut = useKineraStore((s) => s.sectionCutEnabled);
  const relations = useKineraStore((s) => s.showRelationships);
  return (
    <>
      {sectionCut && (
        <Suspense fallback={null}>
          <SectionFrame config={config} />
        </Suspense>
      )}
      {relations && (
        <Suspense fallback={null}>
          <RelationLinks config={config} />
        </Suspense>
      )}
    </>
  );
}
