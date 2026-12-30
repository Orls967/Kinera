import type { ComponentKnowledge, ConfigId } from '../types/kinera';
import { DRIVETRAIN_KNOWLEDGE } from './knowledge/drivetrain';
import { EV_POWERTRAIN_KNOWLEDGE } from './knowledge/evPowertrain';
import { ICE_POWERPLANT_KNOWLEDGE } from './knowledge/icePowerplant';
import { STRUCTURE_AND_CHASSIS_KNOWLEDGE } from './knowledge/structureAndChassis';

export const COMPONENT_KNOWLEDGE: Record<string, ComponentKnowledge> = {
  ...STRUCTURE_AND_CHASSIS_KNOWLEDGE,
  ...ICE_POWERPLANT_KNOWLEDGE,
  ...EV_POWERTRAIN_KNOWLEDGE,
  ...DRIVETRAIN_KNOWLEDGE,
};

export interface DynamicsModelMeta {
  id: string;
  name: string;
  summary: string;
  subTab: 'longitudinal' | 'lateral' | 'braking' | 'traction';
  defaultConfigId: ConfigId;
}

export const DYNAMICS_MODEL_INFO: Record<string, DynamicsModelMeta> = {
  'vehicle.dynamics.longitudinal': {
    id: 'vehicle.dynamics.longitudinal',
    name: 'Longitudinal Dynamics Model',
    summary: 'Balances wheel tractive thrust against aerodynamic drag, rolling resistance, and road grade via RK4 integration.',
    subTab: 'longitudinal',
    defaultConfigId: 'vehicle.config.ice-fwd',
  },
  'vehicle.dynamics.lateral': {
    id: 'vehicle.dynamics.lateral',
    name: '2-DOF Linear Bicycle Handling Model',
    summary: 'Coupled lateral velocity (v_y) and yaw rate (r) ODEs with understeer gradient K_us and Ackermann low-speed blend.',
    subTab: 'lateral',
    defaultConfigId: 'vehicle.config.ice-rwd',
  },
  'vehicle.dynamics.braking': {
    id: 'vehicle.dynamics.braking',
    name: 'Braking & Conceptual ABS Model',
    summary: 'Models front/rear hydraulic brake bias, dynamic forward load shift, conceptual ABS clamping, and EV regen blending.',
    subTab: 'braking',
    defaultConfigId: 'vehicle.config.ev-rwd',
  },
  'vehicle.dynamics.weight-transfer': {
    id: 'vehicle.dynamics.weight-transfer',
    name: 'Quasi-Static Weight Transfer Model',
    summary: 'Redistributes total normal load m*g*cos(theta) across all four tires from longitudinal a_x and lateral a_y accelerations.',
    subTab: 'braking',
    defaultConfigId: 'vehicle.config.ice-rwd',
  },
  'vehicle.dynamics.tire-traction': {
    id: 'vehicle.dynamics.tire-traction',
    name: 'Tire Traction & Friction Circle Model',
    summary: 'Bounds combined longitudinal Fx and lateral Fy forces at each corner within the isotropic mu * Fz friction circle.',
    subTab: 'traction',
    defaultConfigId: 'vehicle.config.ice-fwd',
  },
};
