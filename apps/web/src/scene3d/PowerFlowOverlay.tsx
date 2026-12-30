import { useFrame } from '@react-three/fiber';
import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useKineraStore } from '../store/useKineraStore';
import { useLookStore } from '../store/useLookStore';
import { useTexture } from './look/Floor';
import { shaderMaterial } from './look/shaders';
import { STAGE_MODELS } from './studio/catalog';
import { StudioModel } from './studio/StudioModel';
import type { FourWdMode, VehicleConfiguration } from '../types/kinera';

const tangent = new THREE.Vector3();

interface PowerFlowOverlayProps {
  config: VehicleConfiguration;
  visible: boolean;
  regenMode?: boolean;
  fourWdMode?: FourWdMode;
  speedMultiplier?: number;
}

interface FlowBranch {
  id: string;
  points: [number, number, number][];
}

export function PowerFlowOverlay({
  config,
  visible,
  regenMode = false,
  fourWdMode = '4H',
  speedMultiplier = 1,
}: PowerFlowOverlayProps) {
  const pulseGroupRef = useRef<THREE.Group>(null);
  const halfL = config.specification.wheelbaseM * 0.5;
  const halfT = config.specification.trackWidthM * 0.5;
  const rEff = config.specification.tireEffectiveRadiusM;

  const branches = useMemo<FlowBranch[]>(() => {
    const out: FlowBranch[] = [];
    if (config.id === 'vehicle.config.ice-fwd') {
      out.push({
        id: 'ice-fwd-main',
        points: [
          [0, 0.58, halfL + 0.05],
          [0.12, 0.45, halfL],
          [0, rEff, halfL],
        ],
      });
      out.push({
        id: 'ice-fwd-l',
        points: [
          [0, rEff, halfL],
          [halfT * 0.9, rEff, halfL],
        ],
      });
      out.push({
        id: 'ice-fwd-r',
        points: [
          [0, rEff, halfL],
          [-halfT * 0.9, rEff, halfL],
        ],
      });
    } else if (config.id === 'vehicle.config.ice-rwd') {
      out.push({
        id: 'ice-rwd-spine',
        points: [
          [0, 0.54, halfL - 0.1],
          [0, 0.42, halfL - 0.55],
          [0, 0.36, 0],
          [0, rEff, -halfL],
        ],
      });
      out.push({ id: 'ice-rwd-l', points: [[0, rEff, -halfL], [halfT * 0.9, rEff, -halfL]] });
      out.push({ id: 'ice-rwd-r', points: [[0, rEff, -halfL], [-halfT * 0.9, rEff, -halfL]] });
    } else if (config.id === 'vehicle.config.ice-awd' || config.id === 'vehicle.config.ice-4wd') {
      const frontEngaged = config.id === 'vehicle.config.ice-awd' || fourWdMode !== '2H';
      out.push({
        id: 'center-feed',
        points: [
          [0, 0.56, halfL - 0.1],
          [0, 0.42, halfL - 0.55],
          [0, 0.37, 0.1],
        ],
      });
      out.push({
        id: 'rear-branch',
        points: [
          [0, 0.37, 0.1],
          [0, rEff, -halfL],
        ],
      });
      out.push({ id: 'rl', points: [[0, rEff, -halfL], [halfT * 0.9, rEff, -halfL]] });
      out.push({ id: 'rr', points: [[0, rEff, -halfL], [-halfT * 0.9, rEff, -halfL]] });
      if (frontEngaged) {
        out.push({
          id: 'front-branch',
          points: [
            [0, 0.37, 0.1],
            [0.08, 0.34, halfL],
            [0, rEff, halfL],
          ],
        });
        out.push({ id: 'fl', points: [[0, rEff, halfL], [halfT * 0.9, rEff, halfL]] });
        out.push({ id: 'fr', points: [[0, rEff, halfL], [-halfT * 0.9, rEff, halfL]] });
      }
    } else if (config.id === 'vehicle.config.ev-fwd') {
      out.push({
        id: 'ev-fwd-dc',
        points: [
          [0, 0.22, 0],
          [0, 0.36, halfL - 0.35],
          [0, rEff, halfL],
        ],
      });
      out.push({ id: 'ev-fl', points: [[0, rEff, halfL], [halfT * 0.9, rEff, halfL]] });
      out.push({ id: 'ev-fr', points: [[0, rEff, halfL], [-halfT * 0.9, rEff, halfL]] });
    } else if (config.id === 'vehicle.config.ev-rwd') {
      out.push({
        id: 'ev-rwd-dc',
        points: [
          [0, 0.22, 0],
          [0, 0.36, -halfL + 0.35],
          [0, rEff, -halfL],
        ],
      });
      out.push({ id: 'ev-rl', points: [[0, rEff, -halfL], [halfT * 0.9, rEff, -halfL]] });
      out.push({ id: 'ev-rr', points: [[0, rEff, -halfL], [-halfT * 0.9, rEff, -halfL]] });
    } else {
      // EV-DUAL-AWD
      out.push({
        id: 'ev-dual-f',
        points: [
          [0, 0.22, 0.15],
          [0, 0.36, halfL - 0.35],
          [0, rEff, halfL],
        ],
      });
      out.push({
        id: 'ev-dual-r',
        points: [
          [0, 0.22, -0.15],
          [0, 0.36, -halfL + 0.35],
          [0, rEff, -halfL],
        ],
      });
      out.push({ id: 'ev-dfl', points: [[0, rEff, halfL], [halfT * 0.9, rEff, halfL]] });
      out.push({ id: 'ev-dfr', points: [[0, rEff, halfL], [-halfT * 0.9, rEff, halfL]] });
      out.push({ id: 'ev-drl', points: [[0, rEff, -halfL], [halfT * 0.9, rEff, -halfL]] });
      out.push({ id: 'ev-drr', points: [[0, rEff, -halfL], [-halfT * 0.9, rEff, -halfL]] });
    }
    return out;
  }, [config.id, fourWdMode, halfL, halfT, rEff]);

  const curves = useMemo(
    () =>
      branches.map((b) => {
        const vecs = b.points.map((p) => new THREE.Vector3(...p));
        const curve = new THREE.CatmullRomCurve3(vecs);
        return {
          id: b.id,
          curve,
          tubeGeo: new THREE.TubeGeometry(curve, 18, 0.016, 6, false),
        };
      }),
    [branches],
  );

  const flowColor = regenMode ? '#10B981' : config.powertrainType === 'ev' ? '#00E5FF' : '#F59E0B';
  const shadersReady = useLookStore((s) => s.shadersReady);
  const ribbon = useTexture('assets/textures/vfx/powerflow-energy-ribbon-alpha.png', true, true);
  const glow = useTexture('assets/textures/vfx/powerflow-pulse-glow-sprite.png');

  // The shafts sit inside housings, so with a see-through body the flow is drawn on top.
  const seeThrough = useKineraStore((s) => s.shellTransparency > 0.4);
  const tube = useMemo(() => {
    const flow =
      shadersReady &&
      shaderMaterial(
        'powerflow-energy-tube',
        {
          uFlowColor: { value: new THREE.Color(flowColor) },
          // A negative speed runs the pulses back toward the battery.
          uSpeed: { value: (regenMode ? -2.4 : 2.4) * speedMultiplier },
        },
        { transparent: true, depthWrite: false, depthTest: !seeThrough },
      );
    if (flow) return flow;
    const map = ribbon?.clone() ?? null;
    map?.repeat.set(3, 1);
    return new THREE.MeshBasicMaterial({ color: flowColor, map, transparent: true, opacity: 0.8, depthTest: !seeThrough });
  }, [seeThrough, shadersReady, flowColor, regenMode, speedMultiplier, ribbon]);

  useFrame(({ clock }) => {
    if (!visible || !pulseGroupRef.current) return;
    const tBase = clock.getElapsedTime() * 0.65 * speedMultiplier;
    pulseGroupRef.current.children.forEach((child, idx) => {
      const curveObj = curves[idx % curves.length];
      if (!curveObj) return;
      let u = (tBase + (idx * 0.37)) % 1;
      if (regenMode) u = 1 - u;
      child.position.copy(curveObj.curve.getPointAt(u));
      // The chevron points along +Z, so turning it to the tangent shows drive versus regen.
      curveObj.curve.getTangentAt(u, tangent);
      if (regenMode) tangent.negate();
      child.lookAt(tangent.add(child.position));
    });
  });

  if (!visible) return null;

  return (
    <group name="PowerFlowOverlayGroup">
      {curves.map((c) => (
        <mesh key={c.id} geometry={c.tubeGeo} material={tube} renderOrder={9} raycast={() => undefined} />
      ))}
      <group ref={pulseGroupRef}>
        {curves.flatMap((c) =>
          [0, 1].map((n) => (
            <group key={`${c.id}-p-${n}`}>
              <Suspense fallback={null}>
                <StudioModel name={STAGE_MODELS.chevron} tint={flowColor} scale={1.25} />
              </Suspense>
              {glow && (
                <sprite scale={0.2} renderOrder={10} raycast={() => undefined}>
                  <spriteMaterial
                    map={glow}
                    color={flowColor}
                    transparent
                    depthWrite={false}
                    depthTest={!seeThrough}
                    blending={THREE.AdditiveBlending}
                  />
                </sprite>
              )}
            </group>
          )),
        )}
      </group>
    </group>
  );
}
