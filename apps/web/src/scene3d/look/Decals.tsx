import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useKineraStore } from '../../store/useKineraStore';
import { useLookStore } from '../../store/useLookStore';
import { useStudioStore } from '../../store/useStudioStore';
import type { VehicleConfiguration } from '../../types/kinera';
import { partInstanceCount, partPosition } from '../studio/partRegistry';
import { pose } from '../vehicle/pose';
import { useTexture } from './Floor';

type Facing = 'left' | 'up' | 'front';

interface Plate {
  file: string;
  at: string;
  offset: [number, number, number];
  /** Width in metres; the images are square with transparent margins. */
  size: number;
  face: Facing;
  only?: (code: string) => boolean;
  /** One plate per wheel, turning with it. */
  wheel?: boolean;
}

const D = 'assets/textures/decals/decal-';
const X = 'assets/textures/decals-ext/decal-';

const PLATES: Plate[] = [
  { file: `${D}hv-400v-warning.png`, at: 'ev.hv.pdu-cabling', offset: [0, 0.16, 0], size: 0.22, face: 'up' },
  { file: `${X}hv-400v-iec60417.png`, at: 'ev.battery.pack', offset: [0.45, 0.12, 0.7], size: 0.26, face: 'up' },
  { file: `${X}battery-thermal-caution.png`, at: 'ev.battery.pack', offset: [-0.45, 0.12, 0.7], size: 0.26, face: 'up' },
  {
    file: `${D}battery-64kwh-specplate.png`,
    at: 'ev.battery.enclosure',
    offset: [0.77, 0, 0.4],
    size: 0.3,
    face: 'left',
    only: (c) => c !== 'ev-dual-awd',
  },
  {
    file: `${D}battery-77kwh-specplate.png`,
    at: 'ev.battery.enclosure',
    offset: [0.77, 0, 0.4],
    size: 0.3,
    face: 'left',
    only: (c) => c === 'ev-dual-awd',
  },
  { file: `${X}sic-inverter-rating-plate.png`, at: 'ev.inverter.front', offset: [0, 0.1, 0], size: 0.2, face: 'up' },
  { file: `${X}sic-inverter-rating-plate.png`, at: 'ev.inverter.rear', offset: [0, 0.1, 0], size: 0.2, face: 'up' },
  { file: `${D}firing-order-1342.png`, at: 'ice.engine.cylinder-head', offset: [0, 0.12, 0.08], size: 0.2, face: 'up' },
  { file: `${D}kinera-cam-cover-badge.png`, at: 'ice.engine.cylinder-head', offset: [0, 0.12, -0.12], size: 0.2, face: 'up' },
  { file: `${X}firing-order-1342-stamp.png`, at: 'ice.engine.block', offset: [0.13, 0.02, 0], size: 0.2, face: 'left' },
  { file: `${X}sae-torque-spec-plate.png`, at: 'ice.engine.block', offset: [0.13, 0.02, 0.18], size: 0.16, face: 'left' },
  { file: `${D}transfer-case-2h4h4l.png`, at: 'drivetrain.4wd.transfer-case', offset: [0.16, 0, 0], size: 0.18, face: 'left' },
  { file: `${X}4wd-shift-gate-2h4h4l.png`, at: 'drivetrain.4wd.transfer-case', offset: [0, 0.19, 0], size: 0.2, face: 'up' },
  { file: `${D}chassis-vin-specplate.png`, at: 'vehicle.structure.front-subframe', offset: [0.2, 0.09, 0], size: 0.16, face: 'up' },
  { file: `${X}chassis-vin-data-plate.png`, at: 'vehicle.structure.rear-subframe', offset: [0.2, 0.09, 0], size: 0.16, face: 'up' },
  { file: `${X}dot4-brake-cap-stencil.png`, at: 'vehicle.braking.master-cylinder', offset: [0, 0.09, 0], size: 0.11, face: 'up' },
  { file: `${X}alignment-camber-toe-scale.png`, at: 'vehicle.steering.rack-pinion', offset: [0, 0.06, 0], size: 0.18, face: 'up' },
  { file: `${D}brake-caliper-kinera-lab.png`, at: 'vehicle.braking.caliper', offset: [0.06, 0, 0], size: 0.11, face: 'left' },
  {
    file: `${D}tire-235-45-r18-stencil.png`,
    at: 'vehicle.wheel.tire',
    offset: [0.118, 0, 0],
    size: 0.6,
    face: 'left',
    wheel: true,
    only: (c) => c !== 'ice-4wd',
  },
  {
    file: `${D}tire-265-70-r17-4wd.png`,
    at: 'vehicle.wheel.tire',
    offset: [0.135, 0, 0],
    size: 0.69,
    face: 'left',
    wheel: true,
    only: (c) => c === 'ice-4wd',
  },
];

const ROTATION: Record<Facing, [number, number, number]> = {
  left: [0, Math.PI / 2, 0],
  up: [-Math.PI / 2, 0, 0],
  front: [0, 0, 0],
};

const tmp = new THREE.Vector3();

function PlateMesh({ plate, index }: { plate: Plate; index: number }) {
  const texture = useTexture(plate.file);
  const ref = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Mesh>(null);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const count = partInstanceCount(plate.at);
    g.visible = index < count && partPosition(plate.at, index, tmp);
    if (!g.visible) return;
    const right = count > 1 && tmp.x < 0;
    g.position.set(tmp.x + (right ? -1 : 1) * plate.offset[0], tmp.y + plate.offset[1], tmp.z + plate.offset[2]);
    if (plate.face === 'left') g.rotation.y = right ? -Math.PI / 2 : Math.PI / 2;
    if (plate.wheel && spin.current) spin.current.rotation.z = right ? pose.wheelAngle : -pose.wheelAngle;
  });
  if (!texture) return null;
  return (
    <group ref={ref} rotation={ROTATION[plate.face]}>
      <mesh ref={spin} raycast={() => undefined}>
        <planeGeometry args={[plate.size, plate.size]} />
        <meshStandardMaterial
          map={texture}
          transparent
          roughness={0.7}
          metalness={0}
          polygonOffset
          polygonOffsetFactor={-2}
          side={THREE.FrontSide}
        />
      </mesh>
    </group>
  );
}

/** Rating plates, warnings and tire lettering fixed to the components they describe. */
export function Decals({ config }: { config: VehicleConfiguration }) {
  const on = useLookStore((s) => s.decals && (s.view === 'studio' || s.view === 'print'));
  const tier = useKineraStore((s) => s.qualityTier);
  const isolated = useKineraStore((s) => s.isolatedComponentId);
  const cg = useStudioStore((s) => s.overlays.cg);
  const code = config.id.replace('vehicle.config.', '');
  const plates = useMemo(() => PLATES.filter((p) => !p.only || p.only(code)), [code]);
  if (!on || tier === 'low') return null;
  return (
    <>
      {plates
        .filter((p) => !isolated || p.at === isolated)
        .flatMap((p) => {
          const copies = /wheel|braking\.caliper/.test(p.at) ? [0, 1, 2, 3] : [0];
          return copies.map((i) => <PlateMesh key={`${p.file}-${p.at}-${i}`} plate={p} index={i} />);
        })}
      {cg && <CgTarget config={config} />}
      {code !== 'ice-4wd' && <TireSpec />}
    </>
  );
}

function CgTarget({ config }: { config: VehicleConfiguration }) {
  const texture = useTexture(`${D}cg-target-crosshair.png`);
  const s = config.specification;
  if (!texture) return null;
  return (
    <sprite position={[0, s.cgHeightM, s.wheelbaseM / 2 - s.cgToFrontAxleM]} scale={0.26} renderOrder={21}>
      <spriteMaterial map={texture} depthTest={false} />
    </sprite>
  );
}

/** Size plate on the floor beside the front left tire. */
function TireSpec() {
  const texture = useTexture(`${X}tire-sidewall-225-45r17.png`);
  if (!texture) return null;
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0.76]} position={[1.4, 0.006, 1.45]} raycast={() => undefined}>
      <planeGeometry args={[0.5, 0.5]} />
      <meshBasicMaterial map={texture} transparent opacity={0.85} depthWrite={false} />
    </mesh>
  );
}
