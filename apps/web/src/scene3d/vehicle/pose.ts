/**
 * Live pose of the car, written once per frame by the vehicle driver and read by every
 * part. Kept outside React state because it changes on each animation frame.
 */
export const pose = {
  /** Smoothed exploded-view factor, 0..1. */
  explode: 0,
  wheelAngle: 0,
  shaftAngle: 0,
  crankAngle: 0,
  /** Speed multipliers; a demo sets one to 0 to drive the matching angle itself. */
  wheelRate: 1,
  shaftRate: 1,
  crankRate: 1,
  /** Road-wheel steering angles in radians, positive to the left. */
  steerLeft: 0,
  steerRight: 0,
  /** Suspension travel in metres per corner [FL, FR, RL, RR], positive in jounce. */
  jounce: [0, 0, 0, 0] as [number, number, number, number],
  /** Extra camber per axle in radians [front, rear]. */
  camber: [0, 0] as [number, number],
  /** Body pitch in radians, positive nose-down. */
  pitch: 0,
  roll: 0,
  /** Transfer-case shift fork travel in metres. */
  fork: 0,
};

export function resetPose() {
  pose.wheelRate = 1;
  pose.shaftRate = 1;
  pose.crankRate = 1;
  pose.steerLeft = 0;
  pose.steerRight = 0;
  pose.jounce = [0, 0, 0, 0];
  pose.camber = [0, 0];
  pose.pitch = 0;
  pose.roll = 0;
  pose.fork = 0;
}
